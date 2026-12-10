// BRG-89 (R5) spec tests: contract checks on dist/ and src/. Browser behaviour is in remaster-r5.browser.test.mjs; check.mjs is T13.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

const path = (p) => new URL(`../${p}`, import.meta.url);
const read = (p) => { try { return readFileSync(path(p), 'utf8'); } catch { return ''; } };
const text = (html) => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').replace(/ ([.,)?])/g, '$1').replace(/([¿(]) /g, '$1').trim();
const sitePages = () => readdirSync(path('dist')).filter((f) => f.endsWith('.html') && f !== 'componentes.html');
const beat = (html, name) => {
  const start = html.search(new RegExp(`<section[^>]*data-remaster-beat="${name}"`));
  if (start < 0) return '';
  const next = html.slice(start + 1).search(/<section[^>]*data-remaster-beat=|<\/main>/);
  return html.slice(start, next < 0 ? undefined : start + 1 + next);
};
// the outer element that starts at the first match of `open`, balanced on its tag name
const element = (html, open) => {
  const start = html.search(open);
  if (start < 0) return '';
  const tag = html.slice(start + 1).match(/^\w+/)[0];
  const re = new RegExp(`<${tag}\\b|</${tag}>`, 'g');
  re.lastIndex = start;
  let depth = 0, m;
  while ((m = re.exec(html))) {
    depth += m[0].startsWith('</') ? -1 : 1;
    if (!depth) return html.slice(start, re.lastIndex);
  }
  return html.slice(start);
};
const faqItems = (html) => [...html.matchAll(/<details\b[^>]*data-faq[^>]*>([\s\S]*?)<\/details>/g)].map(([, inner]) => ({
  q: text(inner.match(/<summary[\s\S]*?<\/summary>/)?.[0] ?? ''),
  a: text(inner.replace(/<summary[\s\S]*?<\/summary>/, '')),
}));
const jsonLd = (html) => [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(([, j]) => JSON.parse(j));

test('T3 the head right side holds the pair, the modes and the numeral', () => {
  const html = read('dist/index.html');
  const lang = beat(html, 'relevance');
  assert.match(element(lang, /<div[^>]*data-r5-head/), /data-r4-main-pair/, 'main pair in the Especialización head');
  assert.doesNotMatch(element(lang, /<div class="r3-lang-band/), /data-r4-main-pair/, 'not repeated inside the band');
  const side = element(beat(html, 'cabina-handoff'), /<div[^>]*class="r5-head-side/);
  const modes = element(side, /<ul[^>]*data-r5-modes/);
  assert.deepEqual([...modes.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/g)].map((m) => text(m[1])), ['Presencial', 'Remota (RSI)', 'Híbrida']);
  assert.ok(side.indexOf('data-r5-modes') < side.search(/class="lead/), 'modes above the lead');
  const why = beat(html, 'why');
  assert.match(why, /data-r5-head/, 'why has a split head');
  assert.match(why, /class="[^"]*\br5-numeral\b[^"]*"[^>]*>18\+/, '18+ is the large numeral');
  assert.match(element(read('dist/traduccion-certificada.html'), /<div class="r3-lang-band/), /data-r4-main-pair/, 'Certified keeps the pair in the band');
});

test('T4 hero keywords, two tiers, kicker and credits in the footer', () => {
  const html = read('dist/index.html');
  const h1 = html.match(/<h1[\s\S]*?<\/h1>/)[0];
  assert.deepEqual([...h1.matchAll(/<em class="r5-key"[^>]*>([^<]+)<\/em>/g)].map((m) => m[1]), ['palabra', 'proyecto']);
  assert.equal(text(h1), 'Precisión en cada palabra. Confianza en cada proyecto.');
  const hero = beat(html, 'arrival');
  assert.equal(text(hero.match(/<p class="label[^"]*">[\s\S]*?<\/p>/)[0]), 'Bridge Traducciones · Quito, Ecuador · alcance internacional');
  assert.doesNotMatch(hero, /r1-service-line/, 'third tier gone');
  const lead = hero.match(/<p class="lead[^"]*">[\s\S]*?<\/p>/)[0];
  assert.deepEqual([...lead.matchAll(/<strong>([^<]+)<\/strong>/g)].map((m) => m[1]), ['interpretación simultánea', 'traducción escrita', 'traducciones certificadas']);
  assert.match(hero, /class="r4-hero-line"[^>]*>Conectamos personas/);
  assert.doesNotMatch(hero, /Unsplash|creativecommons/, 'credits left the hero');
  for (const page of sitePages()) {
    const credits = element(read(`dist/${page}`).match(/<footer[\s\S]*<\/footer>/)[0], /<p[^>]*data-r5-credits/);
    assert.match(credits, /Unsplash/, `${page}: tile credits`);
    assert.match(credits, /href="https:\/\/creativecommons\.org\/licenses\/by-sa\/2\.0\/"/, `${page}: licence link`);
  }
});

test('T6 the four rows are links with tags and the right targets', () => {
  const rows = element(beat(read('dist/index.html'), 'document-proof'), /<ul class="r4-rows"/);
  const items = [...rows.matchAll(/<li>\s*(<a\b[\s\S]*?<\/a>)\s*<\/li>/g)].map((m) => m[1]);
  assert.equal(items.length, 4, 'each row is one link');
  const want = [
    ['Corporativa y especializada', 'cotizacion-traduccion.html?servicio=escrita'],
    ['Jurídica y legal', 'cotizacion-traduccion.html?servicio=legal'],
    ['Certificada', 'traduccion-certificada.html'],
    ['Con notarización', 'cotizacion-traduccion.html?servicio=certificada&amp;notarizacion=1'],
  ];
  items.forEach((a, i) => {
    assert.match(a, /^<a class="r5-row"/);
    assert.equal(a.match(/href="([^"]+)"/)[1], want[i][1], want[i][0]);
    assert.equal(text(a.match(/<h3[\s\S]*?<\/h3>/)[0]), want[i][0]);
    assert.ok((element(a, /<ul class="r5-tags"/).match(/<li\b/g) ?? []).length >= 2, `${want[i][0]}: tags`);
  });
  // the targets exist in the form: the service values, and notarisation as the add-on checkbox (BRG-84 T14 keeps it out of the services)
  const form = read('dist/cotizacion-traduccion.html');
  const select = form.match(/<select[^>]*name="servicio"[\s\S]*?<\/select>/)[0];
  for (const v of ['escrita', 'legal', 'certificada']) assert.match(select, new RegExp(`value=['"]${v}['"]`), `form offers ${v}`);
  assert.match(form, /id="need-not"/, 'notarisation checkbox'); // the prefill itself: browser T6
});

test('T7 the large-projects band sits on Tinta with four points', () => {
  const band = element(beat(read('dist/index.html'), 'document-proof'), /<div[^>]*data-r4-callout/);
  assert.match(band.match(/<div[^>]*>/)[0], /\bmode-cabina\b/);
  assert.match(text(band), /^Soluciones para grandes proyectos\./);
  const points = [...element(band, /<ul/).matchAll(/<li[^>]*>([\s\S]*?)<\/li>/g)].map((m) => text(m[1]));
  assert.deepEqual(points, ['Capacidad operativa', 'Consistencia terminológica', 'Confidencialidad', 'Cumplimiento de plazos']);
});

test('T8 Certified hero summary strip, before/after side column, no crossing band', () => {
  const html = read('dist/traduccion-certificada.html');
  const copy = element(html, /<div class="r1-certified-arrival-copy/);
  const summary = element(copy, /<dl[^>]*data-r5-summary/);
  assert.deepEqual([...summary.matchAll(/<dt[^>]*>([\s\S]*?)<\/dt>/g)].map((m) => text(m[1])), ['Cotización', 'Plazo de entrega', 'Entrega']);
  assert.ok(copy.indexOf('data-r5-summary') > copy.search(/class="btn/), 'strip under the buttons');
  const sheet = element(html, /<div class="r1-certified-sheet/);
  assert.doesNotMatch(sheet, /<dl/, 'summary left the card');
  assert.match(sheet, /class="r1-certified-seal/, 'card keeps the seal');
  for (const page of sitePages()) assert.doesNotMatch(read(`dist/${page}`), /\br2-cross\b|Faithful to the original/, `${page}: no crossing band`);
  assert.doesNotMatch(read('dist/assets/app.css'), /\.r2-cross\b/, 'its CSS is gone');
  assert.match(text(html), /Fiel al original\./);
  const side = element(html, /<div class="ba-side/);
  const order = ['class="ba-head', 'class="r2-evidence', 'data-ba-hint'].map((s) => side.indexOf(s));
  assert.ok(order.every((n) => n >= 0) && order[0] < order[1] && order[1] < order[2], 'intro, Qué recibes, hint');
  assert.ok(html.indexOf('class="ba-side') < html.indexOf('data-ba-stage'), 'side column before the stage');
});

test('T10 FAQ blocks: 4 to 6 items, 40 to 60 words, on the three pages only', () => {
  const want = { 'traduccion-certificada.html': 5, 'interpretacion-simultanea.html': 5, 'contacto.html': 4 };
  for (const page of sitePages()) {
    const html = read(`dist/${page}`);
    const items = faqItems(html);
    assert.equal(items.length, want[page] ?? 0, `${page}: FAQ items`);
    if (!items.length) continue;
    const block = element(html, /<section[^>]*data-r5-faq/);
    assert.ok(block, `${page}: FAQ section`);
    assert.equal(faqItems(block).length, items.length, `${page}: all items in the one block`);
    assert.ok(html.indexOf(block) < html.lastIndexOf('<section'), `${page}: FAQ before the closing block`);
    assert.match(block, /class="faq"/);
    for (const { q, a } of items) {
      assert.match(q, /^¿[^?]+\?$/, `${page}: question "${q}"`);
      const words = a.split(/\s+/).length;
      assert.ok(words >= 40 && words <= 60, `${page}: "${q}" answer has ${words} words`);
    }
  }
  for (const page of sitePages()) assert.doesNotMatch(read(`dist/${page}`), /href="[^"]*preguntas-frecuentes/, `${page}: no FAQ page link`);
});

test('T11 FAQPage JSON-LD matches the visible items; Organization on every page', () => {
  const featured = JSON.parse(read('src/assets/data/languages.json')).languages.filter((l) => l.featured).map((l) => l.code).sort();
  for (const page of sitePages()) {
    const html = read(`dist/${page}`);
    const blocks = jsonLd(html);
    const org = blocks.filter((b) => b['@type'] === 'ProfessionalService');
    assert.equal(org.length, 1, `${page}: one ProfessionalService`);
    assert.equal(org[0].name, 'Bridge Traducciones');
    assert.equal(org[0].address?.addressLocality, 'Quito');
    assert.equal(org[0].address?.addressCountry, 'EC');
    assert.deepEqual([...org[0].knowsLanguage].sort(), featured, `${page}: featured languages`);
    assert.match(org[0].memberOf?.name ?? '', /Asociación de Traductores e Intérpretes del Ecuador/);
    assert.match(`${org[0].telephone} ${org[0].email}`, /000 0000.*bridge\.example/, `${page}: placeholder contact data only`);
    const faq = blocks.filter((b) => b['@type'] === 'FAQPage');
    const items = faqItems(html);
    assert.equal(faq.length, items.length ? 1 : 0, `${page}: FAQPage`);
    if (!items.length) continue;
    assert.deepEqual(faq[0].mainEntity.map((e) => ({ q: e.name, a: e.acceptedAnswer.text })), items, `${page}: JSON-LD equals the visible FAQ`);
    for (const e of faq[0].mainEntity) assert.equal(e['@type'], 'Question');
  }
});

test('T12 the site speaks tú, in pages and scripts', () => {
  const forms = [
    // "su idioma" is left out: the attendees' language is third person (read one by one, spec §3.6)
    'usted', 'ustedes', 'Usted',
    'Escríbanos', 'escríbanos', 'Llámenos', 'llámenos', 'Visítenos', 'visítenos', 'Envíenos', 'envíenoslo', 'Envíe', 'Cuéntenos', 'Conozca', 'Descubra', 'Deslice', 'Arrastre',
    'Indique', 'Adjunte', 'Compare', 'Seleccione', 'Marque', 'Compruebe', 'compruebe', 'Consúltenos', 'consúltenos', 'Comprímalo', 'Escriba', 'Solicite', 'solicite', 'Reciba', 'Cuente', 'Arme', 'Elija', 'Prefiere',
    'le respondemos', 'Le respondemos', 'le indicamos', 'Le indicamos', 'le confirmamos', 'le enviamos', 'le ayudará', 'le orientamos', 'le pediremos', 'le piden', 'le pida',
    'su documento', 'su evento', 'su traducción', 'su cotización', 'su proyecto', 'sus archivos', 'Sus archivos', 'su nombre', 'Su nombre', 'su caso', 'su combinación', 'su solicitud', 'su información', 'sus servicios', 'Necesita', 'necesita',
  ];
  const re = new RegExp(`(?<!\\p{L})(?:${forms.join('|')})(?!\\p{L})`, 'gu');
  const sources = [
    // form field names (name="necesita[]") are the form's API, not the voice
    ...sitePages().map((p) => [p, read(`dist/${p}`).replace(/<style[\s\S]*?<\/style>/g, '').replace(/\sname="[^"]*"/g, '').replace(/text=([^"&]+)/g, (_, t) => `text=${decodeURIComponent(t)}`)]),
    ...readdirSync(path('src/assets/js')).map((f) => [f, read(`src/assets/js/${f}`)]),
    ['languages.json', read('src/assets/data/languages.json')],
  ];
  const hits = sources.flatMap(([name, s]) => [...s.matchAll(re)].map((m) => `${name}: ${m[0]}`));
  assert.deepEqual(hits, [], 'usted forms left');
  const all = sources.map(([, s]) => s).join('\n');
  for (const s of ['Conoce Bridge', 'Qué recibes', 'Desliza', '¿Necesitas otro idioma?', 'Hablemos de tu proyecto']) assert.ok(all.includes(s), `tú text: ${s}`);
});
