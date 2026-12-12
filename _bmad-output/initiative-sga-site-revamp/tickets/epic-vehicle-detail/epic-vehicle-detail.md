---
type: epic
title: Vehicle page
parent: initiative-sga-site-revamp
sources:
  - initiative-sga-site-revamp/initiative-sga-site-revamp.md
covers: ["R1", "R2", "R7"]
refined: true
risk: medium
---

# Vehicle page

## Description

A vehicle page shows a breadcrumb, a gallery, the title and phone, the specs and features already stored, the price-on-request chip, a WhatsApp enquire action, and a similar-vehicles row when another vehicle exists.

## Outcome

A visitor can read one vehicle and enquire on WhatsApp, and can open another vehicle when one is listed.

## Requirements

1. **R1 (parent R1):** The vehicle page shows the one sticky white header from the shared frame, and does not add a second header.
2. **R2 (parent R2):** The Latin title follows the headline rule. A Sinhala title is not forced into uppercase.
3. **R3 (parent R7):** The page has a breadcrumb, a gallery, an uppercase title, the phone, the spec grid and feature list the vehicle already stores, the price-on-request chip, a WhatsApp enquire action, and a similar-vehicles row when another vehicle exists.

## Constraints

1. **C1 (parent C2):** Enquire stays a WhatsApp handoff. No stored form and no finance calculator.
2. **C2 (parent, detail decision):** No spec is shown that the vehicle does not already store.

## Done when

1. A vehicle page shows the gallery, the title, the phone, the stored specs, and the WhatsApp action, in English and in Sinhala.
2. Price on request still uses the outlined chip. A set price still shows as the price.
3. When another vehicle exists, the similar row uses the home card. When it does not, the row is absent.
4. The page is on the deployed site, inside the shared frame.

## Boundaries

- Belongs here: the vehicle body above.
- Belongs to home: the look of the card in the similar row.
- Must not change: WhatsApp does not store the enquiry. No new vehicle field is added.

## References

- parent — `_bmad-output/initiative-sga-site-revamp/initiative-sga-site-revamp.md`, Requirements R1, R2, R7

## Notes

- Decision: 2026-12-11 — the tracer is story 1, the gallery, title, and phone. The similar row is next because it was the least certain piece.
- Decision: 2026-12-11 — this epic waits on the chrome sweep (story 1.6) for the shared frame, and on the home card (story 3.3) for the similar row.
- Decision: 2026-12-12 — this page uses the shared white header. It does not add its own.
- Decision: 2026-12-12 — none of the three stories needs a person. This page uses its gallery, not the interior hero. No sticky enquiry bar is added.
- Decision: 2026-12-12 — Enquire stays the name-and-message panel. Submitting it opens WhatsApp and stores nothing.
