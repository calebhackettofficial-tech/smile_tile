# Vercel deploys

Project name = `smile_tile_` + app folder (`apps/website_marketing` -> Vercel `smile_tile_website_marketing`), the
brand-prefixed convention of `otesse_website` and `itibg_leads_website`. Root directory = the app path, framework
Next.js, installCommand `node ../../scripts/vercel/install.mjs`, buildCommand `next build` (each app's `vercel.json`,
which also turns Git deploys off: deploys go through the CLI only, from `main`, after the local preflight).

`vercel.json` must carry no `//` comment key (the CLI's schema check rejects it). Notes live here.

## Design system tarball

The design system is the ui.itibg.com library, `@otesse/design-system`, pinned to a prebuilt release tag on a private
GitHub repo. Vercel cannot read that repo, so `install.mjs` overrides the pin on the build machine only with
`vendor/otesse-design-system-<version>-<first 8 of the release commit>.tgz`. After a pin bump, re-pack from the locally
installed (already built) package: copy `dist`, `src`, `tailwind.config.js`, `postcss.config.js` and `package.json`
(with `scripts` emptied and `devDependencies` removed) into a temp folder, `npm pack --ignore-scripts`, rename into
`vendor/`, and delete the old tarball. The commit is in `pnpm-lock.yaml` next to the pin.

## Deploying (PowerShell, or Git Bash with a scratch install of the CLI)

1. `pnpm preflight` passes on the exact commit, on `main`.
2. From `apps/<app>`: `npx -y vercel@60.1.3 deploy --prod --yes`. In Git Bash `npx vercel` fails (spawn cmd.exe
   ENOENT); install `vercel@60.1.3` into a scratch folder and run `node <scratch>/node_modules/vercel/dist/vc.js`.
   The root `.vercelignore` keeps node_modules, .next, .git, raw generator output and every `.env*` out of the upload.
3. Curl the home page, a service, a city, a guide and `/contact` on the production alias: 200, brand present.
