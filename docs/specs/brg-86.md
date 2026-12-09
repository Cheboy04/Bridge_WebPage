# BRG-86 (prototype) — Remaster R4: client mockup, Nosotros, Blog and FAQ out

> **GitHub Issues:** `BRG-86` · **Phase:** P4 design track (before the page stories port the prototype) · **Covers:** RNF-06, RNF-09
> **Counterpart:** `BRG-87` removes Blog and FAQ from `site/`; the Laravel port stays in the P4 page stories
> **Status:** `[x]` draft · `[x]` approved (mode C; scope confirmed by the owner 2026-12-09) · `[x]` implemented (2026-12-09; design gate with the owner)

This spec turns the client's mockup, as recorded in [`r4-design.md`](../../audit/remaster-r4/decisions/r4-design.md), into a testable contract for the static reference. BRG-68 (R1), BRG-81 (R2) and BRG-84 (R3) stay in force except where §3.10 says otherwise.

## 1. Scope in this layer

**In:** header and footer menus; Home in the client's order and copy; the language band and the credentials; why Bridge, client logos and testimonials; one quote-start block (Home, Contacto, Nosotros); a new `nosotros.html`; Blog, FAQ, Home's "Cómo trabajamos", guides and closing band removed; brand docs updated in the same change.

**Out / deferred:**

- `site/` → BRG-87 (Blog/FAQ removal) and the P4 page stories.
- An English version: the switch is shown, EN is not live (ADR D3.9; owner question).
- Real form submission → P5. Bridge's own photos, client logos and testimonials → placeholder register #35, #38.

## 2. Dependencies

- **GitHub Issues:** BRG-86; BRG-87 for the system.
- **Design evidence:** `audit/remaster-r4/decisions/r4-design.md` (client mockup, owner scope 2026-12-09).
- **Vetoes:** `CLAUDE.md` §5 allows `prototype/` changes for a remaster round with an owner-approved gate; this is that round.
- **ADR (DECIDED):** D2.2 (no real client data: logos and testimonials are placeholders), D3.7, D3.8, D3.9 (no second locale in R1), D8.5, D11.2.

## 3. Technical contract

### 3.1 Menus

- Header, desktop and mobile, in this order: Inicio (`index.html`, `active=inicio`), Traducción, Interpretación, Nosotros (`nosotros.html`, `active=nosotros`), Contacto. No Blog, no Preguntas frecuentes.
- Language switch `[data-lang-switch]` in both header menus: `ES` with `aria-current="true"`; `EN` with `lang="en"`, `aria-disabled="true"`, not a link.
- Footer "Bridge" menu: Nosotros, Contacto, Solicitar cotización. Footer credential line: ATIEC, spelled out.
- No page in `dist/` links `blog.html`, `blog-articulo.html` or `preguntas-frecuentes.html`, and those files are not built.

### 3.2 Home

- Beats in order, with grounds: `arrival` white · `video` Tinta · `document-proof` white · `cabina-handoff` Tinta · `relevance` Bruma · `why` blue · `clients` white · `testimonials` Bruma · `quote-start` white. No `proof-process`, `guides`, `close` or `contact` beat.
- Hero `h1`: "Precisión en cada palabra. Confianza en cada proyecto."; lead and two lines with the client's copy; the six tiles stay (R3 §3.3).
- Video: "Bridge en video." with the client's text and a button "Conozca Bridge" → `nosotros.html`.

### 3.3 Translation (`#traduccion`)

- Kicker "Traducción escrita", `h2` "Precisión en cada palabra.", lead.
- Four rows (`data-list-object="active-rows"`): Corporativa y especializada · Jurídica y legal · Certificada · Con notarización, each with its detail.
- Callout `[data-r4-callout]` "Soluciones para grandes proyectos".
- Buttons: "Cotizar una traducción" → `cotizacion-traduccion.html`; "Ver servicios de traducción" → `traduccion-certificada.html`. No `href="#"` in the beat.

### 3.4 Interpretation (`#interpretacion`)

- `h2` "Comunicación sin barreras, en tiempo real.", lead.
- Four `li[data-r4-service]`, each a photo slot before an `h3` ("01 · Interpretación simultánea presencial", "02 · Interpretación simultánea remota (RSI)", "03 · Interpretación con sistemas portátiles", "04 · Equipos y soporte técnico") and its description.
- A photo slot is an `img` with a non-empty `alt`, or `.r4-photo-pending` with visible text "Foto pendiente" (no third-party photo without a known licence).
- Buttons: "Cotizar mi evento" → `cotizacion-interpretacion.html`; "Ver servicios de interpretación" → `interpretacion-simultanea.html`.

### 3.5 Languages and credentials

- `lang-band.html` (Home and Certified): main pair `[data-r4-main-pair]` English (`lang="en"`) ⇄ Español; then every language with `"featured": true` in `languages.json` other than `es` and `en`, once each, with its native name and `lang`; then the R3 ask block (WhatsApp and `?idioma=otro`).
- `languages.json`: featured are es, en, pt, fr, it, de, zh ("Chino mandarín", 普通话). The full list stays for the quote forms.
- Home facts `dl[data-r4-facts]`: Credenciales (ATIEC – Asociación de Traductores e Intérpretes del Ecuador; Certificado de competencias laborales – Ministerio del Trabajo), Trayectoria (18+ años), Sede (Quito, Ecuador), Cobertura (Nacional e internacional).
- No built page mentions "American Translators Association" or "ATA".

