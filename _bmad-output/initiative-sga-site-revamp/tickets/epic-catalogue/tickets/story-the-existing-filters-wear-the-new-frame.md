---
id: 2
type: story
title: "The existing filters wear the new frame"
parent: epic-catalogue
covers: [R3]
after: [1, "1.6", "3.3"]
hitl: false
risk: medium
refined: true
---

# The existing filters wear the new frame

## Description

The filters the catalogue already has are restyled and still change the list. No new filter is added. This was the least certain piece of the catalogue. It starts after the grid.

## Requirements

1. **Existing filters** (R3)
   **Given** the catalogue
   **When** make, model, year, or budget is changed
   **Then** the list changes to match
   **And** no condition, body, or colour filter is added
2. **Make from Home** (R3)
   **Given** the catalogue opened with a make already chosen
   **When** the page loads
   **Then** that make stays selected and the list matches it

## Boundaries

- Must not change: a filter the site does not have today is not added.

## References

- parent — _bmad-output/initiative-sga-site-revamp/tickets/epic-catalogue/epic-catalogue.md, Requirements R3, Constraint C1
- design — _bmad-output/initiative-sga-stage-1/ux-sga-stage-1/DESIGN.md, Interior hero
- behavior — _bmad-output/initiative-sga-stage-1/ux-sga-stage-1/EXPERIENCE.md, Information Architecture
- architecture — _bmad-output/initiative-sga-site-revamp/tickets/epic-site-chrome/architecture-site-chrome/architecture-site-chrome.md, AD-1

## Notes

- Decision: 2026-12-12 — no person step. hitl stays false.
- Waits on 4.1 because: the filters sit on the new grid.
- Waits on 1.6 and 3.3 because: the frame and the card are already required by the grid.
