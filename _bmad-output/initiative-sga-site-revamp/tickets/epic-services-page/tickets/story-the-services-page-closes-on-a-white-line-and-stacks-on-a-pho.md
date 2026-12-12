---
id: 3
type: story
title: "The services page closes on a white line and stacks on a phone"
parent: epic-services-page
covers: [R2, R3]
after: [2, "1.6"]
hitl: false
risk: low
refined: true
---

# The services page closes on a white line and stacks on a phone

## Description

A white band under the five services holds one closing line, and on a phone each band stacks with the photo first. It starts after the five bands are in place.

## Requirements

1. **Closing line** (R3)
   **Given** the five services
   **When** the page loads
   **Then** a white band under them shows one closing line
2. **Phone stack** (R2)
   **Given** a viewport 390px wide
   **When** the page loads
   **Then** each band is one column and the photo comes before the copy

## Boundaries

- Must not change: the closing line is not a sixth service.

## References

- parent — _bmad-output/initiative-sga-site-revamp/tickets/epic-services-page/epic-services-page.md, Requirements R2, R3
- design — _bmad-output/initiative-sga-stage-1/ux-sga-stage-1/DESIGN.md, Interior hero
- behavior — _bmad-output/initiative-sga-stage-1/ux-sga-stage-1/EXPERIENCE.md, Services
- architecture — _bmad-output/initiative-sga-site-revamp/tickets/epic-site-chrome/architecture-site-chrome/architecture-site-chrome.md, AD-1

## Notes

- Decision: 2026-12-12 — no person step. hitl stays false.
- Waits on 2.2 because: the closing line sits under the five bands.
- Decision: 2026-12-12 — the closing line is the existing services description, in the active locale. English: "Auction sourcing, shipping, and clearance support from one team." Sinhala: "වෙන්දේසිය, නැව්ගත කිරීම සහ නිදහස් කිරීමේ සහය." Source is `metadata.servicesDescription`. It is not a new sentence, not a CMS field, not a button, and not a sixth service. The band is white and sits under the five services.
- Waits on 1.6 because: the page sits in the shared frame.
