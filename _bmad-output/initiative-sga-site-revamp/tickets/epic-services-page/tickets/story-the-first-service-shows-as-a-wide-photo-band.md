---
id: 1
type: story
title: "The first service shows as a wide photo band"
parent: epic-services-page
covers: [R1, R2, R3]
after: ["1.6"]
hitl: false
risk: medium
refined: true
---

# The first service shows as a wide photo band

## Description

The first of the five real services is a wide band, copy beside the photo, under the full-bleed hero. A service can hold an image and an icon. This is the tracer through Studio and the page. It starts after the chrome sweep.

## Requirements

1. **Image and icon** (R3)
   **Given** a service item in the studio
   **When** the editor opens it
   **Then** the item can hold an image and an icon
2. **Lead band** (R1, R2, R3)
   **Given** the services page and a first service with an image
   **When** the page loads in English and in Sinhala
   **Then** the title and the body sit beside that photo, under the full-bleed hero
   **And** a Sinhala title is not uppercased
   **Given** the first service has no image
   **When** the page loads
   **Then** the band shows no empty frame

## Boundaries

- Must not change: the five service keys stay the real ones. The white header and the dark footer stay the chrome frame.

## References

- parent — _bmad-output/initiative-sga-site-revamp/tickets/epic-services-page/epic-services-page.md, Requirements R1, R2, R3
- design — _bmad-output/initiative-sga-stage-1/ux-sga-stage-1/DESIGN.md, Interior hero
- behavior — _bmad-output/initiative-sga-stage-1/ux-sga-stage-1/EXPERIENCE.md, Services
- architecture — _bmad-output/initiative-sga-site-revamp/tickets/epic-site-chrome/architecture-site-chrome/architecture-site-chrome.md, AD-1

## Notes

- Decision: 2026-12-12 — no person step. hitl stays false.
- Waits on 1.6 because: the page sits in the shared frame.
