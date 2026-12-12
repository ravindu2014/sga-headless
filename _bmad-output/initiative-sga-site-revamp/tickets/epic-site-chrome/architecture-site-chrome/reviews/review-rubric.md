# Rubric review — Site header

**Verdict: Fail.** The spine correctly pins shell ownership, the white bar, and the installed stack, and it leaves footer, hero, and deployment for later. It does not yet stop two header stories from diverging on row structure, offsets, the logo, or the controls and letter-case C3 forbids.

Scope judged: epic-altitude header slice of chrome R1, R3’s logo, and C3. Footer, interior hero, and WhatsApp placement details are in the deferred table on purpose. Deployment is named there, which is allowed.

## Checklist

| Check | Result |
| --- | --- |
| Fixes the real divergence points for stories one level down, and misses none | Fail. Shell ownership and “no second color source” are fixed. Single-row composition, menu offset, stickiness, logo asset, and C3 are not. |
| Every AD Rule is enforceable and actually prevents its stated divergence | Fail on AD-3. AD-1, AD-2, AD-4, and AD-5 can be checked and do stop the divergence each one names. |
| Nothing under Deferred could let two units diverge | Pass. Footer, hero, and WhatsApp details are other chrome stories; the header rule already keeps WhatsApp out of `SiteHeader`. Deployment, static export, Sanity, and locales point at Stage 1 AD-1–AD-8. A site-wide dark scheme is refused for the header by AD-2. |
| Named tech is verified-current or reality-checked | Pass. Lockfile resolves Next.js 15.5.29, React 19.3.1, and Tailwind CSS 3.4.19, the same pins as the Stack table. |
| Ratifies rather than contradicts the brownfield codebase | Partial. File names, `nav-items.ts`, and the existing `surface` / `on-surface` / `border` / `primary` keys match the repo. AD-2’s active-link sentence overrides the signed-off mobile panel and today’s `MobileNav`. Parent AD-9 is neither inherited nor deferred. |
| Ticket requirements in scope are covered (header slice of R1, R3 logo, C3) | Fail. The capability map lists them. No Rule states the logo, the forbidden controls, or “nav links are not uppercased.” Sticky behavior and the menu’s place under the bar are also unbound. |
| Every dimension this slice owns is decided, deferred, or an open question | Fail. Composition, menu geometry, logo, C3, and header position are silent. There is no open-question list. |

## Findings

### 1. High — R3’s logo and C3 are mapped, not ruled

- **Checklist:** ticket coverage; missed divergence.
- **Disposition:** autofix. Add one Rule. Do not leave these as map rows only.

Epic R1’s header is the SGA logo, the six existing links, and the language switch. R3 says that header shows the SGA logo and SGA words, and does not show the Elite Cars wordmark. C3 says the header adds no phone control, shop button, or account control, and nav links are not uppercased.

The capability map assigns “R3 SGA logo” to AD-1 and AD-5, and “C3 no extra header controls” to AD-2 and AD-5. Those rules say:

- only `SiteShell` renders `SiteHeader` (AD-1)
- the navy band is removed, there is no theme prop or scroll listener, active links are primary with a 2px underline, and the menu panel uses `surface` (AD-2)
- `SiteHeader` takes no `className`, `children`, or `variant`; links come only from `nav-items.ts`; WhatsApp is not a child of `SiteHeader` (AD-5)

None of that names `public/brand/sga_small_logo.jpg` (the asset parent AD-9 and the live header already use), forbids an Elite wordmark inside `SiteHeader`, forbids a phone / shop / account control rendered by `SiteHeader` itself, or forbids uppercasing the six labels. AD-5 blocks a *page* from passing children. It does not constrain the component’s own markup. `NAV_ITEMS` can gain a seventh entry, or the existing labels can be rendered in uppercase, without breaking a Rule.

Parent AD-9 (logo path, pill language switch, Tailwind theme taken from `DESIGN.md`) is the inherited rule for this surface. The deferred table stops at Stage 1 AD-1 through AD-8 and never lists AD-9. The conventions row says height and colors are “mapped from `DESIGN.md`,” which is not an AD and does not carry the logo or the switch.

### 2. High — AD-3 does not stop the offset split it names

- **Checklist:** Rule prevents its stated divergence; missed divergence one level down.
- **Disposition:** autofix. State that the header’s border box is one row whose height is `spacing.header`, and that the menu panel uses that same offset.

AD-3 prevents “the bar and the vehicle summary using two different offsets.” The Rule adds Tailwind `spacing.header` of `4rem`, sets the bar to `h-header`, and sets sticky content below the header to `top-header`.

The live header is not one 4rem bar. `SiteHeader` is a `h-11` logo row (2.75rem) plus a second `DesktopNav` row at `h-11`. The vehicle summary is `lg:top-[5.5rem]` so it clears both rows (`src/app/[locale]/vehicles/[slug]/page.tsx`). A story can set the logo row to `h-header`, leave the second row in place, point the summary at `top-header`, and satisfy the Rule while the summary still slides under the links. That is the divergence the Prevents line names.

