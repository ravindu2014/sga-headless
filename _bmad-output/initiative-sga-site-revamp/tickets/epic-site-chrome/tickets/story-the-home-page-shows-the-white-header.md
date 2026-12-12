---
id: 1
type: story
title: "The home page shows the white header"
parent: epic-site-chrome
covers: [R1, R2, R3]
after: []
hitl: false
risk: medium
refined: true
---

# The home page shows the white header

## Description

Home and Services show one sticky white header. This is the tracer through the frame. It proves the logo, the six links, and the language switch before the menu, the hero, and the footer are built.

## Requirements

1. **White header on a desktop** (R1, R3)
   **Given** Home in English on a desktop
   **When** the page loads and the visitor scrolls
   **Then** one sticky white header, a single row with a bottom border and no shadow, shows the SGA logo, the six existing links, and the language switch
   **And** the header stays white, with no navy or black band, no phone control, no shop control, and no account control
   **And** the current page's link is marked with a bottom border
   **And** the link labels are not uppercased
2. **White header on a phone** (R1)
   **Given** Home in English on a phone
   **When** the page loads
   **Then** that same white row shows the SGA logo, the menu button, and the language switch
   **And** the six links are not in the row
3. **Same header on an interior page** (R1)
   **Given** Services in English
   **When** the page loads
   **Then** the same white header is on the page
4. **Sinhala and the language switch** (R1, R2)
   **Given** Home in Sinhala
   **When** the page loads
   **Then** the header is the same white bar and a Sinhala label is not uppercased
   **When** the language switch is used
   **Then** the locale changes and the visitor stays on the same page

## Boundaries

- Must not change: the six links are the existing pages. The language switch still changes the locale. Content width stays as already shipped.
- The menu panel, the interior hero, the footer, and the WhatsApp button belong to the later chrome stories.

## References

- parent — _bmad-output/initiative-sga-site-revamp/tickets/epic-site-chrome/epic-site-chrome.md, Requirements R1, R3
- design — _bmad-output/initiative-sga-stage-1/ux-sga-stage-1/DESIGN.md, Site header
- behavior — _bmad-output/initiative-sga-stage-1/ux-sga-stage-1/EXPERIENCE.md, Component Patterns
- architecture — _bmad-output/initiative-sga-site-revamp/tickets/epic-site-chrome/architecture-site-chrome/architecture-site-chrome.md, AD-1 through AD-5

## Notes

- Decision: 2026-12-12 — no person step. hitl stays false.
