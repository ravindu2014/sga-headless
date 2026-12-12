---
name: Serendib Global Auto — Experience
status: final
created: "2026-11-22"
updated: "2026-12-12"
sources:
  - DESIGN.md
  - ../prd-sga-stage-1/prd-sga-stage-1.md
---

# Serendib Global Auto — Experience Spine (Stage 1)

## Foundation

Responsive **mobile-first web** (Next.js static export, Tailwind). No native app. Primary context: Sri Lankan buyers on **phone**, often continuing in **WhatsApp**.

Visual identity: `DESIGN.md` (`{colors.primary}`, `{colors.accent}`, typography stack with Noto Sans Sinhala).

**Locales:** `en` and `si`. URL pattern **`/{locale}/...`** (e.g. `/en/vehicles`, `/si/vehicles`) for crawlable static routes. Default locale **`en`**; redirect `/` → `/en` or locale picker—architecture chooses; UX requires both prefixes work.

**Content layers (D-10):** UI strings from app locale files; CMS body from Sanity per locale; missing `si` → show `en` with optional **“English”** fallback chip on that block only (not page-level alarm).

## Information Architecture

| Surface | Route (pattern) | Purpose |
|---------|-----------------|---------|
| Home | `/{locale}` | Hero, featured vehicles, services teaser, trust CTAs |
| Vehicles | `/{locale}/vehicles` | Catalogue grid, light filter/sort |
| Vehicle detail | `/{locale}/vehicles/{slug}` | Gallery, specs, price/POA, enquire |
| Services | `/{locale}/services` | Five services (D-1) in order |
| About | `/{locale}/about` | Company story (CMS) |
| FAQ | `/{locale}/faq` | CMS Q&A accordion |
| Contact | `/{locale}/contact` | Channels + short form → WhatsApp optional |

**Global chrome:** one white sticky header (logo, the six links, language switch) on every page, including Home; one dark footer (blurb, nav, contact, existing social links, disclaimer, copyright, no street address). The header does not change per page or on scroll.

**Nav order:** Home · Vehicles · Services · About · FAQ · Contact.

→ Visual reference: `mockups/home.html` (hero + featured strip). Spines win on conflict.

## Voice and Tone

Aesthetic posture lives in `DESIGN.md`. Microcopy is **professional, clear, warm—not salesy**.

| Do | Don't |
|----|--------|
| “Price on request” / “මිල විමසීමට” | “Amazing deal!” |
| “Opens WhatsApp with your message” | “Submit” implying server save |
| “Available” / “Sold” from CMS status | Fake urgency timers |
| Short sentences in Sinhala UI files | Machine-translated import jargon without owner review |

## Component Patterns

| Pattern | Where | Behavior |
|---------|-------|----------|
| Site header | Every page | One white bar (`{components.site-header}`). Logo goes home. Links: Home, Vehicles, Services, About, FAQ, Contact. The current page is `{components.site-header.activeColor}` with a 2px underline. No second header inside a page, including Home. |
| Language switch | Header, always visible | **Pill toggle** (`{components.lang-switch}`); `en` ↔ `si`; preserves path slug; persists choice when architecture uses cookie/locale storage. Stays visible when the mobile menu is open. |
| Vehicle card | Home, catalogue | **Micro-radius** (`{rounded.container}`) image + frame; **1.5rem gap** on white field; per-card border; hover = border only, no shadow |
| Filter bar | Catalogue | Optional chips: make, fuel, transmission, availability—static client filter only |
| Sort control | Catalogue | e.g. newest / price—if data supports; else omit |
| Enquiry panel | Vehicle detail | Name + message required; phone optional; CTA opens WhatsApp with encoded body |
| Contact channels | Contact, footer | `tel:`, `mailto:`, WhatsApp deep link |
| FAQ accordion | FAQ | One section open at a time on mobile; allow multiple on desktop optional |
| Featured strip | Home | Horizontal scroll on mobile, grid on desktop |
| CMS rich text | About, Services | Prose width max ~65ch |

## State Patterns

| State | Surface | Treatment |
|-------|---------|-----------|
| Catalogue empty | Vehicles | Headline + explain import-on-request + CTA Contact |
| No featured vehicles | Home | Hide strip or show “Browse all” only |
| Image load fail | Vehicle detail | Neutral placeholder + alt text from CMS |
| Sinhala missing | Any CMS block | Show English; optional small “English” chip |
| Form invalid | Enquiry | Inline errors; focus first error |
| Sold vehicle | Detail | Badge + enquiry still allowed if owner keeps publish (owner policy); default hide from catalogue if status sold |
| Filter no results | Vehicles | Clear filters CTA |
| Header, any scroll position | Every page | Stays white and opaque. No transparent, overlay, or scrolled color. |
| Mobile menu open | Header, below `lg` | White panel under the bar lists the same six links. Choosing a link closes it. The page underneath may scroll. |

## Interaction Primitives

