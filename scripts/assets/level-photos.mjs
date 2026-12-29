/**
 * Levels the client's own phone photos (Caleb 2026-12-29: "Level all photos they took if possible"), then grades them.
 *
 * Each entry in level-photos.json is one output: the original (`src`), the output size in pixels, and `toSource`, a
 * 3x3 matrix (row by row) that maps an output pixel to the original. The matrices turn the camera so that walls,
 * tile joints and door frames stand upright, measured from the lines in each photo; nothing is stretched to fit
 * and nothing is retouched. The crop keeps only real pixels.
 *
 * Writes public/images/<out>.webp (2400px or native width) and <out>-1200.webp. This is the last word on these files:
 * prepare-oldsite.mjs and prepare-projects.mjs write the unlevelled versions, so run this after them.
 * The white-oak photos were shot level and are not in the list.
 *
 * Usage: node scripts/assets/level-photos.mjs [name-filter]
 */
import { mkdir, readFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import { gradeImage } from './grade.mjs'

const here = path.dirname(fileURLToPath(import.meta.url))
const repoRoot = path.resolve(here, '..', '..')
const outDir = path.join(repoRoot, 'apps', 'website_marketing', 'public', 'images')

/** Catmull-Rom weights for the four pixels around a position. */
const cubic = (t) => [
  ((-t + 2) * t - 1) * t * 0.5,
  ((3 * t - 5) * t * t + 2) * 0.5,
  ((-3 * t + 4) * t + 1) * t * 0.5,
  (t - 1) * t * t * 0.5,
]

/** The levelled photo as a lossless PNG buffer. */
async function level({ src, width, height, toSource: m }) {
  const { data, info } = await sharp(path.join(repoRoot, src))
    .rotate()
    .removeAlpha()
    .toColourspace('srgb')
    .raw()
    .toBuffer({ resolveWithObject: true })
  const { width: w, height: h, channels: c } = info
  const out = Buffer.alloc(width * height * 3)
  for (let y = 0, o = 0; y < height; y++) {
    for (let x = 0; x < width; x++, o += 3) {
      const d = m[6] * x + m[7] * y + m[8]
      const sx = (m[0] * x + m[1] * y + m[2]) / d
      const sy = (m[3] * x + m[4] * y + m[5]) / d
      const x0 = Math.floor(sx)
      const y0 = Math.floor(sy)
      const wx = cubic(sx - x0)
      const wy = cubic(sy - y0)
      let r = 0
      let g = 0
      let b = 0
      for (let j = 0; j < 4; j++) {
        const row = Math.min(h - 1, Math.max(0, y0 + j - 1)) * w
        for (let i = 0; i < 4; i++) {
          const p = (row + Math.min(w - 1, Math.max(0, x0 + i - 1))) * c
          const k = wx[i] * wy[j]
          r += data[p] * k
          g += data[p + 1] * k
          b += data[p + 2] * k
        }
      }
      out[o] = Math.min(255, Math.max(0, Math.round(r)))
      out[o + 1] = Math.min(255, Math.max(0, Math.round(g)))
      out[o + 2] = Math.min(255, Math.max(0, Math.round(b)))
    }
  }
  return sharp(out, { raw: { width, height, channels: 3 } }).png().toBuffer()
}

/**
 * Phone version of the dove: the levelled panel up close, upright. The photo is not tall enough for a phone screen,
 * so only its dark background is continued above and below, which also covers the blue spacer clips and the shelf at
 * the photo's edges. The glass itself is untouched.
 */
async function dovePanelTall(panel) {
  const box = { left: 0, top: 0, width: 2420, height: 3150 }
  const mask = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${box.width}" height="${box.height}">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-opacity="0"/><stop offset="0.07" stop-opacity="1"/>
        <stop offset="0.935" stop-opacity="1"/><stop offset="1" stop-opacity="0"/>
      </linearGradient>
      <filter id="b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="40"/></filter>
      <mask id="clip"><rect width="100%" height="100%" fill="#fff"/>
        <rect x="1000" y="-200" width="300" height="450" fill="#000" filter="url(#b)"/></mask>
    </defs>
    <rect width="100%" height="100%" fill="url(#g)" mask="url(#clip)"/></svg>`)
  const photo = await sharp(await sharp(panel).extract(box).png().toBuffer())
    .ensureAlpha()
    .composite([{ input: mask, blend: 'dest-in' }])
    .png()
    .toBuffer()
  return sharp({
    create: { width: box.width, height: 5100, channels: 3, background: { r: 54, g: 46, b: 38 } },
  })
    .composite([{ input: photo, left: 0, top: 860 }])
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

const photos = JSON.parse(await readFile(path.join(here, 'level-photos.json'), 'utf8'))
const filter = process.argv[2] ?? ''
await mkdir(path.join(outDir, 'guides'), { recursive: true })
for (const photo of photos.filter((p) => p.out.includes(filter))) {
  const image = await level(photo)
  if (photo.out === 'dove-panel') {
    await write('guides/dove-panel-tall', await dovePanelTall(image), [['', 1400]])
  } else {
    await write(photo.out, image, [
      ['', 2400],
      ['-1200', 1200],
    ])
  }
}
