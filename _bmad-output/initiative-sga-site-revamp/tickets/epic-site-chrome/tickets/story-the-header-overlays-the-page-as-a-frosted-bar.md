---
id: 7
type: story
title: "The header overlays the page as a frosted bar"
parent: epic-site-chrome
covers: [R1]
after: [6]
hitl: false
risk: medium
refined: true
---

# The header overlays the page as a frosted bar

## Description

The shared header sits on top of the page as a dark frosted bar, the way Elite Cars does, with the SGA logo, the six links, and the language switch still in it. It starts after the chrome sweep.

## Requirements

1. **Overlay bar** (R1)
   **Given** Home, Services, and a vehicle page, in English and in Sinhala
   **When** the page loads
   **Then** one header sits on top of the page content, not as an opaque white slab above it
   **And** that bar is a dark frosted glass: a translucent dark fill with a light blur, light marks, no shadow
   **And** the SGA logo, the six existing links, and the language switch stay in that bar
   **And** the link labels are not uppercased
   **And** there is no phone control, shop control, or account control
2. **Scroll** (R1)
   **Given** Home or Services
   **When** the visitor scrolls
   **Then** the bar stays that same frosted overlay; it does not turn into a white slab
3. **Photography under the bar** (R1)
   **Given** Services, About, FAQ, Contact, or the catalogue, when a photograph is stored
   **When** the page loads
   **Then** that photograph runs under the bar, and the page title stays readable
4. **Home under the bar** (R1)
   **Given** Home
   **When** the page loads
   **Then** the dark field runs under the bar
5. **Phone** (R1)
   **Given** a phone
   **When** the page loads
   **Then** the same frosted row shows the SGA logo, the menu button, and the language switch
   **And** the menu still opens under the bar

## Boundaries

- Must not change: the six links, the language switch, the footer, WhatsApp, `spacing.header`, and the pages listed as out. Elite’s wordmark, phone icon, LEARN MORE, chat bubble, and Dubai copy are not added.
- The catalogue filters, the home search band, and a vehicle gallery stay as they are except that they sit under this overlay.

## References

- parent — _bmad-output/initiative-sga-site-revamp/tickets/epic-site-chrome/epic-site-chrome.md, Requirements R1
- layout — https://theelitecars.com/ and https://theelitecars.com/our-services are the overlay reference only: a fixed frosted bar on the photography. Their copy, phone icon, and wordmark are out.
- design — _bmad-output/initiative-sga-stage-1/ux-sga-stage-1/DESIGN.md, Site header
- behavior — _bmad-output/initiative-sga-stage-1/ux-sga-stage-1/EXPERIENCE.md, Site header
- architecture — _bmad-output/initiative-sga-site-revamp/tickets/epic-site-chrome/architecture-site-chrome/architecture-site-chrome.md, AD-1 through AD-5

## Notes

- Decision: 2026-12-12 — no person step. hitl stays false.
- Decision: 2026-12-12 — the frosted overlay replaces the opaque white sticky bar. AD-2’s ban on a transparent header is withdrawn for this look. The adopted DESIGN and EXPERIENCE white-bar lines are superseded by this story.
- Decision: 2026-12-12 — the same frosted overlay is on every existing page, including a vehicle page with no interior hero.
- Decision: 2026-12-12 — scrolling does not change the bar. It stays a translucent dark fill with a light blur.
- Decision: 2026-12-12 — the menu panel stays the current surface panel under the bar.
- Open question: the SGA logo is a photograph. It may not read on dark glass. If a light mark exists, use it; if not, keep the current file.
- Waits on 1.6 because: the sweep left the white bar; this story replaces that look.
