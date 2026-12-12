---
title: 'The home page shows the white header'
type: feature
ticket: '1'
created: '2026-12-12'
status: built
baseline_revision: '8fd456ca6b5e646ad1cd246c0f275efe00d8ea76'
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

**Problem:** Home and Services still show two header rows. The logo row is white, and the six links sit in a navy band under it on a desktop. The story needs one sticky white row, on a phone and a desktop, in English and Sinhala.

**Approach:** Fold the desktop links into the existing white row and remove the navy band. The row is 4rem, with a bottom border and no shadow. On a desktop it holds the SGA logo, the six existing links, and the language switch. On a phone it holds the logo, the menu button, and the language switch, and the six links are not in the row. The current page's link is marked with a 2px primary bottom border. Labels are not uppercased. The language switch still changes locale on the same page. Add `spacing.header` of `4rem` and use it for the bar and for the two offsets that assumed the old two-row height: the menu panel's top, and the vehicle summary's sticky top. Leave the menu panel's look to the next chrome story.

</frozen-after-approval>

## Implementation Notes

Oneshot: about four files and under 100 lines. The shell already owns the header. This removes a band and retargets two offsets.

The navy band lived in `DesktopNav` under the logo row. The six links now sit in that row from `lg` up, in `text-on-surface`, with a 2px `border-primary` on the current page. `spacing.header` is `4rem`. `MobileNav` only moved from `top-11` to `top-header` so the existing panel clears the taller bar. The vehicle enquiry card uses the same offset. Logo size, link list, language switch, and menu-panel styling stayed. The focused skip link stacks at `z-[60]` so the taller opaque bar does not cover it.

## Plan Change Log

## Review Triage Log

- **medium, patched.** `SkipLink` stays `focus:top-4 focus:z-50` while `SiteHeader` is a later `z-50` sibling, `h-header` (4rem) plus a bottom border, and opaque `bg-surface`. The focused link runs from 1rem to about 3.5rem, so the new bar covers it. The old row was `h-11` (2.75rem) and the link extended past it. Raised the focused link to `z-[60]`.

## Verification

**Commands:**
- `npm run typecheck` -- expected: exit 0
- `npx eslint src/components/layout/SiteHeader.tsx src/components/layout/MobileNav.tsx src/components/layout/SkipLink.tsx src/components/layout/SiteShell.tsx tailwind.config.ts src/app/[locale]/vehicles/[slug]/page.tsx` -- expected: exit 0

**Manual checks (if no CLI):**
- Home in English on a desktop: one sticky white row, logo, six links, language switch, bottom border, no shadow, no navy band. The current link has a primary bottom border. Labels are not uppercased. Scrolling leaves the bar white.
- Home in English on a phone: the same white row shows the logo, the menu button, and the language switch. The six links are not in the row.
- Services in English: the same white header, and the Services link has the primary bottom border.
- Home in Sinhala: the bar stays white and a Sinhala label is not uppercased. The language switch keeps the visitor on Home.
- Phone: open the menu. The panel starts under the bar.
- Vehicle page: the enquiry card sticks against the bar.
- Keyboard: focus the skip link. It is visible, and activating it shows the start of main below the bar.

## Code Review

### 2026-12-12

**Code review complete.** 1 `decision-needed`, 2 `patch`, 0 `defer`, 9 rejected.

- [x] [Review][Decision] Nothing in CI locks the white-header contract — Rejected. Choice 2: keep the story's gate (typecheck, eslint, and the manual checks already run). No build-script assertion.
- [x] [Review][Patch] The skip link lands with the top of main under the bar [src/components/layout/SiteShell.tsx:19]
- [x] [Review][Patch] The plan's verification list misses surfaces this diff changes [story-the-home-page-shows-the-white-header-plan.md:43]

### Rejected

- R1 false. At 1024px on /si the last link ends at 837px and the language switch starts at 904px. The row does not overflow.
- R2 false. On /si the phone row's scrollWidth equals its clientWidth at 390px, 360px, and 320px.
- R4 false. Inactive links use hover:text-primary. The intent does not ask hover to preview the current-page border.
- R6 false. The Sinhala labels are the widest in the catalogs, and they fit at the lg breakpoint.
- R7 low. The open menu meets the header's 1px border. A calc offset would add a second height beside spacing.header.
- R8 low. The enquiry card meets that same 1px. The intent names spacing.header for this offset.
- R16 low. Same 1px geometry as R7 and R8.
- R17 false. The intent leaves link color open. The chosen colors keep the links readable on white.
- R18 false. The skip-link z-index keeps the focused link above the bar. Reverting it hides the link.
