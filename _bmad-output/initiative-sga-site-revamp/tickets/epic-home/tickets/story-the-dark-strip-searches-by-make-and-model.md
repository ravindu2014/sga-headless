---
id: 6
type: story
title: "The dark strip searches by make and model"
parent: epic-home
covers: [R3]
after: [5]
hitl: false
risk: medium
refined: true
---

# The dark strip searches by make and model

## Description

The home search sits in its own dark band under the rounded panel: two dropdowns and Search, in SGA colour and type. It starts after the home sweep.

## Requirements

1. **Dark search band** (R3)
   **Given** Home in English and in Sinhala
   **When** the page loads
   **Then** a dark band sits under the rounded panel and above the featured vehicles
   **And** that band holds a Make dropdown, a Model dropdown, and Search
   **And** on English the left side of the band shows “Explore Our Handpicked Collection of Imported Cars”
   **And** that line is sentence case and is not forced uppercase
   **And** a Sinhala line is not uppercased, and if Sinhala words are not stored the line is omitted
   **And** the controls use the site's type sizes and tap height
   **And** the dropdowns are dark on that band, not a light form control
   **And** Search uses the site's crimson action, not a white Elite button
2. **Search** (R3)
   **Given** Home
   **When** a make is chosen and Search is used
   **Then** the catalogue opens with that make selected
   **When** a make and a model are chosen and Search is used
   **Then** the catalogue opens with that make and that model selected
   **When** Search is used with neither
   **Then** the catalogue opens unfiltered
   **And** Model lists only models for the chosen make, or every stored model when no make is chosen
3. **Phone** (R3)
   **Given** Home on a phone
   **When** the page loads
   **Then** the band is one column: Make, then Model, then Search

## Boundaries

- Must not change: year, budget, new-or-used, and buy-or-rent stay off this strip. The catalogue still has make, model, year, and budget. The rounded panel, the featured cards, and the four tiles stay. WhatsApp stays outside the strip. Elite’s “Explore Our Finest Selection of Luxury Cars” is not used.

## References

- parent — _bmad-output/initiative-sga-site-revamp/tickets/epic-home/epic-home.md, Requirements R3, Constraint C2
- design — _bmad-output/initiative-sga-stage-1/ux-sga-stage-1/DESIGN.md, colors, typography, Primary / secondary buttons
- behavior — _bmad-output/initiative-sga-stage-1/ux-sga-stage-1/EXPERIENCE.md, Home
- architecture — _bmad-output/initiative-sga-site-revamp/tickets/epic-site-chrome/architecture-site-chrome/architecture-site-chrome.md, AD-1
- layout — the Elite Cars home search band is the layout reference only: a dark row, two dropdowns, Search. Its copy, white button, and extra header are out.

## Notes

- Decision: 2026-12-12 — no person step. hitl stays false.
- Decision: 2026-12-12 — the strip offers Make and Model. Year and price stay off the home strip. This replaces the make-only rule on story 3.2 for this band.
- Decision: 2026-12-12 — Search stays the site's crimson action. Dropdowns sit on the dark field (`on-background`) with on-primary text, tap height `spacing.tap`, type `body-sm`, radius `rounded.md`. The light `.field-select` control is not used here.
- Decision: 2026-12-12 — the left-side slogan is “Explore Our Handpicked Collection of Imported Cars”. English is sentence case, `text-title`, `on-primary`. Sinhala is not forced uppercase. If Sinhala words are not stored, omit the line.
- Open question: Sinhala words for that slogan. Until they are supplied, `/si` omits the line.
- Waits on 3.5 because: the sweep left one make strip; this story replaces that strip.
