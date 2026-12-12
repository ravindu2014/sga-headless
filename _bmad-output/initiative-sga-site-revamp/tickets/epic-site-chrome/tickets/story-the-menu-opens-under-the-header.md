---
id: 2
type: story
title: "The menu opens under the header"
parent: epic-site-chrome
covers: [R1]
after: [1]
hitl: false
risk: medium
refined: true
---

# The menu opens under the header

## Description

Below the large breakpoint the menu opens under the white header and closes when a page is chosen. On a wide screen the six links sit in the header row. This was the least certain piece of the frame. It starts after the white header.

## Requirements

1. **Phone menu** (R1)
   **Given** a phone width on any existing page
   **When** the menu button is used
   **Then** a white panel opens under the bar, not as a full-screen lock, and lists Home, Vehicles, Services, About, FAQ, and Contact
   **And** the current page is marked with a left border
   **And** the language switch stays visible and the page underneath may still scroll
   **When** a listed page is chosen
   **Then** that page opens and the panel closes
2. **Desktop links** (R1)
   **Given** a desktop width
   **When** the page loads
   **Then** the six links sit in the white header row and the menu button is hidden

## Boundaries

- Must not change: the header stays white while the menu is open. No page is added to the list.

## References

- parent — _bmad-output/initiative-sga-site-revamp/tickets/epic-site-chrome/epic-site-chrome.md, Requirements R1
- design — _bmad-output/initiative-sga-stage-1/ux-sga-stage-1/DESIGN.md, Site header
- behavior — _bmad-output/initiative-sga-stage-1/ux-sga-stage-1/EXPERIENCE.md, Component Patterns and State Patterns
- architecture — _bmad-output/initiative-sga-site-revamp/tickets/epic-site-chrome/architecture-site-chrome/architecture-site-chrome.md, AD-2, AD-5

## Notes

- Decision: 2026-12-12 — no person step. hitl stays false.
- Waits on 1.1 because: the menu hangs from the white header.
