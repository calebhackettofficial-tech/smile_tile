# Smile Tile Studio (Sanity)

Where page words and top photos are edited without code. Each field is an optional override:
an empty field keeps what the site already shows (the copy in `apps/website_marketing/content/`).

Editable now: Home, the five service pages (incl. Custom tile showers), Mosaic, Projects, Contact.
Per page: big headline (`*asterisks*` = grey words), top photo, intro and section text, lists
(features, steps, materials, FAQs) and the Google title/description. Project photos, captions and
design studies stay in code (owner caveats on what each photo may claim).

## One-time setup

1. Create a free project at https://www.sanity.io/manage (dataset `production`, public).
2. `cd apps/studio && cp .env.example .env` and paste the project ID.
3. `npm install`
4. Fill the Studio with the words the site shows today:
   `npm run seed:export` (needs the site's deps installed) then `npx sanity login` and `npm run seed`.
   The import only adds missing documents, so re-running it never overwrites edits.
5. `npm run deploy` publishes the Studio at https://smiletile.sanity.studio (change `studioHost`
   in `sanity.cli.ts` if the name is taken). Invite editors at sanity.io/manage → Members.
6. In the website's Vercel project add `SANITY_PROJECT_ID` (and `SANITY_DATASET` if not
   `production`), then redeploy. Locally, put the same in `apps/website_marketing/.env.local`.

`SANITY_API_READ_TOKEN` is only needed if the dataset is made private (Viewer token, server only).

## How edits reach the site

Pages read Sanity at build time and regenerate at most once a minute (`lib/cms.ts`), so a
published change is live within about a minute. No redeploy is needed. If Sanity is unreachable
or `SANITY_PROJECT_ID` is unset, the site renders the code copy.

This app is outside the pnpm workspace (`pnpm-workspace.yaml`) and installs with npm, so its
packages never touch the site's lockfile or Vercel build.
