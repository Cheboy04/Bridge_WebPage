// BRG-86 (R4) spec tests: contract checks on dist/ and src/. Browser behaviour is in remaster-r4.browser.test.mjs; check.mjs is T15.
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

const path = (p) => new URL(`../${p}`, import.meta.url);
const read = (p) => { try { return readFileSync(path(p), 'utf8'); } catch { return ''; } };
const text = (html) => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').replace(/ ([.,)])/g, '$1').trim();
const builtPages = () => readdirSync(path('dist')).filter((f) => f.endsWith('.html'));
const sitePages = () => builtPages().filter((f) => f !== 'componentes.html');
// one Home beat: from its <section> to the next beat or the end of <main>
const beat = (html, name) => {
  const start = html.search(new RegExp(`<section[^>]*data-remaster-beat="${name}"`));
  if (start < 0) return '';
  const next = html.slice(start + 1).search(/<section[^>]*data-remaster-beat=|<\/main>/);
  return html.slice(start, next < 0 ? undefined : start + 1 + next);
};
const navLinks = (html, label) => {
  const nav = html.match(new RegExp(`<nav aria-label="${label}"[\\s\\S]*?</nav>`))?.[0] ?? '';
  return [...nav.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)].map(([, attrs, inner]) => ({ attrs, label: text(inner) }));
};
const menu = ['Inicio', 'Traducción', 'Interpretación', 'Nosotros', 'Contacto'];

test('T1 header menus follow the client order', () => {
  for (const page of sitePages()) {
    const html = read(`dist/${page}`);
    for (const label of ['Principal', 'Principal \\(móvil\\)']) {
      const links = navLinks(html, label);
      assert.deepEqual(links.map((l) => l.label), menu, `${page} ${label}`);
      assert.match(links[0].attrs, /href="index\.html"/);
      assert.match(links[3].attrs, /href="nosotros\.html"/);
    }
  }
  assert.match(navLinks(read('dist/index.html'), 'Principal')[0].attrs, /aria-current="page"/, 'Inicio is current on Home');
  assert.match(navLinks(read('dist/nosotros.html'), 'Principal')[3].attrs, /aria-current="page"/, 'Nosotros is current on Nosotros');
});

test('T2 language switch shows ES current and EN not live', () => {
  for (const page of sitePages()) {
    const switches = [...read(`dist/${page}`).matchAll(/<(\w+)[^>]*data-lang-switch[^>]*>([\s\S]*?)<\/\1>/g)].map((m) => m[2]);
    assert.equal(switches.length, 2, `${page}: desktop and mobile switch`);
    for (const s of switches) {
      assert.match(s, /aria-current="true"[^>]*>\s*ES\s*</, `${page}: ES current`);
      const en = s.match(/<(\w+)([^>]*lang="en"[^>]*)>\s*EN\s*</);
      assert.ok(en, `${page}: EN present`);
      assert.notEqual(en[1], 'a', `${page}: EN is not a link`);
      assert.match(en[2], /aria-disabled="true"/, `${page}: EN marked unavailable`);
    }
  }
});

test('T3 Blog and FAQ are gone from every built page', () => {
  for (const f of ['blog.html', 'blog-articulo.html', 'preguntas-frecuentes.html']) assert.ok(!existsSync(path(`dist/${f}`)), `${f} not built`);
  // BRG-89 §3.8: faq-accordion and .faq return as per-service blocks (R5 T10); the FAQ page and its links stay gone
  assert.ok(!existsSync(path('src/components/post-card.html')), 'post-card component removed');
  for (const page of builtPages()) {
    const html = read(`dist/${page}`);
    assert.doesNotMatch(html, /href="(?:blog|blog-articulo|preguntas-frecuentes)\.html/, `${page}: no Blog/FAQ link`);
  }
});

test('T4 Home beats follow the client order and grounds', () => {
  const html = read('dist/index.html');
  const beats = [...html.matchAll(/data-remaster-beat="([\w-]+)"[^>]*?data-ground="(\w+)"/g)].map(([, b, g]) => `${b}:${g}`);
  assert.deepEqual(beats, ['arrival:white', 'video:tinta', 'document-proof:white', 'cabina-handoff:tinta', 'relevance:bruma', 'why:blue', 'clients:white', 'testimonials:bruma', 'quote-start:white']);
});

test('T5 hero and video carry the client copy and calls', () => {
  const html = read('dist/index.html');
  assert.equal(text(html.match(/<h1[\s\S]*?<\/h1>/)[0]), 'Precisión en cada palabra. Confianza en cada proyecto.');
  const hero = text(beat(html, 'arrival'));
  assert.match(hero, /Más de 18 años brindando soluciones profesionales/);
  assert.match(hero, /Conectamos personas, negocios y culturas/);
  const video = beat(html, 'video');
  assert.match(text(video), /Bridge en video\./);
  assert.match(text(video), /Descubre quiénes somos/); // BRG-89 §3.8: tú
  assert.match(video, /<a[^>]*class="btn[^"]*"[^>]*href="nosotros\.html"[^>]*>Conoce Bridge/, 'Conoce Bridge button leads to Nosotros');
});

test('T6 translation beat has four rows, the callout and real links', () => {
  const t = beat(read('dist/index.html'), 'document-proof');
  assert.match(text(t), /Traducción escrita Precisión en cada palabra\./);
  const rows = [...t.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/g)].map((m) => text(m[1]));
  assert.deepEqual(rows, ['Corporativa y especializada', 'Jurídica y legal', 'Certificada', 'Con notarización']);
  assert.match(t, /data-list-object="active-rows"/);
  assert.match(t, /data-r4-callout[\s\S]*?Soluciones para grandes proyectos/);
  assert.match(t, /href="cotizacion-traduccion\.html"[^>]*>Cotizar una traducción/);
  assert.match(t, /href="traduccion-certificada\.html"[^>]*>Ver servicios de traducción/);
  assert.doesNotMatch(t, /href="#"/, 'no dead link');
});

