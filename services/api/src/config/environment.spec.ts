import { validateEnvironment } from './environment';

describe('validateEnvironment', () => {
  it('requires a database URL', () => {
    expect(() => validateEnvironment({})).toThrow('DATABASE_URL est obligatoire.');
  });

  it('normalizes valid environment values', () => {
    expect(validateEnvironment({ DATABASE_URL: 'postgresql://localhost/bdl', PORT: '3100', NODE_ENV: 'test' })).toEqual({
      DATABASE_URL: 'postgresql://localhost/bdl',
      PORT: 3100,
      NODE_ENV: 'test',
      REDIS_URL: undefined,
      CORS_ORIGINS: undefined,
      OTP_HMAC_SECRET: 'local-only-otp-secret-change-before-production',
      ACCESS_TOKEN_SECRET: 'local-only-access-secret-change-before-production',
      OTP_DELIVERY_MODE: 'console',
      OTP_TTL_SECONDS: 300,
      OTP_RESEND_SECONDS: 60,
      OTP_MAX_ATTEMPTS: 5,
    });
  });

  it('rejects invalid ports', () => {
    expect(() => validateEnvironment({ DATABASE_URL: 'postgresql://localhost/bdl', PORT: '70000' }))
      .toThrow('PORT doit être un entier compris entre 1 et 65535.');
  });

  it('rejects weak production secrets and console delivery', () => {
    expect(() => validateEnvironment({ DATABASE_URL: 'postgresql://localhost/bdl', NODE_ENV: 'production' }))
      .toThrow('OTP_HMAC_SECRET et ACCESS_TOKEN_SECRET');
    expect(() => validateEnvironment({
      DATABASE_URL: 'postgresql://localhost/bdl',
      NODE_ENV: 'production',
      OTP_HMAC_SECRET: 'a'.repeat(64),
      ACCESS_TOKEN_SECRET: 'b'.repeat(64),
      OTP_DELIVERY_MODE: 'console',
    })).toThrow('interdit en production');
  });
});
