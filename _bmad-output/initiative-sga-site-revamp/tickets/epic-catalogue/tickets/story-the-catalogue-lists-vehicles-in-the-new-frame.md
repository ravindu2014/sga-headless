---
id: 1
type: story
title: "The catalogue lists vehicles in the new frame"
parent: epic-catalogue
covers: [R1, R2, R3]
after: ["1.6", "3.3"]
hitl: false
risk: medium
refined: true
---

# The catalogue lists vehicles in the new frame

## Description

The catalogue shows the interior hero and a grid of the home epic's cards. This is the tracer for the page. It starts after the chrome sweep and after the shared card.

## Requirements

1. **Hero and cards** (R1, R2, R3)
   **Given** published vehicles
   **When** the catalogue loads in English
   **Then** the interior hero shows a breadcrumb and a large uppercase title with wide letter-spacing, and there is one card per vehicle, each with a photo, an uppercase title, and Explore
   **When** Explore is used
   **Then** that vehicle opens
   **Given** the catalogue in Sinhala
   **When** the page loads
   **Then** a Sinhala title is not uppercased

## Boundaries

- Must not change: which vehicles are published. The card is the one story 3.3 defined.

## References

- parent — _bmad-output/initiative-sga-site-revamp/tickets/epic-catalogue/epic-catalogue.md, Requirements R1, R2, R3
- design — _bmad-output/initiative-sga-stage-1/ux-sga-stage-1/DESIGN.md, Interior hero, Vehicle card
- behavior — _bmad-output/initiative-sga-stage-1/ux-sga-stage-1/EXPERIENCE.md, Information Architecture
- architecture — _bmad-output/initiative-sga-site-revamp/tickets/epic-site-chrome/architecture-site-chrome/architecture-site-chrome.md, AD-1

## Notes

- Decision: 2026-12-12 — no person step. hitl stays false.
- Waits on 1.6 because: the page sits in the shared frame.
- Waits on 3.3 because: the grid uses the home card.
