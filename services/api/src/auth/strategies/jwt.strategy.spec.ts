import { UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../../prisma/prisma.service';
import { JwtStrategy } from './jwt.strategy';

function build(session: unknown) {
  const prisma = { session: { findFirst: jest.fn().mockResolvedValue(session) } };
  const config = { getOrThrow: jest.fn().mockReturnValue('access-secret') };
  const strategy = new JwtStrategy(
    config as unknown as ConfigService,
    prisma as unknown as PrismaService,
  );
  return { strategy, prisma };
}

const payload = { sub: 'user-1', sid: 'session-1', role: 'MEMBER' };

describe('JwtStrategy — access token après révocation (E25)', () => {
  it('contrôle la session contre revokedAt et expiresAt', async () => {
    const { strategy, prisma } = build(null);

    await expect(strategy.validate(payload)).rejects.toBeInstanceOf(UnauthorizedException);

    expect(prisma.session.findFirst).toHaveBeenCalledWith({
      where: {
        id: 'session-1',
        userId: 'user-1',
        revokedAt: null,
        expiresAt: { gt: expect.any(Date) },
      },
      include: { user: true },
    });
  });

  it('refuse un compte suspendu même si la session existe encore', async () => {
    const { strategy } = build({ id: 'session-1', user: { id: 'user-1', status: 'SUSPENDED' } });

    await expect(strategy.validate(payload)).rejects.toBeInstanceOf(UnauthorizedException);
  });

  it('accepte une session active d’un compte ACTIVE', async () => {
    const { strategy } = build({
      id: 'session-1',
      user: { id: 'user-1', phone: '+237600000000', firstName: 'Awa', role: 'MEMBER', status: 'ACTIVE' },
    });

    await expect(strategy.validate(payload)).resolves.toEqual({
      id: 'user-1',
      phone: '+237600000000',
      firstName: 'Awa',
      role: 'MEMBER',
      status: 'ACTIVE',
      sessionId: 'session-1',
    });
  });
});
