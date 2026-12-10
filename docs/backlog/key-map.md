# Current key map of GitHub Issues

**Source of truth:** GitHub Issues, project `BRG` (tickets are referred to as `BRG-<n>`, where n is the issue number).
**Last verification:** 2026-10-16, against `gh issue list` (54 issues, #4–#57; #57 closed).

This map avoids confusing the backlog's local IDs (and the keys of earlier boards) with the current keys. GitHub Issues rules: if a row differs from the board, fix it here **after** fixing the board. Before creating a branch, the key is verified here or on the board, never deduced.

## Loaded baseline

Batch `initial`, run by the owner on 2026-10-16 (`anexo-github/imports/keys.tsv`). Issues #1–#3 are pull requests, so the first issue is #4. Within each range the numbers are consecutive except where noted.

| Scope | Local IDs | Current keys |
| --- | --- | --- |
| Epic infra (sample) | `brg-epic-infra` | `BRG-4` |
| Task brg-31 (sample) | `brg-31` | `BRG-5` |
| Other epics | `brg-epic-content`, `-site`, `-signature`, `-leads`, `-launch`, `-quality` | `BRG-6` … `BRG-11` (in that order) |
| Stories HU-01 … HU-30 | `brg-01` … `brg-30` | `BRG-12` … `BRG-41` (HU-n = BRG-(n+11)) |
| Tasks brg-32 … brg-47 | `brg-32` … `brg-47` | `BRG-42` … `BRG-57` (brg-n = BRG-(n+10)) |

Full list (one row per ticket):

| Local ID | Key |
| --- | --- |
| `brg-epic-infra` | `BRG-4` |
| `brg-31` | `BRG-5` |
| `brg-epic-content` | `BRG-6` |
| `brg-epic-site` | `BRG-7` |
| `brg-epic-signature` | `BRG-8` |
| `brg-epic-leads` | `BRG-9` |
| `brg-epic-launch` | `BRG-10` |
| `brg-epic-quality` | `BRG-11` |
| `brg-01` | `BRG-12` |
| `brg-02` | `BRG-13` |
| `brg-03` | `BRG-14` |
| `brg-04` | `BRG-15` |
| `brg-05` | `BRG-16` |
| `brg-06` | `BRG-17` |
| `brg-07` | `BRG-18` |
| `brg-08` | `BRG-19` |
| `brg-09` | `BRG-20` |
| `brg-10` | `BRG-21` |
| `brg-11` | `BRG-22` |
| `brg-12` | `BRG-23` |
| `brg-13` | `BRG-24` |
| `brg-14` | `BRG-25` |
| `brg-15` | `BRG-26` |
| `brg-16` | `BRG-27` |
| `brg-17` | `BRG-28` |
| `brg-18` | `BRG-29` |
| `brg-19` | `BRG-30` |
| `brg-20` | `BRG-31` |
| `brg-21` | `BRG-32` |
| `brg-22` | `BRG-33` |
| `brg-23` | `BRG-34` |
| `brg-24` | `BRG-35` |
| `brg-25` | `BRG-36` |
| `brg-26` | `BRG-37` |
| `brg-27` | `BRG-38` |
| `brg-28` | `BRG-39` |
| `brg-29` | `BRG-40` |
| `brg-30` | `BRG-41` |
| `brg-32` | `BRG-42` |
| `brg-33` | `BRG-43` |
| `brg-34` | `BRG-44` |
| `brg-35` | `BRG-45` |
| `brg-36` | `BRG-46` |
| `brg-37` | `BRG-47` |
| `brg-38` | `BRG-48` |
| `brg-39` | `BRG-49` |
| `brg-40` | `BRG-50` |
| `brg-41` | `BRG-51` |
| `brg-42` | `BRG-52` |
| `brg-43` | `BRG-53` |
| `brg-44` | `BRG-54` |
| `brg-45` | `BRG-55` |
| `brg-46` | `BRG-56` |
| `brg-47` | `BRG-57` |

## Work created after the load

| Key | Type | Title | Origin (session, handoff) |
| --- | ---- | ----- | ------------------------- |
| `BRG-68` | Task | Evidence-led visual remaster: direction and gated two-page prototype | 2026-10-19 owner request; remaster round 1 |
| `BRG-81` | Task | Evidence-led visual remaster R2: home and certified translation | 2026-10-21 owner request; remaster round 2 |
| `BRG-84` | Task | Remaster R3: rhythm, client changes and the remaining pages | 2026-11-05 owner and client review; remaster round 3 |
| `BRG-86` | Task | Remaster R4: client mockup, Nosotros, Blog and FAQ out | 2026-12-09 client mockup relayed by the owner; remaster round 4 |
| `BRG-87` | Task | Retire the Blog from the system (Faq stays) | 2026-12-09 owner decision; re-scoped 2026-12-10 (FAQs return per service in BRG-89) |
| `BRG-89` | Task | Remaster R5: space, emphasis, tú voice and per-service FAQ | 2026-12-10 owner review of the R4 artifact; remaster round 5 |

## Historical keys that are not reused

<!-- Keys from an earlier board that appear in old commits or branches. They stay as history and are not rewritten. -->
