---
id: 3
type: story
title: "An interior page shows the full-bleed hero"
parent: epic-site-chrome
covers: [R1, R2]
after: [2]
hitl: false
risk: medium
refined: true
---

# An interior page shows the full-bleed hero

## Description

Services, About, FAQ, and Contact open with a full-bleed hero under the white header. It starts after the menu, because both sit in the shared frame. Home is not this hero.

## Requirements

1. **Full-bleed hero** (R1, R2)
   **Given** Services in English
   **When** the page loads
   **Then** a full-bleed hero under the white header shows a breadcrumb and a large uppercase title with wide letter-spacing
2. **Sinhala title** (R2)
   **Given** Services in Sinhala
   **When** the page loads
   **Then** the title is large and is not uppercased
3. **No empty frame** (R1)
   **Given** About, FAQ, or Contact has no published hero image
   **When** the page loads
   **Then** the title shows and there is no empty image frame

## Boundaries

- Must not change: Home stays the panel from the home epic. A vehicle page keeps its gallery. The catalogue uses this same hero in its own story. The white header is not covered by the hero.

## References

- parent — _bmad-output/initiative-sga-site-revamp/tickets/epic-site-chrome/epic-site-chrome.md, Requirements R1, R2
- design — _bmad-output/initiative-sga-stage-1/ux-sga-stage-1/DESIGN.md, Interior hero
- behavior — _bmad-output/initiative-sga-stage-1/ux-sga-stage-1/EXPERIENCE.md, Page layout notes
- architecture — _bmad-output/initiative-sga-site-revamp/tickets/epic-site-chrome/architecture-site-chrome/architecture-site-chrome.md, AD-1

## Notes

- Decision: 2026-12-12 — no person step. hitl stays false.
- Waits on 1.2 because: the hero is the next piece of the shared frame after the menu.
