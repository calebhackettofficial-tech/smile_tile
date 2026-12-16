# SEO launch checklist: Smile Tile website (apps/website_marketing)

Checked 2026-12-12 against the Local Service Site Rulebook (Module 7 on-page SEO and schema,
Module 10 pre-launch QA). Read from the code on `main` / `website_marketing_migrate` (last commit
2026-12-02). The edits made after that on the owner's Mac (`caleb_edits`: mosaic renamed to stained
glass with redirects, four towns removed, no street address in the footer, stone transition) are not
on GitHub yet, so the rows marked "re-check after push" must be checked again once they land.

Not measured here: anything that needs the live site (PageSpeed, Rich Results Test, a real form
send). Those rows say so.

| # | Check (rulebook) | Result | Notes |
|---|---|---|---|
| 1 | Title tag 60 characters or fewer, unique | FIXED | Home was brand-first and off the formula; four legal titles and the tub-to-shower guide ran 62 to 64. Glass mosaic guide (64) left for the stained-glass rename: re-check after push. |
| 2 | Meta description 155 or fewer, unique | PASS | Root fallback in app/layout.tsx is 158 and still says mosaic; only used where a page has none. Re-check after push. |
| 3 | One H1 per page | PASS | Hero, TextModule and ArticleHeader render the only h1 (confirmed live in technical-audit.md). |
| 4 | H1 follows the formula ({Service} in {Region}) | PARTIAL | City H1s name the town. Service H1s are the bare service name ("Custom tile showers"). Copy decision for the owner. |
| 5 | Self-referencing canonical on every page | PASS | Every page sets alternates.canonical from lib/routes.ts. |
| 6 | XML sitemap generated from the route list | PASS | app/sitemap.ts reads allRoutes, so removed towns drop out on their own. |
| 7 | robots.txt allows crawl | LAUNCH STEP | Blocks everything until `SITE_INDEXABLE=true` is set in Vercel. Same switch removes the noindex meta. |
| 8 | LocalBusiness schema site-wide | FIXED | HomeAndConstructionBusiness had no logo or image and an empty sameAs. Added logo and image; sameAs now reads `site.profiles` (GBP URL first) and is left out while empty. Hours and geo still need owner facts. |
| 9 | NAP identical everywhere and matching GBP | PARTIAL | Name, phone and CCB come from lib/site.ts only. GBP not seen yet. If the GBP hides the address (service-area business), drop streetAddress from the schema to match the footer. |
| 10 | Service, FAQPage, BreadcrumbList on service pages | PASS | |
| 11 | Article with a real author on guides | PARTIAL | Article and FAQPage are there; author is the company. Rulebook wants a named person with a job title. Needs the owner's name. |
| 12 | Breadcrumbs below the homepage | FIXED | Contact page had none; added (with its BreadcrumbList). |
| 13 | Internal links (guides to services, 3+ links to every page) | PARTIAL | Each guide links to 6 or 7 site pages. Service pages do not link to the town pages, and the footer has no top-areas column. Left alone because those files were edited on the Mac. |
| 14 | Service + city pages and cost pages (Module 2) | NOT BUILT | 12 town hubs (8 after the Mac edits) and two cost guides exist. No /locations/{town}/{service} pages. Post-launch content batch. |
| 15 | Open Graph title, description, image per page | PASS | |
| 16 | Images: alt text, dimensions, WebP, lazy-load | PASS | next/image serves AVIF/WebP with sizes; alt text set in content. |
| 17 | 404 page with phone and top links | PASS | |
| 18 | HTTPS, one www/non-www version | LAUNCH STEP | Vercel domain settings: add both, redirect www to smiletile541.com. |
| 19 | Core Web Vitals on mobile | NOT TESTED | Needs a live URL. Watch the home hero video for LCP. |
| 20 | Search Console verified, sitemap submitted | LAUNCH STEP | Verify by DNS, or set `GOOGLE_SITE_VERIFICATION` in Vercel (tag support added). Then submit /sitemap.xml. |
| 21 | GA4, form conversion and tap-to-call events | NOT SET | No analytics on the site, and the privacy and cookies pages say so. Owner to pick GA4 or PostHog; those pages change with it. |
| 22 | Test quote reaches the inbox | LAUNCH STEP | Needs `RESEND_API_KEY`, `QUOTE_TO_EMAIL`, `QUOTE_FROM_EMAIL` in Vercel, then one real test send. |
| 23 | Rich Results Test passes | NOT TESTED | Run on home, one service, one town and one guide after deploy. |
| 24 | GBP aligned (category, services, areas, UTM link) | OWNER | Primary category, services named like the service pages, the 8 towns, website link with ?utm_source=google&utm_medium=organic&utm_campaign=gbp. |
| 25 | Reviews shown only if real | PASS | No ratings or review markup anywhere. |
