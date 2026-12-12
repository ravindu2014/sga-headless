---
title: 'An interior page shows the full-bleed hero'
type: feature
ticket: '3'
created: '2026-12-12'
status: built
baseline_revision: '17ec837191c072e67a6da76fa9dab720f2fb4f8d'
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

**Problem:** Services, About, FAQ, and Contact still open with the split hero: a small title beside an empty "Hero image" frame. Each of those pages needs a full-bleed band under the white header, with a breadcrumb and a large title. An English title is uppercase with wide letter-spacing. A Sinhala title stays that size and is not uppercased. With no published hero image, the title shows and there is no empty frame.

**Approach:** One interior hero, used on those four pages, including when the CMS page is missing. The band sits under the shell header and does not cover it. The breadcrumb is Home, then the current page, using the labels those pages already show, and it is not uppercased. The title uses the display size on a wide screen and the smaller display size on a phone. English adds uppercase and wide letter-spacing. Sinhala does not. An existing subheadline stays under the title. An image fills the band only when one is published. Home keeps its current panel. The catalogue and a vehicle page stay as they are. The white header stays as it is.

</frozen-after-approval>

## Implementation Notes

Oneshot: one new component and four call sites, under 100 lines. The four pages already render `MarketingHero`, which is the split grid and the "Hero image" placeholder. Home is the only page that still needs that component.

- `src/components/cms/MarketingHero.tsx` stays for Home (`src/app/[locale]/page.tsx`). Do not take the image frame off it.
- `src/app/[locale]/services/page.tsx`, `about/page.tsx`, `faq/page.tsx`, and `contact/page.tsx` replace both the published `MarketingHero` and the missing-CMS `h1` with the interior hero. The coming-soon line stays under it.
- `src/app/[locale]/page.tsx`, `vehicles/page.tsx`, and `vehicles/[slug]/page.tsx` do not get this hero.
- `fontSize.display` is 2.25rem, weight 700, letter-spacing -0.02em. `display-mobile` is 1.75rem, weight 700. Latin wide spacing has to win over that negative tracking. No breadcrumb component exists. `nav.home` and the page title keys already exist. Services, About, FAQ, and Contact have no hero image field. Do not add one, and do not render a frame when `heroImage.url` is absent. The page must not render a `header`, the logo, or the nav.

Added `src/components/cms/InteriorHero.tsx` and used it from the four pages. The Latin title is a span with `uppercase tracking-wide`, so the wide spacing is on that span and is not cancelled by `text-display`. Measured on `/en/services`: the band starts at the header's bottom edge and spans the viewport; at 772px the title is 36px, uppercase, letter-spacing 0.9px; at 390px it is 28px, uppercase, letter-spacing 0.7px. Sinhala titles on Services, About, FAQ, and Contact render with no uppercase class. About, FAQ, and Contact do not render "Hero image". Home is still the split grid. The catalogue heading stays `text-headline`. The vehicle page still has its gallery and a `text-headline` title. No scrim on a published image: these four schemas have no image field, and a gradient scrim is banned. The subheadline stays under the title. Breadcrumb label is `nav.breadcrumb`.

The quick review found the band's `border-b` sitting on the next block's border. Removed it. `py-section-y` inside the band still separates the title from the page.

## Plan Change Log

## Review Triage Log

- **low, patched.** `InteriorHero` `border-b` met the Services grid `border-t`, the FAQ accordion border, and the Contact card borders, so those edges painted a double 1px line, and body copy started against the rule because `py-section-y` sits inside the band. Removed `border-b`.

## Verification

**Commands:**
- `npm run typecheck` -- expected: exit 0
- `npx eslint src/components/cms/InteriorHero.tsx src/app/[locale]/services/page.tsx src/app/[locale]/about/page.tsx src/app/[locale]/faq/page.tsx src/app/[locale]/contact/page.tsx` -- expected: exit 0

**Manual checks (if no CLI):**
- Services in English: a full-bleed band under the white header, a breadcrumb, and a large uppercase title with wide letter-spacing. The header is not covered.
- Services in Sinhala: the title is large and is not uppercased.
- About, FAQ, and Contact: the title shows and there is no "Hero image" frame.
- Home still opens on its current panel, not this band.
- A vehicle page still opens on its gallery. The catalogue still opens on its heading.

## Code Review

### 2026-12-12

**Code review complete.** 1 `decision-needed`, 3 `patch`, 1 `defer`, 9 rejected.

- [ ] [Review][Decision] Nothing in the build locks the interior-hero contract — The display classes, the locale split on uppercase, the absent "Hero image" frame, the breadcrumb label, and the missing-document return are not checked by the build. Typecheck and eslint stay green if those regress. Options: 1. Extend `scripts/verify-static-vehicles.mjs` so the exported English and Sinhala services, about, faq, and contact pages assert the display classes, no uppercase on Sinhala, no "Hero image", and the breadcrumb label. That still does not force the missing-document return. 2. Keep the story gate: typecheck, eslint, and the manual checks already run. No build-script assertion. Recommended: 2 — the header review already kept that gate, and these checks were run on the loaded pages.
- [ ] [Review][Patch] The unpublished line adds a second block of vertical padding [src/app/[locale]/services/page.tsx:42]
- [ ] [Review][Patch] The fallback chip is part of the heading name [src/components/cms/InteriorHero.tsx]
- [ ] [Review][Patch] The plan's verification list omits checks that were run [story-an-interior-page-shows-the-full-bleed-hero-plan.md]
- [x] [Review][Defer] An empty stored headline or subheadline is not rejected [src/content/locale.ts] — deferred: unverified whether a published headline can be empty. If it can, the hero is blank (medium). Settle it by checking a stored empty or whitespace `heroHeadline` or `heroSubheadline`.

### Rejected

- R1 false. `typography.display` includes letter-spacing `-0.02em`. The story asks for that size and no uppercase on Sinhala.
- R2 false. `tracking-wide` is the stylesheet's wide spacing. No source names a larger value.
- R3 false. The crumb is Home, then the label the page already shows, which is the headline when one is published.
- R5 false. These four schemas have no image field, so `image.url` is not reached.
- R6 false. Requirement 2 says the Sinhala page's title is not uppercased.
- R8 low. The 44px target is the menu button. Stretching the crumb would change the trail.
- R17 false. The band is the full width of the frame, and the no-image case is a title with no empty frame.
- R18 false. Uppercase follows the locale, which is what requirement 2 specifies.
- R20 false. The header, footer, and WhatsApp stay in the shell. This story does not restyle them.
