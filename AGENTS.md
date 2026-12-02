# smile_tile — agent instructions (READ FIRST)

`AGENTS.md` is a byte-identical copy for tools that read that name. Rules learned while working here go in this file, in the same commit.

## Layout

| Path                     | Role                             | Port | Lane                        |
| ------------------------ | -------------------------------- | ---- | --------------------------- |
| `apps/website_marketing` | Public marketing website         | 3300 | `website_marketing_migrate` |
| `apps/admin`             | Operator app (internal, noindex) | 3301 | `admin_migrate`             |
| `packages/`              | Shared packages (none yet)       |      |                             |

pnpm workspace (`apps/*`, `packages/*`), Next.js 16, React 19, Tailwind 3, strict `tsconfig.base.json`.

## Status: foundation only

The repo is a foundation. Do not build out pages until the owner says so.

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
