---
title: 'The existing filters wear the new frame'
type: feature
ticket: '2'
created: '2026-12-12'
status: built
baseline_revision: '3e21b22431b3e9d47aa9272014a74e8d00cf2f13'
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

**Problem:** The catalogue still has the old filter row. Make, model, year, and budget should sit in the new frame and still change the list. A make chosen on Home should stay selected. No condition, body, or colour filter is added.

**Approach:** Restyle the four filters the catalogue already has as one bar under the interior hero. Keep the same options and the same filtering. Keep reading `make` from the address. Do not add a filter.

</intent-contract>

## Implementation Notes

Oneshot: one filter bar in `VehicleCatalog`. The four menus and Reset stay. The bar uses the card radius and the existing field styles. A make in the query still selects that make.

## Plan Change Log

## Review Triage Log

### 2026-12-12 — Review pass
- verdicts: 0 findings — high 0, medium 0, low 0, false 0, maybe-false 0
- findings: none

## Auto Run Result

- Summary: the four catalogue filters sit in a bordered bar under the interior hero. Make, model, year, and budget are unchanged. A make from Home still selects.
- Files: `src/components/vehicles/VehicleCatalog.tsx` — filter bar frame.
- Review: no findings.
- Follow-up review: false
- Verification: typecheck and eslint exit 0. `/en/vehicles` has four selects, Reset, and no condition, body, or colour filter.

## Verification

**Commands:**
- `npm run typecheck` -- expected: exit 0
- `./node_modules/.bin/eslint src/components/vehicles/VehicleCatalog.tsx` -- expected: exit 0

**Manual checks (if no CLI):**
- Make, model, year, and budget still change the list.
- No condition, body, or colour filter appears.
- Opening the catalogue with a make in the address leaves that make selected.
