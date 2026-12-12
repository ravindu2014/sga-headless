# Reconcile — epic-site-chrome against the header spine

Compared `epic-site-chrome.md` with `architecture-site-chrome.md`. The spine's scope is the one shared header. Its Deferred row parks the footer, the interior hero, and WhatsApp placement, and it only fixes that WhatsApp is not inside the header (AD-5). Those items are not counted as drops. A drop below is a header-slice requirement, constraint, or quiet note that a builder cannot recover from the rules.

## Landed

- One header on every public page, rendered only by `SiteShell`. Pages do not import `SiteHeader`, `MobileNav`, or `LanguageSwitch` (R1 "no second header", AD-1).
- One white header. No dark band, no navy link band, no theme or variant prop, no color change on scroll, no scroll listener (R1 "stays white while scrolling"; note 2026-12-12 withdrawing the dark header and the navy link band; AD-2).
- Menu panel color is `surface`. Open state stays inside `MobileNav` (AD-2, conventions).
- Bar height is one token, `spacing.header` = `4rem`, shared with anything that sticks below the bar. No new header color tokens or custom properties (AD-3, AD-4).
- No page may pass `className`, `children`, or `variant`. Links come only from `nav-items.ts`. The seed names the six links (R1, AD-5).
- The capability map records an SGA logo and "no extra header controls" (R3 logo half, C3 in summary only).

## Dropped — header slice

1. **The header is sticky.** R1 asks for one sticky white header. AD-2 covers white-while-scrolling. AD-3 sets `h-header` and `top-header` for content under the bar (the vehicle summary). No rule says `SiteHeader` itself is `position: sticky` or fixed for the scroll. A builder can ship a static 4rem white bar and satisfy every AD.

2. **Desktop links in the bar; phone menu is a panel under the bar, not a full-screen lock.** R1 and Done when 2: on a phone the menu opens under the bar, and on a desktop the links sit in the header. Note 2026-12-12: the menu is a white panel under the bar, not a full-screen lock. The seed comment says "panel under the bar" and AD-2 sets the panel to `surface`. Nothing in a rule says the six links are visible in the bar on desktop, that the phone menu drops open under the bar, or that a full-screen lock is withdrawn. A builder can ship a hamburger on desktop or a full-screen overlay.

3. **Nav links are not uppercased.** C3, second sentence. Note 2026-12-12 withdraws uppercase nav links. The spine binds C3 and maps it to "no extra header controls," which does not say anything about case. R2 (unbound) says Latin text in the frame is uppercase where it is a headline, so a builder can uppercase the links. The old uppercase nav is the mistake this note withdrew.

4. **The header shows SGA words, not only the logo.** R3: "The header shows the SGA logo and SGA words." The capability map is "R3 SGA logo." No rule requires the wordmark text beside the mark. A builder can ship a mark alone.

5. **The R3 ban applies to the header.** The frame does not show the Elite Cars wordmark, Dubai showrooms, an exotic brand list, testimonials, or media stories. Done when 3 repeats that ban for the frame. AD-5 stops a page from passing a restyle or children. It does not stop `SiteHeader` from rendering that content. The header-likely misses are the Elite Cars wordmark and Dubai showrooms. Testimonials and media stories are the same ban, even if they more often land in a deferred footer: the header must not show them either.

6. **The phone control is withdrawn; do not add a shop button or an account control.** C3 names those three. Note 2026-12-12: the phone in the header is withdrawn, so the existing control comes out, not merely "add nothing new." The map's "no extra header controls" and AD-5's "no children" do not name the phone, the shop button, or the account control. A builder can leave a phone control hardcoded inside `SiteHeader`.

7. **R2 on any header headline, including the Sinhala exception.** R2 is not in `binds`. Latin headline text in the frame is large, bold, and uppercase, with wide letter-spacing. Sinhala keeps that size and is not forced into uppercase. Nav links are not that headline (drop 3). "SGA words" are the header text this rule can hit. Hero and footer headlines can wait with those deferred stories. The header slice cannot: the spine never states the type rule or the Sinhala exception.

8. **The header is in English and Sinhala, and the language switch still changes the locale.** R1, Done when 1, and Boundaries ("Must not change: the language switch still changes the locale"). AD-1 places `LanguageSwitch` in the header and forbids pages from importing it. Deferred "locales" hands the locale system to Stage 1 and does not say the header labels follow that switch, that copy exists in both languages, or that a rebuilt switch still changes the locale. A builder can hardcode English in `nav-items.ts` or leave the switch as a dead control.

## Seen, not a header drop

- Footer, full-bleed interior hero, floating WhatsApp placement, "reach WhatsApp," and the button being on the page. Deferred on purpose. AD-5 only keeps WhatsApp out of `SiteHeader`.
- C2 (WhatsApp starts a handoff and does not store an enquiry) and the boundary "Enquiry is not stored." WhatsApp behavior, not the header.
- C1 (no out-of-scope pages) and Done when 4 (the frame is on the deployed site). The spine defers deployment and does not add routes.
- Notes on story order: story 1 is the tracer, the menu is next, story 6 is the refactor sweep, later epics wait, "no separate architecture spine." Sequencing for the board, not a header invariant. The last line is stale once this spine exists; it is not a requirement to copy in.
