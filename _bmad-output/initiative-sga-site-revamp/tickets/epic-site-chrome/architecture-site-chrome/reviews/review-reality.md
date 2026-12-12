# Reality check — Site header architecture spine

Checked 2026-12-12 against the working tree. The spine and application code were not edited. Evidence is the files named below, plus the spine memlog line that claims a reality check.

**Verdict:** Mostly reality-checked. The stack, the absence of color variables, the single `SiteHeader` import, the existing color keys, the navy band, and `lg:top-[5.5rem]` match the project. Three statements in the spine are targets or placements the current tree does not support, and one of those was not in the memlog’s reality-check note.

## Confirmed

| Spine claim | Project evidence |
| --- | --- |
| Next.js 15.5.29, React 19.3.1, Tailwind CSS 3.4.19 | `package-lock.json` resolved versions: `node_modules/next` 15.5.29, `node_modules/react` 19.3.1, `node_modules/tailwindcss` 3.4.19. `package.json` still ranges them (`^15.5.6`, `^19.2.0`, `^3.4.18`); the lockfile is what the stack table matches. |
| No header color custom properties | `src/app/globals.css` has no custom properties at all. It only applies Tailwind layers and `@apply` utilities. |
| Font variables are not a color theme | `--font-inter` and `--font-noto-sinhala` are defined in `src/app/fonts.ts` via `next/font`, applied on `<body>` in `src/app/[locale]/layout.tsx`, and consumed by `fontFamily.sans` in `tailwind.config.ts`. |
| Only `SiteShell` renders `SiteHeader` | The only import is `src/components/layout/SiteShell.tsx`. Callers of the shell are `src/app/[locale]/layout.tsx` and `src/app/not-found.tsx`. No page imports `SiteHeader`, `MobileNav`, or `LanguageSwitch`. Those two are imported only by `SiteHeader.tsx`. |
| Existing color keys, no `spacing.header` yet | `tailwind.config.ts` `theme.extend.colors` includes `surface`, `on-surface`, `border`, and `primary` (`primary.DEFAULT` is `#0F3D7A`). `theme.extend.spacing` has gutter, section, card, and catalogue keys only. There is no `header` key. |
| Navy link band is current, and is what AD-2 removes | `DesktopNav` in `src/components/layout/SiteHeader.tsx` is `hidden bg-primary lg:block`, with `h-11` links in `text-on-primary`. The logo row above it is `h-11` on `bg-surface`. `SiteHeader()` takes no props. No scroll listener exists under `src/`. |
| Vehicle sticky offset | `src/app/[locale]/vehicles/[slug]/page.tsx` line 201: `lg:sticky lg:top-[5.5rem]` on the enquiry card. Default Tailwind `h-11` is 2.75rem and this config does not override that scale, so the logo row plus the navy row is 5.5rem. The memlog’s “current two-row height” note matches. |
| Six links from `nav-items.ts` | `src/components/layout/nav-items.ts` exports six items: home, vehicles, services, about, faq, contact. `SiteHeader` and `MobileNav` both use that module. |
| Menu state stays in `MobileNav` | `useState` for `open` is in `MobileNav.tsx`. The header uses the pathname for the active link, not to choose a theme. |
| `4rem` is the signed-off header height | `DESIGN.md` `components.site-header.height` is `4rem`. Stage 1 AD-9 still says the Tailwind theme comes from `DESIGN.md`. |

AD-1, AD-2, AD-4, and the color half of AD-3 are grounded in that evidence. AD-2 and AD-3 are change rules against a confirmed baseline, not descriptions of code that already complies.

## Not confirmed, or ahead of the tree

### 1. AD-3 names one sticky offset and omits another

The capability map calls the sticky region “vehicle summary”. The node that actually uses `lg:top-[5.5rem]` is the enquiry card (`VehicleEnquiry`). Title, price, and specs in that column are not sticky.

AD-3 binds “anything that sticks beneath” the bar and says that content uses `top-header`. A second offset is already in the header:

- `src/components/layout/MobileNav.tsx` places the open panel at `absolute … top-11` (2.75rem), under the logo row only.

`top-11` is neither the current 5.5rem desktop header nor the proposed 4rem token. The memlog reality-check line records the vehicle offset and does not mention `top-11`. Shipping `spacing.header` of `4rem` and updating only the vehicle card would leave the menu panel on the old logo-row offset.

AD-3 is also the only decision heading without `[ADOPTED]`. AD-1, AD-2, AD-4, and AD-5 have it. The memlog still records AD-3 as a decision. The spine itself does not mark it committed.

The consistency table says colors and the header height “live in” `tailwind.config.ts`. The colors do. The height does not, until `spacing.header` is added. The structural seed’s `spacing.header = 4rem` and “one white bar” are the target, not the current file.

### 2. WhatsApp is not a sibling in `SiteShell`

The diagram has `shell --> wa[WhatsApp control]`, and AD-5 says the control is a sibling in `SiteShell`, not a child of `SiteHeader`.

`SiteShell` renders `SkipLink`, `SiteHeader`, `#main-content`, and `SiteFooter`. There is no WhatsApp component in `src/components/layout/`. WhatsApp links exist in `src/components/vehicles/VehicleEnquiry.tsx` (inside the sticky card) and `src/app/[locale]/contact/page.tsx`.

“Not inside the header” matches the tree. “Sibling in `SiteShell`” does not. The deferred table says WhatsApp placement details wait for other chrome stories, which conflicts with AD-5 already choosing the parent. The memlog reality-check bullet does not mention WhatsApp.

### 3. Font variables are not in the file AD-4 binds

AD-4 binds `src/app/globals.css` and says `--font-inter` and `--font-noto-sinhala` stay. They are real, and they are not color variables. They are not declared in `globals.css`. Preserving them means keeping `src/app/fonts.ts` and the `fontFamily.sans` entries in `tailwind.config.ts`. The spine does not name `fonts.ts`.

## Adjacent fact, not a failed header decision

`src/components/layout/SiteFooter.tsx` declares its own six-item `NAV_ITEMS` array instead of importing `nav-items.ts`. Header and mobile nav do use `nav-items.ts`, so AD-5 holds for the header. The footer copy is outside this slice (the spine defers the footer) and was not part of the memlog check.
