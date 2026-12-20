---
title: 'The header overlays the page as a frosted bar'
type: feature
ticket: '7'
created: '2026-12-12'
status: built
baseline_revision: '66921a00a9abadc90a332f96e140101705a74868'
route: full
route_source: auto
risk: medium
review: quick
review_source: agent
lenses_ran: [edge-cases]
review_loop_iteration: 0
context: []
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** The header is still an opaque white slab above the page. Visitors should see Elite’s frosted overlay: a translucent dark bar with a light blur on top of Home’s dark field and interior photography, with SGA marks, not Elite’s.

**Approach:** Fix the shared header over the page. Keep the current logo file (no light mark exists). Keep the surface menu panel. Do not change the bar on scroll.

## Boundaries & Constraints

**Always:** One overlay on every existing page. Bar is `h-header`, translucent dark fill plus light blur, light marks, no shadow. Logo, six links, language switch stay. Links not uppercased. Interior photograph and Home’s dark field run under the bar; titles stay readable. Phone: logo, menu button, language switch; menu still opens under the bar.

**Never:** Elite wordmark, phone icon, LEARN MORE, chat bubble. Scroll colour change. New header colour tokens. Changing `spacing.header`, footer, WhatsApp, catalogue filters, home search band, or vehicle gallery except that they sit under this overlay. A `variant` prop on pages.

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| Home | `/en` | Frosted overlay; dark field under the bar | No error expected |
| Interior photo | Services with a stored photograph | Photograph under the bar; title readable | No error expected |
| Interior no photo | FAQ with no image | Frosted overlay on the page; title below the bar | No error expected |
| Vehicle | A vehicle page | Same overlay; body not hidden under the bar | No error expected |
| Scroll | Home or Services, after scroll | Bar still frosted, not a white slab | No error expected |
| Phone | Narrow Home | Logo, menu, language switch; menu opens under the bar | No error expected |

</frozen-after-approval>

## Code Map

- `src/components/layout/SiteHeader.tsx` — opaque `sticky` `bg-surface` row with navy active links. Change to `fixed` overlay: `bg-on-background/30 backdrop-blur-sm`, no bottom border, no shadow. Desktop links `text-on-primary`; active mark `border-on-primary`. Keep `/brand/sga_small_logo.jpg`.
- `src/components/layout/LanguageSwitch.tsx` — grey track and navy chip. Restyle for light marks on the overlay; still changes locale.
- `src/components/layout/MobileNav.tsx` — menu button is `text-on-surface`. Lighten the button only. Panel stays `bg-surface` at `top-header`.
- `src/components/cms/InteriorHero.tsx` — photo `fill` inside a `relative` section that today starts below the sticky bar. Keep fill; add `pt-header` on the copy so the title sits below the bar. When a photograph is stored, use light title and breadcrumb so they read on the image.
- `src/app/[locale]/page.tsx` — HomePanel `bg-on-background` section. Keep the field full-bleed to the top of main; add `pt-header` on the inner gutter so the navy panel sits below the bar.
- `src/app/[locale]/vehicles/[slug]/page.tsx` — outer `main` has `py-4` only. Add `pt-header` so the gallery and title are not hidden.
- `src/components/layout/SiteShell.tsx` — header then `#main-content`. Do not pad main; bleed needs y=0. `scroll-mt-header` stays.
- `public/brand/` — only `sga_small_logo.jpg`; no light mark.

## Tasks & Acceptance

**Execution:**
- [x] `src/components/layout/SiteHeader.tsx` -- fixed frosted bar, light nav -- overlay without occupying flow
- [x] `src/components/layout/LanguageSwitch.tsx` and `src/components/layout/MobileNav.tsx` -- light controls on the bar; menu panel stays surface
- [x] `src/components/cms/InteriorHero.tsx` -- photograph under the bar; copy padded with `pt-header`; readable title
- [x] `src/app/[locale]/page.tsx` -- dark field under the bar; panel below it
- [x] `src/app/[locale]/vehicles/[slug]/page.tsx` -- `pt-header` on the page body

**Acceptance Criteria:**
- Given Home, Services, and a vehicle page, when each loads, then one frosted overlay header shows the SGA logo, the six links, and the language switch, with no phone, shop, or account control.
- Given Home or Services, when the visitor scrolls, then the bar stays frosted and does not become a white slab.
- Given an interior page with a photograph, when it loads, then that photograph runs under the bar and the title stays readable.
- Given a phone, when Home loads, then the frosted row shows logo, menu, and language switch, and the menu opens under the bar.

## Implementation Notes

- `SiteHeader`: `fixed` + `bg-on-background/30 backdrop-blur-sm`; desktop nav uses `text-on-primary`; inner row `relative` for mobile panel anchoring.
- `LanguageSwitch`: translucent track with light inactive labels; active locale keeps `bg-surface text-primary` chip.
- `InteriorHero`: photo gets scrim `bg-on-background/40` and light typography; padding `pt-header` without photo, `header+section-y` with photo.
- Home panel gutter `pt-header`; vehicle `main` uses `pt-header` instead of symmetric `py-4`.

## Plan Change Log

## Review Triage Log

- Edge: logo remains `sga_small_logo.jpg` on glass — acceptable per ticket; swap asset later if contrast fails in QA.

## Design Notes

`fixed` plus no pad on `#main-content` lets Home’s dark field and the interior photograph start at the top of the viewport. Copy and the home panel use `pt-header` so they sit under the glass, not in it. Elite’s CSS is `bg-background/30 backdrop-blur-sm` on a fixed nav — map that to `bg-on-background/30 backdrop-blur-sm`. No scroll listener.

## Verification

**Commands:**
- `npm run typecheck` -- expected: exit 0
- `./node_modules/.bin/eslint src/components/layout/SiteHeader.tsx src/components/layout/LanguageSwitch.tsx src/components/layout/MobileNav.tsx src/components/cms/InteriorHero.tsx src/app/[locale]/page.tsx src/app/[locale]/vehicles/[slug]/page.tsx` -- expected: exit 0

**Manual checks (if no CLI):**
- `/en` and `/en/services`: header is frosted over the page, not a white slab. Scroll leaves it frosted.
- Interior photograph, when stored, runs under the bar. Home’s dark field does too.
- `/si` does not uppercase nav. No Elite phone icon.
