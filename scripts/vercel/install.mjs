#!/usr/bin/env node
/**
 * Vercel remote install for ONE app (each app's vercel.json installCommand, run from apps/<app>).
 *
 * The design system (ui.itibg.com, @otesse/design-system) is pinned to a prebuilt release tag on a
 * PRIVATE GitHub repo, and Vercel's build machine has no GitHub credentials. On Vercel only, this
 * overrides the pin with the same release packed into vendor/ (as otesse_website and rank_and_rent do).
 * Local installs keep the git pin. The tarball must match the pinned release tag; after a design-system
 * bump, re-pack it (scripts/vercel/README.md).
 */
import { execSync } from 'node:child_process'
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..', '..')
const appDir = path.relative(root, process.cwd()).split(path.sep).join('/')
if (!/^apps\/[a-z0-9_]+$/.test(appDir)) {
  console.error(`Refusing: run from apps/<app>, not ${appDir || 'the repo root'}.`)
  process.exit(1)
}

const appPkg = JSON.parse(readFileSync(path.join(root, appDir, 'package.json'), 'utf8'))
const pin = appPkg.dependencies?.['@otesse/design-system'] ?? ''
const version = /#ds-v(\d+\.\d+\.\d+)$/.exec(pin)?.[1]
const matches = version
  ? readdirSync(path.join(root, 'vendor')).filter(
      (f) => f.startsWith(`otesse-design-system-${version}-`) && f.endsWith('.tgz')
    )
  : []
if (matches.length !== 1) {
  console.error(
    `Need exactly one vendor/otesse-design-system-${version ?? '?'}-<sha8>.tgz for pin "${pin}", found ${matches.length}. Re-pack it (scripts/vercel/README.md).`
  )
  process.exit(1)
}
const tgz = `vendor/${matches[0]}`
if (!existsSync(path.join(root, tgz))) process.exit(1)

const pkgPath = path.join(root, 'package.json')
const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'))
pkg.pnpm = {
  ...pkg.pnpm,
  overrides: { ...pkg.pnpm?.overrides, '@otesse/design-system': `file:./${tgz}` },
}
writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n')
console.log(`design system -> ${tgz}; installing ${appDir} and its workspace deps`)

execSync(
  `pnpm install --no-frozen-lockfile --config.confirmModulesPurge=false --filter "{./${appDir}}..."`,
  {
    cwd: root,
    stdio: 'inherit',
  }
)
