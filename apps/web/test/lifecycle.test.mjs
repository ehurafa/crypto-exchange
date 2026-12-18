import assert from 'node:assert/strict';
import test from 'node:test';
import { freePort, reservePort, startWeb } from './helpers/process.mjs';

for (const [signal, shellCode] of [
  ['SIGTERM', 143],
  ['SIGINT', 130],
]) {
  test(
    `${signal} closes the production server and permits another instance on the same port`,
    { timeout: 20000 },
    async (t) => {
      const port = await freePort();
      const web = startWeb(port);
      try {
        await web.ready();
        assert.equal(web.child.kill(signal), true);
        const result = await web.waitExit();
        assert.ok(
          result.signal === signal ||
            (result.signal === null && [0, shellCode].includes(result.code)),
          JSON.stringify(result),
        );
        assert.equal(web.forced, false);
        await assert.rejects(
          globalThis.fetch(web.url, {
            signal: globalThis.AbortSignal.timeout(1000),
          }),
        );
        const reservation = await reservePort(port);
        await reservation.close();
        const replacement = startWeb(port);
        try {
          assert.match(await replacement.ready(), /CryptoExchange/);
        } finally {
          await replacement.stop();
        }
        assert.equal(replacement.forced, false);
        t.diagnostic(
          JSON.stringify({
            signal,
            exit: result,
            forced: web.forced,
            portReused: true,
          }),
        );
      } finally {
        await web.stop();
      }
    },
  );
}

test(
  'occupied port rejects the second server without disturbing the original',
  { timeout: 20000 },
  async (t) => {
    const port = await freePort();
    const owner = startWeb(port);
    let contender;
    try {
      await owner.ready();
      contender = startWeb(port);
      const result = await contender.waitExit();
      assert.equal(result.code, 1);
      assert.equal(result.signal, null);
      assert.match(contender.output(), /EADDRINUSE/);
      assert.doesNotMatch(contender.output(), /\bReady in\b/i);
      assert.equal(contender.forced, false);
      assert.equal(owner.child.exitCode, null);
      assert.equal(owner.child.signalCode, null);
      assert.match(await owner.ready(), /CryptoExchange/);
      t.diagnostic(
        JSON.stringify({ occupiedPortExit: result, ownerStillServing: true }),
      );
    } finally {
      try {
        if (contender) await contender.stop();
      } finally {
        await owner.stop();
      }
    }
    assert.equal(owner.forced, false);
    const reservation = await reservePort(port);
    await reservation.close();
  },
);