test('T7 interpretation items carry a photo slot before the text', () => {
  const s = beat(read('dist/index.html'), 'cabina-handoff');
  assert.match(text(s), /Comunicación sin barreras, en tiempo real\./);
  const items = [...s.matchAll(/<li[^>]*data-r4-service[^>]*>([\s\S]*?)<\/li>/g)].map((m) => m[1]);
  assert.equal(items.length, 4);
  const titles = ['01 · Interpretación simultánea presencial', '02 · Interpretación simultánea remota (RSI)', '03 · Interpretación con sistemas portátiles', '04 · Equipos y soporte técnico'];
  items.forEach((item, i) => {
    const h3 = item.search(/<h3/);
    assert.equal(text(item.match(/<h3[\s\S]*?<\/h3>/)[0]), titles[i]);
    const img = item.match(/<img\b[^>]*>/);
    if (img) {
      assert.match(img[0], /alt="[^"]+"/, `item ${i + 1}: photo has alt`);
      assert.ok(item.indexOf(img[0]) < h3, `item ${i + 1}: photo before title`);
    } else {
      const pending = item.search(/class="[^"]*r4-photo-pending/);
      assert.ok(pending >= 0 && pending < h3, `item ${i + 1}: pending frame before title`);
      assert.match(item, /Foto pendiente/);
    }
  });
  assert.match(s, /href="cotizacion-interpretacion\.html"[^>]*>Cotizar mi evento/);
  assert.match(s, /href="interpretacion-simultanea\.html"[^>]*>Ver servicios de interpretación/);
});

test('T8 language band shows the main pair and the featured list', () => {
  const langs = JSON.parse(read('src/assets/data/languages.json')).languages;
  const featured = langs.filter((l) => l.featured && !['es', 'en'].includes(l.code));
  assert.deepEqual(featured.map((l) => l.code).sort(), ['de', 'fr', 'it', 'pt', 'zh']);
  for (const page of ['index', 'traduccion-certificada']) {
    const band = read(`dist/${page}.html`).match(/<div class="r3-lang-band"[\s\S]*?data-lang-ask="quote"/)?.[0] ?? '';
    // BRG-89 §3.8: on Home the main pair sits in the Especialización head (R5 T3)
    const pairIn = page === 'index' ? beat(read('dist/index.html'), 'relevance') : band;
    assert.match(pairIn, /data-r4-main-pair[\s\S]*?lang="en"[^>]*>English[\s\S]*?Español/, `${page}: main pair`);
    const list = band.match(/data-list-object="lang-band"[\s\S]*?<\/ul>/)?.[0] ?? '';
    for (const l of featured) {
      assert.equal((list.match(new RegExp(`lang="${l.code}"`, 'g')) ?? []).length, 1, `${page}: ${l.code} once`);
      assert.ok(list.includes(l.name) && list.includes(l.native), `${page}: ${l.code} names`);
    }
    for (const l of langs.filter((x) => !x.featured)) assert.doesNotMatch(list, new RegExp(`lang="${l.code}"`), `${page}: ${l.code} not featured`);
  }
});

