---
title: 'FAQ shows the hero and the accordion'
type: feature
ticket: '2'
created: '2026-12-12'
status: built
baseline_revision: 'd5bbb10ae5932d556364de47fd39950ddc136e7b'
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

**Problem:** FAQ already has the interior hero. The questions still need to sit under it in that frame, and a question must still open and close. A Sinhala title is not uppercased. The published questions and answers must not change.

**Approach:** Keep the existing accordion. Put the FAQ body in the same wide gutters as the other interior pages. Do not change the questions or answers.

</intent-contract>

## Implementation Notes

Oneshot: `src/app/[locale]/faq/page.tsx`. `FaqAccordion` already opens one question and hides it when that question is closed. InteriorHero already uppercases English.

## Plan Change Log

## Review Triage Log

### 2026-12-12 — Review pass
- verdicts: 1 findings — high 0, medium 0, low 1, false 0, maybe-false 0
- findings:
  - `[low]` `[patch]` Optional FAQ body padding changed from `pb-8` to `pb-section-y` — restored `pb-8` and kept the wide gutter.

## Auto Run Result

- Summary: FAQ keeps the interior hero and the accordion. The body uses the wide interior gutter. Questions and answers are unchanged.
- Files: `src/app/[locale]/faq/page.tsx` — wide gutter on the body and the accordion.
- Review: one low patch applied.
- Follow-up review: false
- Verification: typecheck and eslint exit 0. `/en/faq` uppercase with accordion buttons. `/si/faq` has no uppercase class.


## Verification

**Commands:**
- `npm run typecheck` -- expected: exit 0
- `./node_modules/.bin/eslint src/app/[locale]/faq/page.tsx` -- expected: exit 0

**Manual checks (if no CLI):**
- FAQ shows a breadcrumb and the questions under the hero. English title is uppercase. Sinhala is not.
- Opening a question shows its answer. Closing it hides the answer.
