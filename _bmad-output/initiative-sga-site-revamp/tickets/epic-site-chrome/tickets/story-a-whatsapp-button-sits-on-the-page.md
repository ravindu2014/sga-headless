---
id: 5
type: story
title: "A WhatsApp button sits on the page"
parent: epic-site-chrome
covers: [R1]
after: [4]
hitl: false
risk: low
refined: true
---

# A WhatsApp button sits on the page

## Description

A floating WhatsApp button sits on the page, outside the header, and opens WhatsApp. It starts after the footer so the frame is not still moving.

## Requirements

1. **WhatsApp handoff** (R1)
   **Given** Home on a phone and on a desktop
   **When** the page loads
   **Then** the floating button is visible
   **When** the visitor uses it
   **Then** WhatsApp opens
   **And** the enquiry is not stored on the site
   **And** the button is outside the header and outside the footer

## Boundaries

- Must not change: enquiry stays a handoff. No second sticky button is added.

## References

- parent — _bmad-output/initiative-sga-site-revamp/tickets/epic-site-chrome/epic-site-chrome.md, Requirements R1, Constraint C2
- design — _bmad-output/initiative-sga-stage-1/ux-sga-stage-1/DESIGN.md, Site header
- behavior — _bmad-output/initiative-sga-stage-1/ux-sga-stage-1/EXPERIENCE.md, Information Architecture
- architecture — _bmad-output/initiative-sga-site-revamp/tickets/epic-site-chrome/architecture-site-chrome/architecture-site-chrome.md, AD-5

## Notes

- Decision: 2026-12-12 — no person step. hitl stays false.
- Waits on 1.4 because: the button is placed after the footer exists, so it is not built into the footer.
