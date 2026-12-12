---
id: 2
type: story
title: "The other four services fill the remaining bands"
parent: epic-services-page
covers: [R2, R3]
after: [1, "1.6"]
hitl: false
risk: medium
refined: true
---

# The other four services fill the remaining bands

## Description

The next two services are side-by-side tiles, and the last two are wide bands. This was the least certain mapping of five services. It starts after the lead band.

## Requirements

1. **Five services** (R2, R3)
   **Given** the five real services
   **When** the page loads in English and in Sinhala
   **Then** the first is the lead wide band, the next two are side-by-side photo tiles with a circular icon, and the last two are wide bands, the first of those the reverse of the lead
   **And** a Latin band title is sentence case and a Sinhala title is not uppercased
   **And** no sixth service appears

## Boundaries

- Must not change: the service order stays first, then the two tiles, then the two wide bands. No finance or trade-in service is added.

## References

- parent — _bmad-output/initiative-sga-site-revamp/tickets/epic-services-page/epic-services-page.md, Requirements R2, R3
- design — _bmad-output/initiative-sga-stage-1/ux-sga-stage-1/DESIGN.md, Interior hero
- behavior — _bmad-output/initiative-sga-stage-1/ux-sga-stage-1/EXPERIENCE.md, Services
- architecture — _bmad-output/initiative-sga-site-revamp/tickets/epic-site-chrome/architecture-site-chrome/architecture-site-chrome.md, AD-1

## Notes

- Decision: 2026-12-12 — no person step. hitl stays false.
- Waits on 2.1 because: the other bands use the image and icon from the lead band.
- Waits on 1.6 because: the page sits in the shared frame.
