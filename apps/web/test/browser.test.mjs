import assert from 'node:assert/strict';
import test from 'node:test';
import { chromium } from '@playwright/test';
import { freePort, startWeb } from './helpers/process.mjs';

for (const viewport of [
  { width: 1280, height: 800 },
  { width: 375, height: 812 },
]) {
  test(
    `real Chromium renders the semantic simulation page at ${viewport.width}px`,
    { timeout: 30000 },
    async (t) => {
      const web = startWeb(await freePort());
      let browser;
      try {
        await web.ready();
        browser = await chromium.launch({ headless: true, timeout: 10000 });
        const context = await browser.newContext({ viewport });
        const foreignRequests = [];
        const pageErrors = [];
        // Fail if this independent page starts depending on any other origin.
        await context.route('**/*', async (route) => {
          if (
            new globalThis.URL(route.request().url()).origin !==
            new globalThis.URL(web.url).origin
          ) {
            foreignRequests.push(route.request().url());
            await route.abort();
          } else await route.continue();
        });
        const page = await context.newPage();
        page.setDefaultTimeout(5000);
        page.setDefaultNavigationTimeout(10000);
        page.on('pageerror', (error) => pageErrors.push(error.message));
        const response = await page.goto(web.url, { waitUntil: 'load' });
        assert.equal(response.status(), 200);
        assert.equal(
          await page.title(),
          'CryptoExchange — ambiente de simulação',
        );
        assert.equal(await page.locator('html').getAttribute('lang'), 'pt-BR');
        const main = page.getByRole('main');
        assert.equal(await main.count(), 1);
        assert.equal(await main.isVisible(), true);
        const heading = main.getByRole('heading', {
          level: 1,
          name: 'CryptoExchange',
          exact: true,
        });
        assert.equal(await heading.count(), 1);
        assert.equal(await heading.isVisible(), true);
        for (const text of [
          'Projeto em construção',
          'Ambiente de simulação de negociação de criptoativos.',
          'Nenhuma operação financeira real é realizada.',
        ]) {
          assert.equal(
            await main.getByText(text, { exact: true }).isVisible(),
            true,
          );
        }
        assert.match(
          await main.ariaSnapshot(),
          /heading "CryptoExchange" \[level=1\]/,
        );
        // No controls exist in this technical page. Adding any requires real
        // accessible-name and visible-focus checks, not a vacuous loop.
        const controls = page.locator(
          'a[href], button, input, select, textarea, summary, [tabindex], [contenteditable="true"], [role="button"], [role="link"]',
        );
        assert.equal(
          await controls.count(),
          0,
          'Add accessible-name and keyboard-focus coverage when introducing controls',
        );
        await page.keyboard.press('Tab');
        await page.keyboard.press('Shift+Tab');
        assert.equal(
          await page
            .locator('body')
            .evaluate((body) => body.ownerDocument.activeElement === body),
          true,
        );
        const dimensions = await page.locator('html').evaluate((html) => ({
          content: html.scrollWidth,
          viewport: html.clientWidth,
        }));
        assert.ok(
          dimensions.content <= dimensions.viewport,
          'Page must not overflow horizontally',
        );
        assert.deepEqual(pageErrors, []);
        assert.deepEqual(foreignRequests, []);
        t.diagnostic(
          JSON.stringify({
            browser: browser.version(),
            viewport,
            controls: 0,
            externalRequests: 0,
            pageErrors: 0,
          }),
        );
        await context.close();
      } finally {
        try {
          if (browser) await browser.close();
        } finally {
          await web.stop();
        }
      }
      assert.equal(browser.isConnected(), false);
      assert.equal(web.forced, false);
    },
  );
}
