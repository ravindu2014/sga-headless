---
id: 2
type: story
title: "The dark strip searches by make"
parent: epic-home
covers: [R3]
after: [1, "1.6"]
hitl: false
risk: medium
refined: true
---

# The dark strip searches by make

## Description

The dark strip on the panel searches by make and opens the catalogue. This was the least certain piece of Home. It starts after the panel.

## Requirements

1. **Make search** (R3)
   **Given** Home
   **When** a make is chosen and search is used
   **Then** the catalogue opens with that make selected
   **When** search is used with no make
   **Then** the catalogue opens unfiltered
   **And** the strip has no model, year, price, new-or-used, or buy-or-rent control

## Boundaries

- Must not change: the catalogue's own filters stay the ones the site already has.

## References

- parent — _bmad-output/initiative-sga-site-revamp/tickets/epic-home/epic-home.md, Requirements R3, Constraint C2
- design — _bmad-output/initiative-sga-stage-1/ux-sga-stage-1/DESIGN.md, Site header
- behavior — _bmad-output/initiative-sga-stage-1/ux-sga-stage-1/EXPERIENCE.md, Home
- architecture — _bmad-output/initiative-sga-site-revamp/tickets/epic-site-chrome/architecture-site-chrome/architecture-site-chrome.md, AD-1

## Notes

- Decision: 2026-12-12 — no person step. hitl stays false.
- Waits on 3.1 because: the strip is part of the panel.
- Waits on 1.6 because: Home sits in the shared frame.
