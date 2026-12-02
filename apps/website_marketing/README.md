# website_marketing

Public marketing website for Smile Tile. This app is a shell (layout, config, one placeholder
page); pages are added on the lane branch `website_marketing_migrate`.

- Next.js 16 (App Router), React 19, Tailwind CSS 3.
- Port 3300.

```sh
pnpm --filter @smile_tile/website_marketing dev
```

Before any remote build, `pnpm --filter @smile_tile/website_marketing build`, `type-check`
and `lint` must pass locally.
