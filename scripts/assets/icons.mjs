// Rasterises the logo mark into PWA icons (192 and 512 px) padded on the site background colour.
// Run from the repo root: node scripts/assets/icons.mjs
import { readFile, stat } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import sharp from 'sharp'

const here = path.dirname(fileURLToPath(import.meta.url))
const siteDir = path.resolve(here, '../../apps/website_marketing')
const BACKGROUND = '#f0efe9' // --color-white-off, the site background
const INK = '#0f0e12' // --color-black
const markPath = path.join(siteDir, 'public/brand/logo-mark.svg')
const sizes = [192, 512]

// The mark uses currentColor for its outline; pin it to the site ink so the raster is deterministic.
const source = (await readFile(markPath, 'utf8')).replaceAll('currentColor', INK)
const mark = Buffer.from(source)

for (const size of sizes) {
  // Mark sits inside ~78% of the canvas so the icon keeps a safe margin for maskable crops.
  const inner = Math.round(size * 0.78)
  const rendered = await sharp(mark, { density: 1200 }).resize(inner, inner, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer()
  const out = path.join(siteDir, `public/brand/icon-${size}.png`)
  await sharp({
    create: { width: size, height: size, channels: 4, background: BACKGROUND },
  })
    .composite([{ input: rendered, gravity: 'centre' }])
    .png({ compressionLevel: 9 })
    .toFile(out)
  const { size: bytes } = await stat(out)
  console.log(`wrote public/brand/icon-${size}.png ${size}x${size} ${bytes} bytes`)
}
