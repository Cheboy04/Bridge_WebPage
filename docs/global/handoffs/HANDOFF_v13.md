# Handoff v13 — Bridge Traducciones (website)

**Date:** 2026-12-10 · **Phase:** P4 Public site · **Layer:** prototype
**Session focus:** R4 published as an artifact for review; stack question settled (stay on Laravel); R5 (`BRG-89`) scoped and approved by the owner; nothing implemented yet.

> Continues [`HANDOFF_v12.md`](HANDOFF_v12.md). The R4 session (BRG-86) wrote no handoff; its state is in PR #88 and `docs/specs/brg-86.md`. This session's branch: `feature/BRG-89-remaster-r5`, cut from the R4 head `d23ce1c`, pushed, docs only, no PR yet.

## 1. Executive status

- R4 (PR [#88](https://github.com/Cheboy04/Bridge_WebPage/pull/88), `feature/BRG-86-remaster-r4` → `develop`) is **open, not merged**. R5 builds on top of it.
- The R4 build is live on the existing artifact "Bridge Traducciones" (same URL as R3, **public link**): https://claude.ai/artifact/CiF49DJxMLpuuL3QDxbRAm. Blog and FAQ pages were removed from the artifact.
- R5 is fully scoped and **approved by the owner, all items, no further gate before implementation**: [`audit/remaster-r5/decisions/r5-design.md`](../../../audit/remaster-r5/decisions/r5-design.md). Read it first; it is the source for the spec.

## 2. GitHub Issues

- Opened #89 `BRG-89` "Remaster R5: space, emphasis, tú voice and per-service FAQ" (milestone P4, same labels as #86).
- Edited #87 `BRG-87`: now "Retire the Blog from the system (Faq stays)"; the `Faq` entity, resource, policy and tests stay in `site/`.
- Key map updated (`docs/backlog/key-map.md`).
- Carried: #43 milestone (owner); local PHP ≥ 8.5.12.

## 3. Decisions of the session (owner, 2026-12-10)

1. **Stay on Laravel + Filament**, no static site, no Next.js + headless WordPress. Reasons given to the owner: Hostinger Business runs PHP, not a long-lived Node process (D9.1); the quote forms need a server (private uploads, signed URLs, mail, scheduled deletion: D7.1); WordPress uploads are public by default; animation does not depend on the stack. No ADR change.
2. **Filament trimmed in intent** to what the client edits: Leads, Settings, Testimonials, Clients, Faq. Only the Blog leaves now (BRG-87). Removing the `Page`, `Service`, `Language` resources was proposed and **not** decided; do not act on it without the owner.
3. **R5 scope approved** (all of `r5-design.md`): split section head, Home hero keyword emphasis, translation rows as animated links + Tinta band, Certified hero rebalance, **remove the R2 "Faithful to the original." band**, sticky before/after column, **tú voice site-wide** (`brand/DIRECTION.md` §8 changes first), **per-service FAQ blocks** with `FAQPage` JSON-LD + `Organization` JSON-LD, no FAQ page or menu item.
4. GSAP / animation libraries were floated, **not** decided: ADR D3.7 unchanged (vanilla JS only).

## 4. Evidence

- No code changed. Prototype build used for the artifact: `npm run build` on `d23ce1c`, staged with `prototype/publish/build-publish.sh`.

## 5. Files of the session (agent)

- New: `audit/remaster-r5/decisions/r5-design.md`, this handoff.
- Modified: `docs/backlog/key-map.md` (BRG-87 re-scoped, BRG-89 added).

## 6. Operational traps

1. **Artifact publish:** the existing artifact's `index.html` is a skeleton-less redirect to `inicio.html` (`<title>` + `location.replace("inicio.html")` + `<noscript>` link), not `publish/cover.html`. Steps: `cd prototype && npm run build && bash publish/build-publish.sh <scratch>/pub`, overwrite `<scratch>/pub/index.html` with that redirect, then `publish_files` with slug `5ed6ae57-2170-4506-b786-94aa13324096`, `mode: "replace"` (drops removed pages), `shared_live: "public"`, `artifact_title: "Bridge Traducciones"`, `base_version` from `get_artifact`.
2. **`faq-accordion` was deleted in R4.** Restore it with `git show e27f32f:prototype/src/components/faq-accordion.html`, don't rewrite it.
3. **Old tests assert things R5 removes** (r2 `.r2-cross` band, r3 T11 no `<details>`, r4 T3 no FAQ block, r4 "Conozca Bridge"). List in `r5-design.md` §4. Update them citing BRG-89, as R4 did with "BRG-86 §3.10".
4. **Browser test ports 4174–4177 are taken**; use 4178 for `remaster-r5.browser.test.mjs`.
5. **`ls | tail` misorders handoffs** (v10 sorts before v7). Use `ls | sort -V`.
6. Still valid from v12: `fuser -k <port>/tcp` (not `pkill -f`); motion-on axe false contrast failures (re-check in view); stage files by name (`brand/logo.zip` and the client's `.docx` in the repo root are the owner's, untracked, never commit them); Playwright MCP has no Chrome, use the pinned Playwright from `check.mjs`.

## 7. Detected drift

- `brand/DIRECTION.md` §8 says "ES: usted"; the owner decided tú on 2026-12-10. Fix it first in R5 (rule 4), before any copy changes.
- `docs/backlog/sprints/phase-04.md` "Pending (owner)" line ends at R4; add R5 (BRG-89) in R5's Task 0.

## 8. Ordered next steps

1. `git switch feature/BRG-89-remaster-r5 && git pull`. If PR #88 has merged by then, `git merge origin/develop` into the branch (no rebase of pushed history).
2. Read `r5-design.md`, `docs/specs/brg-86.md` (the R4 contract R5 overrides) and `brand/DIRECTION.md` §8.
3. Task 0: write `docs/specs/brg-89.md`, rewrite `brand/DIRECTION.md` §8 to tú, update phase-04's pending line; commit before tests.
4. Red → green in the order of `r5-design.md` §5 (tú sweep last). Mode C: no approval stops.
5. Gates: `npm test`, `node check.mjs` on every page at 1440/390/320, C3 table in the spec, one independent review; republish the artifact (trap 1); PR to `develop` linking #89; HANDOFF_v14.
6. Carried: owner merges #88 and gives the P4 start gate; BRG-87 (Blog only) needs the ERD slice approved first; brg-39 / `BRG-49` Ready; brg-33 hosting checks; mail provider (ADR open #7) before P5.
