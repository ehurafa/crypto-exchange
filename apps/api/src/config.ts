import { z } from 'zod';

export class ConfigurationError extends Error {
  constructor(field?: string) {
    super(field ? `CONFIG_INVALID ${field}` : 'CONFIG_INVALID');
  }
}

const configSchema = z.object({
  API_HOST: z
    .string()
    .default('127.0.0.1')
    .refine((host) => host.trim().length > 0 && !/\s/.test(host)),
  API_PORT: z
    .string()
    .regex(/^\d+$/)
    .default('3001')
    .transform(Number)
    .pipe(z.number().int().min(1).max(65535)),
  LOG_LEVEL: z.enum(['debug', 'info', 'warn', 'error']).default('info'),
  NODE_ENV: z
    .enum(['development', 'test', 'production'])
    .default('development'),
});

export function parseConfig(env: NodeJS.ProcessEnv) {
  const result = configSchema.safeParse({
    API_HOST: env.API_HOST,
    API_PORT: env.API_PORT,
    LOG_LEVEL: env.LOG_LEVEL,
    NODE_ENV: env.NODE_ENV,
  });

  if (!result.success) {
    const invalidField = result.error.issues[0]?.path[0];
    if (typeof invalidField !== 'string') {
      throw new ConfigurationError();
    }

    throw new ConfigurationError(invalidField);
  }

  return result.data;
}
