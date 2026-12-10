# BRG-89 (prototype) — Remaster R5: space, emphasis, tú voice and per-service FAQ

> **GitHub Issues:** `BRG-89` (#89) · **Phase:** P4 design track (before the page stories port the prototype) · **Covers:** RNF-06, RNF-09
> **Status:** `[x]` draft · `[x]` approved (mode C; scope approved by the owner 2026-12-10) · `[ ]` implemented

This spec turns the owner's review of the R4 artifact, as recorded in [`r5-design.md`](../../audit/remaster-r5/decisions/r5-design.md), into a testable contract for the static reference. BRG-68 (R1), BRG-81 (R2), BRG-84 (R3) and BRG-86 (R4) stay in force except where §3.8 says otherwise.

## 1. Scope in this layer

**In:** a split section head on every page; the Home hero (keyword emphasis, two text tiers, credits to the footer); the translation rows as links and the large-projects Tinta band; the Certified hero, the R2 crossing band removed, the before/after side column; per-service FAQ blocks with `FAQPage` JSON-LD and an `Organization` JSON-LD; the whole site in tú (`brand/DIRECTION.md` §8 first).

**Out / deferred:**

- `site/`: the P4 page stories port R5. `BRG-87` now removes only the Blog; the `Faq` entity stays.
- Real form submission (P5); the English locale (ADR D3.9); animation libraries (ADR D3.7 unchanged).
- FAQ facts Bridge has not given (delivery times, acceptance per institution, payment methods, lead time, platforms, coverage outside Quito): marked placeholders, register #39.

## 2. Dependencies

- **GitHub Issues:** BRG-89; R4 PR #88 (R5 is built on its head `d23ce1c`).
- **Design evidence:** `audit/remaster-r5/decisions/r5-design.md` (owner scope 2026-12-10, all items).
- **Vetoes:** `CLAUDE.md` §5 allows `prototype/` changes for a remaster round with an owner-approved gate; this is that round.
- **ADR (DECIDED):** D2.2 (no real Bridge data: JSON-LD contact data are the placeholders), D3.7 (vanilla JS, one signature moment per page, complete at rest), D3.8, D3.9, D11.2.

## 3. Technical contract

### 3.1 Split section head (`.r5-head`, every page)

- Markup: `div.r5-head[data-r5-head]` > `div.r5-head-title` (kicker and heading) + `div.r5-head-side` (lead, or something better, §3.2–§3.4). One class in `remaster-r5.css`, not scoped to a page class, used by every page.
- At ≥ 64rem: two columns, bottom-aligned; the content under the head stays full width. Under 64rem: stacked, as before.
- Rule (all site pages, 1440 px): no `h1`/`h2` in `main` whose parent is wider than 900 px has a `p.lead` as its next sibling. Headings that sit in a narrow column beside their content already use the space and are not touched.
- Right-hand content where it beats the lead:
  - **Home, Especialización:** the main-pair card (`[data-r4-main-pair]`), moved out of the band into its own `main-pair` component; `lang-band` includes it only with `pair="1"` (Certified).
  - **Home, Interpretación:** the three modes as chips (`ul[data-r5-modes]`: Presencial · Remota (RSI) · Híbrida) above the lead.
  - **Por qué Bridge:** split head; the "18+" mark becomes a large numeral (`.r5-numeral`) that anchors the row of four.

### 3.2 Home hero

- `h1` text unchanged; "palabra" and "proyecto" are `em.r5-key` (Literata italic) with the dot trail under them. The trail draws once on load in CSS under `prefers-reduced-motion: no-preference`; at rest (reduced motion) it is drawn. Not a second signature moment (the tiles are).
- Kicker: "Bridge Traducciones · Quito, Ecuador · alcance internacional". Two text tiers: the lead, with the three services in `strong`, and the promise line `.r4-hero-line`. No `.r1-service-line` in the hero.
- The tile photo credits leave the hero and become a credits line in the footer (`[data-r5-credits]`, every page), licence attribution kept (CC BY-SA 2.0 link).

### 3.3 Translation rows and the large-projects band (Home `#traduccion`)

- Each of the four rows in `ul.r4-rows[data-list-object="active-rows"]` is one link `a.r5-row` wrapping its `h3` and its examples as tags (`.r5-tags`, at least two `li` each).
  - Certificada → `traduccion-certificada.html`.
  - Corporativa y especializada → `cotizacion-traduccion.html?servicio=escrita`; Jurídica y legal → `?servicio=legal`; Con notarización → `?servicio=certificada&notarizacion=1`. The service list stays as R3 decided (BRG-84 T14: notarisation is an add-on checkbox, not a service); `quote-form.js` preselects the service and, with `notarizacion=1`, ticks `#need-not`.
- Motion: on hover/focus the row tints and the arrow slides in; the arrow is visible at rest; no slide under reduced motion; `:focus-visible` outline.
- `[data-r4-callout]` becomes a Tinta band (`mode-cabina`) titled "Soluciones para grandes proyectos." with four marked points: Capacidad operativa · Consistencia terminológica · Confidencialidad · Cumplimiento de plazos.

### 3.4 Certified Translation

- **Hero:** "En resumen" (Cotización · Plazo de entrega · Entrega) leaves the sample card and becomes a three-column strip `dl[data-r5-summary]` under the buttons; the card keeps the sample and the seal. At 1440 px the two columns end within 64 px of each other: the card runs from the title to the strip, seal at its foot.
- **Band removed:** no `.r2-cross` ("Faithful to the original.") on any page, and its CSS goes. The heading "Fiel al original." stays.
- **Before/after:** `sig-before-after` gets a side column `.ba-side` (intro, then the "Qué recibes" list `ul.r2-evidence`, then the hint), param `evidence="1"`. With the slider active at ≥ 64rem the side column is `position: sticky` beside the stage. At rest it stacks above both sheets.

### 3.5 Per-service FAQ blocks and JSON-LD

- A FAQ section `[data-r5-faq]` at the end of the content of `traduccion-certificada.html` (5 questions), `interpretacion-simultanea.html` (5) and `contacto.html` (4), before the closing contact or quote block. None on Home. No FAQ page, no FAQ menu or footer link (R4 T3's page rule stays).
- Items from the restored `faq-accordion` component (`git show e27f32f`): native `details`/`summary` inside `div.faq`, marked `data-faq`; the answer is in the HTML when closed.
- Each answer 40 to 60 words, readable alone, in tú; each question phrased as a client would type it and ending in "?". Facts not on the site are bracketed placeholders.
- `build.mjs` writes one `FAQPage` JSON-LD per page from the visible items (question = summary text, answer = answer text), so the two never drift. Pages without items get none.
- `head.html` carries one `ProfessionalService` JSON-LD on every page: name, description, Quito address (`addressCountry` EC), `areaServed`, `knowsLanguage` (the featured codes in `languages.json`), the three services, `memberOf` ATIEC; telephone and email are the placeholder values (D2.2).

### 3.6 Voice: tú

- `brand/DIRECTION.md` §8 says tú, with the owner's reason (2026-12-10). Infinitive buttons stay.
- Every user-facing string in `src/` (pages, components, the four scripts' messages, `aria-label`, `alt`, WhatsApp messages, `languages.json`) addresses the reader as tú. The test forbids `usted` and a list of usted-only forms (imperatives and `le`/`su` patterns, §4 T12) in built pages and scripts. Grep is a start; each `su` was read.

### 3.7 Motion budget

- New motion: the hero keyword trail (once, CSS) and the row hover. Both CSS, both off under reduced motion. No new script.

### 3.8 Changes to earlier contracts

Superseded assertions are edited in the commit that supersedes them, citing "BRG-89 §3.8".

- BRG-81 "one crossed word": no crossed word on any page; decorations are the seam, stop and sheet. Browser decoration list drops `.r2-cross`.
- BRG-84 T11: Interpretation keeps no comparison section, but now has the FAQ block (§3.5).
- BRG-86 T3: the FAQ **page** and links stay gone; `faq-accordion` and `.faq` return as per-service blocks.
- BRG-86 T5, T12 and any copy assertion: the tú text ("Conoce Bridge", "Descubre quiénes somos", "Hablemos de tu proyecto").
- BRG-86 T8: on Home the main pair sits in the Especialización head, not inside the band.
- BRG-86 §3.3 "only Certificada links": all four rows link (§3.3).

## 4. Acceptance criteria → tests

Runner: `node --test` (`npm test` builds first). Contract tests in `prototype/tests/remaster-r5.test.mjs`; browser tests in `prototype/tests/remaster-r5.browser.test.mjs` on `dist/` (port 4178). `check.mjs` is the last gate.

| # | Test | What it asserts | How we prove it FAILS (C3) |
| --- | --- | --- | --- |
| T1 | browser: no wide heading stacks its lead | §3.1 rule on every site page at 1440 | unwrap the Home translation head |
| T2 | browser: split head is two columns at 1440, stacked at 390 | §3.1 layout | drop the ≥ 64rem grid |
| T3 | contract: the head's right side holds the pair, the modes and the numeral | §3.1 Home specials | put the pair back in the band on Home |
| T4 | contract: hero keywords, two tiers, kicker, credits in the footer | §3.2 | restore the service line |
| T5 | browser: keyword trail drawn at rest, animated with motion | §3.2 | animate under reduced motion |
| T6 | contract + browser: four rows are links with tags; their targets prefill the form | §3.3 | point Jurídica to `#`; drop the `notarizacion` prefill |
| T7 | contract: large-projects band on Tinta with four points | §3.3 | drop one point |
| T8 | contract: Certified hero summary strip, no crossing band | §3.4 | restore `.r2-cross` |
| T9 | browser: Certified hero columns end together; side column sticky | §3.4 | remove `position: sticky`; stop stretching the card |
| T10 | contract: FAQ blocks, exact item counts, 40–60 words, on the three pages only | §3.5 | add a sixth question; cut an answer under 40 words |
| T11 | contract: FAQPage JSON-LD matches the visible items; Organization on every page | §3.5 | edit one question in the JSON-LD generator; drop the ProfessionalService type |
| T12 | contract: tú across pages and scripts | §3.6 | put back "Conozca Bridge" |
| T13 | gate: `npm test` + `check.mjs` on every page at 1440/390/320 | D11.2 | — (gate) |

## 5. Implementation notes

The calls the agent took alone:

- **§3.1 rule:** it measures the heading's parent (> 900 px at 1440), so headings already in a narrow column beside their content (Interpretation page, quote forms) are not forced into the split. Pages split: Home (translation, interpretation, languages, why, quote start), Certified (samples, price, languages, process), Contacto and Cotización (`h1` + lead), and the quote start on Nosotros.
- **§3.1 Especialización:** the lead stays under the title on the left; the right side is the pair card. **Why:** from 40rem every reason's mark sits in a 4.5rem slot, so the "18+" numeral and the icons share one line.
- **§3.2:** the Google Fonts URL now loads Literata's italic axis (the italic was synthesised before; the testimonial quotes gain the real italic too). The R4 hero cap goes from 3rem to 2.8rem, edited in R4's rule rather than overridden: with the italic keywords, 3rem broke the second sentence at 1440. The second sentence gets a 0.22em top margin so the first trail does not touch it.
- **§3.3 ping-pong:** the first draft added `corporativa` and `notarizacion` to the service select; the full suite went red on BRG-84 T14 (R3 decided notarisation is an add-on checkbox, r3-design §4). The rows now route inside that model and the form ticks the checkbox; T6 was rewritten to match and a browser check proves the prefill. R4's `.r4-rows li` became `.r4-rows > li`: it also styled the nested tags.
- **§3.4:** the sample card stretches in its grid row (`align-self: stretch` over R3's `align-items: start`) with the seal at its foot. "Fiel al original." keeps open space at its right now the band is gone: it is the signature heading over the two-column stage, so the space is left on purpose and flagged to the owner.
- **§3.5 grounds:** Certified `related` (white) → `questions` (Bruma) → `close` (Tinta); on Interpretation the contact block moves to white so the FAQ (Bruma) and contact alternate; on Contacto the quote start goes back to white with the FAQ (Bruma) between. FAQ headings are monuments on the R1 pages (R2 "every chapter heading is a monument") and `t-h2` on Interpretation. The Organization JSON-LD sits in `head.html`, so every page (the gallery too) carries it.
- **§3.6:** T12 skips `name="…"` attributes (`necesita[]` is the form's API) and leaves "su idioma" off the list (the attendees' language, third person). Every remaining `su`/`sus` was read: institutions, attendees, interpreters, companies and the testimonial placeholder. FAQ answers avoid third-person "necesita" so the list stays strict.
- **C3** (each mutation built, the named test run, the source restored):

| Test | Mutation | Result |
| --- | --- | --- |
| T1 | unwrap the Home translation head | red |
| T2 | drop the ≥ 64rem grid | red |
| T3 | put the pair back in the band on Home | red |
| T4 | restore the hero service line | red |
| T5 | wrap the trail in `@media all` | survived: the global reduced-motion reset in `app.css` (`animation: none !important`) still stops it, an equivalent mutant |
| T5 | drop that global reset | survived: the local `no-preference` guard still holds |
| T5 | both at once | red |
| T6 | point Jurídica to `#` | red |
| T6 (browser) | drop the `notarizacion` prefill | red |
| T7 | drop one band point | red |
| T8 | restore `.r2-cross` | red |
| T9 | remove `position: sticky` | red |
| T9 | stop stretching the sample card | red |
| T10 | add a sixth question to Certified | red |
| T10 | cut one Contacto answer to 42 words | survived: still in range, the mutation was too weak |
| T10 | cut it to 30 words | red |
| T11 | edit one question in the JSON-LD generator | red |
| T11 | change the ProfessionalService type | red |
| T12 | put back "Conozca Bridge" | red |

- **Independent review** (one agent pass over `d23ce1c..HEAD`, verdict approve, no critical or high findings):
  - Fixed: the FAQ JSON-LD decodes HTML entities and drops the space a stripped inline tag leaves before punctuation; `<summary>` may carry attributes; a page with `data-r5-faq` and no readable items fails the build.
  - Fixed: the before/after side column (579 px) sticks only from 40rem of viewport height; at 1366×600 it stays in the flow.
  - Kept: "90 días [plazo por confirmar]" in the Contacto FAQ is the placeholder the quote forms have carried since R3 (D7.1 period OPEN); changing one copy alone would split them.
  - Kept: the `data-faq` mention in the `faq-accordion` comment (the build matches `<details`, not the word).
- **Superseded tests (§3.8):** R1 browser handle label "Desliza"; R2 story adds `questions`, no crossed word, browser decoration list; R3 T11, T16, T17; R4 T3, T5, T8, T12. Each edit cites BRG-89 §3.8.

## 6. Spec change log

- `2026-12-10` — created from the R5 design record (owner scope 2026-12-10).
- `2026-12-10` — §3.1 pair param, §3.3 row targets (R3 notarisation model), §3.4 card stretch, §4 T6/T9/T10/T11 updated to what was built; §5 filled (notes, C3, review).