### 3.6 Why Bridge, clients, testimonials (components `why-bridge`, `client-logos`, `testimonials`)

- Why (blue): `h2` "Experiencia que genera confianza.", four items (18+ años de experiencia · Capacidad operativa · Soluciones integrales · Calidad y confidencialidad).
- Clients: `ul[data-r4-logos]` with twelve marked placeholders.
- Testimonials: `[data-r4-testimonials]` holds at least three `figure` > `blockquote` + `figcaption` (placeholders), a horizontal scroll-snap row. `[data-r4-prev]`/`[data-r4-next]` buttons are hidden without JS; with JS each scrolls by one testimonial, and `behavior` is `instant` under reduced motion.

### 3.7 Quote start (`quote-start.html`, `remaster-r4.js`)

- Kicker "Hablemos de su proyecto", `h2` "El primer paso para conectar.".
- `form[data-quote-start]` built from the field components: nombre (required), empresa (optional), email, teléfono, servicio (`select`, required: `traduccion`, `interpretacion`, `otro`), detalles (optional), consentimiento (required); submit "Solicitar cotización" (never disabled).
- Stand-in (moved from the R3 Contacto inline script): native required checks plus email-or-phone, then an in-place confirmation that takes focus; nothing is sent.
- Aside: "Así de sencillo." with three steps (`ol`), a confidentiality line and a WhatsApp link.
- Used on Home (beat `quote-start`), Contacto (replaces its form) and Nosotros. Ids are prefixed by a `uid` param.

### 3.8 Nosotros (`nosotros.html`)

- `active=nosotros`; `h1` "Nosotros" with a marked story placeholder; the video; why Bridge; the facts; client logos; testimonials; quote start.

### 3.9 Removals

- Pages `blog.html`, `blog-articulo.html`, `preguntas-frecuentes.html`; components `post-card.html`, `faq-accordion.html`; their CSS (`.faq`, `.r3-post-card`, `.r3-faq-group`, `.r2-faq-rows`).
- Certified's `faq` beat; the gallery's FAQ; Interpretation's link to the FAQ page.
- `check.mjs` takes its motion screenshot of `.process` on Certified (Home has none).

### 3.10 Changes to the BRG-68 / BRG-81 / BRG-84 contract

Superseded assertions are edited in the same commit as the code that supersedes them, and listed here as they are touched.

- BRG-68 "only the approved two pages opt into R1": Nosotros and Contacto also take `page-home-r1` (they reuse the Home chapters).
- BRG-68 "Home follows the approved story": the client's order, no `proof-process` or `close`; Home shows two service photos, the booth still as the halftone.
- BRG-68 "both pages finish the story through the shared close": Certified only; Home ends on the quote start.
- BRG-68 "built remaster keeps semantic and disclosure safeguards": the crossing decoration is asserted on Certified only.
- BRG-81 `story.home`: the client's order up to `relevance` (the later beats are included components, checked by R4 T4 on `dist/`). `story.certified`: no `faq`; `related` moves after `process` so two white grounds never touch.
- BRG-81 `listObjects`: Home `active-rows` only; Certified loses the FAQ's `active-rows`, and `plates` follows `sticky-sheet`.
- BRG-81 "every chapter heading is a monument": `clients` and `testimonials` keep the mockup's small centred headings.
- BRG-81 "Home shows the booth as a disclosed halftone": the disclosure is the photo's alt ("trama de puntos") plus the "Fotografías provisionales" note.
- BRG-81 browser "decorations stay inside their section": text inside the testimonial row is skipped (it scrolls sideways by design). "the sheet follows the steps": Certified only.
- BRG-84 T3: the band lists featured languages only; every item must match `languages.json` (R4 T8 owns the list). T6: the crossing left Home. T8: the video copy is the client's, no placeholder. T11: no link to the FAQ page. T18: menus link Nosotros and Contacto; Nosotros is back. T19: Contacto only (blog and FAQ pages gone); browser T19 replaced by R4 T13.

## 4. Acceptance criteria → tests

Runner: `node --test` (`npm test` builds first). Contract tests in `prototype/tests/remaster-r4.test.mjs`; browser tests in `prototype/tests/remaster-r4.browser.test.mjs` on `dist/` (port 4177). `check.mjs` is the last gate.

