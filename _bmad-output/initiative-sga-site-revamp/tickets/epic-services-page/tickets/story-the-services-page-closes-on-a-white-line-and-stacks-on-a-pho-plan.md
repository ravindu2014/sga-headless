---
title: 'The services page closes on a white line and stacks on a phone'
type: feature
ticket: '3'
created: '2026-12-12'
status: built
baseline_revision: '042d936ae502604d1eefaab41968d9901efbdae9'
route: oneshot
route_source: auto
risk: low
review: quick
review_source: pinned
lenses_ran: [quick]
review_loop_iteration: 0
context: []
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** The five service bands have no white closing line under them. On a phone, each band still has to be one column with the photo before the copy.

**Approach:** Under the five services, show one white band whose only text is the existing services description in the active locale. Do not add a service, a button, or a CMS field. Leave the phone order as it is where the photo is already first and the columns only split at the wide breakpoint.

</frozen-after-approval>

## Implementation Notes

Oneshot: one band, under 100 lines. `ServicesPage` already renders the lead band, two tiles, a reversed wide band, and a final wide band. The reverse swap is `md:order-*`, so below `md` the photo stays first in the document and each band is one column. `metadata.servicesDescription` is already the English and Sinhala line. The published dataset may still have no services page, so the coming-soon path stays without this band.

Added the white band in `src/app/[locale]/services/page.tsx`, after the fifth service, only when the services page is published. It is one `bg-surface` paragraph of `metadata.servicesDescription`, with no heading and no button. Typecheck and eslint passed. `/en/services` and `/si/services` still show "Content coming soon." because no `servicesPage` document is published, so the band is not in the body. The Sinhala meta description is the same sentence. Phone order was left as the bands already written in 2.2: one column below `md`, photo first in the document, reverse only from `md`.

## Plan Change Log

## Review Triage Log

### 2026-12-12 — Review pass
- The quick review reported no unmet acceptance criteria, broken rules, or bugs.

## Verification

**Commands:**
- `npm run typecheck` -- expected: exit 0
- `./node_modules/.bin/eslint src/app/[locale]/services/page.tsx` -- expected: exit 0

**Manual checks (if no CLI):**
- When the services page is published, a white band under the five services shows one line: the services description in English, and the Sinhala line on `/si/services`.
- The line is not a sixth service and has no button.
- At 390px each band is one column and the photo comes before the copy.
