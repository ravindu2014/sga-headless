---
title: 'An empty catalogue keeps its empty state'
type: feature
ticket: '3'
created: '2026-12-12'
status: built
baseline_revision: '33fe4c6456519afd4ae571f940d725fc7c915b67'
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

**Problem:** When the catalogue has no vehicles, or a filter leaves none, the page must keep the empty state the site already uses, inside the new frame. It must not show a broken card.

**Approach:** Keep the current empty copy. Show it under the interior hero when nothing is published, and under the restyled filters when nothing matches. Do not render a card in either case.

</intent-contract>

## Implementation Notes

Oneshot: the empty panel already lives under the hero when no vehicles are published. The no-match panel keeps its current sentence and adds the existing Reset action so it can be cleared from that state. No card is rendered when the list is empty.

## Plan Change Log

## Review Triage Log

### 2026-12-12 — Review pass
- verdicts: 0 findings — high 0, medium 0, low 0, false 0, maybe-false 0
- findings: none

## Auto Run Result

- Summary: a filter with no matches still shows the current empty sentence, now with Reset, and renders no card. With no published vehicles the empty panel stays under the interior hero.
- Files: `src/components/vehicles/VehicleCatalog.tsx` — no-match empty panel.
- Review: no findings.
- Follow-up review: false
- Verification: typecheck and eslint exit 0.

## Verification

**Commands:**
- `npm run typecheck` -- expected: exit 0
- `./node_modules/.bin/eslint src/app/[locale]/vehicles/page.tsx src/components/vehicles/VehicleCatalog.tsx` -- expected: exit 0

**Manual checks (if no CLI):**
- A filter combination with no matches shows the current empty sentence and no broken card.
- With no published vehicles, that empty panel sits under the interior hero and no broken card appears.