| # | Test | What it asserts | How we prove it FAILS (C3) |
| --- | --- | --- | --- |
| T1 | contract: header menus follow the client's order | §3.1 order, `active`, no Blog/FAQ | swap Nosotros and Contacto |
| T2 | contract: language switch shows ES current and EN not live | §3.1 switch | make EN a link |
| T3 | contract: Blog and FAQ are gone from every built page | §3.1, §3.9 | restore the footer Blog link |
| T4 | contract: Home beats follow the client's order and grounds | §3.2 | put `relevance` before `document-proof` |
| T5 | contract: hero and video carry the client's copy and calls | §3.2 | point "Conozca Bridge" to `#` |
| T6 | contract: translation beat has four rows, the callout and real links | §3.3 | drop "Con notarización" |
| T7 | contract: interpretation items carry a photo slot before the text | §3.4 | empty one `alt` |
| T8 | contract: language band shows the main pair and the featured list | §3.5 | unfeature `zh` in the JSON |
| T9 | contract: credentials are ATIEC and the labour certificate, never ATA | §3.5 | restore the ATA line in the footer |
| T10 | contract: why, logos and testimonials | §3.6 | drop one logo placeholder |
| T11 | browser: testimonial buttons move one item; hidden without JS | §3.6 | step by two items |
| T12 | contract: quote start fields, steps and its three uses | §3.7 | remove `required` from servicio |
| T13 | browser: quote start needs email or phone, then confirms in place | §3.7 | drop the email-or-phone rule |
| T14 | contract: Nosotros page carries its blocks | §3.8 | remove the testimonials include |
| T15 | gate: `npm test` + `check.mjs` on every page at 1440/390/320 | D11.2 | — (gate) |

## 5. Implementation notes

The calls the agent took alone (also in the design record §3):

- **T1–T2:** the switch is a `div role="group"`; ES is `aria-current`, EN a `button` with `aria-disabled` and a "(próximamente)" text, 44 px targets. A `p` or `span` with `aria-label`/`aria-disabled` fails axe.
- **T4:** Nosotros and Contacto take `page-home-r1` so the shared R2 chapter styles apply to the quote start and why Bridge without re-scoping R2.
- **T4–T5 (hero):** one sentence per line at most 3 rem and the service line in small type, so heading, lead and button share the 1440×900 view (R3 T2 found the button at 1043 px; now 870 px). Section headings stay Literata (brand) but smaller than the R2 monuments, closer to the mockup's sentence headings.
- **T6:** only "Certificada" links (to the certified page); the other rows have no page in the prototype, so they are plain text rather than `href="#"`. The R3 crossing left Home with the client's table.
- **T7:** item 01 is the booth halftone (interim photo, consent held by Bridge, register #27/#28), item 04 the Commons booth row (credited under the list); 02 and 03 are "Foto pendiente" frames (register #38). The mockup's big lead photo is dropped.
- **T8:** Mandarin becomes "Chino mandarín" (普通话) in the data and both quote forms.
- **T12:** the test first looked for `value="…"`; the select options are written with single quotes, so the regex accepts both (ping-pong: the test was wrong, the markup was right).
- **Removals:** CSS left unused by R4 and isolated in R3 (`.r2-booth img` band, `.r3-docproof-grid`, `.r3-ledger-3`, `.r1-crossing` margin) is deleted. The R1/R2 rules for the old Home pieces (`r1-source/target/signed`, `r2-booth`, `r2-rows`, `r2-numbered`, `r2-facts-line`, `r2-ledger-4`) share selector lists with live Certified rules; they stay (dead but harmless) and the port copies only what a page uses.

**C3 (2026-12-09).** Runner: one mutation, build, run that one test, restore in `finally`. 14 mutations, 14 red, 0 survived.

| Test | Mutation | Result |
| --- | --- | --- |
| T1 | swap Nosotros and Contacto in the desktop menu | red |
| T2 | EN becomes a link | red |
| T3 | restore the footer Blog link | red |
| T4 | swap `relevance` and `document-proof` | red |
| T5 | "Conozca Bridge" → `#` | red |
| T6 | drop "Con notarización" | red |
| T7 | empty the item 04 `alt` | red |
| T8 | unfeature `zh` in the JSON | red |
| T9 | restore the ATA line in the footer | red |
| T10 | drop one logo placeholder | red |
| T11 | step by two testimonials | red |
| T12 | servicio not required | red |
| T13 | drop the email-or-phone rule | red |
| T14 | remove the testimonials include from Nosotros | red |

**T15 gate (2026-12-09).** `npm test` 57/57. `check.mjs` on all 10 pages at 1440/390/320 with reduced motion: 0 axe violations, no overflow, 0 console errors. Its small-target list holds only the 24 px checkboxes inside 44 px labels and the native file input, the same as on `develop` (WCAG 2.5.8 minimum is 24 px).

**Known limits.**
- Client logos, testimonials, the Nosotros story and two photos are placeholders (register #38). The client-logo row renders in the site only with six or more permitted logos (`DIRECTION.md` §10).
- Without JS the quote start POSTs to a static page (405 on the dev server), like the other prototype forms; P5 decides whether it is a third lead form.
- EN is not live (ADR D3.9). `Settings.ata_text` now holds the ATIEC line; renaming the column is an ERD question for later.


## 6. Spec change log

- `2026-12-09` — §3.7 script is `remaster-r4.js`; §3.10 superseded assertions; §5 notes, C3 table, T15 gate.
- `2026-12-09` — created from the client's mockup (R4 design record).
