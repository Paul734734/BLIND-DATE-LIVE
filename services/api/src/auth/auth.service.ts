import { BadRequestException, Injectable, TooManyRequestsException, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { randomInt } from 'node:crypto';
import { PrismaService } from '../prisma/prisma.service';
import { createOpaqueToken, hashOtp, hashRefreshToken, isAdult, normalizePhone, secureEquals, signAccessToken } from './auth.utils';
import { REFRESH_SESSION_DAYS } from './auth.constants';
import { SmsDeliveryService } from './sms-delivery.service';

@Injectable()
export class AuthService {
  constructor(private readonly prisma: PrismaService, private readonly config: ConfigService, private readonly sms: SmsDeliveryService) {}

  async requestOtp(rawPhone: string) {
    const phone = normalizePhone(rawPhone);
    const now = new Date();
    const resendSeconds = this.config.get<number>('OTP_RESEND_SECONDS', 60);
    const maxAttempts = this.config.get<number>('OTP_MAX_ATTEMPTS', 5);
    const ttlSeconds = this.config.get<number>('OTP_TTL_SECONDS', 300);
    const recent = await this.prisma.otpChallenge.findMany({
      where: { phone, createdAt: { gte: new Date(now.getTime() - 60 * 60 * 1000) } },
      orderBy: { createdAt: 'desc' },
      take: 5,
    });

    if (recent.length >= 5 || (recent[0] && now.getTime() - recent[0].createdAt.getTime() < resendSeconds * 1000)) {
      throw new TooManyRequestsException({ code: 'OTP_RATE_LIMITED', message: 'Veuillez patienter avant de demander un nouveau code.' });
    }

    const code = String(randomInt(0, 1_000_000)).padStart(6, '0');
    const challenge = await this.prisma.otpChallenge.create({
      data: {
        phone,
        codeHash: hashOtp(phone, code, this.config.getOrThrow<string>('OTP_HMAC_SECRET')),
        expiresAt: new Date(now.getTime() + ttlSeconds * 1000),
        maxAttempts,
      },
      select: { id: true },
    });

    try {
      await this.sms.sendOtp(phone, code, ttlSeconds);
    } catch (error) {
      await this.prisma.otpChallenge.delete({ where: { id: challenge.id } });
      throw error;
    }

    return { accepted: true, challengeId: challenge.id, expiresInSeconds: ttlSeconds, resendAfterSeconds: resendSeconds };
  }

  async verifyOtp(rawPhone: string, code: string) {
    const phone = normalizePhone(rawPhone);
    const now = new Date();
    const challenge = await this.prisma.otpChallenge.findFirst({
      where: {
        phone,
        consumedAt: null,
        expiresAt: { gt: now },
        attempts: { lt: this.config.get<number>('OTP_MAX_ATTEMPTS', 5) },
      },
      orderBy: { createdAt: 'desc' },
    });
    if (!challenge) throw new UnauthorizedException({ code: 'OTP_INVALID_OR_EXPIRED', message: 'Code invalide ou expiré.' });

    const expected = hashOtp(phone, code, this.config.getOrThrow<string>('OTP_HMAC_SECRET'));
    if (!secureEquals(challenge.codeHash, expected)) {
      await this.prisma.otpChallenge.update({ where: { id: challenge.id }, data: { attempts: { increment: 1 } } });
      throw new UnauthorizedException({ code: 'OTP_INVALID_OR_EXPIRED', message: 'Code invalide ou expiré.' });
    }

    const refreshToken = createOpaqueToken();
    const expiresAt = new Date(now.getTime() + REFRESH_SESSION_DAYS * 24 * 60 * 60 * 1000);
    const user = await this.prisma.$transaction(async (tx) => {
      const consumed = await tx.otpChallenge.updateMany({
        where: { id: challenge.id, consumedAt: null, expiresAt: { gt: now }, attempts: { lt: this.config.get<number>('OTP_MAX_ATTEMPTS', 5) } },
        data: { consumedAt: now },
      });
      if (consumed.count !== 1) throw new UnauthorizedException({ code: 'OTP_INVALID_OR_EXPIRED', message: 'Code invalide ou expiré.' });

      const existing = await tx.user.findUnique({ where: { phone } });
      if (existing && ['SUSPENDED', 'CLOSED', 'RESTRICTED'].includes(existing.status)) {
        throw new UnauthorizedException({ code: 'ACCOUNT_UNAVAILABLE', message: 'Ce compte ne peut pas être utilisé.' });
      }
      const account = await tx.user.upsert({
        where: { phone },
        create: { phone, status: 'PENDING_VERIFICATION' },
        update: {},
      });
      await tx.refreshSession.create({ data: { userId: account.id, tokenHash: hashRefreshToken(refreshToken), expiresAt } });
      await tx.auditLog.create({
        data: { actorId: account.id, action: 'AUTH_PHONE_VERIFIED', resource: 'USER', resourceId: account.id },
      });
      return account;
    });

    return {
      accessToken: signAccessToken(user.id, this.config.getOrThrow<string>('ACCESS_TOKEN_SECRET')),
      refreshToken,
      expiresInSeconds: 900,
      user: {
        id: user.id,
        phone: user.phone,
        firstName: user.firstName,
        status: user.status,
        needsProfile: !user.firstName || !user.birthDate || !user.city,
      },
    };
  }

  async completeProfile(userId: string, input: {
    firstName: string;
    birthDate: string;
    city: string;
    termsAccepted: boolean;
    privacyAccepted: boolean;
  }, ipAddress?: string) {
    if (!input.termsAccepted || !input.privacyAccepted) {
      throw new BadRequestException({ code: 'CONSENT_REQUIRED', message: 'Les conditions et la politique de confidentialité doivent être acceptées.' });
    }
    const birthDate = new Date(input.birthDate);
    if (!isAdult(birthDate)) {
      throw new BadRequestException({ code: 'AGE_RESTRICTION', message: 'Blind Date Live est réservé aux personnes âgées de 18 ans et plus.' });
    }
    const firstName = input.firstName.trim();
    const city = input.city.trim();
    if (!firstName || !city) throw new BadRequestException('Le prénom et la ville sont obligatoires.');

    return this.prisma.$transaction(async (tx) => {
      const user = await tx.user.update({
        where: { id: userId },
        data: { firstName, birthDate, city, status: 'ACTIVE' },
        select: { id: true, phone: true, firstName: true, birthDate: true, city: true, role: true, status: true },
      });
      await tx.userConsent.createMany({
        data: [
          { userId, type: 'TERMS', version: '1.0', ipAddress },
          { userId, type: 'PRIVACY', version: '1.0', ipAddress },
        ],
      });
      await tx.auditLog.create({ data: { actorId: userId, action: 'PROFILE_COMPLETED', resource: 'USER', resourceId: userId } });
      return user;
    });
  }

  async refresh(rawToken: string | undefined) {
    if (!rawToken) throw new UnauthorizedException({ code: 'REFRESH_REQUIRED', message: 'Session de renouvellement absente.' });
    const tokenHash = hashRefreshToken(rawToken);
    const now = new Date();
    const session = await this.prisma.refreshSession.findUnique({ where: { tokenHash }, include: { user: true } });
    if (!session || session.revokedAt || session.expiresAt <= now || ['SUSPENDED', 'CLOSED', 'RESTRICTED'].includes(session.user.status)) {
      throw new UnauthorizedException({ code: 'REFRESH_INVALID', message: 'Session invalide ou expirée.' });
    }

    const nextToken = createOpaqueToken();
    await this.prisma.$transaction(async (tx) => {
      const rotated = await tx.refreshSession.updateMany({
        where: { id: session.id, revokedAt: null, expiresAt: { gt: now } },
        data: { revokedAt: now },
      });
      if (rotated.count !== 1) throw new UnauthorizedException({ code: 'REFRESH_INVALID', message: 'Session invalide ou déjà renouvelée.' });
      await tx.refreshSession.create({
        data: { userId: session.userId, tokenHash: hashRefreshToken(nextToken), expiresAt: new Date(now.getTime() + REFRESH_SESSION_DAYS * 24 * 60 * 60 * 1000) },
      });
    });
    return {
      accessToken: signAccessToken(session.userId, this.config.getOrThrow<string>('ACCESS_TOKEN_SECRET')),
      refreshToken: nextToken,
      expiresInSeconds: 900,
    };
  }

  async logout(rawToken: string | undefined) {
    if (rawToken) {
      await this.prisma.refreshSession.updateMany({
        where: { tokenHash: hashRefreshToken(rawToken), revokedAt: null },
        data: { revokedAt: new Date() },
      });
    }
    return { success: true };
  }
}
