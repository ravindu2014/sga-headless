---
type: initiative
title: Serendib Global Auto site revamp
parent: none
sources:
  - initiative-sga-site-revamp/sources/approved-scope.md
  - initiative-sga-stage-1/ux-sga-stage-1/DESIGN.md
  - initiative-sga-stage-1/ux-sga-stage-1/EXPERIENCE.md
companions:
  - initiative-sga-stage-1/ux-sga-stage-1/DESIGN.md
  - initiative-sga-stage-1/ux-sga-stage-1/EXPERIENCE.md
  - initiative-sga-site-revamp/tickets/epic-site-chrome/architecture-site-chrome/architecture-site-chrome.md
risk: medium
---

# Serendib Global Auto site revamp

## Description

Restyle the existing public site so Home, Vehicles, a vehicle page, Services, About, FAQ, and Contact follow the approved Elite Cars frame, using SGA words and the pages the business already has.

## Outcome

A visitor on a phone or a desktop, in English or Sinhala, can move through the existing pages and recognise the new frame, without pages or claims the business does not have.

## Requirements

1. **R1 (Look):** Home, Vehicles, vehicle detail, Services, About, FAQ, and Contact show one frosted overlay header, a dark footer, and a floating WhatsApp button, in English and Sinhala, on a phone and on a desktop. The header is the same bar on every page: the SGA logo, the six existing links, and the language switch, sitting on top of the page as a translucent dark bar with a light blur. On a phone the links sit in the menu under the bar. It does not turn into a white slab while scrolling. No page adds a second header. Services, About, FAQ, Contact, and the catalogue use the full-bleed interior hero, with photography running under the bar. Home uses the panel in R5. A vehicle page uses its gallery, not that hero.
2. **R2 (Type):** Latin headlines on the interior hero, on catalogue cards, and on a vehicle title are large, bold, and uppercase, with wide letter-spacing. The home panel headline and the service band titles stay sentence case. Nav links are not uppercased. Sinhala keeps the headline size and is not forced into uppercase.
3. **R3 (Identity):** The site shows the SGA logo and SGA words, and does not show the Elite Cars wordmark, Dubai showrooms, an exotic brand list, testimonials, or media stories.
4. **R4 (Services):** The services page opens with the full-bleed interior hero, then a lead wide image-and-copy band, two side-by-side photo tiles with a circular icon, two further wide bands, and a white closing line, filled with the five real SGA services. The first of those two wide bands is the reverse of the lead. Each service can hold an image and an icon.
5. **R5 (Home):** Under the overlay header, Home opens as a rounded panel on a dark field: an eyebrow, a large sentence-case headline, one short line, a photograph on the right, and one action that opens the catalogue. On a phone the panel is one column and the photograph comes first. A dark strip searches by make only. Featured vehicles are cards with one Explore action. Four tiles open Vehicles, Services, About, and Contact. WhatsApp floats at the right edge, outside the panel.
6. **R6 (Catalogue):** The catalogue has the interior hero, the filters the site already has restyled (make, model, year, and budget), cards with a photo, an uppercase title, and Explore, and the current empty state inside that frame.
7. **R7 (Detail):** A vehicle page has a breadcrumb, a gallery, an uppercase title, the phone, the spec grid and feature list the vehicle already stores, the price-on-request chip, a WhatsApp enquire action, and a similar-vehicles row when another vehicle exists.
8. **R8 (Pages):** About, FAQ, and Contact each use the interior hero. About keeps its prose. FAQ keeps the accordion. Contact keeps phone, WhatsApp, and email.

## Constraints

1. **C1 (Out):** No partners page, brands index, finance, trade-in, showrooms, media centre, offers, feedback, sitemap, or terms and privacy.
2. **C2 (Enquiry):** Enquiry stays a WhatsApp handoff. No stored form and no finance calculator.
3. **C3 (Honesty):** No invented address, testimonial, or brand list.
4. **C4 (Header):** The header does not add a phone control, a shop button, or an account control. Nav links are not uppercased.

