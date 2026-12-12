---
type: epic
title: Services page
parent: initiative-sga-site-revamp
sources:
  - initiative-sga-site-revamp/initiative-sga-site-revamp.md
covers: ["R1", "R2", "R4"]
refined: true
risk: medium
---

# Services page

## Description

The services page uses the our-services composition and the five real SGA services. Each service can hold an image and an icon.

## Outcome

A visitor reads the five real services under the full-bleed interior hero, as wide photo bands, two side-by-side tiles, and a white closing line.

## Requirements

1. **R1 (parent R1):** The services page shows the one sticky white header from the shared frame, and does not add a second header.
2. **R2 (parent R2):** The interior hero title follows the headline rule. A service band title stays sentence case. A Sinhala title is not forced into uppercase.
3. **R3 (parent R4):** The page shows the full-bleed interior hero, a lead wide image-and-copy band, two side-by-side photo tiles with a circular icon, two further wide bands, and a white closing line, filled with the five real services. Each service can hold an image and an icon.

## Constraints

1. **C1 (parent C2):** This page does not add a stored enquiry form.
2. **C2 (parent C3):** The five services stay the real ones. No finance or trade-in service is invented to match the reference.

## Done when

1. The services page shows all five services in the composition in R3, in English and in Sinhala.
2. A service with an image shows that image. A service with no image does not show an empty frame.
3. On a phone the bands stack, with the photo before the copy.
4. The page is on the deployed site, inside the shared frame.

## Boundaries

- Belongs here: the services body, and the image and icon on a service item.
- Belongs to chrome: the header, menu, footer, hero shell, and WhatsApp button.
- Must not change: the five service keys, and the rule that the page has exactly five services.

## References

- parent — `_bmad-output/initiative-sga-site-revamp/initiative-sga-site-revamp.md`, Requirements R1, R2, R4

## Notes

- Decision: 2026-12-11 — the tracer is story 1, the lead band, because it is the thinnest path through Studio and the page.
- Decision: 2026-12-11 — service order on the page is fixed: the first service is the lead wide band, the next two are the side-by-side tiles, and the last two are wide bands. The white line is not a sixth service.
- Decision: 2026-12-11 — this epic waits on the chrome sweep (story 1.6) because the page sits in the shared frame.
- Decision: 2026-12-11 — the lead-band story needs no person step. The builder adds the image and icon fields and checks them in Studio.
- Decision: 2026-12-12 — this page uses the shared white header. It does not add its own.
- Decision: 2026-12-12 — the services hero is the full-bleed interior hero from chrome story 1.3. The viewport-tall hero is withdrawn. None of the three stories needs a person.
- Decision: 2026-12-12 — band order stays lead wide band, then the two tiles, then two wide bands. The first of those two wide bands is the reverse of the lead. Band titles stay sentence case.
