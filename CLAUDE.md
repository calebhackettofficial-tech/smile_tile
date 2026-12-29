# smile_tile — agent instructions (READ FIRST)

`AGENTS.md` is a byte-identical copy for tools that read that name. Rules learned while working here go in this file, in the same commit.

## Layout

| Path                     | Role                             | Port | Lane                        |
| ------------------------ | -------------------------------- | ---- | --------------------------- |
| `apps/website_marketing` | Public marketing website         | 3300 | `website_marketing_migrate` |
| `apps/admin`             | Operator app (internal, noindex) | 3301 | `admin_migrate`             |
| `apps/studio`            | Sanity Studio (page copy editor) | 3333 | `website_marketing_migrate` |
| `packages/`              | Shared packages (none yet)       |      |                             |

pnpm workspace (`apps/*`, `packages/*`), Next.js 16, React 19, Tailwind 3, strict `tsconfig.base.json`.

## Status

- `apps/admin`: foundation only. Do not build out pages until the owner says so.
- `apps/website_marketing` (owner 2026-12-02): the site for **Smile Tile Inc.** (Creswell, OR; tile showers,
  bathroom remodeling, mosaic and glass tile art; Lane County). Layout, rhythm and motion keep the t1energy.com
  system in `components/site/`; content, nav and assets are Smile Tile's. Business facts live only in
  `lib/site.ts` (source: `brand/company_info.txt`). Voice and research: `docs/brand/`, `docs/seo/`.