## Done when

1. A visitor opens Home, Vehicles, a vehicle, Services, About, FAQ, and Contact in English and in Sinhala and sees the frame in R1.
2. The services page shows the five real services in the composition in R4.
3. Home, the catalogue, and a vehicle page match R5, R6, and R7.
4. WhatsApp is still the enquire path, and none of the pages in C1 are present.
5. The revamp is on the deployed site.

## Boundaries

- Out: the pages and mechanisms in C1, C2, and C3. Stage 1 keeps its own requirements.
- Touch point: Sanity service item, image and icon — owner: epic-services-page.
- Touch point: existing vehicle documents, read only, no new spec fields — owner: epic-vehicle-detail.
- Tracer path: chrome, then the services page, then home, then the catalogue, then the vehicle page, then About, FAQ, and Contact.

## References

- scope — `_bmad-output/initiative-sga-site-revamp/sources/approved-scope.md`
- header — `_bmad-output/initiative-sga-stage-1/ux-sga-stage-1/DESIGN.md`, Site header
- header behavior — `_bmad-output/initiative-sga-stage-1/ux-sga-stage-1/EXPERIENCE.md`, Component Patterns
- header architecture — `_bmad-output/initiative-sga-site-revamp/tickets/epic-site-chrome/architecture-site-chrome/architecture-site-chrome.md`, AD-1 through AD-5
- reference — https://theelitecars.com/our-services

## Notes

- Decision: 2026-12-11 — this is a new initiative. Stage 1 stays as it is, including its flat navy and crimson requirement.
- Decision: 2026-12-11 — no scaffold epic. The static site already exists.
- Decision: 2026-12-11 — the shared look lives in the chrome epic. Later epics wait on it. No separate architecture spine.
- Decision: 2026-12-11 — the vehicle card look belongs to the home epic. The catalogue follows home and uses that card.
- Decision: 2026-12-11 — the catalogue restyles only the filters the site already has.
- Decision: 2026-12-11 — Latin headlines take the uppercase tracking. Sinhala does not.
- Decision: 2026-12-11 — C1, C2, and C3 bind every epic. They are not separate stories.
- Decision: 2026-12-12 — the header is one sticky white bar on every page, including Home. The dark header and the navy link band are withdrawn so the logo stays readable and no page shows two headers. The hero, the dark footer, and the WhatsApp button stay. The header does not add a phone, a shop button, or an account control.
- Decision: 2026-12-12 — the header design stays adopted. The header architecture spine is adopted too. AD-1 through AD-5 bind the header. Footer and hero still have no spine. The 2026-12-11 line that said no architecture spine is withdrawn for the header.
- Decision: 2026-12-12 — the owner confirmed the dark footer and the full-bleed hero on Services, About, FAQ, and Contact. R1 already required both, and the white header stays. Home stays the panel. `DESIGN.md` now matches.
- Decision: 2026-12-12 — R1 no longer puts that hero on Home or on a vehicle page. R5 is the panel. R4's services hero is that same interior hero, not a second viewport-tall band. R2 leaves the home headline in sentence case and leaves nav links uncapitalised. The catalogue uses the interior hero, as R6 already said.
- Decision: 2026-12-12 — the only sticky control is the floating WhatsApp button. No sticky mobile enquiry bar is added. Content width stays as already shipped and is not a story here.
- Decision: 2026-12-12 — all 23 stories are refined, with checks a builder can run, and none needs a person. Chrome stories 1.3, 1.4, and 1.5 each wait on the chrome story before them, because they share the frame.
- Decision: 2026-12-12 — the header is a frosted overlay on every page, not an opaque white slab. Photography and the home dark field run under it. It does not turn white on scroll. Story 1.7 delivers that. AD-2’s ban on a transparent header is withdrawn for this look.
