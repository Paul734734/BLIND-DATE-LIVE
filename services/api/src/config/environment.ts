export interface Environment {
  NODE_ENV: string;
  PORT: number;
  DATABASE_URL: string;
  REDIS_URL?: string;
  CORS_ORIGINS?: string;
  JWT_ACCESS_SECRET: string;
  JWT_REFRESH_SECRET: string;
  OTP_HASH_SECRET: string;
  OTP_PROVIDER: string;
  OTP_DEV_CODE: string;
  OTP_TTL_SECONDS: number;
  OTP_MAX_ATTEMPTS: number;
  OTP_RESEND_COOLDOWN_SECONDS: number;
  OTP_DAILY_LIMIT: number;
  REGISTRATION_TICKET_TTL_SECONDS: number;
  ACCESS_TOKEN_TTL_SECONDS: number;
  REFRESH_TOKEN_TTL_SECONDS: number;
  COOKIE_DOMAIN?: string;
}

const TEST_SECRETS: Record<string, string> = {
  JWT_ACCESS_SECRET: 'test-only-access-secret-0123456789abcdef',
  JWT_REFRESH_SECRET: 'test-only-refresh-secret-0123456789abcdef',
  OTP_HASH_SECRET: 'test-only-otp-hash-secret-0123456789abcdef',
};

function requiredSecret(
  values: Record<string, unknown>,
  name: string,
  nodeEnv: string,
): string {
  const value = values[name];
  if (
    nodeEnv === 'test' &&
    (value === undefined || value === null || value === '')
  ) {
    return TEST_SECRETS[name];
  }
  if (typeof value !== 'string' || value.length < 32) {
    throw new Error(`${name} doit contenir au moins 32 caractères.`);
  }
  return value;
}

function positiveInteger(
  values: Record<string, unknown>,
  name: string,
  fallback: number,
): number {
  const value = Number(values[name] ?? fallback);
  if (!Number.isInteger(value) || value < 1) {
    throw new Error(`${name} doit être un entier positif.`);
  }
  return value;
}

export function validateEnvironment(values: Record<string, unknown>): Environment {
  const databaseUrl = values.DATABASE_URL;
  if (typeof databaseUrl !== 'string' || databaseUrl.length === 0) {
    throw new Error('DATABASE_URL est obligatoire.');
  }

  const nodeEnv = String(values.NODE_ENV ?? 'development');
  if (!['development', 'test', 'production'].includes(nodeEnv)) {
    throw new Error('NODE_ENV doit être development, test ou production.');
  }

  const port = positiveInteger(values, 'PORT', 3000);
  if (port > 65535) {
    throw new Error('PORT doit être compris entre 1 et 65535.');
  }

  const otpProvider = String(values.OTP_PROVIDER ?? 'development');
  if (nodeEnv === 'production') {
    throw new Error(
      'Aucun fournisseur OTP de production n’est configuré. Choisir et intégrer un fournisseur avant le déploiement.',
    );
  }
  if (otpProvider !== 'development') {
    throw new Error('OTP_PROVIDER doit être development hors production.');
  }

  const devCode = String(values.OTP_DEV_CODE ?? '123456');
  if (!/^\d{6}$/.test(devCode)) {
    throw new Error('OTP_DEV_CODE doit contenir exactement 6 chiffres.');
  }

  return {
    NODE_ENV: nodeEnv,
    PORT: port,
    DATABASE_URL: databaseUrl,
    REDIS_URL: typeof values.REDIS_URL === 'string' ? values.REDIS_URL : undefined,
    CORS_ORIGINS:
      typeof values.CORS_ORIGINS === 'string'
        ? values.CORS_ORIGINS
        : nodeEnv === 'test'
          ? 'http://localhost:5173'
          : undefined,
    JWT_ACCESS_SECRET: requiredSecret(values, 'JWT_ACCESS_SECRET', nodeEnv),
    JWT_REFRESH_SECRET: requiredSecret(values, 'JWT_REFRESH_SECRET', nodeEnv),
    OTP_HASH_SECRET: requiredSecret(values, 'OTP_HASH_SECRET', nodeEnv),
    OTP_PROVIDER: otpProvider,
    OTP_DEV_CODE: devCode,
    OTP_TTL_SECONDS: positiveInteger(values, 'OTP_TTL_SECONDS', 300),
    OTP_MAX_ATTEMPTS: positiveInteger(values, 'OTP_MAX_ATTEMPTS', 5),
    OTP_RESEND_COOLDOWN_SECONDS: positiveInteger(values, 'OTP_RESEND_COOLDOWN_SECONDS', 60),
    OTP_DAILY_LIMIT: positiveInteger(values, 'OTP_DAILY_LIMIT', 5),
    REGISTRATION_TICKET_TTL_SECONDS: positiveInteger(values, 'REGISTRATION_TICKET_TTL_SECONDS', 600),
    ACCESS_TOKEN_TTL_SECONDS: positiveInteger(values, 'ACCESS_TOKEN_TTL_SECONDS', 600),
    REFRESH_TOKEN_TTL_SECONDS: positiveInteger(values, 'REFRESH_TOKEN_TTL_SECONDS', 2_592_000),
    COOKIE_DOMAIN: typeof values.COOKIE_DOMAIN === 'string' ? values.COOKIE_DOMAIN : undefined,
  };
}
