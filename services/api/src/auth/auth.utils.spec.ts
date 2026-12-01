import { BadRequestException } from '@nestjs/common';
import { hashOtp, isAdult, normalizePhone, secureEquals, signAccessToken, verifyAccessToken } from './auth.utils';

describe('auth utilities', () => {
  it('normalizes an international phone number', () => {
    expect(normalizePhone('+237 699 00 11 22')).toBe('+237699001122');
  });

  it('rejects local phone numbers without a country prefix', () => {
    expect(() => normalizePhone('699001122')).toThrow(BadRequestException);
  });

  it('accepts adults and rejects minors', () => {
    const now = new Date('2026-12-01T12:00:00.000Z');
    expect(isAdult(new Date('2000-01-01T00:00:00.000Z'), now)).toBe(true);
    expect(isAdult(new Date('2010-01-01T00:00:00.000Z'), now)).toBe(false);
  });

  it('uses a keyed hash and constant-time equality for OTP verification', () => {
    const digest = hashOtp('+237699001122', '123456', 'test-secret');
    expect(secureEquals(digest, hashOtp('+237699001122', '123456', 'test-secret'))).toBe(true);
    expect(secureEquals(digest, hashOtp('+237699001122', '654321', 'test-secret'))).toBe(false);
  });

  it('signs and verifies short-lived access tokens', () => {
    const now = Date.parse('2026-12-01T12:00:00.000Z');
    const token = signAccessToken('user-123', 'test-secret', now);
    expect(verifyAccessToken(token, 'test-secret', now)).toEqual({ sub: 'user-123' });
    expect(verifyAccessToken(token, 'wrong-secret', now)).toBeNull();
    expect(verifyAccessToken(token, 'test-secret', now + 16 * 60 * 1000)).toBeNull();
  });
});
