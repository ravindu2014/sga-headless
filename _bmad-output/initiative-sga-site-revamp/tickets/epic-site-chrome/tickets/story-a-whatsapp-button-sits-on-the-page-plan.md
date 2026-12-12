---
title: 'A WhatsApp button sits on the page'
type: feature
ticket: '5'
created: '2026-12-12'
status: built
baseline_revision: 'b9a29a8f81a28ded2803599e636482b5d3802df3'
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

**Problem:** The shared frame has no floating WhatsApp control. A visitor on Home, on a phone and on a desktop, needs one button that opens WhatsApp and does not store the enquiry. It must sit outside the header and outside the footer, and it must not be a second sticky control.

**Approach:** The shell renders one floating button beside the header and the footer, not inside either. It uses the WhatsApp number the site already stores and opens that chat. When no number is stored, the button is absent. The vehicle page keeps its own enquire action. No enquiry is written on the site.

</intent-contract>

## Implementation Notes

Oneshot: one control and one call site, under 100 lines. `SiteShell` already owns the header and the footer and already receives `settings`. `whatsAppHref` builds `wa.me`. AD-5 says the WhatsApp control is a shell sibling, not a child of `SiteHeader`. No floating button exists. `settings` is null when phone, WhatsApp, or email is missing, so the button cannot invent a number.

Added `src/components/layout/WhatsAppButton.tsx` and rendered it from `src/components/layout/SiteShell.tsx` after the footer, only when `settings.whatsapp` is present. It is a `wa.me` link, fixed to the bottom-right, accent, at least 44px, with no form and no storage. Typecheck and eslint passed. The published dataset has no `siteSettings` document, so Home and Contact omit the button and Contact shows "Contact details soon." That matches the absent-number path. The visible path could not be loaded in this environment.

The enquire submit control on the vehicle page is `relative z-50`, so when it occupies the same corner as the float the enquiry click wins and still sends the prefilled chat.

## Plan Change Log

## Review Triage Log

### 2026-12-12 — Review pass
- verdicts: 1 findings — high 0, medium 1, low 0, false 0, maybe-false 0
- findings:
  - `[medium]` `[patch]` The fixed button covers the vehicle enquire control and would open a chat without the enquiry — the enquire button is full width in normal flow on a phone and sticky at the top on a desktop, so the corner only overlaps while that control sits in the bottom-right. Gave the enquire button `relative z-50` so that click keeps the prefilled handoff.

## Auto Run Result

- Summary: The shell renders one floating WhatsApp link after the footer, only when a WhatsApp number is stored. It opens `wa.me` and stores nothing. The vehicle enquire button stacks above it.
- Files changed: `src/components/layout/WhatsAppButton.tsx` is the link. `src/components/layout/SiteShell.tsx` renders it beside the footer. `src/components/vehicles/VehicleEnquiry.tsx` keeps the enquire click above the float.
- Review findings: 1 medium patched. 0 deferred. 0 rejected.
- Follow-up review recommendation: false. Patched counts: high 0, medium 1, low 0.
- Verification: `npm run typecheck` exited 0. eslint on the three files exited 0. Home and Contact HTML had no `wa.me` link because the published dataset has no `siteSettings` document, so the absent-number path is what this environment can show.
- Residual risk: the visible button was not seen in a browser because no WhatsApp number is published.

## Verification

**Commands:**
- `npm run typecheck` -- expected: exit 0
- `npx eslint src/components/layout/WhatsAppButton.tsx src/components/layout/SiteShell.tsx` -- expected: exit 0

**Manual checks (if no CLI):**
- Home on a phone and on a desktop: one floating button is visible, outside the header and outside the footer.
- Using the button opens WhatsApp. The page does not store an enquiry.
- The vehicle page still has its own enquire action, and no second floating button appears.
