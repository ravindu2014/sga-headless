---
title: 'Refactor sweep'
type: refactor
ticket: '6'
created: '2026-12-12'
status: built
baseline_revision: 'f3e02b5b99c2a2ea243205c4135f8e6c5841b5a7'
route: oneshot
route_source: auto
risk: low
review: quick
review_source: pinned
lenses_ran: [quick]
review_loop_iteration: 0
followup_review_recommended: false
context:
  - /Users/ravindu/code/sga-headless/_bmad-output/initiative-sga-site-revamp/tickets/epic-site-chrome/architecture-site-chrome/architecture-site-chrome.md
warnings: []
deferred: []
---

<intent-contract>

## Intent

**Problem:** After the other chrome stories, a leftover second header, navy link band, extra footer, or extra hero would leave Home or Services with two frames.

**Approach:** Delete only a leftover of that kind. Add no section. Home keeps its current surface. Services keeps the one interior hero. The white header and the dark footer stay as the earlier stories left them.

</intent-contract>

## Implementation Notes

Oneshot: a search, not a new section. `SiteHeader` is rendered only by `SiteShell`. `DesktopNav` is the six links inside that white row, not a navy band. `SiteFooter` is rendered once. Services renders one `InteriorHero`. Home renders `MarketingHero`, which story 1.3 kept as the current home surface. No `top-11` or `5.5rem` offset remains.

Home `/en` and Services `/en/services` each returned one `header`, one `footer`, and one `h1`. Services carries the interior uppercase title. Neither page shows a second header or a navy link band. No file was deleted and no section was added.

## Plan Change Log

## Review Triage Log

### 2026-12-12 — Review pass
- verdicts: 0 findings — high 0, medium 0, low 0, false 0, maybe-false 0
- findings:
  - The quick review reported no unmet acceptance criteria, broken rules, or bugs.

## Auto Run Result

- Summary: The sweep found no leftover second header, navy link band, extra footer, or extra hero. No section was added.
- Files changed: this plan only. Application code stayed as stories 1.1 to 1.5 left it.
- Review findings: 0 patched, 0 deferred, 0 rejected.
- Follow-up review recommendation: false. Patched counts: high 0, medium 0, low 0.
- Verification: `npm run typecheck` exited 0. Home `/en` and Services `/en/services` each returned one header, one footer, and one h1.
- Residual risk: none in the frame. Home still uses its current marketing surface; the later home stories own any change to that surface.


## Verification

**Commands:**
- `npm run typecheck` -- expected: exit 0

**Manual checks (if no CLI):**
- Home and Services each show one white header and one dark footer.
- Home still shows its current surface, and Services shows one interior hero.
- No navy link band and no second header remain.
