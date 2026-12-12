---
title: 'Four tiles open Vehicles, Services, About, and Contact'
type: feature
ticket: '4'
created: '2026-12-12'
status: built
baseline_revision: 'ac8f3dd0943f523f9e29892d359c506fcbf3ad52'
route: oneshot
route_source: auto
risk: low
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

**Problem:** Home ends after the featured vehicles. Under that group, four tiles should open Vehicles, Services, About, and Contact. The page must not add a testimonial row or a brand wall.

**Approach:** One row of four links under the featured group, using the names the navigation already uses. No new page, no partner list, and no media centre.

</intent-contract>

## Implementation Notes

Oneshot: one list on the home page. English and Sinhala both render links to `/vehicles`, `/services`, `/about`, and `/contact`. The page has no testimonial row and no brand wall.

## Plan Change Log

## Review Triage Log

## Verification

**Commands:**
- `npm run typecheck` -- expected: exit 0
- `./node_modules/.bin/eslint src/app/[locale]/page.tsx` -- expected: exit 0

**Manual checks (if no CLI):**
- Home shows four tiles under the featured vehicles. Each opens the named page.
- No testimonial row and no brand wall appear.