The same gap hits the menu. `MobileNav` positions the panel with `top-11`. AD-3 binds “anything that sticks beneath” the bar, then only requires `top-header` for sticky content. The panel is `absolute`, so the Rule does not move it. After the bar becomes 4rem, `top-11` overlaps it. The seed comment “panel under the bar” is not a Rule.

### 3. High — One-row header and the under-bar menu are silent

- **Checklist:** missed divergence; a dimension this slice owns is neither decided, deferred, nor an open question.
- **Disposition:** autofix, in the same Rule as finding 2. This is the header slice’s layout, not a story leftover.

`DESIGN.md` (site header) and the epic note of 2026-12-12 already settle this, and the current code does the opposite:

- One row, height 4rem, bottom border, no shadow. Logo on the left. From `lg` up, the six links sit in that same row. The language switch stays on the right at every width, including while the panel is open.
- Below `lg`, a control of at least 44px opens a white panel under the bar (not a full-screen lock) with the same six links. Choosing a link closes it. The page underneath may still scroll.
- The header is sticky, stays white while scrolling, and does not pick up a shadow or a transparent state.

AD-2 removes the navy band and the scroll listener, and paints the panel `surface`. It does not say the links move into the logo row, that `lg` is the breakpoint, that the switch stays outside the panel, that the panel closes on navigation, or that the header element is `sticky top-0`. Seed comments and the deferred table do not record these either. Two stories can delete the navy background and still ship a stacked white band, a full-screen menu, or a bar that is not sticky. R1’s “sticky” and “on a phone the menu opens under the bar” then have no governing Rule. AD-3’s `top-header` contract assumes a 4rem bar at the top of the viewport, which is also unstated.

### 4. Medium — Active and resting link color fight the design the spine says it maps

- **Checklist:** ratifies the brownfield codebase; Rule side-effect.
- **Disposition:** discuss, then autofix the sentence so it matches `DESIGN.md`.

AD-2’s stated prevents (dark band, `variant`, transparent header, scroll color) are real and the Rule stops them. The extra sentence “Active links use `primary` text and a 2px `primary` underline” applies to every active link.

`DESIGN.md` splits that treatment: the in-bar link uses `activeColor` and a 2px bottom border; the panel’s active item uses a navy left border. `MobileNav` already implements the panel as `border-l-4 border-primary`. Parent AD-9 says the Tailwind theme comes from that file. A story that obeys AD-2 and a story that obeys `DESIGN.md` will ship different panel active states.

Resting color is unstated. Today’s desktop links are `text-on-primary` on `bg-primary`. After AD-2 removes the band, nothing requires inactive links to use `on-surface`. White text on `surface` still complies with AD-2.

### 5. Low — AD-3 is the height contract and is not marked adopted

- **Checklist:** none of the fail conditions by itself.
- **Disposition:** autofix the tag once finding 2’s Rule is tightened. `DESIGN.md` already sets the header height to 4rem, so the pin is settled reality, not an open proposal.

## What held

- **AD-1** is enforceable. Only `SiteShell` renders `SiteHeader` today (`src/app/[locale]/layout.tsx` and `src/app/not-found.tsx`). No page imports `SiteHeader`, `MobileNav`, or `LanguageSwitch`. That stops a second logo and link row.
- **AD-2** is enforceable for the divergence it names. A theme prop, a transparent bar, or a scroll listener that recolors the header would violate it.
- **AD-4** matches the repo. `--font-inter` and `--font-noto-sinhala` are next/font variables in `src/app/fonts.ts`, consumed by `tailwind.config.ts`. They are not a color theme. “Do not add header custom properties” can be checked.
- **AD-5** stops a page from restyling the bar through `className`, `children`, or `variant`, and it keeps WhatsApp out of `SiteHeader`. That matches the deferred row, which leaves placement detail to other chrome stories.
- **Deferred** does not reopen a header fork. Deployment is named. Locales and static export stay on the Stage 1 spine.
- **Stack** matches `package-lock.json` rather than inventing a newer Next or Tailwind than the app runs.
- **Structural seed** uses the existing layout files instead of a parallel header tree. `nav-items.ts` is the six current routes (Home, Vehicles, Services, About, FAQ, Contact).

## Apply

1. One composition Rule for the header slice: one sticky `h-header` row; desktop links in that row from `lg`; language switch on the right at every width and still visible with the panel open; menu panel `top-header`, `surface`, under the bar, closed when a link is chosen; inactive links `on-surface`; in-bar active state is a 2px `primary` underline; panel active state stays the navy left border from `DESIGN.md`; no shadow; bottom border uses `border`.
2. One content Rule for R3 and C3: logo is `public/brand/sga_small_logo.jpg` (SGA words live in that asset and its existing name); `NAV_ITEMS` stays the six current hrefs; `SiteHeader` does not render a phone, shop, or account control; nav labels are not uppercased. Inherit Stage 1 AD-9 by its original id, or defer it in the table with the logo and pill switch called out as still binding.
3. Keep AD-3’s token, and write it so the header’s border box, the menu panel, and the vehicle summary all use `spacing.header`. Mark it adopted when that sentence is true.
