import { TooManyRequestsException, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { hashOtp } from './auth.utils';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  const values: Record<string, unknown> = { OTP_RESEND_SECONDS: 60, OTP_MAX_ATTEMPTS: 5, OTP_TTL_SECONDS: 300 };
  const config = {
    get: jest.fn((key: string, fallback?: unknown) => values[key] ?? fallback),
    getOrThrow: jest.fn((key: string) => ({ OTP_HMAC_SECRET: 'test-otp-secret', ACCESS_TOKEN_SECRET: 'test-access-secret' }[key])),
  } as unknown as ConfigService;
  const sms = { sendOtp: jest.fn().mockResolvedValue(undefined) };
  const prisma = {
    otpChallenge: { findMany: jest.fn(), create: jest.fn(), findFirst: jest.fn(), update: jest.fn(), delete: jest.fn() },
    user: { findUnique: jest.fn(), upsert: jest.fn() },
    refreshSession: { create: jest.fn() },
    auditLog: { create: jest.fn() },
    $transaction: jest.fn(),
  };
  let service: AuthService;

  beforeEach(() => {
    jest.clearAllMocks();
    service = new AuthService(prisma as never, config, sms as never);
  });

  it('refuses rapid repeated OTP requests', async () => {
    prisma.otpChallenge.findMany.mockResolvedValue([{ createdAt: new Date() }]);
    await expect(service.requestOtp('+237699001122')).rejects.toBeInstanceOf(TooManyRequestsException);
    expect(prisma.otpChallenge.create).not.toHaveBeenCalled();
  });

  it('stores only a keyed OTP hash and does not return the code', async () => {
    prisma.otpChallenge.findMany.mockResolvedValue([]);
    prisma.otpChallenge.create.mockResolvedValue({ id: 'challenge-1' });
    const result = await service.requestOtp('+237699001122');
    const saved = prisma.otpChallenge.create.mock.calls[0][0].data;
    const sentCode = sms.sendOtp.mock.calls[0][1];
    expect(saved.codeHash).toBe(hashOtp('+237699001122', sentCode, 'test-otp-secret'));
    expect(result).not.toHaveProperty('code');
    expect(sentCode).toMatch(/^[0-9]{6}$/);
  });

  it('does not reveal a missing or expired OTP challenge', async () => {
    prisma.otpChallenge.findFirst.mockResolvedValue(null);
    await expect(service.verifyOtp('+237699001122', '123456')).rejects.toBeInstanceOf(UnauthorizedException);
  });

  it('increments the attempt counter for an incorrect OTP', async () => {
    prisma.otpChallenge.findFirst.mockResolvedValue({
      id: 'challenge-1',
      codeHash: hashOtp('+237699001122', '654321', 'test-otp-secret'),
    });
    await expect(service.verifyOtp('+237699001122', '123456')).rejects.toBeInstanceOf(UnauthorizedException);
    expect(prisma.otpChallenge.update).toHaveBeenCalledWith({
      where: { id: 'challenge-1' },
      data: { attempts: { increment: 1 } },
    });
  });
});
