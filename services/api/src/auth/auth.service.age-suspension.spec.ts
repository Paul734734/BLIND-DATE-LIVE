import { ForbiddenException, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import { OtpService } from './otp/otp.service';
import { AuthService } from './auth.service';

function build() {
  const prisma = {
    registrationTicket: {
      findUnique: jest.fn(),
      updateMany: jest.fn().mockResolvedValue({ count: 1 }),
    },
    session: {
      findUnique: jest.fn(),
      updateMany: jest.fn().mockResolvedValue({ count: 3 }),
    },
    auditLog: { create: jest.fn().mockResolvedValue({}) },
    user: { create: jest.fn(), update: jest.fn().mockResolvedValue({}), findUnique: jest.fn() },
    $transaction: jest.fn(),
  };
  prisma.$transaction.mockImplementation(async (callback: (tx: unknown) => unknown) => callback(prisma));

  const config = { get: jest.fn((_key: string, fallback?: unknown) => fallback ?? 'test-secret') };
  const service = new AuthService(
    prisma as unknown as PrismaService,
    config as unknown as ConfigService,
    { signAsync: jest.fn() } as unknown as JwtService,
    {} as unknown as OtpService,
  );
  return { service, prisma };
}

function yearsAgo(years: number): string {
  const date = new Date();
  date.setUTCFullYear(date.getUTCFullYear() - years);
  return date.toISOString().slice(0, 10);
}

const baseInput = {
  registrationToken: 'token',
  firstName: 'Awa',
  city: 'Douala',
  termsAccepted: true,
  privacyAccepted: true,
};

describe('AuthService — borne haute d’âge (E22)', () => {
  it('refuse une personne de 35 ans, consomme le ticket et journalise', async () => {
    const { service, prisma } = build();
    prisma.registrationTicket.findUnique.mockResolvedValue({
      id: 'ticket-1',
      phone: '+237600000000',
      consumedAt: null,
      expiresAt: new Date(Date.now() + 60_000),
    });

    await expect(
      service.register({ ...baseInput, birthDate: yearsAgo(35) }, {}),
    ).rejects.toBeInstanceOf(ForbiddenException);

    expect(prisma.user.create).not.toHaveBeenCalled();
    expect(prisma.registrationTicket.updateMany).toHaveBeenCalledTimes(1);
    expect(prisma.auditLog.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          action: 'REGISTRATION_BLOCKED_OVERAGE',
          metadata: { reason: 'OVER_30' },
        }),
      }),
    );
  });
});

describe('AuthService — révocation des sessions (E25)', () => {
  it('revokeAllSessions révoque toutes les sessions actives de l’utilisateur', async () => {
    const { service, prisma } = build();

    await expect(service.revokeAllSessions('user-1')).resolves.toBe(3);

    expect(prisma.session.updateMany).toHaveBeenCalledWith({
      where: { userId: 'user-1', revokedAt: null },
      data: { revokedAt: expect.any(Date) },
    });
  });

  it('refresh d’un compte non ACTIVE révoque toutes les sessions, pas seulement la famille', async () => {
    const { service, prisma } = build();
    prisma.session.findUnique.mockResolvedValue({
      id: 'session-1',
      userId: 'user-1',
      familyId: 'family-1',
      revokedAt: null,
      expiresAt: new Date(Date.now() + 60_000),
      user: { id: 'user-1', status: 'SUSPENDED' },
    });

    await expect(service.refresh('refresh-token', {})).rejects.toBeInstanceOf(UnauthorizedException);

    expect(prisma.session.updateMany).toHaveBeenCalledWith({
      where: { userId: 'user-1', revokedAt: null },
      data: { revokedAt: expect.any(Date) },
    });
  });
});

describe('AuthService — suspendAccount (E25)', () => {
  it('suspend, révoque toutes les sessions et journalise dans une seule transaction', async () => {
    const { service, prisma } = build();
    prisma.user.findUnique.mockResolvedValue({ id: 'user-1', status: 'ACTIVE' });

    const result = await service.suspendAccount(
      { userId: 'user-1', actorId: 'admin-1', reason: 'signalements répétés' },
      { ipAddress: '10.0.0.1' },
    );

    expect(prisma.$transaction).toHaveBeenCalledTimes(1);
    expect(prisma.user.update).toHaveBeenCalledWith({
      where: { id: 'user-1' },
      data: { status: 'SUSPENDED' },
    });
    expect(prisma.session.updateMany).toHaveBeenCalledWith({
      where: { userId: 'user-1', revokedAt: null },
      data: { revokedAt: expect.any(Date) },
    });
    expect(prisma.auditLog.create).toHaveBeenCalledWith({
      data: {
        actorId: 'admin-1',
        action: 'USER_SUSPENDED',
        resource: 'user',
        resourceId: 'user-1',
        ipAddress: '10.0.0.1',
        metadata: { previousStatus: 'ACTIVE', revokedSessions: 3, reason: 'signalements répétés' },
      },
    });
    expect(result).toEqual({ userId: 'user-1', status: 'SUSPENDED', changed: true, revokedSessions: 3 });
  });

  it('est idempotent : compte déjà suspendu, sessions révoquées sans second audit', async () => {
    const { service, prisma } = build();
    prisma.user.findUnique.mockResolvedValue({ id: 'user-1', status: 'SUSPENDED' });

    const result = await service.suspendAccount({ userId: 'user-1', actorId: 'admin-1' });

    expect(prisma.user.update).not.toHaveBeenCalled();
    expect(prisma.auditLog.create).not.toHaveBeenCalled();
    expect(prisma.session.updateMany).toHaveBeenCalledTimes(1);
    expect(result.changed).toBe(false);
  });

  it('refuse un compte inconnu sans rien modifier', async () => {
    const { service, prisma } = build();
    prisma.user.findUnique.mockResolvedValue(null);

    await expect(
      service.suspendAccount({ userId: 'absent', actorId: 'admin-1' }),
    ).rejects.toBeInstanceOf(NotFoundException);

    expect(prisma.user.update).not.toHaveBeenCalled();
    expect(prisma.session.updateMany).not.toHaveBeenCalled();
  });
});
