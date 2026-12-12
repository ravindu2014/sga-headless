---
title: 'A vehicle opens on its gallery and title'
type: feature
ticket: '1'
created: '2026-12-12'
status: built
baseline_revision: 'bbf48aef343a3c579bfdab7ea148b21a79cb51a5'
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

**Problem:** A vehicle page still opens without a breadcrumb, and the title is not the interior headline. It needs a breadcrumb, the gallery, an uppercase Latin title, and the site phone already stored for the business. A Sinhala title is not uppercased. The page does not use the interior hero.

**Approach:** Add a Home / Vehicles / title breadcrumb. Keep the gallery the page already has. Set the title to the display size, uppercase in English only. Show the existing site phone when it is stored. Do not add a vehicle field, a similar row, or a second header.

</intent-contract>

## Implementation Notes

Oneshot: one vehicle page. The breadcrumb reuses the interior hero's Home / current labels, with Vehicles in the middle. The gallery stays. The site phone is `settings.phone`, omitted when settings are missing.

## Plan Change Log

## Review Triage Log

### 2026-12-12 — Review pass
- verdicts: 0 findings — high 0, medium 0, low 0, false 0, maybe-false 0
- findings: none

## Auto Run Result

- Summary: a vehicle page now has a breadcrumb, the gallery, a Latin uppercase title, and the site phone when settings exist.
- Files: `src/app/[locale]/vehicles/[slug]/page.tsx` — breadcrumb, title, phone.
- Review: no findings.
- Follow-up review: false
- Verification: typecheck and eslint exit 0. `/en/vehicles/2025-daihatsu-rocky-g-premium` has a breadcrumb, uppercase title, one header. Sinhala has no uppercase class. Phone is omitted when site settings are unpublished.


## Verification

**Commands:**
- `npm run typecheck` -- expected: exit 0
- `./node_modules/.bin/eslint src/app/[locale]/vehicles/[slug]/page.tsx` -- expected: exit 0

**Manual checks (if no CLI):**
- A vehicle page in English shows a breadcrumb, the gallery, an uppercase title, and the site phone when settings exist.
- A Sinhala title is not uppercased.
- The page has one header and does not use the interior hero band.
