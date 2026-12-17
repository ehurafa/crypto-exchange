import { expect, test } from 'vitest';
import {
  freePort,
  reservePort,
  startApi,
  jsonLogs,
} from './helpers/process.mjs';

function assertLogShape(logs) {
  for (const log of logs) {
    expect(Object.keys(log).sort()).toEqual([
      'context',
      'level',
      'message',
      'pid',
      'timestamp',
    ]);
    expect(log.pid).toBeGreaterThan(0);
    expect(log.timestamp).toBeTypeOf('number');
    expect(log.context).toBeTypeOf('string');
    expect(log.message.event).toBeTypeOf('string');
  }
}

const events = (logs) => logs.map((log) => log.message.event);

test.each(['SIGTERM', 'SIGINT'])(
  '%s runs lifecycle hooks and permits another API on the same port',
  async (signal) => {
    const port = await freePort();
    const api = startApi(port);
    try {
      await api.ready();
      expect(api.child.kill(signal)).toBe(true);
      const result = await api.waitExit();
      expect(result.signal).toBe(signal);
      expect(api.forced).toBe(false);
      const logs = jsonLogs(api.output());
      assertLogShape(logs);
      expect(events(logs)).toEqual([
        'API_READY',
        'API_SHUTDOWN_STARTED',
        'API_SHUTDOWN_COMPLETED',
      ]);
      expect(logs.slice(1).map((log) => log.message.signal)).toEqual([
        signal,
        signal,
      ]);
      const reservation = await reservePort(port);
      await reservation.close();
      const replacement = startApi(port);
      try {
        await replacement.ready();
      } finally {
        await replacement.stop();
      }
      expect(replacement.forced).toBe(false);
    } finally {
      await api.stop();
    }
  },
);

test.each(['debug', 'info', 'warn', 'error'])(
  'respects LOG_LEVEL=%s on real startup and shutdown',
  async (level) => {
    const api = startApi(await freePort(), { LOG_LEVEL: level });
    try {
      await api.ready();
    } finally {
      await api.stop();
    }
    const logs = jsonLogs(api.output());
    assertLogShape(logs);
    const expected =
      level === 'debug'
        ? [
            'API_STARTING',
            'API_READY',
            'API_SHUTDOWN_STARTED',
            'API_SHUTDOWN_COMPLETED',
          ]
        : level === 'info'
          ? ['API_READY', 'API_SHUTDOWN_STARTED', 'API_SHUTDOWN_COMPLETED']
          : [];
    expect(events(logs)).toEqual(expected);
  },
);

test('never copies request or environment sentinels into operational logs', async () => {
  const sentinel = 'FAKE_PRIVATE_SENTINEL_23';
  const port = await freePort();
  const api = startApi(port, { UNUSED_PASSWORD: sentinel, LOG_LEVEL: 'debug' });
  try {
    await api.ready();
    const response = await globalThis.fetch(
      `http://127.0.0.1:${port}/health?secret=${sentinel}`,
      {
        headers: {
          Authorization: `Bearer ${sentinel}`,
          Cookie: `token=${sentinel}`,
        },
        signal: globalThis.AbortSignal.timeout(2000),
      },
    );
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ status: 'ok' });
    const post = await globalThis.fetch(`http://127.0.0.1:${port}/health`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: sentinel }),
      signal: globalThis.AbortSignal.timeout(2000),
    });
    await post.text();
  } finally {
    await api.stop();
  }
  expect(api.output()).not.toContain(sentinel);
  const logs = jsonLogs(api.output());
  assertLogShape(logs);
  expect(events(logs)).toEqual([
    'API_STARTING',
    'API_READY',
    'API_SHUTDOWN_STARTED',
    'API_SHUTDOWN_COMPLETED',
  ]);
});

test.each(['API_PORT', 'LOG_LEVEL'])(
  'invalid %s produces a sanitized JSON diagnostic and nonzero exit',
  async (field) => {
    const sentinel = 'FAKE_CONFIG_SENTINEL_23';
    const api = startApi(await freePort(), { [field]: sentinel });
    try {
      expect((await api.waitExit()).code).toBe(1);
      expect(api.output()).not.toContain(sentinel);
      const logs = jsonLogs(api.output());
      assertLogShape(logs);
      expect(events(logs)).toEqual(['CONFIG_INVALID']);
      expect(logs[0].level).toBe('error');
      expect(logs[0].message.message).toBe(`CONFIG_INVALID ${field}`);
    } finally {
      await api.stop();
    }
  },
);

test('occupied port fails without a ready event and leaves the owner untouched', async () => {
  const owner = await reservePort();
  const api = startApi(owner.port, { LOG_LEVEL: 'error' });
  try {
    expect((await api.waitExit()).code).toBe(1);
    expect(api.forced).toBe(false);
    const logs = jsonLogs(api.output());
    assertLogShape(logs);
    expect(events(logs)).toEqual(['API_START_FAILED']);
    expect(logs[0].level).toBe('error');
  } finally {
    await api.stop();
    await owner.close();
  }
  const reused = await reservePort(owner.port);
  await reused.close();
});
