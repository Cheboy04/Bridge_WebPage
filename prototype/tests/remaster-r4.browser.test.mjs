// BRG-86 (R4) spec tests: behaviour in a real browser against the built dist/ (run after build.mjs).
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { homedir } from 'node:os';
import { after, before, test } from 'node:test';
import { fileURLToPath } from 'node:url';

// Same Playwright and pinned Chromium as check.mjs. Own port: node --test runs files in parallel.
const { chromium } = createRequire(import.meta.url)('/home/cheboy04/.npm/_npx/e41f203b7505f1fb/node_modules/playwright');
const port = 4177;
const dist = fileURLToPath(new URL('../dist', import.meta.url));
let server, browser;

before(async () => {
  server = spawn('python3', ['-m', 'http.server', String(port), '-d', dist], { stdio: 'ignore' });
  await new Promise((r) => setTimeout(r, 800));
  browser = await chromium.launch({ executablePath: `${homedir()}/.cache/ms-playwright/chromium-1234/chrome-linux64/chrome` });
});
after(async () => { await browser?.close(); server?.kill(); });

const open = async (page, { width = 1440, javaScriptEnabled = true } = {}) => {
  const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce', javaScriptEnabled });
  const tab = await context.newPage();
  await tab.goto(`http://localhost:${port}/${page}`);
  return tab;
};

test('T11 testimonial buttons move one item and stay hidden without JS', async () => {
  for (const width of [1440, 390]) {
    const tab = await open('index.html', { width });
    const row = tab.locator('[data-r4-testimonials]');
    await row.scrollIntoViewIfNeeded();
    const next = tab.locator('[data-r4-next]');
    const prev = tab.locator('[data-r4-prev]');
    assert.ok(await next.isVisible() && await prev.isVisible(), `${width}: buttons shown with JS`);
    const step = await row.evaluate((el) => {
      const [a, b] = el.querySelectorAll('figure');
      return b.getBoundingClientRect().left - a.getBoundingClientRect().left;
    });
    await next.click();
    await tab.waitForTimeout(100);
    const moved = await row.evaluate((el) => el.scrollLeft);
    assert.ok(Math.abs(moved - step) <= 2, `${width}: next moves one item (${moved} vs ${step})`);
    await prev.click();
    await tab.waitForTimeout(100);
    assert.ok(await row.evaluate((el) => el.scrollLeft) <= 2, `${width}: prev moves back`);
    await tab.context().close();
  }
  const noJs = await open('index.html', { javaScriptEnabled: false });
  assert.equal(await noJs.locator('[data-r4-next]').isVisible(), false, 'hidden without JS');
  assert.ok(await noJs.locator('[data-r4-testimonials] figure').first().isVisible(), 'first testimonial readable without JS');
  await noJs.context().close();
});

test('T13 quote start needs email or phone, then confirms in place', async () => {
  for (const page of ['index.html', 'contacto.html']) {
    const tab = await open(page);
    const form = tab.locator('form[data-quote-start]');
    await form.locator('[name="nombre"]').fill('Ana Prueba');
    await form.locator('[name="servicio"]').selectOption('traduccion');
    await form.locator('[name="consentimiento"]').check();
    await form.locator('button[type="submit"]').click();
    assert.ok(await form.isVisible(), `${page}: no contact route, form stays`);
    assert.ok(await form.locator('[name="email"]').evaluate((el) => !el.validity.valid), `${page}: email flagged`);
    await form.locator('[name="telefono"]').fill('+593 99 000 0000');
    await form.locator('button[type="submit"]').click();
    assert.equal(await form.isVisible(), false, `${page}: form replaced`);
    const sent = tab.locator('[data-quote-start-sent]');
    assert.ok(await sent.isVisible(), `${page}: confirmation shown`);
    assert.ok(await sent.evaluate((el) => el === document.activeElement), `${page}: confirmation focused`);
    assert.equal(tab.url().split('/').pop(), page, `${page}: nothing posted`);
    await tab.context().close();
  }
});
