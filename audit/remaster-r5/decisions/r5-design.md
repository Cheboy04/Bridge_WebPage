# Remaster R5 — design record (space, emphasis, tú voice, per-service FAQ)

**Date:** 2026-12-10 · **Status:** scope approved by the owner 2026-12-10 (all items, no further gate before implementation) · **Track:** P4 design track (prototype), after BRG-86 (R4)
**Issue:** `BRG-89` (#89) · **Spec to write:** `docs/specs/brg-89.md` · **Source:** the owner's review of the published R4 artifact (claude.ai artifact "Bridge Traducciones", republished with R4 on 2026-12-10), nine screenshots at about 1440 to 1800px.

## 1. Intent

The owner's rule for R5: be professional and **use the space with purpose**. That does not mean filling every gap; it means a gap is either deliberate or it holds something useful. R4 leaves large empty areas beside one-column section heads, under the Certified hero and beside the before/after slider. R5 fixes the cause once (the section head), rebalances the two heroes, gives the plain rows some life, moves the voice to tú and brings FAQs back as per-service blocks for search and AI answer engines.

Success: the owner approves R5 as the P4 start gate; `check.mjs` green on every page at 1440/390/320.

## 2. What the owner asked, and how R5 answers (all approved 2026-12-10)

### 2.1 Home hero: the title reads flat (screenshot 1)

- Emphasise the two keywords of the title: "Precisión en cada **palabra**. Confianza en cada **proyecto**." Keywords in Literata italic with the brand's dot trail drawn under them. It draws once on load; under `prefers-reduced-motion` it is drawn at rest. Not a colour change alone.
- Three text tiers become two: the lead (the three services in semibold: *interpretación simultánea*, *traducción escrita*, *traducciones certificadas*) and the promise line ("Conectamos personas, negocios y culturas…"). The small third line ("Servicios profesionales… en Ecuador, con alcance internacional") moves into the kicker ("Bridge Traducciones · Quito, Ecuador · alcance internacional"); it is the search line, so its words stay on the page.
- The tile photo credits leave the hero and go to a credits line in the footer (licence attribution kept, CC BY-SA).
- The hero tiles stay as the page's signature moment (R3/R4). The keyword trail is a one-time micro-motion, not a second signature moment.

### 2.2 Empty half beside section heads (screenshots 2, 4, 5, 6)

- One cause: every section head is a single text column with a max width and nothing beside it.
- Do **not** stretch text to full width (lines over 120 characters at 1440px).
- Fix once: a **split section head** at ≥ 64rem: kicker and title on the left, lead on the right, bottom-aligned; the content under the head stays full width. Under 64rem it stacks as today. One shared class/component used by every page; check every page, not only Home (Interpretación, Nosotros, Contacto, Certified, Cotización too).
- Where the right side can hold something better than the lead, it holds that:
  - **Especialización (languages, screenshot 5):** the English ⇄ Español main-pair card moves up to the right of the text instead of sitting alone, full width, below.
  - **Interpretación (screenshot 4):** the three modes (presencial, remota RSI, híbrida) as chips on the right, above the lead.
  - **Por qué Bridge (screenshot 6):** split head; "18+" becomes a large numeral that anchors the row of four.

### 2.3 Translation rows are plain (screenshot 3)

- Each of the four rows (`ul.r4-rows[data-list-object="active-rows"]` in `src/pages/index.html`) becomes a **link with motion**: on hover/focus the row tints and an arrow slides in; complete at rest, no motion under reduced motion, visible focus.
  - Certificada → `traduccion-certificada.html`.
  - Corporativa y especializada, Jurídica y legal, Con notarización → `cotizacion-traduccion.html` with the type preselected (query param; the form reads it the same way the event form reads its prefill).
- The right column shows the examples as tags (Contratos · Escrituras · Sentencias · Poderes…) instead of a grey sentence.
- "Soluciones para grandes proyectos" (`[data-r4-callout]`) leaves the grey box and becomes a Tinta band with four marked points: capacidad operativa, consistencia terminológica, confidencialidad, cumplimiento de plazos.

### 2.4 Certified Translation page (screenshots 7, 8, 9)

- **Hero imbalance:** the right card (sample + "En resumen" + seal) is much taller than the left copy, leaving a void under the buttons. "En resumen" (Cotización, Plazo de entrega, Entrega) leaves the card and becomes a three-column strip under the buttons; the card keeps the sample document and the seal. Both columns end together.
- **The strange band:** it is R2's crossed-word moment (`p.r2-cross[lang=en]` "Faithful to the original." laid across the `h2.r2-monument` "Fiel al original."). On Tinta it covers the title and reads as a bug. **Owner: remove it.** The heading "Fiel al original." stays; the page's signature moment is the before/after slider.
- **Before/after (screenshot 9):** the left column has the intro on top, the instruction note at the bottom and a void between. The "Qué recibe" list (`ul.r2-evidence`, now below the slider) moves into that column, between intro and note, and the column becomes sticky beside the slider at ≥ 64rem.

### 2.5 Voice: tú, not usted (owner decision)

- Professional, close, no slang. This reverses `brand/DIRECTION.md` §8 ("ES: usted"), so §8 is rewritten **first**, in the same change (CLAUDE.md rule 4), with the owner's reason: closer and more current, still professional.
- Note for the record: the client's own R4 copy was written in usted ("Todos sus servicios lingüísticos", "Conozca Bridge"); the owner decided to move it to tú anyway.
- Rewrite every user-facing string: pages, components, form labels and hints, error messages in `quote-form.js`, `event-quote-form.js`, `quote-thanks.js` and the quote-start stand-in, `aria-label`s, `alt` text, the WhatsApp prefilled message, `languages.json` if any string addresses the reader. Examples: "Cotiza tu traducción", "Envíanos el archivo", "Desliza", "Conoce Bridge", "Qué recibes".
- Buttons in the infinitive ("Solicitar cotización", "Cotizar una traducción") stay: they work in either voice.
- About 140 hits today (`su` 55, `necesita` 17, `sus` 16, `le`/`Le` 26, `usted`/`Usted` 15). Grep is a start, not proof: "su" also appears in third-person sentences about Bridge or a document; read each.

### 2.6 FAQs return, per service, no FAQ page (owner decision)

- Why: AI answer engines and agents look for question-and-answer passages they can quote. Honest limit: since 2023 Google shows FAQ rich results only for government and health sites; the value is being found and quoted, not the SERP look.
- Where: a block of 4 to 6 questions at the end of **Traducción certificada**, **Interpretación simultánea** and **Contacto** (general: how to send files, payment, coverage). Not on Home. No FAQ page, no FAQ menu entry (the client's menu stays).
- How: native `<details>`/`<summary>` (text in the HTML even when closed, works without JS); one `FAQPage` JSON-LD per page whose questions match the visible ones exactly; each answer readable on its own, 40 to 60 words, the question phrased as a client would type it ("¿Cuánto tarda una traducción certificada?").
- Content: written from what the site already says, in tú. **Nothing invented:** delivery times, validity before each institution, apostille, payment methods stay marked placeholders and go to `docs/placeholder-register.md` for Bridge to fill.
- The R3 `faq-accordion` component was deleted in R4; restore it from git history (`git show e27f32f:prototype/src/components/faq-accordion.html`) and adapt, rather than rewrite.
- Also add `Organization`/`ProfessionalService` JSON-LD (name, Quito, services, languages; contact data as placeholders, never real Bridge data: D2.2). It is what agents use most to understand who Bridge is.
- System: the `Faq` entity stays in `site/` (one of the few things the client should edit: admin keeps Leads, Settings, Testimonials, Clients, Faq). `BRG-87` was re-scoped on 2026-12-10 to retire only the Blog.

## 3. Constraints that still apply

- ADR D3.7: no animation library, vanilla JS, one signature moment per page, complete at rest, reduced-motion fallback. (The owner floated GSAP earlier; nothing was decided, D3.7 is unchanged.)
- Contrast computed, every pair ≥ 4.5:1; amber only on dark grounds (`brand/DIRECTION.md` §2).
- No hex in components; tokens from `@theme`.
- D2.2: no real Bridge or client data.
- D3.9: EN switch shown, not live.

## 4. Tests R5 will contradict (update them, citing BRG-89, as R4 did with "BRG-86 §3.10")

- `tests/remaster-r2.test.mjs` ~L117–120 asserts the `.r2-cross` "Faithful to the original." band; `remaster-r2.browser.test.mjs` ~L36 lists `.r2-cross`.
- `tests/remaster-r3.test.mjs` T11 (~L158–165) asserts no `<details>` / FAQ on Interpretation.
- `tests/remaster-r4.test.mjs` T3 (~L52–58) asserts no `faq-accordion` component and no `.faq` block on any page (keep the "no FAQ page / no FAQ link" part).
- `tests/remaster-r4.test.mjs` ~L77 asserts "Conozca Bridge".
- Any assertion on copy that moves to tú, on the hero's third line, or on the `[data-r4-callout]` grey box.

## 5. Order of work (suggested)

1. Spec `docs/specs/brg-89.md` (contract per item above, test list), `brand/DIRECTION.md` §8 to tú, key map and phase-04 doc; commit before tests.
2. Red: `tests/remaster-r5.test.mjs` (static) and `tests/remaster-r5.browser.test.mjs` (pick a free port; 4174–4177 are taken; use 4178).
3. Green, in this order: split section head → Home hero → translation rows and Tinta band → Certified hero, band removal, sticky column → FAQ blocks and JSON-LD → tú across the site (last, so it sweeps the new copy too).
4. `npm test`, `check.mjs` on every page at 1440/390/320, C3 table, independent review, republish the artifact (HANDOFF_v13 §6 trap 1), PR to `develop`.
