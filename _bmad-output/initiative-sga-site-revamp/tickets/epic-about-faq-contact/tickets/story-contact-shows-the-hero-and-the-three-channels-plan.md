---
title: 'Contact shows the hero and the three channels'
type: feature
ticket: '3'
created: '2026-12-12'
status: built
baseline_revision: '76a1bcd9c35b8b5fc306b761a677a036a67b30d0'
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

**Problem:** Contact already has the interior hero. Phone, WhatsApp, and email still need to sit in that frame when site settings are published. When they are not, the page must not invent a number, a map, a showroom, or a stored form.

**Approach:** Keep the three channels from site settings. Put the body in the same wide gutters as the other interior pages. Leave the existing unpublished line. WhatsApp stays a handoff.

</intent-contract>

## Implementation Notes

Oneshot: `src/app/[locale]/contact/page.tsx`. Channels already render only when `settings` exists. The unpublished line stays `Contact details soon.`

## Plan Change Log

## Review Triage Log

### 2026-12-12 — Review pass
- verdicts: 0 findings — high 0, medium 0, low 0, false 0, maybe-false 0
- findings: none

## Auto Run Result

- Summary: Contact keeps the interior hero and the three channels. The body uses the wide interior gutter. Unpublished settings still show the existing soon line, with no phone, map, or form invented.
- Files: `src/app/[locale]/contact/page.tsx` — wide gutter on the body.
- Review: no findings.
- Follow-up review: false
- Verification: typecheck and eslint exit 0. `/en/contact` uppercase, soon line, no tel, form, or map. `/si/contact` has no uppercase class.


## Verification

**Commands:**
- `npm run typecheck` -- expected: exit 0
- `./node_modules/.bin/eslint src/app/[locale]/contact/page.tsx` -- expected: exit 0

**Manual checks (if no CLI):**
- Contact shows the interior hero with a breadcrumb. English title is uppercase. Sinhala is not.
- With unpublished settings, no phone, map, or form is invented.
