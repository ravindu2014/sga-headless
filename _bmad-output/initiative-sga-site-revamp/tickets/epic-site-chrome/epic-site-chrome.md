---
type: epic
title: Site chrome
parent: initiative-sga-site-revamp
sources:
  - initiative-sga-site-revamp/initiative-sga-site-revamp.md
companions:
  - initiative-sga-stage-1/ux-sga-stage-1/DESIGN.md
  - initiative-sga-stage-1/ux-sga-stage-1/EXPERIENCE.md
  - initiative-sga-site-revamp/tickets/epic-site-chrome/architecture-site-chrome/architecture-site-chrome.md
covers: ["R1", "R2", "R3"]
refined: true
risk: medium
---

# Site chrome

## Description

The shared frame for every existing page: one frosted overlay header, a menu, a full-bleed interior hero, a dark footer, and a floating WhatsApp button, in English and Sinhala.

## Outcome

A visitor on any existing page sees the same frosted overlay header, with the SGA logo, and can open the menu and reach WhatsApp.

## Requirements

1. **R1 (parent R1):** Every existing page shows one frosted overlay header, the menu, the dark footer, and the floating WhatsApp button, in English and Sinhala, on a phone and on a desktop. The header is the SGA logo, the six existing links, and the language switch, sitting on top of the page as a translucent dark bar with a light blur. It does not turn into a white slab while scrolling. No page adds a second header. Services, About, FAQ, Contact, and the catalogue use the full-bleed interior hero shell, with photography running under the bar. Home and a vehicle page do not use that hero.
2. **R2 (parent R2):** Latin text in that frame is large, bold, and uppercase, with wide letter-spacing, where it is a headline. Sinhala keeps that size and is not forced into uppercase.
3. **R3 (parent R3):** The header shows the SGA logo and SGA words. The frame does not show the Elite Cars wordmark, Dubai showrooms, an exotic brand list, testimonials, or media stories.

## Constraints

1. **C1 (parent C1):** This epic adds none of the pages listed as out.
2. **C2 (parent C2):** The WhatsApp button starts a WhatsApp handoff. It does not store an enquiry.
3. **C3 (parent C4):** The header does not add a phone control, a shop button, or an account control. Nav links are not uppercased.

## Done when

1. Home and one interior page show the same frosted overlay header, and an interior page shows the full-bleed hero under that bar, in English and in Sinhala.
2. On a phone the menu opens under the bar, and on a desktop the links sit in the header. The footer and WhatsApp button are on the page.
3. The header shows the SGA logo, and none of the Elite-only content in R3 appears in the frame.
4. The frame is on the deployed site.

## Boundaries

- Belongs here: header, menu, interior hero shell, footer, WhatsApp button, and the Latin and Sinhala headline rule for that frame.
- Belongs to siblings: the body of Services, Home, the catalogue, a vehicle page, About, FAQ, and Contact.
- Must not change: the language switch still changes the locale. Enquiry is not stored. Content width stays as already shipped.

## References

- parent — `_bmad-output/initiative-sga-site-revamp/initiative-sga-site-revamp.md`, Requirements R1, R2, R3
- design — `_bmad-output/initiative-sga-stage-1/ux-sga-stage-1/DESIGN.md`, Site header
- behavior — `_bmad-output/initiative-sga-stage-1/ux-sga-stage-1/EXPERIENCE.md`, Site header
- header architecture — `_bmad-output/initiative-sga-site-revamp/tickets/epic-site-chrome/architecture-site-chrome/architecture-site-chrome.md`, AD-1 through AD-5

## Notes

- Decision: 2026-12-11 — the tracer is story 1, the dark header on Home. The menu is next because that drawer was the least certain piece.
- Decision: 2026-12-11 — the shared look lives here. Later epics wait on this epic. No separate architecture spine.
- Decision: 2026-12-11 — story 6 is the refactor sweep. It cleans only what the other stories deferred.
- Decision: 2026-12-12 — story 1 is still the tracer, now the white header on Home and one interior page. The dark header, the navy link band, the uppercase nav links, and the phone in the header are withdrawn. The menu is a white panel under the bar, not a full-screen lock.
- Decision: 2026-12-12 — the header design and the header architecture are adopted. AD-1 through AD-5 bind how the header is built. The 2026-12-11 line that said no architecture spine is withdrawn for the header.
- Decision: 2026-12-12 — stories 1.3 and 1.4 stay as written. The owner confirmed the full-bleed hero and the dark footer. The white header is unchanged.
- Decision: 2026-12-12 — stories 1.3, 1.4, and 1.5 each wait on the chrome story before them, because they edit the same frame. None of the six stories needs a person. The catalogue uses the hero from story 1.3. Home and a vehicle page do not.
- Decision: 2026-12-12 — AD-3 is adopted with the other header rules. The bar is one row, 4rem, and the menu uses that same offset. On a phone the six links are in the menu, not in the row.
- Decision: 2026-12-12 — the frosted overlay header replaces the opaque white sticky bar. Story 1.7 delivers it. AD-2’s ban on a transparent header is withdrawn for this look. DESIGN and EXPERIENCE white-bar lines are superseded.
