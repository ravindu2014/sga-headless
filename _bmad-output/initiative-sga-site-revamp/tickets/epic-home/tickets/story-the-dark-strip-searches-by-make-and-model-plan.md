---
title: 'The dark strip searches by make and model'
type: feature
ticket: '6'
created: '2026-12-12'
status: built
baseline_revision: '7cd636c59e169fa42f7323f9e78ae99902213da8'
route: full
route_source: auto
risk: medium
review: quick
review_source: pinned
lenses_ran: [quick]
review_loop_iteration: 0
context: []
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Home still searches from a light make-only form inside the navy panel. Visitors need a dark band under that panel with the English slogan, Make, Model, and crimson Search, so a chosen make or make and model open the catalogue already selected.

**Approach:** Move search out of the panel into a sibling dark band. A client form posts GET `make` and `model` to `/vehicles`. The catalogue reads both from the address in the browser. Empty Sinhala slogan is omitted.

## Boundaries & Constraints

**Always:** Band sits under the rounded panel and above featured, on `bg-on-background`. English slogan is “Explore Our Handpicked Collection of Imported Cars”, sentence case, `text-title text-on-primary`. Sinhala is not uppercased; omit the line when the string is empty. Dropdowns are dark closed controls (`bg-on-background`, `text-on-primary`, `min-h-tap`, `text-body-sm`, `rounded-md`), not `.field-select`. Search stays `bg-accent` / `text-on-accent`. Model lists models for the chosen make, or every stored model when make is empty. Empty search opens the catalogue unfiltered. Phone stacks slogan (when shown), Make, Model, Search.

**Never:** Year, budget, new-or-used, or buy-or-rent on this band. Elite’s luxury slogan or white Search. Changing the catalogue’s four filters, the navy panel, featured cards, tiles, or WhatsApp. Reading the query on the server (`output: "export"`). A custom listbox library.

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| English home | `/en` | Dark band under panel with slogan, Make, Model, Search | No error expected |
| Sinhala home | `/si`, empty slogan | Same band, slogan omitted, controls not uppercased | No error expected |
| Make only | Search with make Nissan | Catalogue opens with Nissan selected | Unknown make left unselected |
| Make and model | Search with Nissan + a stored model | Catalogue opens with both selected | Model not in that make left unselected |
| Empty search | Neither chosen | Catalogue unfiltered | Empty query values count as none |
| Model follows make | Make changes on Home | Model list is that make’s models; previous model clears | No make → every stored model |

</frozen-after-approval>

## Code Map

- `src/app/[locale]/page.tsx` — `HomePanel` still owns the navy card and currently renders the make form inside it (lines 183–205). Pass stock `{make, model}` plus labels into a sibling band; remove that form from the card.
- `src/components/home/HomeSearchBand.tsx` — new client form. GET to `/${locale}/vehicles`. Make onChange resets model and rebuilds options from the stock prop.
- `src/components/vehicles/VehicleCatalog.tsx` — already filters by `model`. The `useEffect` at lines 51–54 reads only `make` from `window.location.search`. Read `model` in the same pass, after resolving make, and accept it only when it exists in that make’s models (or in every model when make is empty). Do not restyle the four filters.
- `messages/en.json` / `messages/si.json` — add `home.searchSlogan` (English sentence; Sinhala `""`). Reuse `vehicles.filterMake`, `filterModel`, `filterAll`, `home.search`.
- `src/app/globals.css` — `.field-select` is the light navy-chevron control. Do not use it on the band.
- `next.config.ts` — `output: "export"`; keep catalogue query handling in the client.

## Tasks & Acceptance

**Execution:**
- [ ] `messages/en.json` and `messages/si.json` -- add `home.searchSlogan` -- English copy; Sinhala empty so the line omits
- [ ] `src/components/home/HomeSearchBand.tsx` -- client GET form with slogan, Make, Model, Search -- model options follow make; dark closed selects; crimson Search
- [ ] `src/app/[locale]/page.tsx` -- drop the in-panel form; render the band under the navy card, still on the dark field, above featured
- [ ] `src/components/vehicles/VehicleCatalog.tsx` -- hydrate `model` from the query with make -- so Home search lands selected

**Acceptance Criteria:**
- Given Home in English, when the page loads, then a dark band under the panel shows the slogan, Make, Model, and crimson Search.
- Given Home in Sinhala, when the slogan string is empty, then that line is omitted and the controls are not uppercased.
- Given a make, or a make and a model, when Search is used, then the catalogue opens with those selected.
- Given neither, when Search is used, then the catalogue opens unfiltered.
- Given a phone, when the page loads, then the band is one column: slogan when shown, then Make, Model, Search.

## Implementation Notes

Query hydration lives in `src/lib/catalogQuery.ts` so make/model selection can be tested without a browser. HomeSearchBand is a sibling of the navy card. Native GET still sends empty `make`/`model`; those resolve as unfiltered.

## Plan Change Log

## Review Triage Log

### 2026-12-12 — Review pass
- verdicts: 0 findings — high 0, medium 0, low 0, false 0, maybe-false 0
- findings: none

## Design Notes

The band is a sibling of the navy card, not a child of it, so the search sits on the dark field the panel already uses. Model must be a client control because its options depend on the live make. Native GET can send empty `make` and `model`; treat those as unfiltered, same as today’s empty make.

Dark closed select: `min-h-tap w-full rounded-md border border-on-primary/30 bg-on-background px-3 pr-10 text-body-sm text-on-primary` plus a white chevron, mirroring `.field-select` without its light fill.

## Verification

**Commands:**
- `node --experimental-strip-types --test src/lib/catalogQuery.test.ts` -- expected: 12 pass, exit 0
- `npm run typecheck` -- expected: exit 0
- `./node_modules/.bin/eslint src/app/[locale]/page.tsx src/components/home/HomeSearchBand.tsx src/components/vehicles/VehicleCatalog.tsx src/lib/catalogQuery.ts` -- expected: exit 0

**Manual checks (if no CLI):**
- `/en` shows the slogan and two dark dropdowns under the panel, not inside it, and no year or budget on that band.
- `/si` omits the slogan.
- Search with a make, and with a make and model, opens `/vehicles` with those query values selected after load.
- Empty search opens the catalogue unfiltered.
