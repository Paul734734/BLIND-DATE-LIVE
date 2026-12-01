import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../../../prisma/prisma.service';
import { OtpProvider } from '../interfaces/otp-provider.interface';
import { hashToken } from '../utils/crypto.util';
import { OtpService } from './otp.service';

describe('OtpService', () => {
  const secret = 'otp-hash-secret-that-is-long-enough-123';
  const configValues: Record<string, string | number> = {
    OTP_HASH_SECRET: secret,
    OTP_DEV_CODE: '123456',
    OTP_TTL_SECONDS: 300,
    OTP_MAX_ATTEMPTS: 5,
    OTP_RESEND_COOLDOWN_SECONDS: 60,
    OTP_DAILY_LIMIT: 5,
    REGISTRATION_TICKET_TTL_SECONDS: 600,
  };
  const config = {
    get: jest.fn((key: string, fallback?: unknown) => configValues[key] ?? fallback),
  } as unknown as ConfigService;
  const provider: OtpProvider = { send: jest.fn().mockResolvedValue(undefined) };
  const tx = {
    otpChallenge: {
      updateMany: jest.fn().mockResolvedValue({ count: 0 }),
      create: jest.fn().mockResolvedValue({ id: 'challenge-id' }),
    },
  };
  const prisma = {
    otpChallenge: {
      count: jest.fn().mockResolvedValue(0),
      findFirst: jest.fn(),
      updateMany: jest.fn().mockResolvedValue({ count: 1 }),
    },
    user: { findUnique: jest.fn().mockResolvedValue(null) },
    registrationTicket: { create: jest.fn().mockResolvedValue({ id: 'ticket-id' }) },
    auditLog: { create: jest.fn().mockResolvedValue({ id: 'audit-id' }) },
    $transaction: jest.fn(async (callback: (client: typeof tx) => unknown) => callback(tx)),
  } as unknown as PrismaService;

  let service: OtpService;

  beforeEach(() => {
    jest.clearAllMocks();
    service = new OtpService(prisma, config, provider);
  });

  it('stores only an HMAC hash and sends through the configured provider adapter', async () => {
    await service.request('+237699999999', '127.0.0.1');

    const createCall = tx.otpChallenge.create.mock.calls[0][0];
    expect(createCall.data.codeHash).toBe(hashToken('123456', secret));
    expect(createCall.data.codeHash).not.toBe('123456');
    expect(provider.send).toHaveBeenCalledWith(
      expect.objectContaining({ phone: '+237699999999', code: '123456' }),
    );
  });

  it('creates a short-lived registration ticket after successful phone verification', async () => {
    prisma.otpChallenge.findFirst = jest.fn().mockResolvedValue({
      id: 'challenge-id',
      phone: '+237699999999',
      codeHash: hashToken('123456', secret),
      attempts: 0,
      maxAttempts: 5,
      expiresAt: new Date(Date.now() + 60_000),
      consumedAt: null,
    });

    const result = await service.verify('+237699999999', '123456');

    expect(result).toMatchObject({
      registrationRequired: true,
      phone: '+237699999999',
    });
    expect(prisma.registrationTicket.create).toHaveBeenCalledTimes(1);
  });
});
