---
title: 'Refactor sweep'
type: chore
ticket: '5'
created: '2026-12-12'
status: built
baseline_revision: 'ad5554fc6018d6a3544a892ff825cbd30967a944'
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

**Problem:** The old home hero component is still in the project after Home moved to the panel. Home should show one panel, one make strip, one featured group, and four tiles, with the WhatsApp button outside the panel, and it should not repeat the old hero.

**Approach:** Remove the unused hero component. Add no section.

</intent-contract>

## Implementation Notes

Oneshot: delete `MarketingHero`. Nothing imported it. `/en` has one h1, one form, one header, one footer, and no "Hero image" frame.

## Plan Change Log

## Review Triage Log

## Verification

**Commands:**
- `npm run typecheck` -- expected: exit 0

**Manual checks (if no CLI):**
- Home shows one panel, one make strip, one featured group, and four tiles.
- The old hero is not on the page. The WhatsApp button stays outside the panel.
