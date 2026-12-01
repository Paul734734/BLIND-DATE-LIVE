export interface Environment {
  NODE_ENV: string;
  PORT: number;
  DATABASE_URL: string;
  REDIS_URL?: string;
  CORS_ORIGINS?: string;
  OTP_HMAC_SECRET: string;
  ACCESS_TOKEN_SECRET: string;
  OTP_DELIVERY_MODE: string;
  OTP_TTL_SECONDS: number;
  OTP_RESEND_SECONDS: number;
  OTP_MAX_ATTEMPTS: number;
}

function positiveInteger(value: unknown, fallback: number, name: string): number {
  const parsed = Number(value ?? fallback);
  if (!Number.isInteger(parsed) || parsed < 1) throw new Error(`${name} doit être un entier positif.`);
  return parsed;
}

export function validateEnvironment(values: Record<string, unknown>): Environment {
  const databaseUrl = values.DATABASE_URL;
  if (typeof databaseUrl !== 'string' || databaseUrl.length === 0) throw new Error('DATABASE_URL est obligatoire.');

  const nodeEnv = String(values.NODE_ENV ?? 'development');
  if (!['development', 'test', 'production'].includes(nodeEnv)) throw new Error('NODE_ENV doit être development, test ou production.');

  const port = Number(values.PORT ?? 3000);
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('PORT doit être un entier compris entre 1 et 65535.');

  const otpSecret = String(values.OTP_HMAC_SECRET ?? (nodeEnv === 'production' ? '' : 'local-only-otp-secret-change-before-production'));
  const accessSecret = String(values.ACCESS_TOKEN_SECRET ?? (nodeEnv === 'production' ? '' : 'local-only-access-secret-change-before-production'));
  if (nodeEnv === 'production' && (otpSecret.length < 32 || accessSecret.length < 32)) {
    throw new Error('OTP_HMAC_SECRET et ACCESS_TOKEN_SECRET de 32 caractères minimum sont obligatoires en production.');
  }

  const deliveryMode = String(values.OTP_DELIVERY_MODE ?? (nodeEnv === 'production' ? 'unconfigured' : 'console'));
  if (nodeEnv === 'production' && deliveryMode === 'console') throw new Error('Le fournisseur OTP console est interdit en production.');

  return {
    NODE_ENV: nodeEnv,
    PORT: port,
    DATABASE_URL: databaseUrl,
    REDIS_URL: typeof values.REDIS_URL === 'string' ? values.REDIS_URL : undefined,
    CORS_ORIGINS: typeof values.CORS_ORIGINS === 'string' ? values.CORS_ORIGINS : undefined,
    OTP_HMAC_SECRET: otpSecret,
    ACCESS_TOKEN_SECRET: accessSecret,
    OTP_DELIVERY_MODE: deliveryMode,
    OTP_TTL_SECONDS: positiveInteger(values.OTP_TTL_SECONDS, 300, 'OTP_TTL_SECONDS'),
    OTP_RESEND_SECONDS: positiveInteger(values.OTP_RESEND_SECONDS, 60, 'OTP_RESEND_SECONDS'),
    OTP_MAX_ATTEMPTS: positiveInteger(values.OTP_MAX_ATTEMPTS, 5, 'OTP_MAX_ATTEMPTS'),
  };
}
