---
type: epic
title: Home
parent: initiative-sga-site-revamp
sources:
  - initiative-sga-site-revamp/initiative-sga-site-revamp.md
  - initiative-sga-site-revamp/tickets/epic-home/home-panel.jpg
companions:
  - initiative-sga-site-revamp/tickets/epic-home/home-panel.jpg
covers: ["R1", "R2", "R5"]
refined: true
risk: medium
---

# Home

## Description

Home opens under the shared white header as the supplied panel: a hero with the photograph on the right, and a dark make-and-model search, on a dark field. Featured vehicles and the four tiles stay below it. The actions stay the ones the site already has.

## Outcome

A visitor lands on that panel, can search by make and model, and can open a featured vehicle or one of the four pages, with WhatsApp still floating beside the panel.

## Requirements

1. **R1 (parent R1):** Home shows the one sticky white header from the shared frame, keeps the shared footer and the floating WhatsApp button, and does not add a second header.
2. **R2 (parent R2):** The home hero headline is large and bold in sentence case, as in the panel. A Sinhala headline is not forced into uppercase. The small eyebrow may be uppercase.
3. **R3 (parent R5):** Below that header, Home opens as a rounded panel on a dark field: a small eyebrow, a large headline, one short line, a photograph on the right, and one action that opens the catalogue. A dark search band under that panel offers make and model. Featured cards and the four tiles stay below. The panel does not repeat the logo, the links, or the language switch.

## Constraints

1. **C1 (parent C3):** No testimonial row, media centre, or brand wall.
2. **C2 (panel):** The panel adds no account, shop checkout, new-or-used switch, buy-or-rent switch, year, or price control. The catalogue action stays in the hero, not in the header. The search band offers make and model only.

## Done when

1. Home shows the panel, the make search, the featured cards, and the four tiles, in English and in Sinhala.
2. The catalogue action and an empty search open the catalogue. A chosen make, or a make and a model, open the catalogue with those selected. Explore opens that vehicle.
3. The WhatsApp button floats at the right edge, outside the panel, and still hands off. No second sticky button appears on the left.
4. The new card is the one the catalogue and the vehicle page will use.
5. Home is on the deployed site.

## Boundaries

- Belongs here: the home panel, the home body under it, and the look of the vehicle card.
- Belongs to the catalogue: the filter bar and the empty state.
- Belongs to chrome: the white header, the menu, the footer, and the WhatsApp button. Home does not repeat them.
- Must not change: featured vehicles still come from the vehicles already marked featured. WhatsApp does not store the enquiry.

## References

- parent — `_bmad-output/initiative-sga-site-revamp/initiative-sga-site-revamp.md`, Requirements R1, R2, R5
- panel — `_bmad-output/initiative-sga-site-revamp/tickets/epic-home/home-panel.jpg`

## Notes

- Decision: 2026-12-11 — the tracer is story 1, the hero. The make search is next because it was the least certain piece.
- Decision: 2026-12-11 — this epic owns the vehicle card. The catalogue and the vehicle page use it.
- Decision: 2026-12-11 — story 5 is the refactor sweep. It cleans only what the other stories deferred.
- Decision: 2026-12-11 — this epic waits on the chrome sweep (story 1.6) because Home sits in the shared frame.
- Decision: 2026-12-12 — the supplied panel replaces the full-bleed hero on Home. Featured cards and the four tiles stay.
- Decision: 2026-12-12 — only WhatsApp was planned as a sticky control, so only that button remains. It floats at the right edge, outside the panel. The left edge has no second button.
- Decision: 2026-12-12 — Home uses the shared white header. The panel no longer carries its own logo, links, or language switch.
- Decision: 2026-12-12 — none of the five stories needs a person.
- Decision: 2026-12-12 — the shared card matches the vehicle card in DESIGN.md, including stored spec chips and the availability badge, and the card itself opens the vehicle.
- Assumption: 2026-12-12 — on a phone the home panel is one column and the photograph comes first.
- Decision: 2026-12-12 — the home search band offers Make and Model. Year and price stay off that band. This replaces the make-only strip from story 3.2.
- Decision: 2026-12-12 — the left-side slogan is “Explore Our Handpicked Collection of Imported Cars”. English is sentence case. Sinhala is not forced uppercase; omit the line until Sinhala words are stored.
