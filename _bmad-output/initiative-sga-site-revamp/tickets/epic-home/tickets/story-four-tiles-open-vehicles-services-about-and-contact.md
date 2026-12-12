---
id: 4
type: story
title: "Four tiles open Vehicles, Services, About, and Contact"
parent: epic-home
covers: [R3]
after: [3, "1.6"]
hitl: false
risk: low
refined: true
---

# Four tiles open Vehicles, Services, About, and Contact

## Description

Under the featured vehicles, four tiles open Vehicles, Services, About, and Contact. It starts after the cards.

## Requirements

1. **Four tiles** (R3)
   **Given** Home
   **When** the page loads
   **Then** four tiles open Vehicles, Services, About, and Contact
   **And** no testimonial row and no brand wall appear

## Boundaries

- Must not change: the tiles do not add a partners page, a media centre, or a brand list.

## References

- parent — _bmad-output/initiative-sga-site-revamp/tickets/epic-home/epic-home.md, Requirements R3, Constraint C1
- design — _bmad-output/initiative-sga-stage-1/ux-sga-stage-1/DESIGN.md, Site header
- behavior — _bmad-output/initiative-sga-stage-1/ux-sga-stage-1/EXPERIENCE.md, Home
- architecture — _bmad-output/initiative-sga-site-revamp/tickets/epic-site-chrome/architecture-site-chrome/architecture-site-chrome.md, AD-1

## Notes

- Decision: 2026-12-12 — no person step. hitl stays false.
- Waits on 3.3 because: the tiles sit under the featured cards.
- Waits on 1.6 because: Home sits in the shared frame.
