---
id: 1
type: story
title: "A vehicle opens on its gallery and title"
parent: epic-vehicle-detail
covers: [R1, R2, R3]
after: ["1.6"]
hitl: false
risk: medium
refined: true
---

# A vehicle opens on its gallery and title

## Description

A vehicle page shows a breadcrumb, the gallery, an uppercase title, and the phone, inside the shared frame. This is the tracer for the page. It starts after the chrome sweep.

## Requirements

1. **Gallery and title** (R1, R2, R3)
   **Given** a published vehicle
   **When** the page loads in English and in Sinhala
   **Then** a breadcrumb, the gallery, the title, and the phone show
   **And** a Latin title is uppercase and a Sinhala title is not uppercased

## Boundaries

- Must not change: the phone is the one the site already shows for that vehicle. No new vehicle field is added.

## References

- parent — _bmad-output/initiative-sga-site-revamp/tickets/epic-vehicle-detail/epic-vehicle-detail.md, Requirements R1, R2, R3
- design — _bmad-output/initiative-sga-stage-1/ux-sga-stage-1/DESIGN.md, Site header
- behavior — _bmad-output/initiative-sga-stage-1/ux-sga-stage-1/EXPERIENCE.md, Vehicle detail
- architecture — _bmad-output/initiative-sga-site-revamp/tickets/epic-site-chrome/architecture-site-chrome/architecture-site-chrome.md, AD-1, AD-3

## Notes

- Decision: 2026-12-12 — no person step. hitl stays false.
- Waits on 1.6 because: the page sits in the shared frame.
