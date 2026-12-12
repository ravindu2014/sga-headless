---
name: Site header
type: architecture-spine
purpose: build-substrate
altitude: epic
paradigm: layout shell
scope: The one site header shared by every public page
status: final
created: "2026-12-12"
updated: "2026-12-12"
binds: ["R1", "R3", "C3"]
sources:
  - initiative-sga-site-revamp/tickets/epic-site-chrome/epic-site-chrome.md
---

# Architecture Spine — Site header

## Design Paradigm

Layout shell. `SiteShell` is the only composition root for chrome. Pages are its children and do not assemble their own header.

```mermaid
flowchart TD
  pages["app locale pages"] --> shell[SiteShell]
  shell --> header[SiteHeader]
  shell --> main[page body]
  shell --> footer[SiteFooter]
  shell --> wa["WhatsApp slot, story 1.5"]
  header --> items["nav-items.ts"]
  header --> lang[LanguageSwitch]
  header --> menu[MobileNav]
  pages -.->|must not import or imitate| header
```

## Invariants & Rules

### AD-1 — The shell owns the header [ADOPTED]

- **Binds:** R1, every public route
- **Prevents:** Home, or any other page, painting a second logo and link row
- **Rule:** Only `SiteShell` renders `SiteHeader`. A page does not import `SiteHeader`, `MobileNav`, or `LanguageSwitch`. A page body does not render a `header`, the SGA logo, or the six nav links.

### AD-2 — One white variant [ADOPTED]

- **Binds:** R1, C3
- **Prevents:** A dark band, a `variant` prop, a transparent header, a scroll color change, or uppercased nav labels
- **Rule:** One sticky row (`sticky top-0`), `surface` background, bottom border, no shadow. The navy link band is removed. Below `lg` the menu button opens a `surface` panel at `top-header`; the active item has a `primary` left border. At `lg` and up the six links sit in the row and the menu button is hidden; the active item has a 2px `primary` bottom border. Labels come from the locale messages with no uppercase transform. No theme prop and no scroll listener.

### AD-3 — One height token, no new colors [ADOPTED]

- **Binds:** the header bar, the menu panel, and anything that sticks beneath the bar
- **Prevents:** The bar, the menu, and the vehicle summary using different offsets
- **Rule:** Add Tailwind `spacing.header` of `4rem`. The bar is `h-header`. The menu panel and sticky content below the bar use `top-header`. This replaces `h-11`, `top-11`, and `lg:top-[5.5rem]` for those offsets. Colors stay the existing `surface`, `on-surface`, `border`, and `primary` keys. Add no header color token.

### AD-4 — No header color variables [ADOPTED]

- **Binds:** `src/app/globals.css`, `tailwind.config.ts`
- **Prevents:** A second color source beside the Tailwind theme
- **Rule:** Do not add header custom properties. `--font-inter` and `--font-noto-sinhala` stay in `src/app/fonts.ts`, and they are not a color theme.

### AD-5 — No page override [ADOPTED]

- **Binds:** every route, R3, C3
- **Prevents:** One page or one story restyling the bar, rewriting the link list, or mounting a second menu
- **Rule:** `SiteHeader` takes no `className`, `children`, `variant`, or `open` prop. `nav-items.ts` is the only link list, shaped `{ href, key }`, and `isNavActive` is the only active-route test. `MobileNav` owns the open flag and `SiteHeader` renders it with no open prop. The bar contains the logo (`/brand/sga_small_logo.jpg`, alt is the brand name), the six links or the menu button, and the language switch. Nothing else: no phone, shop, account, Elite wordmark, showroom, brand list, testimonial, or media link. The language switch stays visible at every width and still changes locale on the same path. The WhatsApp control, when story 1.5 adds it, is a sibling rendered by `SiteShell`, not a child of `SiteHeader`.

## Consistency Conventions

| Concern | Convention |
| --- | --- |
| Naming | Header code stays in `src/components/layout/`. The spacing key is `header`. |
| State | The open flag stays inside `MobileNav`. The header does not read the route to pick a theme. |
| Config | Colors stay the Tailwind theme from `DESIGN.md` (Stage 1 AD-9). This slice adds only `spacing.header`. |

## Stack

| Name | Version |
| --- | --- |
| Next.js | 15.5.29 |
| React | 19.3.1 |
| Tailwind CSS | 3.4.19 |

## Structural Seed

```text
src/components/layout/SiteShell.tsx    # only caller of SiteHeader
src/components/layout/SiteHeader.tsx   # one white bar
src/components/layout/MobileNav.tsx    # panel under the bar; owns open
src/components/layout/nav-items.ts     # { href, key } and isNavActive
src/app/fonts.ts                       # font variables only
tailwind.config.ts                     # spacing.header = 4rem
```

```mermaid
flowchart LR
  design["DESIGN.md site-header"] --> tw["tailwind.config.ts"]
  tw --> header["h-header"]
  tw --> menu["top-header panel"]
  tw --> sticky["top-header offsets"]
```

## Capability → Architecture Map

| Capability / Area | Lives in | Governed by |
| --- | --- | --- |
| R1 white header, sticky, menu under the bar | `SiteHeader`, `MobileNav` | AD-1, AD-2, AD-3 |
| R3 SGA logo, no Elite-only content in the bar | `SiteHeader` | AD-5 |
| C3 no phone, shop, account; links not uppercased | `SiteHeader`, `nav-items.ts` | AD-2, AD-5 |
| Language switch keeps the locale change | `LanguageSwitch` | AD-5 |
| Sticky content under the bar | vehicle summary | AD-3 |

## Deferred

| Item | Why it can wait |
| --- | --- |
| Footer and the interior hero | Other chrome stories. They are not part of the header. |
| WhatsApp placement on the page | Story 1.5. This spine only says it is not inside the header. |
| Deployment, static export, Sanity, locales | Stage 1 AD-1 through AD-8. This slice does not reopen them. |
| Stage 1 AD-9 color tokens | Still the color contract. This spine adds `spacing.header` only. |
| A dark color scheme for the whole site | No ticket asks for one. AD-2 forbids it on the header. |
