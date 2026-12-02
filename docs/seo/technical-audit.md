# Technical SEO audit: Smile Tile website (apps/website_marketing)

Snapshot taken 2026-12-02 against the dev server on http://localhost:3300 (SITE_INDEXABLE unset).
Pages are being edited in parallel, so re-run this audit after the page-file fixes land.
Canonical and og URLs use the production origin (https://smiletile541.com, from lib/site.ts); that is expected on localhost.

## Summary

- Routes audited: 39 (every entry in lib/routes.ts allRoutes, including 12 cities, 5 services, 10 articles).
- PASS: 1. FAIL: 38. (re-checked after the metadata fixes; see the issue counts below.)
- All 39 return HTTP 200. Exactly one h1 on every page. All JSON-LD parses. No duplicate BreadcrumbList.
- All 39 unique internal links resolve 200 (40 unique hrefs). No trailing slashes, uppercase or query strings in internal links.
- /sitemap.xml lists exactly the 39 routes in allRoutes, nothing extra, no 404s.
- /sitemap (HTML) listed every route except itself; fixed in app/sitemap/page.tsx (Company group).
- /robots.txt: disallows all crawlers (SITE_INDEXABLE unset). Intended pre-launch state.
- /llms.txt: serves the pre-launch placeholder (noindex). The full summary is only served when SITE_INDEXABLE=true, so its content could not be checked live. Read against lib/site.ts: name, legal name, address, phone, email, CCB #250535, Lane County cities and the 5 services all match.

## Issue counts (re-check after metadata fixes)

- missing canonical: 0
- og:url missing: 0
- og:image missing: 38 (the root app/opengraph-image.png and twitter-image.png attach only to "/")
- twitter:card not summary_large_image: 0
- title length outside 30-65 (with suffix): 0
- noindex (pre-launch, intended): every route while SITE_INDEXABLE is unset

## Per-page table

Columns: route, status, <title> length (target 30-65), description length (target 70-160), issues.

| Route | Status | Title len | Desc len | Issues |
|---|---|---|---|---|
| / | PASS | 64 | 158 | none |
| /services | FAIL | 49 | 143 | no og:image |
| /services/custom-tile-showers | FAIL | 58 | 144 | no og:image |
| /services/bathroom-remodeling | FAIL | 55 | 147 | no og:image |
| /services/mosaic-and-glass-tile-art | FAIL | 45 | 146 | no og:image |
| /services/backsplash-installation | FAIL | 51 | 153 | no og:image |
| /services/kitchen-remodeling | FAIL | 54 | 141 | no og:image |
| /locations | FAIL | 56 | 130 | no og:image |
| /locations/coburg-or | FAIL | 53 | 151 | no og:image |
| /locations/cottage-grove-or | FAIL | 60 | 142 | no og:image |
| /locations/creswell-or | FAIL | 55 | 144 | no og:image |
| /locations/dunes-city-or | FAIL | 57 | 140 | no og:image |
| /locations/eugene-or | FAIL | 53 | 142 | no og:image |
| /locations/florence-or | FAIL | 55 | 140 | no og:image |
| /locations/junction-city-or | FAIL | 60 | 147 | no og:image |
| /locations/lowell-or | FAIL | 53 | 133 | no og:image |
| /locations/oakridge-or | FAIL | 55 | 152 | no og:image |
| /locations/springfield-or | FAIL | 58 | 147 | no og:image |
| /locations/veneta-or | FAIL | 53 | 143 | no og:image |
| /locations/westfir-or | FAIL | 54 | 138 | no og:image |
| /about | FAIL | 62 | 122 | no og:image |
| /projects | FAIL | 65 | 110 | no og:image |
| /contact | FAIL | 60 | 143 | no og:image |
| /sitemap | FAIL | 62 | 106 | no og:image |
| /blog | FAIL | 37 | 116 | no og:image |
| /blog/bathroom-remodel-cost-lane-county | FAIL | 57 | 144 | no og:image |
| /blog/shower-niche-guide | FAIL | 52 | 154 | no og:image |
| /blog/curbless-shower-guide | FAIL | 60 | 128 | no og:image |
| /blog/tub-to-shower-conversion-cost | FAIL | 62 | 139 | no og:image |
| /blog/shower-waterproofing-explained | FAIL | 60 | 108 | no og:image |
| /blog/how-long-does-a-bathroom-remodel-take | FAIL | 62 | 108 | no og:image |
| /blog/shower-bench-ideas | FAIL | 62 | 101 | no og:image |
| /blog/bathroom-remodel-permit-oregon | FAIL | 60 | 124 | no og:image |
| /blog/epoxy-vs-cement-grout | FAIL | 63 | 106 | no og:image |
| /blog/glass-mosaic-tile-showers | FAIL | 64 | 120 | no og:image |
| /privacy | FAIL | 62 | 135 | no og:image |
| /terms | FAIL | 62 | 97 | no og:image |
| /cookies | FAIL | 54 | 84 | no og:image |
| /accessibility | FAIL | 63 | 114 | no og:image |

## Fixes made in owned files

- app/layout.tsx: robots now follows SITE_INDEXABLE (was hard-coded noindex, which would have kept the site out of search after launch). Added site-wide openGraph defaults.
- lib/seo.ts: added socialMetadata(title, description, path) returning openGraph and twitter fields. Pages should spread it (see fixes below).
- app/sitemap/page.tsx: added the Sitemap link to the HTML sitemap.
- npx tsc --noEmit -p . passes with exit 0.

## Fixes owed in other files (not edited)

1. Canonical missing on home, about, projects, contact, sitemap, blog, privacy, terms, cookies, accessibility. Add `alternates: { canonical: routes.<x> }` to each page's metadata: app/page.tsx (canonical '/'), app/about/page.tsx via content/pages/about.ts (aboutMetadata), content/pages/contact.ts (contactMetadata), content/pages/projects.ts (projectsMetadata), app/sitemap/page.tsx:14 metadata, app/blog/page.tsx:10, app/privacy/page.tsx:8, app/terms/page.tsx:8, app/cookies/page.tsx:8, app/accessibility/page.tsx:9.
2. Titles too short (under 30 with suffix): about (18), projects (21), contact (20), sitemap (20), privacy (27), terms (25), cookies (27), accessibility (26). Suggested, checked against the 65 limit with " | Smile Tile": "Projects: Real Tile and Bathroom Work in Lane County" (60 with suffix), "Contact Smile Tile for a Tile or Bathroom Quote", "Sitemap of Every Smile Tile Page and Service Area", "Privacy Policy for Quote Requests and Site Visits", "Accessibility Statement and Contact for Smile Tile". Still to write: About, Terms, Cookies (drafts "About Smile Tile, Creswell Tile and Bathroom Contractor" is 68 with suffix, too long).
3. Titles too long (over 65 with suffix) in the article pages, content/articles/*.ts (title field, read by app/blog/[slug]/page.tsx:41): shower-niche-guide (67), curbless-shower-guide (71), tub-to-shower-conversion-cost (71), shower-waterproofing-explained (76), how-long-does-a-bathroom-remodel-take (74), shower-bench-ideas (71), bathroom-remodel-permit-oregon (66). Suggested: "Shower Niche Guide: Sizes and Placement" (52), "Curbless Shower Guide: Drains, Slope and Floors" (60), "Tub to Shower Conversion Cost: Ranges and Drivers" (62), "Shower Waterproofing: Membranes and Flood Tests" (60), "How Long a Bathroom Remodel Takes, Phase by Phase" (62), "Shower Bench Ideas: Built-In, Floating and Corner" (62). For bathroom-remodel-permit-oregon, "Bathroom Remodel Permits in Oregon: When You Need One" is 66 with suffix, so shorten further (e.g. "Bathroom Remodel Permits in Oregon: When Needed").
4. Open Graph: og:url missing on every page. og:title and og:description were added on the page files during this audit. Switch those pages to `...socialMetadata(title, description, routes.x)` from lib/seo.ts so og:url is set.
5. og:image: no 1200x630 social image exists under public/. Owner or a fal-generated asset is needed. Until then the page-level og:image should be omitted (not pointed at a non-social-size photo).
6. Articles and service pages: no change needed for JSON-LD. BreadcrumbList is present once per trail; legal and contact pages have no breadcrumb, which is acceptable.

## Status after the metadata pass (2026-12-02)

- Done: canonical (self-referencing, absolute via metadataBase) and og:url on every route; socialMetadata spread on every page; twitter card summary_large_image; the 8 short titles rewritten; home title set with { absolute } so the layout template does not repeat the brand.
- Done in content/articles by another agent: the long article titles are now within 30-65 with suffix.
- Blocked: og:image. The root app/opengraph-image.png and app/twitter-image.png are emitted on "/" only (verified: home has og:image and twitter:image; /services and every other route have none). Next does not extend root file-convention images to child routes. Options for the owner: a per-segment image file, or an explicit images field in socialMetadata. Neither was applied, because the brief said not to set images explicitly.
- Still open, owner decision: sitemap.xml is not gated by SITE_INDEXABLE (see Items not fixed).

## Items not fixed

- sitemap.xml is not gated by SITE_INDEXABLE, but lib/seo.ts and robots.ts say the switch opens the sitemap. Owner to decide: gate it (return [] when not indexable) or keep it public pre-launch.
- llms.txt content could only be checked from code, not live (placeholder shown while SITE_INDEXABLE is unset).
- Title and og changes in other files are concurrent; this table is a snapshot.
