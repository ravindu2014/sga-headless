---
id: 2
type: story
title: "FAQ shows the hero and the accordion"
parent: epic-about-faq-contact
covers: [R1, R2, R3]
after: ["1.6"]
hitl: false
risk: low
refined: true
---

# FAQ shows the hero and the accordion

## Description

FAQ uses the full-bleed hero and keeps the accordion. It starts after the chrome sweep.

## Requirements

1. **Accordion** (R1, R2, R3)
   **Given** FAQ
   **When** the page loads
   **Then** the full-bleed hero shows a breadcrumb and the questions are under it
   **And** in English the title is large, uppercase, and widely spaced, and a Sinhala title is not uppercased
   **When** a question is opened
   **Then** its answer shows
   **When** that question is closed
   **Then** the answer hides

## Boundaries

- Must not change: the questions and answers stay the published FAQ text.

## References

- parent — _bmad-output/initiative-sga-site-revamp/tickets/epic-about-faq-contact/epic-about-faq-contact.md, Requirements R1, R2, R3
- design — _bmad-output/initiative-sga-stage-1/ux-sga-stage-1/DESIGN.md, Interior hero, FAQ
- behavior — _bmad-output/initiative-sga-stage-1/ux-sga-stage-1/EXPERIENCE.md, FAQ
- architecture — _bmad-output/initiative-sga-site-revamp/tickets/epic-site-chrome/architecture-site-chrome/architecture-site-chrome.md, AD-1

## Notes

- Decision: 2026-12-12 — no person step. hitl stays false.
- Waits on 1.6 because: the page uses the interior hero from the shared frame.
