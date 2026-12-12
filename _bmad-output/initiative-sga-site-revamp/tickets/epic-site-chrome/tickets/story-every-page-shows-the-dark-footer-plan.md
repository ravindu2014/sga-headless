---
title: 'Every page shows the dark footer'
type: feature
ticket: '4'
created: '2026-12-12'
status: built
baseline_revision: '3cfcf6d7bb7f9e1e616a300a8dfb1ba54c06c452'
route: oneshot
route_source: auto
risk: low
review: quick
review_source: pinned
lenses_ran: [quick]
review_loop_iteration: 0
context:
  - /Users/ravindu/code/sga-headless/_bmad-output/initiative-sga-site-revamp/tickets/epic-site-chrome/architecture-site-chrome/architecture-site-chrome.md
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** The footer on every page is a light band. It needs to be one flat dark footer: a short blurb, links to the existing pages, the contact column, the social links the site already has, a disclaimer, and the copyright. It must not show a Dubai showroom, an exotic brand list, an invented address, or a testimonial.

**Approach:** Restyle the footer the shell already renders once. The band is the primary navy with on-primary text, and it has no gradient and no shadow. The blurb is the site description that already exists. The links are the six existing pages. The contact column is the phone, WhatsApp number, and email already stored. The site has no social links, so the footer does not add any. The disclaimer is the legal line the footer already shows. The copyright is the brand name and the current year. No address is added.

</frozen-after-approval>

## Implementation Notes

Oneshot: one component, under 100 lines. `SiteShell` already renders `SiteFooter` once, after the page. The footer is `bg-surface` with a top border. It duplicates the six links instead of using `nav-items.ts`. Settings are phone, WhatsApp, and email only. There is no social field in the schema, the DTO, or the messages. `metadata.description` is the existing short blurb. `footer.legalPlaceholder` is the existing legal line. `common.brandName` is the brand.


Restyled `src/components/layout/SiteFooter.tsx`. It uses `NAV_ITEMS`, `metadata.description`, `footer.legalPlaceholder`, and `common.brandName`. Phone, WhatsApp, and email render when settings exist. This dev response had no settings document, so the contact column was the heading only and Contact showed "Contact details soon." No social row. Home, Services, and Sinhala Home each returned one `footer` with `bg-primary text-on-primary`, the six links, the disclaimer, and `© 2026 Serendib Global Auto`. No Dubai or showroom text.

## Plan Change Log

## Review Triage Log

- Quick review returned no findings.

## Verification

**Commands:**
- `npm run typecheck` -- expected: exit 0
- `npx eslint src/components/layout/SiteFooter.tsx` -- expected: exit 0

**Manual checks (if no CLI):**
- Home and Services each show one dark footer with the blurb, the six page links, the contact column, the disclaimer, and the copyright.
- The footer has no social row, no street address, no showroom, and no brand list.
- Sinhala Home keeps the same dark footer, and the blurb is Sinhala.
