---
title: 'The catalogue lists vehicles in the new frame'
type: feature
ticket: '1'
created: '2026-12-12'
status: built
baseline_revision: '6e4c1284e2662f3bfb413d27887f9e7a84f10f08'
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

**Problem:** The catalogue still opens on a small heading. It needs the interior hero — a breadcrumb and a large title — and one shared card per published vehicle. A Latin title is uppercase with wide letter-spacing. A Sinhala title is not.

**Approach:** Put the existing interior hero on the catalogue, using the vehicles page title. Keep the home card. Uppercase a Latin card title the same way as the hero. Do not restyle the filters and do not change the empty state.

</intent-contract>

## Implementation Notes

Oneshot: the catalogue page and the shared card title. InteriorHero already uppercases a Latin page title. The catalogue has no image field, so the hero omits the photograph. Filters stay as they are.

## Plan Change Log

## Review Triage Log

### 2026-12-12 — Review pass
- verdicts: 0 findings — high 0, medium 0, low 0, false 0, maybe-false 0
- findings: none

## Auto Run Result

- Summary: the catalogue opens on the interior hero and lists published vehicles on the shared card. Latin titles are uppercase. Sinhala titles are not.
- Files: `src/app/[locale]/vehicles/page.tsx` — interior hero and content width; `src/components/vehicles/VehicleSummaryCard.tsx` — Latin title uppercase.
- Review: no findings.
- Follow-up review: false
- Verification: typecheck and eslint exit 0. `/en/vehicles` has a breadcrumb, one h1, Explore, and uppercase tracking. `/si/vehicles` has no uppercase class.

## Verification

**Commands:**
- `npm run typecheck` -- expected: exit 0
- `./node_modules/.bin/eslint src/app/[locale]/vehicles/page.tsx src/components/vehicles/VehicleSummaryCard.tsx` -- expected: exit 0

**Manual checks (if no CLI):**
- English catalogue shows a breadcrumb, an uppercase Vehicles title, and one card per vehicle with an uppercase title and Explore.
- Sinhala catalogue title and card titles are not uppercased.
- Explore opens that vehicle.
