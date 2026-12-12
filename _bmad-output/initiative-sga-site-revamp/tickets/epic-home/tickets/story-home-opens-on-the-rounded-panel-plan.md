---
title: 'Home opens on the rounded panel'
type: feature
ticket: '1'
created: '2026-12-12'
status: built
baseline_revision: 'db8818424bce2a4792586da7411edbee026f0947'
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

**Problem:** Home still opens on the old hero, with two actions and an empty image frame. It needs one rounded panel on a dark field under the shared white header: an eyebrow when one is stored, a large sentence-case headline, one short line, a photograph on the right, and one catalogue action. A Sinhala headline is not uppercased. On a phone the panel is one column and the photograph comes first. The panel does not repeat the logo, the links, or the language switch.

**Approach:** Add an optional localized eyebrow on the home document only. Render the panel from the headline, short line, and photograph the home page already stores, and from the existing catalogue label. Omit the eyebrow and the photograph when they are not stored. Leave the featured vehicles where they are. Do not add a make strip, a second header, or a sticky button on the left.

</intent-contract>

## Implementation Notes

Oneshot: one panel, the home query, and one schema field. `HomePanel` sits on `bg-on-background` and the card is `rounded-2xl bg-primary`. The photograph is first in the document and `md:order-2`, so a phone shows it first and a wide screen shows it on the right. The English eyebrow, when stored, is uppercase. The headline is `text-display` with no uppercase. `/en` returned one header, one footer, one h1, the catalogue action, and no contact action, REVEX line, shop control, or "Hero image" frame.

## Plan Change Log

## Review Triage Log

- Empty desktop column when no photograph is stored: fixed. The two-column grid is applied only when a photograph URL is present, so the copy fills the panel.
- A stored blank eyebrow still rendered an empty line: fixed. A blank or whitespace eyebrow is omitted. An unset eyebrow was already omitted.

## Verification

**Commands:**
- `npm run typecheck` -- expected: exit 0
- `./node_modules/.bin/eslint src/app/[locale]/page.tsx src/content/pages.ts` -- expected: exit 0

**Manual checks (if no CLI):**
- Home in English and Sinhala shows the panel under the white header. The catalogue action opens `/vehicles`. The headline is not uppercased.
- A phone width stacks the panel in one column with the photograph first when a photograph is stored.
- The panel has no logo, link row, or language switch. The WhatsApp button stays at the right edge. No sticky button is on the left.
