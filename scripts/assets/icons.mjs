// Rasterises the logo mark into the app icons: PWA icons (192 and 512 px, padded on the site background
// colour), the Apple touch icon (180 px) and the favicon source (app/icon.svg).
// Run from the repo root: node scripts/assets/icons.mjs
import { copyFile, readFile, stat } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import sharp from 'sharp'

const here = path.dirname(fileURLToPath(import.meta.url))
const siteDir = path.resolve(here, '../../apps/website_marketing')
const BACKGROUND = '#f0efe9' // --color-white-off, the site background
const markPath = path.join(siteDir, 'public/brand/smile-tile-mark.svg')
// [output path under apps/website_marketing, size in px]
const outputs = [
  ['public/brand/icon-192.png', 192],
  ['public/brand/icon-512.png', 512],
  ['app/apple-icon.png', 180],
]

// The mark is drawn with explicit colours (dark eyes, aqua smile), so it needs no colour substitution.
const mark = await readFile(markPath)

for (const [rel, size] of outputs) {
  // Mark sits inside ~78% of the canvas so the icon keeps a safe margin for maskable crops.
  const inner = Math.round(size * 0.78)
  const rendered = await sharp(mark).resize(inner, inner, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer()
  const out = path.join(siteDir, rel)
  await sharp({
    create: { width: size, height: size, channels: 4, background: BACKGROUND },
  })
    .composite([{ input: rendered, gravity: 'centre' }])
    .png({ compressionLevel: 9 })
    .toFile(out)
  const { size: bytes } = await stat(out)
  console.log(`wrote ${rel} ${size}x${size} ${bytes} bytes`)
}

// Favicon: the dark mark on a transparent background.
await copyFile(markPath, path.join(siteDir, 'app/icon.svg'))
console.log('wrote app/icon.svg (copy of public/brand/smile-tile-mark.svg)')
