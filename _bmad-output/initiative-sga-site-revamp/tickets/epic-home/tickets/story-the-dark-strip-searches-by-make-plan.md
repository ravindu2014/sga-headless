---
title: 'The dark strip searches by make'
type: feature
ticket: '2'
created: '2026-12-12'
status: built
baseline_revision: '5766d66088e26ec2d4271e98147822d16ff485ff'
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

**Problem:** The home panel has no way to search by make. Choosing a make should open the catalogue with that make selected. Searching with no make should open the catalogue unfiltered. The strip must not add model, year, price, new-or-used, or buy-or-rent.

**Approach:** A make menu and a search button sit at the bottom of the panel. The form opens `/vehicles` with `make` in the query, or with an empty make. The catalogue already filters by make, model, year, and budget. It reads `make` in the browser, because the site is a static export and cannot read the query on the server. An unknown make is left unselected.

</intent-contract>

## Implementation Notes

Oneshot: the strip is one form inside the panel, plus a client read of `make` in the existing catalogue. The catalogue's four filters are unchanged. `/en` shows one make menu, one search button, and no model, year, budget, new, used, or rent control in that form. `/en/vehicles` and `/en/vehicles?make=Nissan` both return 200. The selected make is applied after the page loads, because a static export cannot bake the query into the HTML.

## Plan Change Log

## Review Triage Log

- The make form sat above the headline on a wide screen, because the photo and the copy had an order and the form did not: fixed. The form is now below the photo and the copy, outside that grid.
- With no photograph, a two-column span on the form left the headline in one column: fixed. The form no longer spans grid columns, so a panel without a photograph stays one column.

## Verification

**Commands:**
- `npm run typecheck` -- expected: exit 0
- `./node_modules/.bin/eslint src/app/[locale]/page.tsx src/components/vehicles/VehicleCatalog.tsx` -- expected: exit 0

**Manual checks (if no CLI):**
- Choosing a make and searching opens the catalogue with that make selected.
- Searching with no make opens the catalogue unfiltered.
- The strip has no model, year, price, new-or-used, or buy-or-rent control.
