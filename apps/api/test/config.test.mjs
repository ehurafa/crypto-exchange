import { expect, test } from 'vitest';
import { parseConfig } from '../dist/config.js';

test('uses local defaults without requiring secrets', () => {
  expect(parseConfig({})).toEqual({
    API_HOST: '127.0.0.1',
    API_PORT: 3001,
    LOG_LEVEL: 'info',
    NODE_ENV: 'development',
  });
});

test.each(['debug', 'info', 'warn', 'error'])(
  'accepts explicit configuration with level %s',
  (level) => {
    expect(
      parseConfig({
        API_HOST: 'localhost',
        API_PORT: '65535',
        LOG_LEVEL: level,
        NODE_ENV: 'test',
        UNRELATED_SECRET: 'SENTINEL',
      }),
    ).toEqual({
      API_HOST: 'localhost',
      API_PORT: 65535,
      LOG_LEVEL: level,
      NODE_ENV: 'test',
    });
  },
);

test.each(['0', '-1', '65536', '1.5', '', 'PORT_SENTINEL'])(
  'rejects invalid port %s without exposing its value',
  (port) => {
    expect(() => parseConfig({ API_PORT: port })).toThrow(
      /^CONFIG_INVALID API_PORT$/,
    );
  },
);

test.each([
  ['LOG_LEVEL', 'LEVEL_SENTINEL'],
  ['API_HOST', ''],
  ['API_HOST', 'HOST SENTINEL'],
  ['NODE_ENV', 'ENV_SENTINEL'],
])('rejects %s with a field-only diagnostic', (key, value) => {
  expect(() => parseConfig({ [key]: value })).toThrow(`CONFIG_INVALID ${key}`);
  try {
    parseConfig({ [key]: value });
  } catch (error) {
    if (value) expect(error.message).not.toContain(value);
  }
});
