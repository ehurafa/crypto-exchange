import { expect, test } from 'vitest';
import { freePort, reservePort, startApi } from './helpers/process.mjs';

// Observe the real listen method: invalid config must never reach it.
const listenObserver = `data:text/javascript,${encodeURIComponent(`
  import { Server } from 'node:net';
  import { stderr } from 'node:process';
  const listen = Server.prototype.listen;
  Server.prototype.listen = function (...args) {
    stderr.write('LISTEN_ATTEMPT\\n');
    return Reflect.apply(listen, this, args);
  };
`)}`;

test.each([
  ['LOG_LEVEL', 'LEVEL_SENTINEL'],
  ['API_PORT', 'PORT_SENTINEL'],
])('rejects invalid %s before any listen attempt', async (field, sentinel) => {
  const port = await freePort();
  const api = startApi(
    port,
    { [field]: sentinel },
    { nodeArgs: ['--import', listenObserver] },
  );
  try {
    const result = await api.waitExit();
    expect(result.code).toBe(1);
    expect(api.output()).toContain(`CONFIG_INVALID ${field}`);
    expect(api.output()).not.toContain('LISTEN_ATTEMPT');
    expect(api.output()).not.toContain(sentinel);
    const reservation = await reservePort(port);
    await reservation.close();
  } finally {
    await api.stop();
  }
});

test('starts with valid configuration', async () => {
  const api = startApi(
    await freePort(),
    { LOG_LEVEL: 'error' },
    { nodeArgs: ['--import', listenObserver] },
  );
  try {
    await api.ready();
    expect(api.child.exitCode).toBeNull();
    expect(api.child.signalCode).toBeNull();
  } finally {
    await api.stop();
  }
  expect(api.output()).toContain('LISTEN_ATTEMPT');
  expect(api.child.signalCode).toBe('SIGTERM');
  expect(api.forced).toBe(false);
});
