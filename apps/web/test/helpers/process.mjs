import { spawn } from 'node:child_process';
import { createServer } from 'node:net';
import { env, execPath } from 'node:process';
import { setTimeout as delay } from 'node:timers/promises';
import { fileURLToPath, URL } from 'node:url';
import { setTimeout, clearTimeout } from 'node:timers';

export async function bounded(promise, milliseconds, label) {
  let timer;
  try {
    return await Promise.race([
      promise,
      new Promise((_, reject) => {
        timer = setTimeout(
          () => reject(new Error(`${label} timed out`)),
          milliseconds,
        );
      }),
    ]);
  } finally {
    clearTimeout(timer);
  }
}

export async function reservePort(port = 0) {
  const server = createServer();
  try {
    await bounded(
      new Promise((resolve, reject) => {
        server.once('error', reject);
        server.listen(port, '127.0.0.1', resolve);
      }),
      2000,
      'port reservation',
    );
    const address = server.address();
    if (!address || typeof address === 'string')
      throw new Error('No TCP address');
    return {
      port: address.port,
      close: () =>
        bounded(
          new Promise((resolve, reject) => {
            server.close((error) => (error ? reject(error) : resolve()));
          }),
          2000,
          'port close',
        ),
    };
  } catch (error) {
    server.close();
    throw error;
  }
}

export async function freePort() {
  const reservation = await reservePort();
  try {
    return reservation.port;
  } finally {
    await reservation.close();
  }
}

export function startWeb(port) {
  const cli = fileURLToPath(
    new URL('../../node_modules/next/dist/bin/next', import.meta.url),
  );
  const child = spawn(
    execPath,
    [cli, 'start', '--hostname', '127.0.0.1', '--port', String(port)],
    {
      cwd: fileURLToPath(new URL('../..', import.meta.url)),
      env: { ...env, NODE_ENV: 'production', NEXT_TELEMETRY_DISABLED: '1' },
      stdio: ['ignore', 'pipe', 'pipe'],
    },
  );
  const chunks = { stdout: '', stderr: '' };
  let captureError;
  let closed = false;
  let forced = false;
  const exited = new Promise((resolve) => {
    child.once('error', (error) => {
      captureError = error;
    });
    child.once('close', (code, signal) => {
      closed = true;
      resolve({ code, signal });
    });
  });
  for (const channel of ['stdout', 'stderr']) {
    child[channel].setEncoding('utf8');
    child[channel].on('data', (chunk) => {
      if (chunks[channel].length + chunk.length > 65536) {
        captureError = new Error('Process output exceeded test capture limit');
        forced = true;
        child.kill('SIGKILL');
      } else chunks[channel] += chunk;
    });
  }
  const output = () => `${chunks.stdout}${chunks.stderr}`;
  const waitExit = async (ms = 5000) => {
    const result = await bounded(exited, ms, 'child exit');
    if (captureError) throw captureError;
    return result;
  };
  return {
    child,
    url: `http://127.0.0.1:${port}/`,
    output,
    waitExit,
    get forced() {
      return forced;
    },
    async ready() {
      const deadline = Date.now() + 6000;
      while (Date.now() < deadline && !closed) {
        if (captureError) throw captureError;
        try {
          const response = await globalThis.fetch(`http://127.0.0.1:${port}/`, {
            signal: globalThis.AbortSignal.timeout(400),
          });
          const body = await response.text();
          if (response.status === 200) return body;
        } catch {
          /* Poll HTTP until readiness or bounded deadline. */
        }
        await delay(25);
      }
      throw new Error('Web did not become ready within test deadline');
    },
    async stop() {
      if (!closed) {
        child.kill('SIGTERM');
        try {
          await bounded(exited, 2000, 'cleanup SIGTERM');
        } catch {
          forced = true;
          child.kill('SIGKILL');
          await bounded(exited, 2000, 'cleanup SIGKILL');
        }
      }
      if (captureError) throw captureError;
    },
  };
}
