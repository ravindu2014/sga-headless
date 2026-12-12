---
id: 5
type: story
title: "Refactor sweep"
parent: epic-home
covers: [R3]
after: [1, 2, 3, 4]
hitl: false
risk: low
refined: true
---

# Refactor sweep

## Description

Cleanup only, after the other home stories. It removes a leftover old hero or a second featured strip. It adds no new section.

## Requirements

1. **One home** (R3)
   **Given** Home after stories 3.1 to 3.4
   **When** the page loads
   **Then** the page shows one panel, one make strip, one featured group, and four tiles
   **And** the WhatsApp button is outside the panel
   **And** the old hero is not repeated

## Boundaries

- Must not change: this story adds no section the other home stories did not already require.

## References

- parent — _bmad-output/initiative-sga-site-revamp/tickets/epic-home/epic-home.md, Requirements R3
- design — _bmad-output/initiative-sga-stage-1/ux-sga-stage-1/DESIGN.md, Site header
- behavior — _bmad-output/initiative-sga-stage-1/ux-sga-stage-1/EXPERIENCE.md, Home
- architecture — _bmad-output/initiative-sga-site-revamp/tickets/epic-site-chrome/architecture-site-chrome/architecture-site-chrome.md, AD-1

## Notes

- Decision: 2026-12-12 — no person step. hitl stays false.
- Waits on 3.1, 3.2, 3.3, and 3.4 because: the sweep only removes what those stories left behind.
