---
title: 'Specs, price, and WhatsApp stay honest'
type: feature
ticket: '3'
created: '2026-12-12'
status: built
baseline_revision: '3016cd423c9d3cf3726998ab17c1ae85fead6677'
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

**Problem:** After the gallery and the similar row, the vehicle page still has to show only stored specs and features, the price or the outlined price-on-request chip, and a WhatsApp enquire that stores nothing. No finance calculator.

**Approach:** Keep the spec grid, the feature text, the price chip, and the name-and-message panel the page already has. Omit a spec with no stored value. Do not add a calculator or a stored form.

</intent-contract>

## Implementation Notes

Oneshot: those blocks already sit on the vehicle page from Stage 1 and were left in place by 5.1 and 5.2. This story confirms they still meet the contract: empty spec rows are filtered, a missing price uses the outlined chip, enquire opens WhatsApp and does not POST.

## Plan Change Log

## Review Triage Log

### 2026-12-12 — Review pass
- verdicts: 4 findings — high 0, medium 0, low 0, false 4, maybe-false 0
- findings:
  - `[false]` `[reject]` Empty spec rows not omitted in the diff — the story keeps the existing spec grid. Live `/en/vehicles/2025-daihatsu-rocky-g-premium` has zero empty `<dd>` cells.
  - `[false]` `[reject]` Price chip not in the diff — the page already shows a set price or the outlined price-on-request chip. Live page contains a price treatment and no finance calculator.
  - `[false]` `[reject]` Enquire not in the diff — `VehicleEnquiry` already opens WhatsApp and does not POST. The live page omits the panel only because site settings are unpublished.
  - `[false]` `[reject]` Stored specs not confirmed in the diff — that is the keep-existing contract. The vehicle page still renders the spec grid, features, price, and enquire from Stage 1.

## Auto Run Result

- Summary: specs, price, and WhatsApp were already honest on the vehicle page. No product file changed. Empty specs stay omitted, a missing price stays the outlined chip, enquire stays a WhatsApp handoff, and no finance calculator was added.
- Files: the plan only.
- Review: four findings rejected as false because the story keeps existing blocks rather than rewriting them.
- Follow-up review: false
- Verification: typecheck and eslint exit 0. Live vehicle page: specs present, no finance, price present, no empty spec cells. Enquire is absent until site settings are published.


## Verification

**Commands:**
- `npm run typecheck` -- expected: exit 0
- `./node_modules/.bin/eslint src/app/[locale]/vehicles/[slug]/page.tsx src/components/vehicles/VehicleEnquiry.tsx` -- expected: exit 0

**Manual checks (if no CLI):**
- A vehicle with no price shows the outlined price-on-request chip. A set price shows as the price.
- Enquire opens WhatsApp and does not submit a stored form.
- A spec the vehicle does not store is not shown. No finance calculator appears.
