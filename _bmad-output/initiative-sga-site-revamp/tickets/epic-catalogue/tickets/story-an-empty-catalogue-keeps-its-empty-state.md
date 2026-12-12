---
id: 3
type: story
title: "An empty catalogue keeps its empty state"
parent: epic-catalogue
covers: [R3]
after: [2]
hitl: false
risk: low
refined: true
---

# An empty catalogue keeps its empty state

## Description

When no vehicle matches, the current empty state shows inside the new frame. It starts after the filters, which are what produce no matches.

## Requirements

1. **No matches** (R3)
   **Given** a filter combination with no matches
   **When** the catalogue loads
   **Then** the current empty state shows
   **And** no broken card appears
2. **No vehicles** (R3)
   **Given** no published vehicles
   **When** the catalogue loads
   **Then** that same empty state shows inside the frame
   **And** no broken card appears

## Boundaries

- Must not change: the empty state's meaning stays the one the site already uses.

## References

- parent — _bmad-output/initiative-sga-site-revamp/tickets/epic-catalogue/epic-catalogue.md, Requirements R3
- design — _bmad-output/initiative-sga-stage-1/ux-sga-stage-1/DESIGN.md, Empty states
- behavior — _bmad-output/initiative-sga-stage-1/ux-sga-stage-1/EXPERIENCE.md, State Patterns
- architecture — _bmad-output/initiative-sga-site-revamp/tickets/epic-site-chrome/architecture-site-chrome/architecture-site-chrome.md, AD-1

## Notes

- Decision: 2026-12-12 — no person step. hitl stays false.
- Waits on 4.2 because: the empty state is reached through the restyled filters.
