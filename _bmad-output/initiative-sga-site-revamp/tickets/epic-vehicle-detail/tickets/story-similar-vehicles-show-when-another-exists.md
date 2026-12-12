---
id: 2
type: story
title: "Similar vehicles show when another exists"
parent: epic-vehicle-detail
covers: [R3]
after: [1, "3.3"]
hitl: false
risk: medium
refined: true
---

# Similar vehicles show when another exists

## Description

When another published vehicle exists, a row of the home epic's cards appears. When it does not, the row is absent. This was the least certain piece of the page. It starts after the gallery and after the shared card.

## Requirements

1. **Similar row** (R3)
   **Given** two published vehicles
   **When** one page loads
   **Then** the other appears in a row of the home cards and Explore opens it
   **Given** one published vehicle
   **When** its page loads
   **Then** the row is absent

## Boundaries

- Must not change: the row uses the card from story 3.3. A vehicle is not invented to fill the row.

## References

- parent — _bmad-output/initiative-sga-site-revamp/tickets/epic-vehicle-detail/epic-vehicle-detail.md, Requirements R3
- design — _bmad-output/initiative-sga-stage-1/ux-sga-stage-1/DESIGN.md, Vehicle card
- behavior — _bmad-output/initiative-sga-stage-1/ux-sga-stage-1/EXPERIENCE.md, Vehicle detail
- architecture — _bmad-output/initiative-sga-site-revamp/tickets/epic-site-chrome/architecture-site-chrome/architecture-site-chrome.md, AD-1

## Notes

- Decision: 2026-12-12 — no person step. hitl stays false.
- Waits on 5.1 because: the row sits on the vehicle page.
- Waits on 3.3 because: the row uses the home card.
