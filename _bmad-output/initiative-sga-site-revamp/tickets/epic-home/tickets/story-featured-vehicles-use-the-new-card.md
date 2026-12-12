---
id: 3
type: story
title: "Featured vehicles use the new card"
parent: epic-home
covers: [R3]
after: [2, "1.6"]
hitl: false
risk: medium
refined: true
---

# Featured vehicles use the new card

## Description

Each featured vehicle is one card with a photo, a title, and Explore. This card is the one the catalogue and the vehicle page will use. It starts after the make search, which shares the home page.

## Requirements

1. **Featured cards** (R3)
   **Given** vehicles marked featured
   **When** Home loads
   **Then** each is a card with the photo, the title, the year, make, and model when the vehicle stores them, fuel and transmission chips when stored, the availability badge when stored, the price or the price-on-request treatment, and one Explore action
   **When** the card itself is used
   **Then** that vehicle opens
   **When** Explore is used
   **Then** that vehicle opens
   **Given** a featured vehicle with no photo
   **When** Home loads
   **Then** that card shows no broken frame

## Boundaries

- Must not change: which vehicles are marked featured. The catalogue and the similar-vehicles row use this card and do not invent a second one.

## References

- parent — _bmad-output/initiative-sga-site-revamp/tickets/epic-home/epic-home.md, Requirements R3
- design — _bmad-output/initiative-sga-stage-1/ux-sga-stage-1/DESIGN.md, Vehicle card
- behavior — _bmad-output/initiative-sga-stage-1/ux-sga-stage-1/EXPERIENCE.md, Home
- architecture — _bmad-output/initiative-sga-site-revamp/tickets/epic-site-chrome/architecture-site-chrome/architecture-site-chrome.md, AD-1

## Notes

- Decision: 2026-12-12 — no person step. hitl stays false.
- Waits on 3.2 because: both edit the home page.
- Waits on 1.6 because: Home sits in the shared frame.
