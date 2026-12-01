import {
  ConflictException,
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { AccountStatus, User, UserRole } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { OtpService } from './otp/otp.service';
import { createId, createToken, hashToken } from './utils/crypto.util';
import { isAdult } from './utils/age.util';

type SessionContext = {
  userAgent?: string;
  ipAddress?: string;
};

type AuthResult = {
  accessToken: string;
  refreshToken: string;
  refreshExpiresAt: Date;
  user: {
    id: string;
    phone: string;
    firstName: string | null;
    role: UserRole;
    status: AccountStatus;
  };
  sessionId: string;
};

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly config: ConfigService,
    private readonly jwt: JwtService,
    private readonly otp: OtpService,
  ) {}

  requestOtp(phone: string, ipAddress?: string) {
    return this.otp.request(phone, ipAddress);
  }

  async verifyOtp(phone: string, code: string, context: SessionContext) {
    const result = await this.otp.verify(phone, code, context.ipAddress);
    if (result.registrationRequired || !result.authenticated) {
      return result;
    }

    const session = await this.createSession(result.user.id, result.user, context);
    return {
      registrationRequired: false,
      authenticated: true,
      ...session,
    };
  }

  async register(
    input: {
      registrationToken: string;
      firstName: string;
      birthDate: string;
      city: string;
      termsAccepted: boolean;
      privacyAccepted: boolean;
    },
    context: SessionContext,
  ) {
    const otpSecret = this.config.get<string>('OTP_HASH_SECRET')!;
    const tokenHash = hashToken(input.registrationToken, otpSecret);
    const ticket = await this.prisma.registrationTicket.findUnique({
      where: { tokenHash },
    });
    const now = new Date();

    if (!ticket || ticket.consumedAt || ticket.expiresAt <= now) {
      throw new UnauthorizedException('La vérification du numéro a expiré. Recommencez.');
    }

    if (!isAdult(input.birthDate, now)) {
      await this.prisma.$transaction(async (tx) => {
        await tx.registrationTicket.updateMany({
          where: { id: ticket.id, consumedAt: null },
          data: { consumedAt: now },
        });
        await tx.auditLog.create({
          data: {
            action: 'REGISTRATION_BLOCKED_UNDERAGE',
            resource: 'registration',
            resourceId: hashToken(ticket.phone, otpSecret),
            ipAddress: context.ipAddress,
            metadata: { reason: 'UNDER_18_OR_INVALID_BIRTH_DATE' },
          },
        });
      });
      throw new ForbiddenException('Blind Date Live est réservé aux personnes âgées de 18 ans ou plus.');
    }

    if (!input.termsAccepted || !input.privacyAccepted) {
      throw new ForbiddenException('Vous devez accepter les conditions et la politique de confidentialité.');
    }

    let user: User;
    try {
      user = await this.prisma.$transaction(async (tx) => {
        const claimed = await tx.registrationTicket.updateMany({
          where: { id: ticket.id, consumedAt: null, expiresAt: { gt: now } },
          data: { consumedAt: now },
        });
        if (claimed.count !== 1) {
          throw new UnauthorizedException('Le lien de vérification a déjà été utilisé.');
        }

        const pendingUser = await tx.user.create({
          data: {
            phone: ticket.phone,
            firstName: input.firstName.trim(),
            birthDate: new Date(`${input.birthDate}T00:00:00.000Z`),
            city: input.city.trim(),
            termsAcceptedAt: now,
            privacyAcceptedAt: now,
            adultConfirmedAt: now,
            status: 'PENDING_VERIFICATION',
          },
        });

        const activeUser = await tx.user.update({
          where: { id: pendingUser.id },
          data: { status: 'ACTIVE' },
        });

        await tx.auditLog.create({
          data: {
            actorId: activeUser.id,
            action: 'USER_REGISTERED',
            resource: 'user',
            resourceId: activeUser.id,
            ipAddress: context.ipAddress,
            metadata: { ageVerified: true, termsAccepted: true, privacyAccepted: true },
          },
        });

        return activeUser;
      });
    } catch (error) {
      if (typeof error === 'object' && error !== null && 'code' in error && error.code === 'P2002') {
        throw new ConflictException('Un compte existe déjà pour ce numéro.');
      }
      throw error;
    }

    return this.createSession(user.id, user, context);
  }

  async refresh(refreshToken: string, context: SessionContext): Promise<AuthResult> {
    const secret = this.config.get<string>('JWT_REFRESH_SECRET')!;
    const refreshTokenHash = hashToken(refreshToken, secret);
    const current = await this.prisma.session.findUnique({
      where: { refreshTokenHash },
      include: { user: true },
    });
    const now = new Date();

    if (!current) {
      throw new UnauthorizedException('Session invalide. Veuillez vous reconnecter.');
    }

    if (current.revokedAt) {
      await this.prisma.session.updateMany({
        where: { familyId: current.familyId, revokedAt: null },
        data: { revokedAt: now },
      });
      throw new UnauthorizedException('Réutilisation d’un ancien jeton détectée. Toutes les sessions de cette famille ont été révoquées.');
    }

    if (current.expiresAt <= now || current.user.status !== 'ACTIVE') {
      await this.prisma.session.updateMany({
        where: { familyId: current.familyId, revokedAt: null },
        data: { revokedAt: now },
      });
      throw new UnauthorizedException('Session expirée ou compte indisponible.');
    }

    const nextRefreshToken = createToken(48);
    const nextSessionId = createId();
    const refreshTtl = this.config.get<number>('REFRESH_TOKEN_TTL_SECONDS', 2_592_000);
    const refreshExpiresAt = new Date(now.getTime() + refreshTtl * 1000);

    await this.prisma.$transaction(async (tx) => {
      const rotated = await tx.session.updateMany({
        where: { id: current.id, revokedAt: null, expiresAt: { gt: now } },
        data: { revokedAt: now, replacedBySessionId: nextSessionId },
      });
      if (rotated.count !== 1) {
        throw new UnauthorizedException('La session a déjà été renouvelée.');
      }
      await tx.session.create({
        data: {
          id: nextSessionId,
          userId: current.userId,
          familyId: current.familyId,
          refreshTokenHash: hashToken(nextRefreshToken, secret),
          expiresAt: refreshExpiresAt,
          userAgent: context.userAgent,
          ipAddress: context.ipAddress,
        },
      });
    });

    const accessToken = await this.signAccessToken(current.user, nextSessionId);
    return {
      accessToken,
      refreshToken: nextRefreshToken,
      refreshExpiresAt,
      sessionId: nextSessionId,
      user: this.toPublicUser(current.user),
    };
  }

  async logout(userId: string, sessionId: string): Promise<void> {
    await this.prisma.session.updateMany({
      where: { id: sessionId, userId, revokedAt: null },
      data: { revokedAt: new Date() },
    });
  }

  async getMe(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        phone: true,
        firstName: true,
        birthDate: true,
        city: true,
        role: true,
        status: true,
        createdAt: true,
      },
    });
    if (!user) {
      throw new UnauthorizedException();
    }
    return user;
  }

  async listSessions(userId: string, currentSessionId: string) {
    const sessions = await this.prisma.session.findMany({
      where: { userId, revokedAt: null, expiresAt: { gt: new Date() } },
      orderBy: { createdAt: 'desc' },
      select: { id: true, createdAt: true, expiresAt: true, userAgent: true, ipAddress: true },
    });
    return sessions.map((session) => ({
      ...session,
      current: session.id === currentSessionId,
    }));
  }

  async revokeSession(userId: string, sessionId: string): Promise<void> {
    const result = await this.prisma.session.updateMany({
      where: { id: sessionId, userId, revokedAt: null },
      data: { revokedAt: new Date() },
    });
    if (result.count !== 1) {
      throw new ForbiddenException('Cette session ne vous appartient pas ou est déjà révoquée.');
    }
  }

  private async createSession(
    userId: string,
    user: Pick<User, 'id' | 'phone' | 'firstName' | 'role' | 'status'>,
    context: SessionContext,
  ): Promise<AuthResult> {
    const refreshToken = createToken(48);
    const sessionId = createId();
    const familyId = createId();
    const now = new Date();
    const refreshTtl = this.config.get<number>('REFRESH_TOKEN_TTL_SECONDS', 2_592_000);
    const refreshExpiresAt = new Date(now.getTime() + refreshTtl * 1000);

    await this.prisma.session.create({
      data: {
        id: sessionId,
        userId,
        familyId,
        refreshTokenHash: hashToken(refreshToken, this.config.get<string>('JWT_REFRESH_SECRET')!),
        expiresAt: refreshExpiresAt,
        userAgent: context.userAgent,
        ipAddress: context.ipAddress,
      },
    });

    const accessToken = await this.signAccessToken(user, sessionId);
    return {
      accessToken,
      refreshToken,
      refreshExpiresAt,
      sessionId,
      user: this.toPublicUser(user),
    };
  }

  private signAccessToken(user: Pick<User, 'id' | 'role'>, sessionId: string) {
    return this.jwt.signAsync({
      sub: user.id,
      sid: sessionId,
      role: user.role,
    });
  }

  private toPublicUser(user: Pick<User, 'id' | 'phone' | 'firstName' | 'role' | 'status'>) {
    return {
      id: user.id,
      phone: user.phone,
      firstName: user.firstName,
      role: user.role,
      status: user.status,
    };
  }
}
