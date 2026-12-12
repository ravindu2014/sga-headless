# Adversary review — Site header spine

Verdict: **holes**. Four pairs of stories each satisfy AD-1 through AD-5 (and the inherited Stage 1 rules that bind this slice) and still cannot be built into one header.

Spine: `architecture-site-chrome.md`. Units are one level down: a header story, a menu story, a shell story for the WhatsApp sibling, and a home page story. Each pair was checked against the Rule text, not the Prevents line and not the flowchart. The consistency-convention table is not an AD; a story that ignores a convention and still meets every Rule counts as compliant.

Stage 1 AD-1 through AD-9 stay in force. Attacks those rules already close are listed at the end and are not holes.

## Hole 1 — `nav-items.ts` has two writers and no active-link predicate

**Clash:** shared-data shape. **Pair:** header story × menu story.

### Header story

- `SiteHeader()` takes no props. No scroll listener, no theme prop, no `className`, no `children`, no `variant`.
- Navy `DesktopNav` band is gone. The bar is `h-header` (`spacing.header` = `4rem`) with `bg-surface`, `text-on-surface`, `border-border`. Active treatment is `text-primary` and `border-b-2 border-primary`. No new color token and no header custom property.
- Only `SiteShell` renders `SiteHeader`. The story does not import the header from a page.
- Links are read only from `nav-items.ts`. WhatsApp is not rendered inside `SiteHeader`.
- The module it writes:

```ts
export const NAV_ITEMS = [
  { href: "/", key: "home" },
  { href: "/vehicles", key: "vehicles" },
  { href: "/services", key: "services" },
  { href: "/about", key: "about" },
  { href: "/faq", key: "faq" },
  { href: "/contact", key: "contact" },
] as const;

export function isNavActive(pathname: string, href: string) {
  return pathname === href;
}
```

Labels stay next-intl keys (`item.key`), which satisfies Stage 1 AD-4.

### Menu story

Same AD compliance: panel is `bg-surface`; active rows use `text-primary` and a 2px `border-primary` underline; position `top-header`; no page imports `MobileNav`; no header props, theme, scroll listener, or color variable; WhatsApp stays out of `SiteHeader`.

The module it writes:

```ts
export const NAV_ITEMS = [
  { href: "/", key: "home", icon: "home" },
  { href: "/vehicles", key: "vehicles", icon: "vehicles" },
  // …six items, icon required
] as const;

export function isNavActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}
```

`MobileNav` renders `<NavIcon name={item.icon} />`.

### Why both are legal

AD-5 names the file and nothing else. It does not fix the record fields, and it does not define when a link is active. AD-2 only styles whatever a story has already decided is active. Brownfield `{ href, key }` plus prefix matching is the code today; no Rule freezes it, so each story may replace it.

### What breaks

One `nav-items.ts` cannot be both records. The menu does not compile against the header story's type (`icon` is missing). On `/vehicles/some-slug` the header story marks no item active and the menu story marks Vehicles active. The bar and the panel disagree about the same route.

**Close:** one AD that assigns a single writer for `nav-items.ts`, freezes the record (`href` + next-intl `key`, icon optional or forbidden — pick one), and states the active predicate (exact match, or prefix match except `/`). Both surfaces must call that one function.

## Hole 2 — Menu open state has two mutation paths

**Clash:** conflicting state-mutation paths. **Pair:** header story × menu story.

### Header story

The bar owns the toggle. `SiteHeader` holds `useState` and is the only writer:

```tsx
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 h-header border-b border-border bg-surface">
      <button type="button" aria-expanded={open} onClick={() => setOpen((v) => !v)} />
      <MobileNav open={open} onOpenChange={setOpen} />
    </header>
  );
}
```

`MobileNav` is controlled. It paints the `surface` panel when `open` is true and calls `onOpenChange(false)` on navigation. It does not call `useState`. `SiteHeader` still takes no `className`, `children`, or `variant`. No page imports it. No scroll listener.

### Menu story

`MobileNav` takes no open props. It holds `useState`, paints the button and the panel, and is the only writer. `SiteHeader` renders `<MobileNav />` and does not read or set open state. The panel uses `surface`, `top-header`, and the AD-2 active underline. Pages do not import `MobileNav`.

### Why both are legal

No Rule says who writes the boolean. "Menu open state stays inside `MobileNav`" is a convention row. A story that follows only the Rules can lift the state into `SiteHeader`, because that state is not a `className`, `children`, or `variant` prop (AD-5) and it is not a theme (AD-2).

### What breaks

Composed as specified, the header story's button writes state the menu story's `MobileNav` ignores, so the panel never opens. Composed by keeping both buttons, two controls toggle two booleans. There is no single open flag.

**Close:** promote the convention into an AD. `MobileNav` is uncontrolled, holds the only `useState` for open, renders the only menu button, and accepts no `open` / `onOpenChange` props. `SiteHeader` must not keep a second copy.

## Hole 3 — Two owners for the link row, the menu mount, and the language switch

**Clash:** two owners of one entity. **Pair:** header story × menu story.

AD-5 forbids `children` on `SiteHeader`, so the menu story cannot inject its panel through a slot. Both stories have to edit `SiteHeader` itself. No Rule names which story owns that edit, or which parent mounts `MobileNav` and `LanguageSwitch`. The flowchart draws `header → menu` and `header → lang`; those arrows are not Rules.

### Header story

- Paints all six links in the bar at every breakpoint.
- Mounts `LanguageSwitch` in the bar at every breakpoint (Stage 1 AD-9 pill, Stage 1 AD-3 locale in the URL).
- Does not mount `MobileNav`. Nothing in the Rules requires it to. The menu story is expected to add the panel later.
- Still the only `SiteHeader` render, from `SiteShell`. No page imports `LanguageSwitch`.

