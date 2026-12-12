---
id: 6
type: story
title: "Refactor sweep"
parent: epic-site-chrome
covers: [R1]
after: [1, 2, 3, 4, 5]
hitl: false
risk: low
refined: true
---

# Refactor sweep

## Description

Cleanup only, after the other chrome stories. It removes a leftover second header, navy band, footer, or hero. It adds no new section.

## Requirements

1. **One frame** (R1)
   **Given** Home and Services after stories 1.1 to 1.5
   **When** each page loads
   **Then** both pages show one white header and one dark footer
   **And** Home shows the panel, and Services shows one interior hero
   **And** no navy link band and no second header remain

## Boundaries

- Must not change: this story adds no section the other chrome stories did not already require.

## References

- parent — _bmad-output/initiative-sga-site-revamp/tickets/epic-site-chrome/epic-site-chrome.md, Requirements R1
- design — _bmad-output/initiative-sga-stage-1/ux-sga-stage-1/DESIGN.md, Site header, Interior hero, Footer
- behavior — _bmad-output/initiative-sga-stage-1/ux-sga-stage-1/EXPERIENCE.md, Information Architecture
- architecture — _bmad-output/initiative-sga-site-revamp/tickets/epic-site-chrome/architecture-site-chrome/architecture-site-chrome.md, AD-1, AD-2

## Notes

- Decision: 2026-12-12 — no person step. hitl stays false.
- Waits on 1.1, 1.2, 1.3, 1.4, and 1.5 because: the sweep only removes what those stories left behind.
