import { env } from 'node:process';
import { parseConfig } from '../../dist/config.js';
import { createOperationalLogger } from '../../dist/logging.js';

const logger = createOperationalLogger(parseConfig(env).LOG_LEVEL);
logger.debug({ event: 'PROBE_DEBUG' });
logger.log({ event: 'PROBE_INFO' });
logger.warn({ event: 'PROBE_WARN' });
logger.error({ event: 'PROBE_ERROR' });
