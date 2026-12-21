import assert from 'node:assert/strict';
import test from 'node:test';
import { freePort, startWeb } from './helpers/process.mjs';

test(
  'built web serves the Portuguese simulation page without starting an API',
  { timeout: 15000 },
  async () => {
    const web = startWeb(await freePort());
    try {
      const html = await web.ready();
      assert.match(html, /<html[^>]*lang="pt-BR"/);
      assert.match(html, /<title>CryptoExchange/);
      assert.match(html, /<main[ >]/);
      assert.match(html, /<h1[^>]*>CryptoExchange<\/h1>/);
      assert.match(html, /Projeto em construção/);
      assert.match(html, /simulação de negociação de criptoativos/);
      assert.match(html, /Nenhuma operação financeira real é realizada/);
    } finally {
      await web.stop();
    }
    assert.equal(web.forced, false);
  },
);
