---
id: 3
type: story
title: "Contact shows the hero and the three channels"
parent: epic-about-faq-contact
covers: [R1, R2, R3]
after: ["1.6"]
hitl: false
risk: low
refined: true
---

# Contact shows the hero and the three channels

## Description

Contact uses the full-bleed hero and keeps phone, WhatsApp, and email. This was the least certain of these three pages, because the channels depend on site settings. It starts after the chrome sweep.

## Requirements

1. **Channels** (R1, R3)
   **Given** Contact
   **When** the page loads
   **Then** the full-bleed hero shows a breadcrumb, and in English the title is large, uppercase, and widely spaced
   **Given** the site settings are published
   **When** the page loads
   **Then** phone, WhatsApp, and email are on the page
   **When** WhatsApp is used
   **Then** it hands off and nothing is stored
   **And** no map, no showroom, and no stored form appear
   **Given** the site settings are not published
   **When** the page loads
   **Then** the page does not invent a phone number

## Boundaries

- Must not change: a missing site setting does not invent a phone number, an address, or a map.

## References

- parent — _bmad-output/initiative-sga-site-revamp/tickets/epic-about-faq-contact/epic-about-faq-contact.md, Requirements R1, R3, Constraints C1, C2
- design — _bmad-output/initiative-sga-stage-1/ux-sga-stage-1/DESIGN.md, Interior hero
- behavior — _bmad-output/initiative-sga-stage-1/ux-sga-stage-1/EXPERIENCE.md, Contact
- architecture — _bmad-output/initiative-sga-site-revamp/tickets/epic-site-chrome/architecture-site-chrome/architecture-site-chrome.md, AD-1

## Notes

- Decision: 2026-12-12 — no person step. hitl stays false.
- Waits on 1.6 because: the page uses the interior hero from the shared frame.
