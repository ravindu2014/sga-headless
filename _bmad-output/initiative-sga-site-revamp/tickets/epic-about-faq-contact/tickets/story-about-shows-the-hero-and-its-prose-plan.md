---
title: 'About shows the hero and its prose'
type: feature
ticket: '1'
created: '2026-12-12'
status: built
baseline_revision: '6f37ff7d3010845d9f7927dfdb6d1c408448932c'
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

**Problem:** About already has the interior hero. Its prose still needs to sit in that same interior frame. An unpublished About must keep the coming-soon line and must not show an empty image. A Sinhala title is not uppercased.

**Approach:** Keep the interior hero and the published About body. Put that body in the same wide gutters as the other interior pages. Leave the existing coming-soon line. Do not invent a history.

</intent-contract>

## Implementation Notes

Oneshot: `src/app/[locale]/about/page.tsx`. InteriorHero already uppercases English and omits a missing image. The unpublished line stays `Content coming soon.`

## Plan Change Log

## Review Triage Log

### 2026-12-12 — Review pass
- verdicts: 0 findings — high 0, medium 0, low 0, false 0, maybe-false 0
- findings: none

## Auto Run Result

- Summary: About keeps the interior hero and its prose. The body uses the wide interior gutter. Unpublished About still shows the coming-soon line and no empty image.
- Files: `src/app/[locale]/about/page.tsx` — wide gutter on the prose.
- Review: no findings.
- Follow-up review: false
- Verification: typecheck and eslint exit 0. `/en/about` has breadcrumb, uppercase, coming soon, no Hero image. `/si/about` has no uppercase class.


## Verification

**Commands:**
- `npm run typecheck` -- expected: exit 0
- `./node_modules/.bin/eslint src/app/[locale]/about/page.tsx` -- expected: exit 0

**Manual checks (if no CLI):**
- English About shows a breadcrumb and an uppercase title. Sinhala does not uppercase the title.
- Unpublished About shows the coming-soon line and no empty image frame.
