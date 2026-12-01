import {
  HttpException,
  HttpStatus,
  Inject,
  Injectable,
  ServiceUnavailableException,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../../prisma/prisma.service';
import { OTP_PROVIDER } from '../auth.constants';
import { OtpProvider } from '../interfaces/otp-provider.interface';
import { createToken, hashToken, safeHashEquals } from '../utils/crypto.util';
import { normalizePhone } from '../utils/phone.util';

export type OtpVerificationResult =
  | { registrationRequired: true; registrationToken: string; phone: string }
  | { registrationRequired: false; authenticated: false; accountStatus: string }
  | {
      registrationRequired: false;
      authenticated: true;
      user: {
        id: string;
        phone: string;
        firstName: string | null;
        role: import('@prisma/client').UserRole;
        status: import('@prisma/client').AccountStatus;
      };
    };

@Injectable()
export class OtpService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly config: ConfigService,
    @Inject(OTP_PROVIDER) private readonly provider: OtpProvider,
  ) {}

  async request(phoneInput: string, requestedIp?: string) {
    const phone = normalizePhone(phoneInput);
    const now = new Date();
    const dayStart = new Date(now);
    dayStart.setUTCHours(0, 0, 0, 0);
    const dailyLimit = this.config.get<number>('OTP_DAILY_LIMIT', 5);
    const [sentToday, latestChallenge] = await Promise.all([
      this.prisma.otpChallenge.count({
        where: { phone, createdAt: { gte: dayStart } },
      }),
      this.prisma.otpChallenge.findFirst({
        where: { phone },
        orderBy: { createdAt: 'desc' },
      }),
    ]);

    if (sentToday >= dailyLimit) {
      throw new HttpException('Limite quotidienne de demandes atteinte. Réessayez demain.', HttpStatus.TOO_MANY_REQUESTS);
    }
    if (latestChallenge && latestChallenge.resendAfter > now) {
      throw new HttpException('Veuillez patienter avant de demander un nouveau code.', HttpStatus.TOO_MANY_REQUESTS);
    }

    const code = this.config.get<string>('OTP_DEV_CODE', '123456');
    const secret = this.config.get<string>('OTP_HASH_SECRET')!;
    const ttl = this.config.get<number>('OTP_TTL_SECONDS', 300);
    const maxAttempts = this.config.get<number>('OTP_MAX_ATTEMPTS', 5);
    const cooldown = this.config.get<number>('OTP_RESEND_COOLDOWN_SECONDS', 60);
    const expiresAt = new Date(now.getTime() + ttl * 1000);
    const resendAfter = new Date(now.getTime() + cooldown * 1000);
    const codeHash = hashToken(code, secret);

    const challenge = await this.prisma.$transaction(async (tx) => {
      await tx.otpChallenge.updateMany({
        where: { phone, consumedAt: null },
        data: { consumedAt: now },
      });
      return tx.otpChallenge.create({
        data: { phone, codeHash, expiresAt, maxAttempts, resendAfter, requestedIp },
      });
    });

    try {
      await this.provider.send({ phone, code, expiresAt });
    } catch {
      await this.prisma.otpChallenge.update({
        where: { id: challenge.id },
        data: { consumedAt: new Date() },
      });
      throw new ServiceUnavailableException('Le service de vérification est temporairement indisponible.');
    }

    return {
      message: 'Si ce numéro peut être utilisé, un code de vérification vient d’être envoyé.',
      expiresIn: ttl,
      resendAfter: cooldown,
    };
  }

  async verify(phoneInput: string, code: string, requestedIp?: string): Promise<OtpVerificationResult> {
    const phone = normalizePhone(phoneInput);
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

    if (!challenge) {
      throw new UnauthorizedException('Code invalide ou expiré.');
    }

    const secret = this.config.get<string>('OTP_HASH_SECRET')!;
    const expectedHash = hashToken(code, secret);
    if (!safeHashEquals(challenge.codeHash, expectedHash)) {
      const nextAttempts = challenge.attempts + 1;
      await this.prisma.otpChallenge.updateMany({
        where: { id: challenge.id, consumedAt: null, attempts: challenge.attempts },
        data: {
          attempts: { increment: 1 },
          ...(nextAttempts >= challenge.maxAttempts ? { consumedAt: now } : {}),
        },
      });
      throw new UnauthorizedException('Code invalide ou expiré.');
    }

    const claimed = await this.prisma.otpChallenge.updateMany({
      where: {
        id: challenge.id,
        consumedAt: null,
        attempts: challenge.attempts,
        expiresAt: { gt: now },
      },
      data: { consumedAt: now, verifiedAt: now },
    });
    if (claimed.count !== 1) {
      throw new UnauthorizedException('Code invalide ou déjà utilisé.');
    }

    const phoneReference = hashToken(phone, secret);
    await this.prisma.auditLog.create({
      data: {
        action: 'OTP_VERIFIED',
        resource: 'auth',
        resourceId: phoneReference,
        ipAddress: requestedIp,
      },
    });

    const user = await this.prisma.user.findUnique({
      where: { phone },
      select: { id: true, phone: true, firstName: true, role: true, status: true },
    });

    if (user) {
      if (user.status !== 'ACTIVE') {
        return { registrationRequired: false, authenticated: false, accountStatus: user.status };
      }
      return { registrationRequired: false, authenticated: true, user };
    }

    const registrationToken = createToken(32);
    const registrationTtl = this.config.get<number>('REGISTRATION_TICKET_TTL_SECONDS', 600);
    await this.prisma.registrationTicket.create({
      data: {
        phone,
        tokenHash: hashToken(registrationToken, secret),
        expiresAt: new Date(now.getTime() + registrationTtl * 1000),
      },
    });

    return { registrationRequired: true, registrationToken, phone };
  }
}
