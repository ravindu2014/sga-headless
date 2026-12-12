---
id: 3
type: story
title: "Specs, price, and WhatsApp stay honest"
parent: epic-vehicle-detail
covers: [R3]
after: [2]
hitl: false
risk: medium
refined: true
---

# Specs, price, and WhatsApp stay honest

## Description

The page shows the stored specs and features, the price or the price-on-request chip, and a WhatsApp enquire action. It starts after the similar row, which shares the page.

## Requirements

1. **Stored specs** (R3)
   **Given** a published vehicle
   **When** the page loads
   **Then** the spec grid and the feature list show what that vehicle stores
   **And** a spec the vehicle does not store is not shown
   **And** no finance calculator appears
2. **Price** (R3)
   **Given** a vehicle with no price
   **When** the page loads
   **Then** the outlined price-on-request chip shows
   **Given** a vehicle with a price
   **When** the page loads
   **Then** that price shows, not the price-on-request chip
3. **Enquire** (R3)
   **Given** the enquire panel on the vehicle page
   **When** a name and a message are submitted
   **Then** WhatsApp opens and the enquiry is not stored

## Boundaries

- Must not change: a set price still shows as the price. WhatsApp does not store the enquiry.

## References

- parent — _bmad-output/initiative-sga-site-revamp/tickets/epic-vehicle-detail/epic-vehicle-detail.md, Requirements R3, Constraints C1, C2
- design — _bmad-output/initiative-sga-stage-1/ux-sga-stage-1/DESIGN.md, Primary / secondary buttons
- behavior — _bmad-output/initiative-sga-stage-1/ux-sga-stage-1/EXPERIENCE.md, Vehicle detail
- architecture — _bmad-output/initiative-sga-site-revamp/tickets/epic-site-chrome/architecture-site-chrome/architecture-site-chrome.md, AD-5

## Notes

- Decision: 2026-12-12 — no person step. hitl stays false.
- Waits on 5.2 because: both edit the vehicle page.
