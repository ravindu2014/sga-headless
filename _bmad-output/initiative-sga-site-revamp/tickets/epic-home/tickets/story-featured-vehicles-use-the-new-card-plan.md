---
title: 'Featured vehicles use the new card'
type: feature
ticket: '3'
created: '2026-12-12'
status: built
baseline_revision: '06b9d9f9292045896f7e07567a8fc1df6b24eccc'
route: oneshot
route_source: auto
risk: medium
review: quick
review_source: pinned
lenses_ran: [quick]
review_loop_iteration: 0
followup_review_recommended: false
context: []
warnings: []
deferred: []
---

<intent-contract>

## Intent

**Problem:** Featured vehicles and the catalogue still use the old card: a placeholder frame when there is no photo, a separate details link, and no fuel or transmission chips. Home, and the catalogue that shares the card, need one card with a photo, a sentence-case title, the year, make, and model, fuel and transmission chips when stored, the availability badge, the price or the price-on-request treatment, and Explore. The card itself and Explore both open that vehicle. A missing photo leaves no broken frame.

**Approach:** Change the existing summary card. Do not add a second card. The whole card is one link, and Explore is the visible action inside it. Omit the photograph area when no photograph is stored. Leave which vehicles are featured unchanged. Do not uppercase the title.

</intent-contract>

## Implementation Notes

Oneshot: `VehicleSummaryCard` is the shared card. Home's featured list and the catalogue both render it. The photograph uses a 4/3 frame and is omitted when there is no URL. `/en/vehicles` shows Explore and the 4/3 frame, and does not show a View details button.

## Plan Change Log

## Review Triage Log

- The card link repeated the title because the photograph used the title as its alt: fixed. The photograph is decorative when it has no alt of its own, or when that alt is the title.
- Two chips with the same stored word shared one key: fixed. Each chip is keyed by its place and its word.
- Explore sat above the spare height in a stretched row: fixed. Explore is pinned to the bottom of the card, with a gap above it.
- The photograph stayed square inside the rounded card: fixed. The card link clips its contents.

## Verification

**Commands:**
- `npm run typecheck` -- expected: exit 0
- `./node_modules/.bin/eslint src/components/vehicles/VehicleSummaryCard.tsx src/components/vehicles/VehicleCard.tsx src/app/[locale]/vehicles/page.tsx` -- expected: exit 0

**Manual checks (if no CLI):**
- A featured card and a catalogue card show the photo, title, year, make, model, chips when stored, the badge, the price or price on request, and Explore.
- Using the card or Explore opens that vehicle.
- A vehicle with no photo has no empty image frame.