test('T9 credentials are ATIEC and the labour certificate, never ATA', () => {
  for (const page of builtPages()) {
    const html = read(`dist/${page}`);
    assert.doesNotMatch(html, /American Translators Association|\bATA\b/, `${page}: no ATA`);
    if (page !== 'componentes.html') assert.match(html.match(/<footer[\s\S]*<\/footer>/)[0], /Asociación de Traductores e Intérpretes del Ecuador/, `${page}: footer credential`);
  }
  const facts = read('dist/index.html').match(/<dl[^>]*data-r4-facts[\s\S]*?<\/dl>/)?.[0] ?? '';
  const t = text(facts);
  for (const s of ['ATIEC', 'Asociación de Traductores e Intérpretes del Ecuador', 'Certificado de competencias laborales', 'Ministerio del Trabajo', '18+ años', 'Quito, Ecuador', 'Nacional e internacional']) assert.ok(t.includes(s), `facts: ${s}`);
});

test('T10 why, logos and testimonials', () => {
  const html = read('dist/index.html');
  const why = beat(html, 'why');
  assert.match(text(why), /Experiencia que genera confianza\./);
  assert.equal((why.match(/<li\b/g) ?? []).length, 4, 'four reasons');
  for (const s of ['Años de experiencia', 'Capacidad operativa', 'Soluciones integrales', 'Calidad y confidencialidad']) assert.ok(text(why).includes(s), s);
  const logos = beat(html, 'clients').match(/<ul[^>]*data-r4-logos[\s\S]*?<\/ul>/)?.[0] ?? '';
  assert.equal((logos.match(/<li\b/g) ?? []).length, 12, 'twelve logo placeholders');
  const t = beat(html, 'testimonials');
  const figures = [...t.matchAll(/<figure\b[\s\S]*?<\/figure>/g)].map((m) => m[0]);
  assert.ok(figures.length >= 3, 'three testimonials');
  for (const f of figures) assert.match(f, /<blockquote[\s\S]*<\/blockquote>[\s\S]*<figcaption/);
  for (const b of ['data-r4-prev', 'data-r4-next']) assert.match(t, new RegExp(`<button[^>]*${b}[^>]*hidden|<button[^>]*hidden[^>]*${b}`), `${b} hidden until JS`);
});

test('T12 quote start fields, steps and its three uses', () => {
  for (const page of ['index', 'contacto', 'nosotros']) {
    const html = read(`dist/${page}.html`);
    const form = html.match(/<form[^>]*data-quote-start[\s\S]*?<\/form>/)?.[0] ?? '';
    assert.ok(form, `${page}: quote start form`);
    assert.match(text(html), /Hablemos de tu proyecto El primer paso para conectar\./, `${page}: heading`);
    for (const [name, req] of [['nombre', true], ['empresa', false], ['email', false], ['telefono', false], ['servicio', true], ['detalles', false], ['consentimiento', true]]) {
      const ctl = form.match(new RegExp(`<(?:input|select|textarea)[^>]*name="${name}"[^>]*>`))?.[0];
      assert.ok(ctl, `${page}: ${name}`);
      assert.equal(/\srequired[\s>]/.test(ctl), req, `${page}: ${name} required=${req}`);
    }
    const values = [...form.match(/<select[\s\S]*?<\/select>/)[0].matchAll(/<option value=['"]([^'"]*)['"]/g)].map((m) => m[1]);
    assert.deepEqual(values, ['', 'traduccion', 'interpretacion', 'otro']);
    assert.match(form, /<button[^>]*type="submit"[^>]*>Solicitar cotización/);
    assert.doesNotMatch(form.match(/<button[^>]*type="submit"[^>]*>/)[0], /disabled/, 'submit never disabled');
    const aside = html.slice(html.indexOf(form));
    assert.match(aside, /Así de sencillo\.[\s\S]*?<ol[\s\S]*?<\/ol>/);
    assert.equal((aside.match(/<ol[\s\S]*?<\/ol>/)[0].match(/<li\b/g) ?? []).length, 3, `${page}: three steps`);
    assert.match(aside, /href="https:\/\/wa\.me\//, `${page}: WhatsApp link`);
  }
  assert.match(read('dist/index.html'), /data-remaster-beat="quote-start"[\s\S]*data-quote-start/);
  assert.doesNotMatch(read('dist/contacto.html'), /id="contact-form"/, 'old contact form replaced');
});

test('T14 Nosotros page carries its blocks', () => {
  const html = read('dist/nosotros.html');
  assert.equal(text(html.match(/<h1[\s\S]*?<\/h1>/)?.[0] ?? ''), 'Nosotros');
  for (const marker of ['data-r3-video', 'data-r4-why', 'data-r4-facts', 'data-r4-logos', 'data-r4-testimonials', 'data-quote-start']) assert.match(html, new RegExp(marker), marker);
  assert.match(html, /\[historia de Bridge/, 'story placeholder marked');
});
