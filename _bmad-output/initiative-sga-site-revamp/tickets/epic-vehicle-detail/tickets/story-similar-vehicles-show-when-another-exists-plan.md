---
title: 'Similar vehicles show when another exists'
type: feature
ticket: '2'
created: '2026-12-12'
status: built
baseline_revision: 'b36a2d2f521d556b9d44544169f6c49a3f9a7143'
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

**Problem:** A vehicle page does not show other published stock. When another published vehicle exists, a row of the home cards should appear and Explore should open that vehicle. When this is the only published vehicle, the row should be absent. The row must not invent a vehicle.

**Approach:** List the other published vehicles with the shared home card. Omit the row when that list is empty. Do not add a heading whose words are not already on the site.

</intent-contract>

## Implementation Notes

Oneshot: load the published list, drop the current slug, render `VehicleCard` in a row. With one published vehicle the row is not in the document.

## Plan Change Log

## Review Triage Log

### 2026-12-12 — Review pass
- verdicts: 0 findings — high 0, medium 0, low 0, false 0, maybe-false 0
- findings: none

## Auto Run Result

- Summary: other published vehicles appear in a row of home cards. The current vehicle is omitted. With only one published vehicle the row is absent.
- Files: `src/app/[locale]/vehicles/[slug]/page.tsx` — similar row.
- Review: no findings.
- Follow-up review: false
- Verification: typecheck and eslint exit 0. Rocky page links to the Nissan. Explore is on that card.


## Verification

**Commands:**
- `npm run typecheck` -- expected: exit 0
- `./node_modules/.bin/eslint src/app/[locale]/vehicles/[slug]/page.tsx` -- expected: exit 0

**Manual checks (if no CLI):**
- With two published vehicles, the other card appears and Explore opens it.
- With one published vehicle, the similar row is absent.