### Menu story

- Edits the same `SiteHeader`: the six links render in the bar only from `lg` up (`hidden` below `lg`).
- Mounts `MobileNav`, which paints those same six links in a `surface` panel under the bar, `lg:hidden`.
- Moves `LanguageSwitch` into the panel. A `4rem` phone bar then holds logo and menu button only. The switch remains a pill and still changes the locale by URL.
- `SiteShell` is still the only renderer of `SiteHeader`. Pages still do not import `MobileNav` or `LanguageSwitch`.

### Why both are legal

AD-1 stops a page from importing the three components. It does not say `SiteHeader` is their only parent, and it does not say the six links exist in two mutually exclusive surfaces. AD-2 styles the panel and the active link; it does not require both surfaces. A header story that never mounts `MobileNav`, and a menu story that hides the bar links on a phone and relocates the language switch, each meet every Rule.

### What breaks

Both stories write `SiteHeader`'s children. Last edit wins. If the header story wins, there is no menu under the bar. If the menu story wins, the phone bar has no language switch and no inline links, and the header story's "links at all widths" contract is gone. A naive merge paints two link rows below `lg` and two language switches.

**Close:** one AD for composition under the shell. `SiteHeader` is the only parent of `MobileNav` and of `LanguageSwitch`. `LanguageSwitch` stays in the bar at every breakpoint. The six links render in the bar from `lg` up and in `MobileNav` below `lg`, and nowhere else. Name the menu story as the only editor of `MobileNav`, and forbid the header story from removing that mount.

## Hole 4 — Home can paint a second header, and a second WhatsApp float

**Clash:** two owners of one entity. **Pair:** header story (and a shell story for the float) × home page story.

### Header story and shell story

As in the holes above: `SiteShell` alone renders `SiteHeader`. A shell story adds the float as a sibling, which is what AD-5 requires:

```tsx
export async function SiteShell({ children, locale, settings }) {
  return (
    <div>
      <SiteHeader />
      <div id="main-content">{children}</div>
      <WhatsAppFloat number={settings.whatsapp} />
      <SiteFooter locale={locale} settings={settings} />
    </div>
  );
}
```

`WhatsAppFloat` is not a child of `SiteHeader`. It opens `wa.me` in the client (Stage 1 AD-8). It is not the vehicle enquiry action; that control stays on the vehicle page and is a different entity.

### Home page story

`src/app/[locale]/page.tsx` does not import `SiteHeader`, `MobileNav`, or `LanguageSwitch`. It passes nothing to the header. It paints its own bar from the shared pieces the Rules do allow:

```tsx
export function HomePage() {
  const pathname = usePathname();
  return (
    <>
      <div className="sticky top-0 z-50 flex h-header items-center border-b border-border bg-surface">
        <Image src="/brand/sga_small_logo.jpg" alt="" />
        <nav>
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={
                pathname === item.href
                  ? "border-b-2 border-primary text-primary"
                  : "text-on-surface"
              }
            />
          ))}
        </nav>
      </div>
      <a href={whatsAppHref(settings.whatsapp)}>WhatsApp</a>
    </>
  );
}
```

Logo path matches Stage 1 AD-9. Labels, if shown, come from next-intl. The bar uses `h-header` and the existing color keys. No scroll listener, no new color token, no header custom property. The float is not inside `SiteHeader`, and it only opens `wa.me`.

### Why both are legal

AD-1's Rule is an import ban. This home story never imports the banned modules, so it satisfies the Rule while painting a second logo and the six links. The paradigm sentence ("pages do not assemble their own header") is not a Rule.

AD-5 places the shell's WhatsApp control beside `SiteHeader` and defers "placement details" to other stories. It does not say a page must not mount another float. The home float is outside `SiteHeader`, so the "not a child" sentence holds. Deferred placement is what lets the home story choose a second mount.

### What breaks

Home shows two white bars (the shell's and `HomePage`'s) and two floating WhatsApp buttons that both hand off to the same number. Two stories own the masthead. Two stories own the float.

**Close:** extend AD-1 so a page must not paint a logo, a nav row, or a substitute header, not merely refrain from those imports. Extend AD-5 so the only floating WhatsApp control is the sibling in `SiteShell`; pages must not mount another. Leave the vehicle enquiry action named as a separate control so that rule does not delete it.

## Attacks that do not open a hole

These pairs were built and then dropped, because an existing Rule already forbids one of the units.

| Attack | Why it is not a hole |
| --- | --- |
| Home passes `variant`, `className`, or `children` to restyle the bar | AD-2 and AD-5. `SiteHeader` cannot accept them. |
| Header story keeps the navy band, a scroll listener, or a transparent bar | AD-2. |
| Header height `4rem` and the vehicle summary `lg:top-[5.5rem]` | AD-3. Sticky content under the bar is `top-header`. A story that keeps the arbitrary offset violates the Rule. |
| A `--header-bg` custom property or a new header color token | AD-3 and AD-4. |
| WhatsApp rendered inside `SiteHeader` | AD-5. |
| Nav labels as inline `{ en, si }` strings | Stage 1 AD-4. UI strings come from next-intl. |
| Language switch stored in a cookie only | Stage 1 AD-3. Locale stays in the URL. |
| A `wa.me` form that POSTs to an API route | Stage 1 AD-8. |
| Vehicle enquiry treated as a second owner of the chrome float | Different entity. The vehicle epic requires that enquire action. Hole 4 is only an extra page-level float. |
| `fixed` header versus in-flow `sticky` header | Real underspecification (no Rule says `sticky`), and it is not a shared-data shape, a second owner, or a second mutation path. Not counted. |
| Menu `z-index` versus the vehicle summary `z-index` | Same. Stacking is unspecified and outside the three clash kinds. Not counted. |
