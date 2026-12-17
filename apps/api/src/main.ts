import 'reflect-metadata';
import type { INestApplication } from '@nestjs/common';
import { createApp } from './app.js';
import { ConfigurationError, parseConfig } from './config.js';
import { createOperationalLogger } from './logging.js';

async function bootstrap(): Promise<void> {
  let logger = createOperationalLogger('error');
  let app: INestApplication | undefined;
  try {
    const config = parseConfig(process.env);
    logger = createOperationalLogger(config.LOG_LEVEL);
    logger.debug({ event: 'API_STARTING' });
    app = await createApp(logger);
    await app.listen(config.API_PORT, config.API_HOST);
    logger.log({ event: 'API_READY' });
  } catch (error: unknown) {
    if (error instanceof ConfigurationError) {
      logger.error({ event: 'CONFIG_INVALID', message: error.message });
    } else {
      logger.error({ event: 'API_START_FAILED' });
    }
    process.exitCode = 1;
    if (app) {
      try {
        await app.close();
      } catch {
        logger.error({ event: 'API_CLEANUP_FAILED' });
      }
    }
  }
}

void bootstrap();
