import { validateEnvironment } from './environment';

describe('validateEnvironment', () => {
  it('requires a database URL', () => {
    expect(() => validateEnvironment({})).toThrow('DATABASE_URL est obligatoire.');
  });

  it('normalizes valid environment values', () => {
    expect(validateEnvironment({
      DATABASE_URL: 'postgresql://localhost/bdl',
      PORT: '3100',
      NODE_ENV: 'test',
    })).toEqual({
      DATABASE_URL: 'postgresql://localhost/bdl',
      PORT: 3100,
      NODE_ENV: 'test',
      REDIS_URL: undefined,
      CORS_ORIGINS: undefined,
    });
  });

  it('rejects invalid ports', () => {
    expect(() => validateEnvironment({
      DATABASE_URL: 'postgresql://localhost/bdl',
      PORT: '70000',
    })).toThrow('PORT doit être un entier compris entre 1 et 65535.');
  });
});
