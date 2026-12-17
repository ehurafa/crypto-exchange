import { ConsoleLogger, type LogLevel } from '@nestjs/common';
import type { parseConfig } from './config.js';

type ConfiguredLevel = ReturnType<typeof parseConfig>['LOG_LEVEL'];

const levels: Record<ConfiguredLevel, LogLevel[]> = {
  debug: ['debug', 'log', 'warn', 'error'],
  info: ['log', 'warn', 'error'],
  warn: ['warn', 'error'],
  error: ['error'],
};

export function createOperationalLogger(level: ConfiguredLevel) {
  return new ConsoleLogger('Bootstrap', {
    json: true,
    colors: false,
    logLevels: levels[level],
  });
}
