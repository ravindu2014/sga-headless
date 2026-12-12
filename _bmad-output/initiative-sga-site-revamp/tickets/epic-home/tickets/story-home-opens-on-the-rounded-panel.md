---
id: 1
type: story
title: "Home opens on the rounded panel"
parent: epic-home
covers: [R1, R2, R3]
after: ["1.6"]
hitl: false
risk: medium
refined: true
---

# Home opens on the rounded panel

## Description

Home opens under the shared white header as a rounded panel on a dark field. This is the tracer for the page. It does not repeat the header. It starts after the chrome sweep.

## Requirements

1. **Panel** (R1, R2, R3)
   **Given** Home in English and in Sinhala
   **When** the page loads
   **Then** under the white header a panel shows an eyebrow, a large headline, one short line, a photograph on the right, and one action that opens the catalogue
   **And** the English headline is not uppercase and a Sinhala headline is not uppercased
   **And** on a phone the panel is one column and the photograph comes first
   **And** the panel has no logo, no link row, and no language switch
2. **WhatsApp stays outside** (R1)
   **Given** Home on a phone and on a desktop
   **When** the page loads
   **Then** the WhatsApp button floats at the right edge, outside the panel
   **And** no sticky button is on the left
   **And** no account control and no shop checkout appear

## Boundaries

- Must not change: featured vehicles still come from vehicles already marked featured. The catalogue action does not live in the header.

## References

- parent — _bmad-output/initiative-sga-site-revamp/tickets/epic-home/epic-home.md, Requirements R1, R2, R3
- design — _bmad-output/initiative-sga-stage-1/ux-sga-stage-1/DESIGN.md, Site header
- behavior — _bmad-output/initiative-sga-stage-1/ux-sga-stage-1/EXPERIENCE.md, Home
- architecture — _bmad-output/initiative-sga-site-revamp/tickets/epic-site-chrome/architecture-site-chrome/architecture-site-chrome.md, AD-1, AD-5
- panel — _bmad-output/initiative-sga-site-revamp/tickets/epic-home/home-panel.jpg

## Notes

- Decision: 2026-12-12 — no person step. hitl stays false.
- Assumption: 2026-12-12 — on a phone the panel is one column and the photograph comes first. The supplied panel is the wide layout.
- Waits on 1.6 because: Home sits in the shared frame and must not draw a second header.
- Decision: 2026-12-12 — the eyebrow is an optional localized field on the home document, not a message and not the REVEX line. When it is empty, the panel omits it. English may be uppercase. Sinhala is not forced into uppercase. The headline, the short line, and the photograph stay the home fields that already exist. The catalogue action stays the existing catalogue label. The make strip is not this story.
