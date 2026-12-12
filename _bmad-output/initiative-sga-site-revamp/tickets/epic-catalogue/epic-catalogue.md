---
type: epic
title: Catalogue
parent: initiative-sga-site-revamp
sources:
  - initiative-sga-site-revamp/initiative-sga-site-revamp.md
covers: ["R1", "R2", "R6"]
refined: true
risk: medium
---

# Catalogue

## Description

The catalogue uses the interior hero, restyles the filters the site already has, lists vehicles with the home epic's card, and keeps the current empty state inside that frame.

## Outcome

A visitor can scan the stock in the new frame and filter it with the filters that already exist.

## Requirements

1. **R1 (parent R1):** The catalogue shows the one sticky white header from the shared frame, and does not add a second header.
2. **R2 (parent R2):** The Latin title follows the headline rule. A Sinhala title is not forced into uppercase.
3. **R3 (parent R6):** The catalogue has the interior hero, the filters the site already has restyled, cards with a photo, an uppercase title, and Explore, and the current empty state inside that frame.

## Constraints

1. **C1 (parent, catalogue decision):** No filter is added. Make, model, year, and budget stay, because the catalogue already has them, and they are restyled. No condition chip, body type, or colour filter is added.

## Done when

1. The catalogue shows the hero, the restyled filters, and the cards, in English and in Sinhala.
2. With no vehicles, the current empty state shows inside the frame.
3. Explore opens that vehicle. The card matches the home card.
4. The catalogue is on the deployed site, inside the shared frame.

## Boundaries

- Belongs here: the catalogue hero, the existing filters restyled, the grid, and the empty state.
- Belongs to home: the look of the vehicle card.
- Must not change: which vehicles are published, and the filters the site does not have.

## References

- parent — `_bmad-output/initiative-sga-site-revamp/initiative-sga-site-revamp.md`, Requirements R1, R2, R6

## Notes

- Decision: 2026-12-11 — the tracer is story 1, the hero and the grid. The filters are next because they were the least certain piece.
- Decision: 2026-12-11 — only the filters the site already has are restyled.
- Decision: 2026-12-11 — this epic waits on the chrome sweep (story 1.6) for the shared frame, and on the home card (story 3.3).
- Decision: 2026-12-12 — this page uses the shared white header. It does not add its own.
- Decision: 2026-12-12 — none of the three stories needs a person. The catalogue uses the interior hero from chrome story 1.3.
- Decision: 2026-12-12 — make, model, year, and budget stay. The line that said those fields are not stored is withdrawn. A make chosen on Home stays selected here.
