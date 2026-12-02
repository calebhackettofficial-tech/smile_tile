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

## Open (other agents' files, not edited)

1. **Skip link target missing on most pages.** The link is present, but these `<main>` elements have no `id="main-content"`, so it does nothing: `app/page.tsx:15`, `app/about/page.tsx:27`, `app/accessibility/page.tsx:20`, `app/blog/page.tsx:21`, `app/blog/[slug]/page.tsx:60`, `app/cookies/page.tsx:17`, `app/locations/page.tsx:32`, `app/locations/[city]/page.tsx:43`, `app/not-found.tsx:18`, `app/privacy/page.tsx:17`, `app/projects/page.tsx:30`, `app/services/page.tsx:32`, `app/services/[service]/page.tsx:53`, `app/sitemap/page.tsx:74`, `app/terms/page.tsx:17`. Fix: add `id="main-content"` to each.
2. **Heading skip on /blog.** Card titles are `h3` directly under the page `h1`, with no `h2` between. `components/site/BlogIndexShared.tsx:167` (grid card) and `:195` (list). Fix: take a heading-level prop and use `h2` on the index. Keep `h3` on the related-articles list under the `h2` at `:253`.
3. **Placeholder links.** `components/site/BlogIndexShared.tsx:81` renders tag links with `href="#"` (22 on /blog). The tag "Accessibility" goes to `#`, while the footer "Accessibility" goes to `/accessibility`. `components/site/MediaCard.tsx:46` says external links stay `'#'`. Fix: real routes, or plain text when there is no target.
4. **Accessible name differs from visible text (WCAG 2.5.3).** External article and location links use an `aria-label` that drops or rewrites the visible text, for example "Read the niche article (opens in new tab)" on /blog/shower-niche-guide. Source not traced. Fix at the content or link-rendering layer: keep the visible text at the start of the name.
5. **Mobile menu is not modal.** When open, the page underneath still takes focus (no `inert` or focus trap). Fix in a later pass: set `inert` on the page wrapper while the menu is open.
6. **TypeScript gate (resolved during the audit).** Earlier runs failed on unused imports in `content/pages/about.ts:10` and `content/pages/projects.ts:9-10`, and an index-signature access in `content/pages/city-images.ts:83`. The latest run is clean. Re-check after the next content change.
7. **Snapshot-only finding, now gone.** An earlier snapshot of `/` had two "Learn More" links with different destinations (`/locations` and `/services/custom-tile-showers#design`). The current render has no "Learn More". Re-check after the next home-page change.

## Checks run

- `npx eslint components app`: clean (exit 0).
- `npx tsc --noEmit -p .`: clean (exit 0) on the final run.
- Curl re-fetch after edits: skip link present; no `target="_blank"` on tel links on `/` and `/services/custom-tile-showers`; one `<main>` per page; heading skips only on `/blog` (item 2).
