# Remaster R4 — design record (client mockup)

**Date:** 2026-12-09 · **Status:** direction given by the client, scope confirmed by the owner 2026-12-09 · **Track:** P4 design track (prototype), after BRG-84 (R3)
**Source:** the client's document with copy and a layout mockup (six captures), relayed by the owner on 2026-12-02. The document stays outside the repo: it carries Bridge's copy and the mockup's third-party photos.

## 1. Intent

The client took the R3 prototype and drew the site they want on top of it: same system (grounds, type, list objects, amber accents), a different order, final copy for the top of Home, a photo per interpretation service, and a single short quote start instead of a "how we work" section. R4 applies it so the owner can give the P4 start gate on a design the client already recognises.

Success: the owner approves R4 as the P4 start gate.

## 2. What the client asked (owner-confirmed)

1. Menu: Inicio · Traducción · Interpretación · Nosotros · Contacto · ES/EN. No Blog.
2. Home hero copy: "Precisión en cada palabra. Confianza en cada proyecto." plus three lines (final copy from the client).
3. Video section: "Bridge en video." with the client's text and the "Conozca Bridge" call.
4. Services before languages; interpretation items get a photo before the description, with the longer descriptions.
5. Languages and credentials as in the mockup; credentials add "Certificado de competencias laborales – Ministerio del Trabajo" and spell out ATIEC (Asociación de Traductores e Intérpretes del Ecuador).
6. Why Bridge, client logos and testimonials as in the mockup.
7. No "Cómo trabajamos" section: go straight to "Solicite una cotización" and explain the steps next to the form.
8. No simulator add-ons; keep the page short.
9. Owner (2026-12-09): Blog and FAQ leave the prototype and the system (the system part is BRG-87).

## 3. Calls the agent took (flagged for the owner)

1. **The mockup's photos are not used.** One carries a third-party credit; the others have no known licence. The section's large lead photo is dropped (the item photos carry the section). Item 01 uses the interpreters-at-the-desk photo and item 04 the Commons booth row, both already credited; items 02 (remote) and 03 (portable systems) show a marked "foto pendiente" frame until Bridge supplies its own (register #35).
2. **ES/EN is shown, EN is not live.** ADR D3.9 keeps a second locale out of R1. The switch shows ES as current and EN as not yet available; turning it on is an owner decision with an ADR change.
3. **FAQ means the whole entity**, so the FAQ block on Certified Translation and the gallery's FAQ also go. If the owner wants per-service FAQs back, they return with the entity in BRG-87.
4. **Hero tiles stay.** The mockup does not show the hero visual; the client approved the tiles in R3.
5. **One quote start, two places.** The mockup's form + three steps is one component used on Home (last section) and on Contacto (replacing its form). The two detailed quote forms (translation, event) stay; the header button still opens the chooser.
6. **"Conozca Bridge" leads to Nosotros**, a new page assembled from the shared blocks (video, why Bridge, credentials, clients, testimonials, quote start) and a marked story placeholder.
7. **Language band follows the mockup:** the main pair (English ⇄ Spanish) and the five featured languages; the full list stays in `languages.json` for the quote forms.
8. **Testimonials are a scroll-snap row with previous/next buttons**, complete without JS; logos and testimonials are marked placeholders (Bridge supplies them; Settings/CMS in the site).
9. **The R2 closing band ("original → traducción → firma") leaves Home**, which now ends on the quote start (client: shorter page). It stays on Certified.