- **Tap/click** primary navigation pattern (no keyboard shortcuts required).
- **Focus visible** on all interactive elements `{colors.focus-ring}`.
- **Smooth scroll** to enquiry section from sticky “Enquire” on detail (mobile).
- **External links** — WhatsApp, tel, mailto open in system handlers; no in-app browser assumptions.
- **Banned:** fake chat widgets, auto-playing video heroes, cookie walls before content, infinite scroll catalogue, **gradients**, **card drop shadows**, **large** corner radius on vehicle/hero media (keep `{rounded.container}` only).

## Accessibility Floor

- WCAG **2.1 AA** target; contrast verified for navy/crimson on white (crimson buttons: white text only).
- Skip link “Skip to main content”.
- Language switch exposes `lang` attribute on `<html>` per route.
- Gallery: keyboard operable next/prev; images have CMS alt text (required in Studio).
- Form errors linked with `aria-describedby`.
- Reduced motion: no mandatory parallax; respect `prefers-reduced-motion`.

## Responsive & Platform

| Breakpoint | Behavior |
|------------|----------|
| `< lg` | Header shows logo, language switch, and a menu button. The six links open in a white panel under the bar. Below `md`: single-column catalogue; sticky bottom bar on vehicle detail optional (Enquire + WhatsApp). |
| `md–lg` | 2-col catalogue. The header still uses the menu button until `lg`. |
| `≥ lg` | The six links sit in the white header row. Menu button hidden. Vehicle detail 2-col; footer multi-column. |

Touch targets ≥ **44×44px**. Test on iOS Safari and Chrome Android for WhatsApp handoff.

## Inspiration & Anti-patterns

- **Reference (tone, not copy):** modern OEM/dealer sites—large photography, generous whitespace, spec tables.
- **Reject:** a dark or navy header band; a transparent header over photography; spinning globe loaders; comparison with fake competitor prices; testimonial carousel unless owner supplies quotes.
- **Reject:** cluttering home with every service icon—use one Services section + CTA.

## Internationalization (product-specific)

| Content | Source |
|---------|--------|
| Nav labels, buttons, validation | `messages/en.json`, `messages/si.json` |
| Page & vehicle body | Sanity `en` / `si` fields |
| Price POA string | Localized in JSON |
| WhatsApp prefill | Bilingual template strings; vehicle title in active locale |

Switching language does not auto-translate user-typed enquiry text.

## Key Flows

### Flow 1 — Nimal browses on mobile (UJ-1)

1. Nimal opens `/si` from a Facebook link.
2. Home loads: hero headline (Sinhala UI), **Browse vehicles** crimson CTA.
3. He scrolls featured vehicles; taps a card → `/si/vehicles/{slug}`.
4. **Climax:** Specs and photos answer “is this real stock?” without login.
5. Missing Sinhala description shows English with small chip; he switches to English if preferred.

### Flow 2 — Nimal enquires (UJ-2)

1. On detail, taps **Enquire**.
2. Enters name; leaves message blank → inline error.
3. Fills message; taps **Continue in WhatsApp**.
4. **Climax:** WhatsApp opens with vehicle title + URL in body; banner had said message is not stored on site.
5. He sends chat manually.

### Flow 3 — Sanduni reads services (UJ-3)

1. `/en/services` — five blocks in D-1 order with icons optional (simple numbered list acceptable).
2. FAQ linked at bottom for process questions.
3. Contact for email if not ready for WhatsApp.

### Flow 4 — Owner publishes (UJ-4)

*(Studio UX is Sanity default; public site behavior only.)*
After publish, auto-rebuild updates site within documented SLA; owner can trigger manual rebuild if impatient.

## Page layout notes (for implementation)

### Home

1. Under the white header, the panel from the home epic: eyebrow, sentence-case headline, one short line, photograph on the right, one catalogue action. No second header.
2. Make search, then featured vehicles.
3. Four tiles to Vehicles, Services, About, and Contact. No testimonial row and no brand wall.

### Vehicles

The catalogue uses the same full-bleed interior hero as Services, then the filters the site already has and one card per published vehicle.

### Vehicle detail

Gallery → title → price/POA → availability → spec grid → description → features list → enquiry panel → related optional (omit if no data)

### Services

Full-bleed hero (breadcrumb and title; no empty image frame), then the five service bands.

### FAQ

Full-bleed hero with the title and no image frame, then the accordion list; link to Contact for unanswered questions.

### Contact

Full-bleed hero. A published image fills the band; otherwise the title only. Then phone, email, and WhatsApp. No stored form.

## Open items (non-blocking)

- Decision 2026-12-12: no sticky mobile enquiry bar. The floating WhatsApp button is the only sticky control. The vehicle page keeps its enquire action in the page.
- Privacy policy page—add when owner provides text (not in Stage 1 FR set unless requested).
- Decision 2026-12-12: the footer is the flat dark band. The header is the one white bar. Services, About, FAQ, and Contact open with the full-bleed hero. Home stays the panel.