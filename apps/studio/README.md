# Smile Tile Studio (Sanity)

Where page words and top photos are edited without code. Each field is an optional override:
an empty field keeps what the site already shows (the copy in `apps/website_marketing/content/`).

Editable now: Home, the five service pages (incl. Custom tile showers), Stained glass, Projects, Contact.
Per page: big headline (`*asterisks*` = grey words), top photo, intro and section text, lists
(features, steps, materials, FAQs) and the Google title/description. Project photos, captions and
design studies stay in code (owner caveats on what each photo may claim).

## Adding a project or a blog post

- **Projects** → the pen/plus button → add photos, pick the kind of job and the town, write a sentence or two → Publish.
- **Blog posts** → the pen/plus button → title, photo, text → Publish.

The site writes the title (projects), web address, photo descriptions and Google listing by itself; "Extras" overrides
them. New entries show on `/projects` and `/blog` within about a minute. Deleting or unpublishing one takes it off the
site. Photos are resized for the web.

## One-time setup

The Sanity project is `jnj7nnn4` (public dataset `production`), already set as the default in the
Studio and the site. A `.env` or Vercel variable is only needed to point at a different project.

1. `npm install`
2. Fill the Studio with the words the site shows today:
   `npm run seed:export` (needs the site's deps installed) then `npx sanity login` and `npm run seed`.
   The import only adds missing documents, so re-running it never overwrites edits.
3. `npm run deploy` publishes the Studio at https://smiletile.sanity.studio (change `studioHost`
   in `sanity.cli.ts` if the name is taken). Invite editors at sanity.io/manage → Members.
4. Redeploy the website so it includes the CMS code.

`SANITY_API_READ_TOKEN` is only needed if the dataset is made private (Viewer token, server only).

## How edits reach the site

Pages read Sanity at build time and regenerate at most once a minute (`lib/cms.ts`), so a
published change is live within about a minute. No redeploy is needed. If Sanity is unreachable
or `SANITY_PROJECT_ID` is set to an empty string, the site renders the code copy.

This app is outside the pnpm workspace (`pnpm-workspace.yaml`) and installs with npm, so its
packages never touch the site's lockfile or Vercel build.
