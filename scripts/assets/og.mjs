// Builds the default Open Graph / Twitter share image for apps/website_marketing.
// Run from the repo root: node scripts/assets/og.mjs
// The photo is the client's real dove niche: stained glass is only shown with real photos (Caleb, 2026-12-29).
// Composition: hero photo (cover crop) + bottom-left darkening gradient + logo + tagline (SVG text overlay).
import { readFile, stat, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import sharp from 'sharp'

const here = path.dirname(fileURLToPath(import.meta.url))
const siteDir = path.resolve(here, '../../apps/website_marketing')
const WIDTH = 1200
const HEIGHT = 630
const MAX_BYTES = 300 * 1024
const TAGLINE = 'Tile showers and bathrooms \u00b7 Lane County, Oregon'
const TEXT_COLOR = '#f0efe9'
const MARGIN = 80
const LOGO_WIDTH = 280
const LOGO_GAP = 36
const FONT_SIZE = 28

const heroPath = path.join(siteDir, 'public/images/stained-glass/dove-light-wide-poster.jpg')
const logoPath = path.join(siteDir, 'public/brand/smile-tile-logo-light.svg')
const outputs = [
  // Served at /og/default.png; lib/seo.ts socialMetadata() points every page at it.
  path.join(siteDir, 'public/og/default.png'),
]

const hero = await sharp(heroPath)
  .resize(WIDTH, HEIGHT, { fit: 'cover', position: 'centre' })
  .toBuffer()

// Darkening gradient: strongest (~35%) at the bottom-left corner, fading to clear toward the top-right.
const shade = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}">
  <defs>
    <linearGradient id="g" gradientUnits="userSpaceOnUse" x1="0" y1="${HEIGHT}" x2="${Math.round(WIDTH * 0.75)}" y2="${Math.round(HEIGHT * 0.15)}">
      <stop offset="0" stop-color="#0f0e12" stop-opacity="0.35"/>
      <stop offset="0.55" stop-color="#0f0e12" stop-opacity="0.12"/>
      <stop offset="1" stop-color="#0f0e12" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#g)"/>
</svg>`)

const logo = await sharp(logoPath, { density: 72 })
  .resize({ width: LOGO_WIDTH })
  .png()
  .toBuffer()
const logoMeta = await sharp(logo).metadata()
const logoHeight = logoMeta.height ?? Math.round((LOGO_WIDTH * 3714) / 7332)

const textBaseline = HEIGHT - MARGIN
const logoTop = textBaseline - FONT_SIZE - LOGO_GAP - logoHeight
const logoLeft = MARGIN

const text = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}">
  <text x="${MARGIN}" y="${textBaseline}" font-family="Inter, Arial, Helvetica, sans-serif" font-weight="400" font-size="${FONT_SIZE}" letter-spacing="0.3" fill="${TEXT_COLOR}">${TAGLINE}</text>
</svg>`)

const composed = sharp(hero).composite([
  { input: shade, top: 0, left: 0 },
  { input: logo, top: logoTop, left: logoLeft },
  { input: text, top: 0, left: 0 },
])

// Lossless PNG first; fall back to a palette PNG only if the file would exceed the size budget.
let buffer = await composed.clone().png({ compressionLevel: 9, adaptiveFiltering: true }).toBuffer()
const paletteSteps = [
  { colours: 256, quality: 90 },
  { colours: 192, quality: 75 },
  { colours: 128, quality: 60 },
]
for (const step of paletteSteps) {
  if (buffer.length <= MAX_BYTES) break
  buffer = await composed.clone().png({ compressionLevel: 9, palette: true, effort: 10, ...step }).toBuffer()
}
if (buffer.length > MAX_BYTES) {
  throw new Error(`OG image is ${buffer.length} bytes, over the ${MAX_BYTES} byte budget`)
}

for (const out of outputs) {
  await writeFile(out, buffer)
  const { size } = await stat(out)
  console.log(`wrote ${path.relative(siteDir, out)} ${WIDTH}x${HEIGHT} ${(size / 1024).toFixed(1)} KB`)
}
