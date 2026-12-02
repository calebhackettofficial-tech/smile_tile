# On-brand audit: Smile Tile website (2026-12-02)

Code-level audit of every route in `lib/routes.ts` `allRoutes`, plus `/contact`, `/sitemap`, the legal
pages and not-found. Method: static reading of content and components, grep, and `tsc` / `eslint`.
No browser render and no `next build` were run (the brief bars browsers and server control), so the
heading checks below are wiring checks, not rendered DOM checks.

Result: `npx tsc --noEmit -p .` clean. `npx eslint app components content lib` clean.

## Summary counts

| Area | Checked | Found | Fixed | Open |
| --- | --- | --- | --- | --- |
| 1. Placeholders (grey boxes) | every slot in content and app | 0 slots without an image | n/a | 0 |
| 1b. Image paths referenced in code | every `/images/...` literal | 0 missing files | n/a | 0 |
| 2. Template leftovers in visible copy | t1 / energy / solar / factory / p4tf / lorem / TODO etc. | 0 visible | n/a | 2 dead template modules (see below) |
| 3. CTA wording and targets | every `Start your project` | 0 wrong targets | n/a | 0 |
| 3. Hard-coded phone and CCB number | `541-914-1249`, `250535` | about 40 literals in 30 files | yes, to `site.phone.display` / `site.license.number` | 0 |
| 3. Exclamation marks, brand spelling, "quote" CTA, texting claims, town spelling | visible copy | 0 | n/a | 0 |
| 4. Metadata title over 52 chars | every static and content title | 1 (home, 64) | yes, now 52 | 0 |
| 4. Missing description or canonical | all page metadata | 0 (`/not-found` has no canonical, by design) | n/a | 0 |
| 4. Exactly one h1 per page | `isFirst` / h1 wiring per route | consistent by static reading | n/a | rendered check owed |
| 5. Mosaic service intro link | `content/services/mosaic-and-glass-tile-art.ts` | plain text | yes, linked | 1 visual note |
| 6. Footer compiles | `components/site/Footer.tsx` | compiles, lead's single link kept | n/a | 0 |

## 1. Placeholders

Every `AssetPlaceholder` consumer was traced to the content that feeds it:

- Home: hero, corner card, carousel (4), materials (8), media cards (2), news (4), stats: all have `image`.
- Services hub and five service pages: hero, 6 to 7 feature overlays, 4 to 6 process steps, 4 materials,
  prefooter. Step and feature counts per copy file were counted (features 6 or 7, process 5 or 6,
  materials 4) and every count has a matching slot in `content/pages/service-images.ts`.
- Location hub: 12 cards plus prefooter. City pages: 12 heroes, 4 work cards each (48 slots), prefooter.
- Blog: 10 article covers (all in `ARTICLE_IMAGE_READY`), article header and list covers.
- Projects hub and 6 case studies: hero, step illustrations, look palette, photo cards.
- Mosaic hub, process (8 steps) and 6 design studies (hero plus 2 details each).
- About, not-found, prefooters on about and projects.

Files: `content/pages/service-images.ts`, `content/pages/city-images.ts`, `content/pages/article-images.ts`,
`content/home/*.ts`, `content/pages/about.ts`, `content/pages/projects.ts`, `content/projects/case-studies.ts`,
`content/mosaic/mosaic.ts`, `content/pages/location-detail.ts`, `content/pages/services.ts`, `content/pages/locations.ts`.

Result: no slot renders a grey box. No change was needed. `FactoryAsset` and `Media` are template
modules that no route renders, so they cannot show a placeholder.

## 2. Template leftovers

Visible copy has no template wording. Matches were only code identifiers (`storageListeners`,
`sessionStorage`), cookie/browser-storage legal copy, and manufacturer/manufactured-home wording in
copy that is about the product.

Open (dead code, not visible): `components/site/FactoryAsset.tsx` and `components/site/Media.tsx` still
carry template comments (factory, p4tf, storage, "location one/two"). No route renders them. Lead decision:
delete both, or leave as unused modules. Not changed here.

## 3. Consistency

- **Primary CTA:** every `Start your project` links to `routes.contact` (cta.ts, service-detail, services,
  locations, location-detail, the header nav and pill, not-found, and all 10 article footers). The footer has
  a Contact link, not a Start your project button. 0 exceptions.
- **Phone:** the hard-coded `541-914-1249` and CCB `250535` were replaced with `site.phone.display` and
  `site.license.number` in: `app/layout.tsx`, `app/page.tsx`, `app/services/page.tsx`, `content/home/stats.ts`,
  10 article files, 12 city files, 4 service files. Business facts now live only in `lib/site.ts`.
  `content/pages/cta.ts` and the contact/about metadata already used `site.*`.
- **No "quote" CTA wording.** The word "quote" remains only as a noun in article prose ("a Lane County quote
  will differ"), not as a button or link.
- **No "call or text" or texting claims.** Zero matches.
- **No exclamation marks** in visible copy.
- **Brand name:** "Smile Tile" everywhere. No "SmileTile" or "Smile-Tile" in visible copy.
- **Towns:** spelled as in `lib/site.ts` everywhere (Coburg, Cottage Grove, Creswell, Dunes City, Eugene,
  Florence, Junction City, Lowell, Oakridge, Springfield, Veneta, Westfir).

## 4. Pages: metadata and headings

- **Titles:** only the home title exceeded 52 characters (64). Changed to
  `Smile Tile | Tile and bathroom remodels, Lane County` (52) in `app/page.tsx`, and the layout default in
  `app/layout.tsx` to match. All other titles checked are 43 to 52 characters. The layout template adds
  ` | Smile Tile` to them.
- **Descriptions and canonicals:** present on every route (`about`, `contact`, `projects` via their
  content metadata). `/not-found` has a description and no canonical, which is correct for an error page.
- **`<main id="main-content">`:** present on every route file checked.
- **One h1:** each route has exactly one `isFirst` module, or an explicit h1 (projects case study, sitemap,
  article header, blog hub title). This was verified by reading wiring, not by rendering. Open: confirm with
  a rendered DOM pass before deploy.

## 5. Mosaic service intro

`content/pages/service-detail.ts`: added `INTRO_LINKS`, mapping `mosaic-and-glass-tile-art` to
`routes.mosaic` on the phrase "mosaic pages". `linkedIntro()` splits the copy's intro around that phrase and
emits RichBlock spans. The service page (`app/services/[service]/page.tsx`) renders the linked intro through
`TextFormatted` for that one service and keeps `TextModule` for the other four.

Visual note: the mosaic intro uses the body text style of `TextFormatted`, not the large `TextModule`
intro used by the other services. Lead decision whether to accept or add a large linked style.

`content/copy-types.ts` was not changed (lead-owned).

## 6. Footer

`components/site/Footer.tsx` is unchanged. Its single "Service locations" link is kept. It compiles.

## Open items for the lead

1. Rendered heading and link check (one h1 per page, no grey boxes) on the running site, before deploy.
2. Dead template modules `FactoryAsset.tsx` and `Media.tsx`: delete or keep.
3. News cards on the home page and service pages use short category labels in the date slot
   (`Cost`, `Design`, `Build`, from `content/home/news.ts`). They read as eyebrow labels, which the voice
   rules ban. Copy decision, not changed.
4. Mosaic intro style (section 5).
5. `/contact`, the quote form and `app/api/quote/**` belong to the contact-form agent. Not audited for the form
   internals, only for route metadata.
