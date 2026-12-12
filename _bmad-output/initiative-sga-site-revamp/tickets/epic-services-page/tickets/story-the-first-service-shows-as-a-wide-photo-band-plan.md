---
title: 'The first service shows as a wide photo band'
type: feature
ticket: '1'
created: '2026-12-12'
status: built
baseline_revision: 'a72b62b5844a80344a842c68bfe67ec09e0f869c'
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

**Problem:** The services page lists every service as the same card. The first real service needs to be a wide band under the full-bleed hero, with the title and body beside its photo. A service item cannot hold an image or an icon yet. A missing photo must not leave an empty frame, and a Sinhala title must not be uppercased.

**Approach:** Add optional image and icon fields on the service item, with a hotspot and alt text, and map them the same way the site already maps a Sanity image. Render the first service in the page's service list as one wide band under the hero: the photo first, then the title and body beside it on a wide screen. Leave the icon stored and do not draw it on this band. When that service has no image, render the copy only. Leave the other services in the existing card grid. Do not change the five service keys, the header, or the footer.

</intent-contract>

## Implementation Notes

Oneshot: schema fields, the existing image mapper, and one band on the services page, under 100 lines. `serviceItem` has key, title, and body only. `getServicesPage` does not project an image. The page draws every service as a card in a three-column grid under `InteriorHero`. `mapSanityImage` already turns `asset.url` plus `alt` into an image. The five keys stay `auction-bidding`, `export-handling`, `import-sri-lanka`, `customs-clearance`, and `delivery`.

Added optional `image` and `icon` fields, each with a hotspot and alt text, on `studio/schemaTypes/objects/serviceItem.ts`. `src/content/services.ts` maps both through `mapSanityImage`. `src/app/[locale]/services/page.tsx` renders `services[0]` as `ServiceLeadBand`: photo first, then the title and body, and no image element when there is no photo. The icon is not drawn. The remaining services stay in the card grid. Typecheck passed. Studio eslint is ignored by the repo config, and the page and mapper lint passed. The published dataset has no `servicesPage` document, so `/en/services` still shows the coming-soon line under the hero. The band could not be loaded from the CMS.

## Plan Change Log

## Review Triage Log

### 2026-12-12 — Review pass
- verdicts: 0 findings — high 0, medium 0, low 0, false 0, maybe-false 0
- findings:
  - The quick review reported no unmet acceptance criteria, broken rules, or bugs.

## Auto Run Result

- Summary: A service item can hold an image and an icon. The first service renders as a wide band under the hero, photo then copy, with no empty frame when the photo is missing.
- Files changed: `studio/schemaTypes/objects/serviceItem.ts` adds the fields. `src/content/services.ts` and `src/content/types.ts` map them. `src/app/[locale]/services/page.tsx` renders the lead band and leaves the other services as cards.
- Review findings: 0 patched, 0 deferred, 0 rejected.
- Follow-up review recommendation: false. Patched counts: high 0, medium 0, low 0.
- Verification: `npm run typecheck` exited 0. eslint on the page and mapper exited 0. Studio schema is ignored by eslint. `/en/services` shows the coming-soon line because no `servicesPage` document is published, so the band was not seen in the browser.
- Residual risk: the visible band depends on a published services page, which this dataset does not have.


## Verification

**Commands:**
- `npm run typecheck` -- expected: exit 0
- `./node_modules/.bin/eslint src/app/[locale]/services/page.tsx src/content/services.ts studio/schemaTypes/objects/serviceItem.ts` -- expected: exit 0

**Manual checks (if no CLI):**
- The service item schema has an image field and an icon field.
- On the services page, the first service's title and body sit beside its photo when an image is published, under the full-bleed hero, in English and in Sinhala. The title is not uppercased.
- When the first service has no image, the band has no empty frame.
- The header stays the white chrome header and the footer stays the dark chrome footer.
