---
title: 'The other four services fill the remaining bands'
type: feature
ticket: '2'
created: '2026-12-12'
status: built
baseline_revision: '00392a252604e188ba6a47ed0debfe085f62feab'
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

**Problem:** After the lead band, the other services are still the same cards. The page needs all five real services: the lead band, then two side-by-side photo tiles, then two wide bands, with the first of those wide bands reversed. Titles stay sentence case, Sinhala titles are not uppercased, and a sixth service must not appear.

**Approach:** Keep the first service as the lead band. Render the next two as side-by-side tiles, each with its photo, a circular icon, the title, and the body, and omit a photo or icon that is not published. Render the fourth service as the lead band reversed, and the fifth as the lead band again. Stop at five services. Do not add a service, change the order, or change the header or footer.

</intent-contract>

## Implementation Notes

Oneshot: one page, under 100 lines. `ServiceLeadBand` already places the photo first and the copy second. The remaining services are still cards. Image and icon are already on the service DTO. The reverse band can keep the photo first in the document and swap the columns only from the `md` breakpoint, so a later phone story can keep the photo above the copy.

`src/app/[locale]/services/page.tsx` now renders services 2 and 3 as `ServiceTile` in a two-column grid, service 4 as the lead band with `reversed`, and service 5 as the lead band. A sixth item is not rendered. A missing photo or icon is omitted. Titles use `text-title` with no uppercase. Typecheck and eslint passed. No `servicesPage` document is published, so the bands were not seen in the browser.

## Plan Change Log

## Review Triage Log

### 2026-12-12 — Review pass
- verdicts: 0 findings — high 0, medium 0, low 0, false 0, maybe-false 0
- findings:
  - The quick review reported no unmet acceptance criteria, broken rules, or bugs.

## Auto Run Result

- Summary: Services two and three are side-by-side photo tiles. Service four is the lead band reversed from the wide breakpoint. Service five repeats the lead band. A sixth service is not rendered.
- Files changed: `src/app/[locale]/services/page.tsx` replaces the leftover cards with the tiles and the two wide bands.
- Review findings: 0 patched, 0 deferred, 0 rejected.
- Follow-up review recommendation: false. Patched counts: high 0, medium 0, low 0.
- Verification: `npm run typecheck` exited 0. eslint on the page exited 0. The published dataset has no services page, so the bands were not seen in the browser.
- Residual risk: the composition is unproven against published service images.


## Verification

**Commands:**
- `npm run typecheck` -- expected: exit 0
- `./node_modules/.bin/eslint src/app/[locale]/services/page.tsx` -- expected: exit 0

**Manual checks (if no CLI):**
- The services page shows at most five services, in order: lead wide band, two side-by-side tiles, a reversed wide band, then a wide band.
- A tile shows a circular icon only when an icon is published, and no empty photo frame when the photo is missing.
- Band titles are not uppercased in English or Sinhala.
- No finance or trade-in service is added.
