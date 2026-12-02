# Accessibility audit (WCAG 2.2 AA), apps/website_marketing

Audited 2026-12-02 against the dev server on http://localhost:3300 (curl HTML plus source).
Pages: /, /contact, /services, /services/custom-tile-showers, /locations/eugene-or, /blog,
/blog/shower-niche-guide, /about, /projects, /privacy, and a 404 URL (`/this-page-does-not-exist-xyz`).
Method: HTML parsed per page (landmarks, headings, images, links, buttons, form controls, ARIA
wiring), source read for owned components, contrast computed from the `app/globals.css` tokens.
Not run: a browser, axe, or a screen reader. Keyboard and live error states were checked by reading
the code and the design-system source, not by interacting with them.

## Fixed in this pass

| Area | Change | File |
| --- | --- | --- |
| Skip link | Added "Skip to main content" as the first focusable element on every page, built on the design-system Link through `SiteLink`. | `app/layout.tsx`, `components/site/SkipLink.tsx`, `components/site/SkipLink.module.css`, `components/site/SkipLink.module.css.d.ts` |
| External-link label | `tel:` and `mailto:` links were treated as external by the DS Link, which adds `target="_blank"` and "(opens in new tab)". Set `external={false}`. | `components/site/HeaderDesktop.tsx` (phone), `components/site/HeaderMobile.tsx` (call icon), `components/site/Footer.tsx` (phone, email), `components/site/QuoteForm.tsx` (status phone links, contact details phone and email) |
| Keyboard submenus | Desktop submenus were revealed by hover only, so the Services and Service areas sub-links were unreachable by keyboard. Focus within the nav now reveals them. | `components/site/HeaderDesktop.tsx` |
| Heading order | Mobile menu footer titles were `h4` and came before the page `h1` in document order. Now `p`. | `components/site/HeaderMobile.tsx`, `components/site/Header.module.css` (`.mFooterTitle`) |
| Mobile menu | Focus moves into the open menu; Escape closes it. | `components/site/HeaderMobile.tsx` |
| Header contrast | Header surfaces were `hsla(0,0%,9%,0.5)`. White text on that over the light page was 3.80:1, and grey3 submenu text about 1.7:1. Raised to 0.85 via `--header-surface`: white is 11.84:1 and grey3 6.05:1 over the off-white page. | `components/site/Header.module.css` |
| Quote form submit | The submit button was `disabled` while the form was invalid. That gave no reason and blocked the submit-time error path (focus to the first invalid field). The button is now enabled except while sending or sent, and the helper note is linked with `aria-describedby`. | `components/site/QuoteForm.tsx` |
| Contact landmark | `<main>` has `id="main-content"` so the skip link lands on it. | `app/contact/page.tsx` |
| Skip link target | `<main id="main-content">` on every page that renders the site header (14 pages). `app/projects/*` is excluded (another agent's files). | `app/page.tsx`, `app/about/page.tsx`, `app/accessibility/page.tsx`, `app/blog/page.tsx`, `app/blog/[slug]/page.tsx`, `app/cookies/page.tsx`, `app/locations/page.tsx`, `app/locations/[city]/page.tsx`, `app/not-found.tsx`, `app/privacy/page.tsx`, `app/services/page.tsx`, `app/services/[service]/page.tsx`, `app/sitemap/page.tsx`, `app/terms/page.tsx` |
| Blog heading order | `BlogIndexShared` takes a `headingLevel` (default 3, unchanged elsewhere). The blog hub passes 2, so its card titles are `h2` under the page `h1`. Related posts keep `h3` under their `h2`. | `components/site/BlogIndexShared.tsx`, `components/site/BlogIndex.tsx` |
| Placeholder tag links | Tags with no route render as plain `Tag` text, not `href="#"`. Blog cards already link to `routes.article(slug)`. | `components/site/BlogIndexShared.tsx` |
| MediaCard external CTA | `href` is optional. An external CTA with no target renders as a pill `span`, not a link. | `components/site/MediaCard.tsx` |
| Accessible name (WCAG 2.5.3) | The DS Link replaced the visible text with `aria-label` for string children. External links now pass the label as a fragment (not a string) and add a visually hidden " (opens in new tab)" through `LinkLabel`. The visible text is the start of the accessible name. | `components/site/LinkLabel.tsx` (new), `components/site/TextFormatted.tsx`, `components/site/HeroShared.tsx`, `components/site/MediaCard.tsx` |
| Mobile menu modal | While the menu is open, the other top-level body elements (the page) get `inert`. They are restored on close and on unmount. Focus returns to the Menu toggle after a close. | `components/site/HeaderMobile.tsx` |
| Footer logo | The footer logo slot renders `public/brand/smile-tile-logo-light.svg` (light fill for the black panel) as an image with alt "Smile Tile", linked to home. The `AssetPlaceholder` is gone. | `components/site/Footer.tsx`, `components/site/Footer.module.css`, `components/site/Footer.module.css.d.ts` |

## Verified, no change needed

- `<html lang="en">` on every page; one `<main>` per page; `header`, `nav` and `footer` landmarks present. The desktop and mobile `<header>` elements are `display:none` at the other breakpoint, so only one is in the accessibility tree at a time.
- Navs are labelled (Main, Mobile, Footer, Legal, Breadcrumb).
- One `h1` per audited page. Footer column titles are `h2`.
- Quote form: every input, select, textarea and the checkbox has a `<label for>`. Required fields carry `required` and `aria-required="true"`. Errors use `aria-describedby` and `role="alert"` (DS `Input.mjs` lines 317-323, 574).
- Honeypot (`Company website`): wrapper `aria-hidden="true"`, input `tabIndex={-1}`, placed off-screen (`left:-10000px`).
- Icon-only controls have names: call icon (`Call 541-914-1249`), menu toggle (`Menu`), submenu chevrons (`<Label> submenu`), logo (`Smile Tile, home`).
- Phone and email links have visible text. External links carry "(opens in new tab)" in the accessible name.
- All rendered `<img>` have alt text. Blog card cover placeholders are `aria-hidden` and their links are `tabIndex=-1`, so they are not in the tab order.
- 404 page: has `h1`, `main`, header and skip link (from layout).

## Contrast (computed from tokens in `app/globals.css`)

| Pair | Ratio | Result |
| --- | --- | --- |
| grey1 `#322d2a` on body `#f0efe9` | 11.80 | Pass |
| grey2 `#625b58` on `#f0efe9` (breadcrumb links) | 5.77 | Pass |
| grey3 `#bfb8b5` on black `#0f0e12` (footer, mobile menu) | 9.84 | Pass |
| white on black | 19.23 | Pass |
| grey3 on `#f0efe9` | 1.70 | Fail. Must not be used as text on light surfaces. No current light-surface use found in the header or footer. |
| Before: white on 50% blur over `#f0efe9` | 3.80 | Fail (fixed, see above) |
| After: white on 85% surface over `#f0efe9` | 11.84 | Pass |

Not determinable from the repo: the DS `text-error` and `text-muted-foreground` helper and error colours
(defined in the design-system package, not in this app). Check them in the DS before sign-off.

## Open

1. **TypeScript gate and content items (kept from the earlier pass).** The audit's earlier type errors in `content/pages/about.ts`, `content/pages/projects.ts` and `content/pages/city-images.ts` are not re-checked here. The latest `tsc` run is clean. Re-check after the next content change.
2. **Snapshot-only finding, now gone.** An earlier snapshot of `/` had two "Learn More" links with different destinations (`/locations` and `/services/custom-tile-showers#design`). The current render has no "Learn More". Re-check after the next home-page change.
3. **Projects pages not covered.** `app/projects/**` (another agent's files) still has its own `<main>` without `id="main-content"`, so the skip link does nothing there. Add the id when that work lands.
4. **Not verified in a browser.** The mobile menu `inert` behaviour, focus return and the new-tab suffix were checked in the rendered HTML and by reading the code, not by running a screen reader or axe.

## Checks run

- `npx tsc --noEmit -p .`: clean (exit 0).
- `npx eslint app components content lib`: clean (exit 0).
- Curl (dev server, 2026-12-02) on `/`, `/blog`, `/blog/shower-niche-guide`, `/services`, `/locations/eugene-or`: all 200; each has `id="main-content"` on its `<main>`; no `href="#"`; no `data-asset-placeholder="Smile Tile logo"`; no `aria-label` containing "new tab"; external article links carry the visually hidden "(opens in new tab)".
- `/blog` has one `h1` and ten `h2` card titles, no `h3` in the hub.
