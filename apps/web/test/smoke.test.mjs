import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createServer } from 'node:net';
import { env, execPath } from 'node:process';
import { setTimeout, clearTimeout } from 'node:timers';
import { setTimeout as delay } from 'node:timers/promises';
import { fileURLToPath, URL } from 'node:url';
import test from 'node:test';

async function bounded(promise, ms, label) {
  let timer;
  try {
    return await Promise.race([
      promise,
      new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error(`${label} timed out`)), ms);
      }),
    ]);
  } finally {
    clearTimeout(timer);
  }
}

async function freePort() {
  const server = createServer();
  await bounded(
    new Promise((resolve, reject) => {
      server.once('error', reject);
      server.listen(0, '127.0.0.1', resolve);
    }),
    2000,
    'port reservation',
  );
  try {
    const address = server.address();
    assert(address && typeof address !== 'string');
    return address.port;
  } finally {
    await bounded(
      new Promise((resolve, reject) => {
        server.close((error) => (error ? reject(error) : resolve()));
      }),
      2000,
      'port release',
    );
  }
}

test(
  'built web serves the Portuguese simulation page without starting an API',
  { timeout: 15000 },
  async () => {
    const port = await freePort();
    const cli = fileURLToPath(
      new URL('../node_modules/next/dist/bin/next', import.meta.url),
    );
    const child = spawn(
      execPath,
      [cli, 'start', '--hostname', '127.0.0.1', '--port', String(port)],
      {
        cwd: fileURLToPath(new URL('..', import.meta.url)),
        env: { ...env, NEXT_TELEMETRY_DISABLED: '1' },
        stdio: ['ignore', 'pipe', 'pipe'],
      },
    );
    let output = '';
    let failure;
    let closed = false;
    const exit = new Promise((resolve) => {
      child.once('error', (error) => {
        failure = error;
      });
      child.once('close', () => {
        closed = true;
        resolve();
      });
    });
    for (const stream of [child.stdout, child.stderr]) {
      stream.setEncoding('utf8');
      stream.on('data', (chunk) => {
        if (output.length + chunk.length > 65536) {
          failure = new Error('Web output exceeded test limit');
          child.kill('SIGKILL');
        } else output += chunk;
      });
    }
    try {
      const deadline = Date.now() + 6000;
      let html;
      while (Date.now() < deadline && !closed) {
        if (failure) throw failure;
        try {
          const response = await globalThis.fetch(`http://127.0.0.1:${port}/`, {
            signal: globalThis.AbortSignal.timeout(500),
          });
          const body = await response.text();
          if (response.status === 200) {
            html = body;
            break;
          }
        } catch {
          /* Poll readiness by HTTP; never assume a fixed startup delay. */
        }
        await delay(25);
      }
      assert.equal(
        typeof html,
        'string',
        'Web must respond with HTTP 200 before the deadline',
      );
      assert.match(html, /<html[^>]*lang="pt-BR"/);
      assert.match(html, /<title>CryptoExchange/);
      assert.match(html, /<main[ >]/);
      assert.match(html, /<h1[^>]*>CryptoExchange<\/h1>/);
      assert.match(html, /Projeto em construção/);
      assert.match(html, /simulação de negociação de criptoativos/);
      assert.match(html, /Nenhuma operação financeira real é realizada/);
    } finally {
      if (!closed) {
        child.kill('SIGTERM');
        try {
          await bounded(exit, 2000, 'web shutdown');
        } catch {
          child.kill('SIGKILL');
          await bounded(exit, 2000, 'web force cleanup');
        }
      }
    }
    if (failure) throw failure;
  },
);
