import { fileURLToPath, URL } from 'node:url';
import { expect, test } from 'vitest';
import { jsonLogs, startApi } from './helpers/process.mjs';

test.each([
  ['debug', ['debug', 'log', 'warn', 'error']],
  ['info', ['log', 'warn', 'error']],
  ['warn', ['warn', 'error']],
  ['error', ['error']],
])(
  'native logger emits only allowed levels for %s',
  async (level, expected) => {
    const probe = startApi(
      3001,
      { LOG_LEVEL: level },
      {
        entrypoint: fileURLToPath(
          new URL('./helpers/logger-probe.mjs', import.meta.url),
        ),
      },
    );
    try {
      expect((await probe.waitExit()).code).toBe(0);
      expect(jsonLogs(probe.output()).map((log) => log.level)).toEqual(
        expected,
      );
    } finally {
      await probe.stop();
    }
  },
);
