# Handoff v14 — Bridge Traducciones (website)

**Date:** 2026-12-10 · **Phase:** P4 Public site · **Layer:** prototype
**Session focus:** R5 (`BRG-89`) implemented end to end in mode C: spec, red, green, C3, review, artifact republished, PR to `develop`.

> Continues [`HANDOFF_v13.md`](HANDOFF_v13.md). Branch `feature/BRG-89-remaster-r5`, cut from the R4 head `d23ce1c`; everything committed and pushed; PR to `develop` linking #89.

## 1. Executive status

- R5 is built per [`docs/specs/brg-89.md`](../../specs/brg-89.md): split section heads, Home hero keyword trail, translation rows as links + Tinta band, Certified hero rebalance with summary strip, R2 crossed band removed, sticky "Qué recibes" column, FAQ blocks with FAQPage JSON-LD (Certified, Interpretation, Contacto), ProfessionalService JSON-LD on every page, tú voice site-wide.
- `npm test` 70/70; `check.mjs` on all 10 pages at 1440/390/320: 0 axe violations, no overflow, no console errors.
- The artifact "Bridge Traducciones" (public link, same URL) shows R5: https://claude.ai/artifact/CiF49DJxMLpuuL3QDxbRAm (version `1796943147-4b46`).
- PR #88 (R4) is still open; the R5 PR is stacked on it. Merge #88 first.

## 2. GitHub Issues

- #89 referenced by every commit and the PR. Nothing else written to the board.

## 3. Decisions of the session (agent, flagged in the PR)

1. **Row targets stay inside R3's form model** (BRG-84 T14, r3-design §4: notarisation is an add-on checkbox, not a service): Corporativa → `?servicio=escrita`, Jurídica → `?servicio=legal`, Con notarización → `?servicio=certificada&notarizacion=1`; `quote-form.js` ticks `#need-not`. The design record's new select options were not added.
2. **The main pair leaves `lang-band`** into `main-pair.html`; the band includes it only with `pair="1"` (Certified).
3. **Literata italic axis loaded** (Google Fonts URL); R4 hero cap 3rem → 2.8rem so each sentence stays on one line at 1440.
4. **R4 `.r4-rows li` → `.r4-rows > li`**: it also styled the nested tags.
5. **Before/after side column sticks only from 40rem viewport height** (review finding; it is 579 px tall).
6. **"90 días [plazo por confirmar]"** kept in the Contacto FAQ to match the forms (D7.1 period OPEN).
7. **"Fiel al original." keeps open space at its right** now the band is gone; left on purpose, for the owner to judge on the artifact.

## 4. Evidence

- Red commit `c694f30` (12 tests red for the right reasons). Green `ba83561`, review fixes `f7f2b8e`.
- C3: 19 mutations, all red after strengthening; two T5 single mutations are equivalent (local `no-preference` guard and global reduced-motion reset each hold alone), one T10 mutation was too weak. Table in spec §5.
- Independent review: approve, no critical/high; fixes and justifications in spec §5.

## 5. Files of the session (agent)

- Docs: `docs/specs/brg-89.md`, `brand/DIRECTION.md` §8, `docs/backlog/sprints/phase-04.md`, `docs/placeholder-register.md` (#39), this handoff.
- Prototype: `build.mjs` (FAQ JSON-LD), new `remaster-r5.css`, `main-pair.html`, `ba-evidence.html`, `faq-accordion.html` (restored); pages, components, JS and R2/R4/sig-documento CSS edited; tests `remaster-r5*.mjs` new, R1–R4 tests updated citing BRG-89 §3.8.

## 6. Operational traps

1. **Never pass a browser test file to `node --test --test-name-pattern` when no test in it matches**: its Chrome stays open and the process never exits (the C3 runner hung 19 min). Pass the browser file only for tests that live in it, and give each run a timeout.
2. **Reduced motion is guarded twice** (local `no-preference` blocks + the global `animation: none !important` in `app.css`): a C3 mutation must break both.
3. **The GateGuard hook blocks `rm -rf`, first writes of new files and long heredoc + commit + push chains**: stage the publish in a new folder, state the facts it asks for, and commit and push as separate calls.
4. Still valid from v13: artifact publish steps (trap 1 there; the redirect `index.html` now also carries a `claude:search` meta); browser test ports 4174–4178 taken (next round: 4179); `ls | sort -V` for handoffs; `fuser -k <port>/tcp`; motion-on axe false contrast; stage files by name (`brand/logo.zip` and the client's `.docx` are the owner's, never commit); pinned Playwright from `check.mjs`.

## 8. Ordered next steps

1. Owner: review R5 on the artifact; merge #88, then the R5 PR.
2. If #88 merges first, `git merge origin/develop` into the R5 branch (no rebase of pushed history).
3. Carried: P4 start gate (owner approves the prototype design), BRG-87 (Blog only) needs the ERD slice approved first; brg-39 / `BRG-49` Ready; brg-33 hosting checks; mail provider (ADR open #7) before P5.
