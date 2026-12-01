import { validateEnvironment } from './environment';

const validSecrets = {
  JWT_ACCESS_SECRET: 'a'.repeat(32),
  JWT_REFRESH_SECRET: 'b'.repeat(32),
  OTP_HASH_SECRET: 'c'.repeat(32),
};

describe('validateEnvironment', () => {
  it('requires a database URL', () => {
    expect(() => validateEnvironment(validSecrets)).toThrow('DATABASE_URL est obligatoire.');
  });

  it('normalizes valid environment values', () => {
    expect(
      validateEnvironment({
        ...validSecrets,
        DATABASE_URL: 'postgresql://localhost/bdl',
        PORT: '3100',
        NODE_ENV: 'test',
      }),
    ).toMatchObject({
      DATABASE_URL: 'postgresql://localhost/bdl',
      PORT: 3100,
      NODE_ENV: 'test',
      OTP_PROVIDER: 'development',
      OTP_TTL_SECONDS: 300,
    });
  });

  it('rejects invalid ports', () => {
    expect(() =>
      validateEnvironment({
        ...validSecrets,
        DATABASE_URL: 'postgresql://localhost/bdl',
        PORT: '70000',
      }),
    ).toThrow('PORT doit être compris entre 1 et 65535.');
  });

  it('rejects weak secrets', () => {
    expect(() =>
      validateEnvironment({
        DATABASE_URL: 'postgresql://localhost/bdl',
        JWT_ACCESS_SECRET: 'short',
      }),
    ).toThrow('JWT_ACCESS_SECRET doit contenir au moins 32 caractères.');
  });

  it('refuses production until a real SMS provider is configured', () => {
    expect(() =>
      validateEnvironment({
        ...validSecrets,
        DATABASE_URL: 'postgresql://localhost/bdl',
        NODE_ENV: 'production',
      }),
    ).toThrow('Aucun fournisseur OTP de production');
  });
});
