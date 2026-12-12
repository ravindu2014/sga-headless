---
id: 1
type: story
title: "About shows the hero and its prose"
parent: epic-about-faq-contact
covers: [R1, R2, R3]
after: ["1.6"]
hitl: false
risk: low
refined: true
---

# About shows the hero and its prose

## Description

About uses the full-bleed hero and keeps its prose under it. This is the tracer for these three pages. It starts after the chrome sweep.

## Requirements

1. **About** (R1, R2, R3)
   **Given** About in English and in Sinhala
   **When** the page loads
   **Then** the full-bleed hero shows a breadcrumb and the prose is under it
   **And** in English the title is large, uppercase, and widely spaced, and a Sinhala title is not uppercased
   **Given** About is unpublished
   **When** the page loads
   **Then** the coming-soon line shows inside the frame and there is no empty image

## Boundaries

- Must not change: the prose stays the published About text. The page does not invent a history.

## References

- parent — _bmad-output/initiative-sga-site-revamp/tickets/epic-about-faq-contact/epic-about-faq-contact.md, Requirements R1, R2, R3
- design — _bmad-output/initiative-sga-stage-1/ux-sga-stage-1/DESIGN.md, Interior hero
- behavior — _bmad-output/initiative-sga-stage-1/ux-sga-stage-1/EXPERIENCE.md, Information Architecture
- architecture — _bmad-output/initiative-sga-site-revamp/tickets/epic-site-chrome/architecture-site-chrome/architecture-site-chrome.md, AD-1

## Notes

- Decision: 2026-12-12 — no person step. hitl stays false.
- Waits on 1.6 because: the page uses the interior hero from the shared frame.
