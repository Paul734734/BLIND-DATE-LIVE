export interface Environment {
  NODE_ENV: string;
  PORT: number;
  DATABASE_URL: string;
  REDIS_URL?: string;
  CORS_ORIGINS?: string;
}

export function validateEnvironment(values: Record<string, unknown>): Environment {
  const databaseUrl = values.DATABASE_URL;
  if (typeof databaseUrl !== 'string' || databaseUrl.length === 0) {
    throw new Error('DATABASE_URL est obligatoire.');
  }

  const nodeEnv = values.NODE_ENV ?? 'development';
  if (!['development', 'test', 'production'].includes(String(nodeEnv))) {
    throw new Error('NODE_ENV doit être development, test ou production.');
  }

  const port = Number(values.PORT ?? 3000);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('PORT doit être un entier compris entre 1 et 65535.');
  }

  return {
    NODE_ENV: String(nodeEnv),
    PORT: port,
    DATABASE_URL: databaseUrl,
    REDIS_URL: typeof values.REDIS_URL === 'string' ? values.REDIS_URL : undefined,
    CORS_ORIGINS: typeof values.CORS_ORIGINS === 'string' ? values.CORS_ORIGINS : undefined,
  };
}
