---
id: 4
type: story
title: "Every page shows the dark footer"
parent: epic-site-chrome
covers: [R1, R3]
after: [3]
hitl: false
risk: low
refined: true
---

# Every page shows the dark footer

## Description

Every existing page ends on one dark footer. It starts after the interior hero so the frame is already on the page it is checked against.

## Requirements

1. **Dark footer** (R1, R3)
   **Given** Home and Services
   **When** each page loads
   **Then** one dark footer shows a short blurb, links to the existing pages, the contact column, the social links the site already has, a disclaimer, and the copyright
   **And** no Dubai showroom and no exotic brand list appear

## Boundaries

- Must not change: the footer does not invent an address, a testimonial, or a brand list.

## References

- parent — _bmad-output/initiative-sga-site-revamp/tickets/epic-site-chrome/epic-site-chrome.md, Requirements R1, R3
- design — _bmad-output/initiative-sga-stage-1/ux-sga-stage-1/DESIGN.md, Footer
- behavior — _bmad-output/initiative-sga-stage-1/ux-sga-stage-1/EXPERIENCE.md, Information Architecture
- architecture — _bmad-output/initiative-sga-site-revamp/tickets/epic-site-chrome/architecture-site-chrome/architecture-site-chrome.md, Deferred

## Notes

- Decision: 2026-12-12 — no person step. hitl stays false.
- Waits on 1.3 because: the footer is checked on a page that already has the interior hero.
