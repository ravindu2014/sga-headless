---
title: 'The menu opens under the header'
type: feature
ticket: '2'
created: '2026-12-12'
status: built
baseline_revision: '3b5e67fdd1b8dfb342f6a627ff590a6f9c392ed0'
route: oneshot
route_source: auto
risk: medium
review: quick
review_source: pinned
lenses_ran: [quick]
review_loop_iteration: 0
context:
  - /Users/ravindu/code/sga-headless/_bmad-output/initiative-sga-site-revamp/tickets/epic-site-chrome/architecture-site-chrome/architecture-site-chrome.md
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Below the large breakpoint the menu has to open under the white header as a white panel, not a full-screen lock, and close when a page is chosen. On a wide screen the six links stay in the header row and the menu button stays hidden. This is the least certain piece of the frame, and it hangs from the white header.

**Approach:** Keep the panel that already hangs from the header. On a phone it opens under the bar, lists the six existing pages, marks the current page with a left border, leaves the language switch visible, and lets the page underneath scroll. Choosing a listed page opens that page and closes the panel. On a desktop the six links stay in the row and the menu button stays hidden. Do not add a page, a scrim, or a scroll lock, and do not restyle the white bar.

</frozen-after-approval>

## Implementation Notes

Oneshot: one file, and the panel is already in `MobileNav`. Story 1.1 left the panel's look alone and only moved it to `top-header`. This story checks that panel against the phone and desktop checks and changes it only where a check fails.

Checked on Home in English at 390px: the button opens a white panel under the bar, listing the six pages, with a 4px primary left border on Home. The language switch stays in the bar. The page scrolls, the header stays white, and the panel is not a full-screen lock. Choosing Services opens `/en/services` and the panel closes. At 1280px the six links are in the row, Services is current, and the menu button is hidden. No component change.

## Plan Change Log

## Review Triage Log

## Verification

**Commands:**
- `npm run typecheck` -- expected: exit 0
- `npx eslint src/components/layout/MobileNav.tsx src/components/layout/SiteHeader.tsx` -- expected: exit 0

**Manual checks (if no CLI):**
- Phone width, any existing page, English: the menu button opens a white panel under the bar. It lists Home, Vehicles, Services, About, FAQ, and Contact. The current page has a left border. The language switch stays visible. The page underneath still scrolls. The panel is not a full-screen lock.
- Phone width: choosing a listed page opens that page and the panel closes.
- Desktop width: the six links sit in the white header row and the menu button is hidden.
- The header stays white while the panel is open.
