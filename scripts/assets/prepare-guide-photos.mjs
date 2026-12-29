/**
 * Real Smile Tile job photos for the guide covers and the stained glass page (client texts, 2026-12-29).
 * Same rules as prepare-oldsite.mjs: originals in brand/oldsite-picks/ are never modified; each is
 * EXIF-rotated, cropped and graded (grade.mjs), never upscaled. Writes public/images/guides/<name>.webp
 * and <name>-1200.webp.
 *
 * Usage: node scripts/assets/prepare-guide-photos.mjs
 * Boxes are in pixels of the EXIF-corrected image. To swap a photo: put the new original in
 * brand/oldsite-picks/, give it a new `name` here (a new name avoids stale image caches), rerun, and
 * point content/pages/article-images.ts at it.
 */
import { mkdir } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import { gradeImage } from './grade.mjs'

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const pickDir = path.join(repoRoot, 'brand', 'oldsite-picks')
const outDir = path.join(repoRoot, 'apps', 'website_marketing', 'public', 'images', 'guides')

/** [name, original, { left, top, width, height }] */
const PHOTOS = [
  // The lit dove in its finished shower niche, for wide screens.
  ['dove-niche-wide', 'img_1952.jpeg', { left: 200, top: 350, width: 2700, height: 1519 }],
  // The same shower, closer and squarer, for the guide cover.
  ['dove-shower-niche', 'img_1951.jpeg', { left: 340, top: 830, width: 2200, height: 1650 }],
  ['open-wall-plumbing', '06369176-1fa2-434d-a8ab-8e51dfa105b2.jpeg', { left: 0, top: 760, width: 1320, height: 990 }],
  ['tile-setting-corner', 'img_9945.jpeg', { left: 0, top: 660, width: 3024, height: 2268 }],
  ['red-membrane-shower', 'img_6607.jpeg', { left: 0, top: 1200, width: 3024, height: 2268 }],
  ['corner-glass-shower', 'img_9950_original-2.jpeg', { left: 0, top: 800, width: 3024, height: 2268 }],
  ['stone-shower-bench', 'img_4267.jpeg', { left: 0, top: 557, width: 1125, height: 844 }],
  ['niche-accent-band', 'img_4225.jpeg', { left: 0, top: 260, width: 1125, height: 844 }],
  ['dark-grout-subway', 'img_4265.jpeg', { left: 0, top: 230, width: 1125, height: 844 }],
]

/**
 * Phone version of the dove: the panel up close (img_1945), upright. The photo is not tall enough for a phone
 * screen, so only its dark background is continued above and below, which also covers the blue spacer clips and
 * the shelf at the photo's edges. The glass itself is untouched.
 */
async function dovePanelTall() {
  const box = { left: 90, top: 0, width: 2470, height: 3420 }
  const height = 5200
  const offset = 640
  const wall = { r: 54, g: 46, b: 38 }
  const oriented = await sharp(path.join(pickDir, 'img_1945.jpeg')).rotate().png().toBuffer()
  const mask = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${box.width}" height="${box.height}">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0.07" stop-opacity="0"/><stop offset="0.12" stop-opacity="1"/>
        <stop offset="0.93" stop-opacity="1"/><stop offset="0.975" stop-opacity="0"/>
      </linearGradient>
      <filter id="b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="45"/></filter>
      <mask id="clip"><rect width="100%" height="100%" fill="#fff"/>
        <rect x="1000" y="-200" width="480" height="730" rx="80" fill="#000" filter="url(#b)"/>
        <rect x="2330" y="2900" width="300" height="600" fill="#000" filter="url(#b)"/>
        <rect x="-200" y="3080" width="260" height="400" fill="#000" filter="url(#b)"/></mask>
    </defs>
    <rect width="100%" height="100%" fill="url(#g)" mask="url(#clip)"/></svg>`)
  const photo = await sharp(await sharp(oriented).extract(box).png().toBuffer())
    .ensureAlpha()
    .composite([{ input: mask, blend: 'dest-in' }])
    .png()
    .toBuffer()
  return sharp({ create: { width: box.width, height, channels: 3, background: wall } })
    .composite([{ input: photo, left: 0, top: offset }])
    .removeAlpha()
    .png()
    .toBuffer()
}

async function write(name, image, widths) {
  for (const [suffix, width] of widths) {
    const graded = await gradeImage(image, { width, format: 'webp' })
    await graded.toFile(path.join(outDir, `${name}${suffix}.webp`))
  }
  console.log('wrote', name)
}

const WIDTHS = [['', 2400], ['-1200', 1200]]
await mkdir(outDir, { recursive: true })
for (const [name, file, box] of PHOTOS) {
  const oriented = await sharp(path.join(pickDir, file)).rotate().png().toBuffer()
  const cropped = await sharp(oriented).extract(box).png().toBuffer()
  await write(name, cropped, WIDTHS)
}
await write('dove-panel-tall', await dovePanelTall(), [['', 1400]])
