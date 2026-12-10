// BRG-89 (R5) spec tests: layout and motion in a real browser against the built dist/ (run after build.mjs).
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { homedir } from 'node:os';
import { after, before, test } from 'node:test';
import { fileURLToPath } from 'node:url';

// Same Playwright and pinned Chromium as check.mjs. Own port: node --test runs files in parallel (4174-4177 taken).
const { chromium } = createRequire(import.meta.url)('/home/cheboy04/.npm/_npx/e41f203b7505f1fb/node_modules/playwright');
const port = 4178;
const dist = fileURLToPath(new URL('../dist', import.meta.url));
const sitePages = readdirSync(dist).filter((f) => f.endsWith('.html') && f !== 'componentes.html');
let server, browser;

before(async () => {
  server = spawn('python3', ['-m', 'http.server', String(port), '-d', dist], { stdio: 'ignore' });
  await new Promise((r) => setTimeout(r, 800));
  browser = await chromium.launch({ executablePath: `${homedir()}/.cache/ms-playwright/chromium-1234/chrome-linux64/chrome` });
});
after(async () => { await browser?.close(); server?.kill(); });

const open = async (page, { width = 1440, motion = 'reduce' } = {}) => {
  const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: motion });
  const tab = await context.newPage();
  await tab.goto(`http://localhost:${port}/${page}`);
  return tab;
};

test('T1 no wide heading stacks its lead', async () => {
  for (const page of sitePages) {
    const tab = await open(page);
    const stacked = await tab.evaluate(() => [...document.querySelectorAll('main :is(h1, h2)')]
      .filter((h) => h.nextElementSibling?.matches('p.lead') && h.parentElement.getBoundingClientRect().width > 900)
      .map((h) => h.textContent.trim().slice(0, 40)));
    assert.deepEqual(stacked, [], `${page}: headings with their lead stacked under them`);
    await tab.context().close();
  }
});

test('T2 split head is two columns at 1440 and stacked at 390', async () => {
  for (const page of ['index.html', 'traduccion-certificada.html', 'contacto.html', 'nosotros.html']) {
    for (const width of [1440, 390]) {
      const tab = await open(page, { width });
      const heads = await tab.evaluate(() => [...document.querySelectorAll('[data-r5-head]')].map((h) => {
        const t = h.querySelector(':scope > .r5-head-title').getBoundingClientRect();
        const s = h.querySelector(':scope > .r5-head-side')?.getBoundingClientRect();
        return { wide: h.getBoundingClientRect().width > 900, t: { right: t.right, bottom: t.bottom }, s: s && { left: s.left, top: s.top, bottom: s.bottom } };
      }));
      assert.ok(heads.length > 0, `${page}: split heads present`);
      for (const { wide, t, s } of heads.filter((h) => h.s)) {
        if (width === 1440 && wide) {
          assert.ok(s.left >= t.right - 1, `${page} ${width}: side beside the title`);
          assert.ok(Math.abs(s.bottom - t.bottom) <= 2, `${page} ${width}: bottom-aligned (${s.bottom} vs ${t.bottom})`);
        }
        if (width === 390) assert.ok(s.top >= t.bottom - 1, `${page} ${width}: side under the title`);
      }
      await tab.context().close();
    }
  }
});

test('T5 keyword trail is drawn at rest and drawn once with motion', async () => {
  for (const motion of ['reduce', 'no-preference']) {
    const tab = await open('index.html', { motion });
    const trails = await tab.evaluate(() => [...document.querySelectorAll('h1 .r5-key')].map((el) => {
      const s = getComputedStyle(el, '::after');
      return { content: s.content, width: parseFloat(s.width), anim: s.animationName, count: s.animationIterationCount };
    }));
    assert.equal(trails.length, 2, 'two keywords');
    for (const t of trails) {
      assert.notEqual(t.content, 'none', `${motion}: trail rendered`);
      assert.ok(t.width > 0, `${motion}: trail has width`);
      if (motion === 'reduce') assert.equal(t.anim, 'none', 'no animation under reduced motion');
      else { assert.notEqual(t.anim, 'none', 'draws with motion'); assert.equal(t.count, '1', 'draws once'); }
    }
    await tab.context().close();
  }
});

test('T6 the row links prefill the translation form', async () => {
  for (const [query, service, notarised] of [['servicio=escrita', 'escrita', false], ['servicio=legal', 'legal', false], ['servicio=certificada&notarizacion=1', 'certificada', true]]) {
    const tab = await open(`cotizacion-traduccion.html?${query}`);
    assert.equal(await tab.locator('#servicio').inputValue(), service, `${query}: service`);
    assert.equal(await tab.locator('#need-not').isChecked(), notarised, `${query}: notarisation`);
    assert.ok(await tab.locator('#prefill-nota').isVisible(), `${query}: prefill note`);
    await tab.context().close();
  }
});

test('T9 Certified hero columns end together and the before/after side column is sticky', async () => {
  const tab = await open('traduccion-certificada.html');
  const gap = await tab.evaluate(() => {
    const copy = document.querySelector('.r1-certified-arrival-copy > :last-child').getBoundingClientRect().bottom;
    const sheet = document.querySelector('.r1-certified-sheet-inner > :last-child').getBoundingClientRect().bottom;
    return Math.abs(copy - sheet);
  });
  assert.ok(gap <= 64, `hero columns end within 64px (${Math.round(gap)})`);
  await tab.context().close();

  const moving = await open('traduccion-certificada.html', { motion: 'no-preference' });
  await moving.waitForSelector('.ba[data-ready]');
  const stuck = await moving.evaluate(async () => {
    const side = document.querySelector('.ba-side'), stage = document.querySelector('[data-ba-stage]');
    // scroll to the middle of the column's travel: the stage is past its sticky top, the column is not at the stage's foot yet
    const travel = stage.offsetHeight - side.offsetHeight;
    const stickyTop = parseFloat(getComputedStyle(side).top) || 0;
    window.scrollBy({ top: stage.getBoundingClientRect().top - stickyTop + travel / 2, behavior: 'instant' });
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    return { travel, stickyTop, top: side.getBoundingClientRect().top, stageTop: stage.getBoundingClientRect().top };
  });
  assert.ok(stuck.travel > 0, `the stage is taller than the side column (${stuck.travel})`);
  assert.ok(stuck.stageTop < stuck.stickyTop - 8, 'stage scrolled past the sticky line');
  assert.ok(Math.abs(stuck.top - stuck.stickyTop) <= 2, `side column held at its sticky top (${Math.round(stuck.top)} vs ${stuck.stickyTop})`);
  await moving.context().close();
});