- Images: real job photos (graded) are proof; everything else is generated with fal (stills; the home hero
  videos, wide and 9:16 for phones, and their stills are Caleb's own edits of real job footage, 2026-12-28. Use them as
  delivered, never recut or regraded, so each still stays its video's exact first frame)
  via `scripts/assets/generate.mjs`, and EVERY image passes the one grade in `scripts/assets/grade.mjs`.
  Phone photos from the client are levelled first, upright walls and straight tile joints (owner 2026-12-29):
  `scripts/assets/level-photos.mjs`.
  Stained glass is shown with real photos only, never generated images or design studies (owner 2026-12-29): use
  `artPhotos` in `content/stained-glass/stained-glass.ts`. The dove video on the stained glass pages is made from the
  client's own dove photos by `scripts/assets/dove-dimming.py`; only the light changes.
  Generated images never pose as a specific real job. Every generated scene must read as a bathroom at a glance (owner 2026-12-02):
  the prompt names at least one bathroom fixture in frame (shower valve, drain, toilet flange, tub, vanity,
  shower head). Kitchen services and the Sunrise design are the only kitchen scenes. Logo: the client's own artwork (`brand/IMG_2278.PNG`), traced with its
  exact gradients and aqua to `brand/logo/smile-tile-*.svg` (site copies in `public/brand`); never redesign, flatten or recolour it.
- Phone spacing (owner 2026-12-29, "weird gaps on mobile"): stacked sections add their paddings together, so phones use
  the tighter `--margin-3xl` to `--margin-7xl` set in `app/globals.css`. Use those tokens, never a fixed 100px+ gap, and
  keep about 28px between a title and what it introduces.

## Title capitals

Titles, menu items, links outside paragraphs and buttons capitalize every word except small ones ("Layer by Layer in Lane
County", owner 2026-12-29). `apps/website_marketing/lib/title-case.ts` does it at render time, so copy can be typed in any
case. A new component that shows a title or a button wraps its text in `titleCase` (or `renderRichTitle`). Form questions,
form choices, body text and browser-tab titles stay as typed.

## CMS (Sanity)

`apps/studio` edits page copy and top photos for home, service pages, stained glass, projects and contact. It is
outside the pnpm workspace and installs with npm. The site reads it in `apps/website_marketing/lib/cms.ts`;
every CMS field is an optional override of the code copy in `content/`, which stays the fallback and the seed
(`npm run seed:export` in apps/studio). A new editable field needs the schema, the query in `lib/cms.ts`, the
merge in the page, and the seed export, in one commit.

Projects and blog posts are added in the Studio with two short forms (`apps/studio/schemaTypes/posts.ts`), made for a
contractor on a phone (owner 2026-12-22). Keep them short: only photos, job type, town and a sentence for a project;
only title, photo and text for a post. Anything else goes under "Extras" and gets a default in
`content/projects/cms-projects.ts` or `content/pages/cms-posts.ts`. They have no code copy and no seed; the case studies
and guides in `content/` stay in code and are listed beside them. Town and job lists repeat `lib/site.ts`: change both.

## Posting page for the crew

`/post` on the website (owner 2026-12-23: the Studio is too hard for the crew on a phone). They pick blog post or
finished job, fill in a few boxes and tap Post; it is live at once and can be taken down. Sanity is only the storage:
the page writes the same `project` and `blogPost` documents, so pages show both the same way. Keep it to plain words
and few boxes; new options belong in the Studio. UI in `components/post/`, rules and server code in `lib/post/`, routes in
`app/api/post/`. It is private: never link it, list it in `allRoutes` or index it. It stays off until the host has
`POST_PASSCODE` (one team passcode, 12 or more letters and numbers) and `SANITY_API_WRITE_TOKEN` (Sanity token, Editor).
Both are server-only: never `NEXT_PUBLIC_`, never in the repo. Changing the passcode signs every phone out.

## Daily blog posts (autoblog)

`autoblog/` and `scripts/autoblog/` run the daily blog (owner 2026-12-28): a weekly GitHub Action has Claude write
a batch into `autoblog/posts/` as one pull request labelled `autoblog`; merging it into the default branch is the
approval, and a daily Action publishes the oldest approved post to Sanity as a normal `blogPost` (id `autoblog-<hash>`,
`byline: guide`). Both stay off until the repo variable `AUTOBLOG_ENABLED` is `true`. Voice rules live in
`autoblog/writing-rules.md` and are checked by `scripts/autoblog/lib.mjs` checkPost. The scripts read business facts
from `lib/site.ts` with Node type stripping; never copy those facts into autoblog files. `scripts/autoblog` installs on
its own with npm, outside the pnpm workspace. See `autoblog/README.md`.

## URLs (BINDING)

Routes follow `vs_code/seo_strategy/frameworks/url-architecture.md`: lowercase, hyphenated, no trailing slash,
single-vertical `/services/{service}`, `/locations/{city-st}`, `/blog/{slug}`, flat core pages. The one route
map is `apps/website_marketing/lib/routes.ts`; every link reads it. Service, city and article slugs there are
placeholders until the owner names them.

## Components (BINDING)

Every UI component comes from the ui.itibg.com library, `@otesse/design-system`, pinned to a prebuilt release tag
(`github:nathanielmaddox/storybook#ds-v<version>`). Each app uses its Tailwind preset (`tailwind.config.ts`).
Never build a custom component in an app. A missing or broken component is fixed in `vs_code/otesse_ds` first,
released, and the pin bumped here.

## Branches (BINDING)

Phases: `<app>_migrate` (work) -> `staging` (integration, the final result) -> `main` (Vercel only).

- One lane per app: `website_marketing_migrate`, `admin_migrate`. Work on an app happens only on its own lane.
- Lanes merge into `staging`; lanes sync back from `staging`. Never commit directly to `staging` or `main`.
- `main` is what goes to Vercel through the CLI. If it is not on `main`, it does not go to Vercel.
  Promote `staging` -> `main` only when the owner deploys.

## Build and deploy (BINDING)

- Every build passes locally first: `pnpm preflight` (lint, type-check, `next build`) on the exact commit to deploy.
  Fix failures in code; never `ignoreBuildErrors`, `any`, `@ts-ignore` or lint-disable comments.
- Deploy is explicit and owner-approved: `npx vercel --prod` from `apps/<app>/` on `main`, never the repo root.
- Git author for anything that deploys: `cocoking` / `hello@otesse.com`.
