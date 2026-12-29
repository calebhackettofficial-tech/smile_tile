/**
 * Prepares the client's old-site photos that were picked as real Smile Tile tile work.
 * Originals are copied to brand/oldsite-picks/ (read here, never modified). Each pick: honour EXIF
 * rotation, optional straighten, optional crop, then the shared colour grade (grade.mjs). Writes two
 * WebP sizes per pick: work-<nn>-<subject>.webp (2400px wide, or native width if smaller; never
 * upscaled) and work-<nn>-<subject>-1200.webp (1200px wide, or native width if smaller).
 *
 * Usage: node scripts/assets/prepare-oldsite.mjs
 *
 * Crop boxes are in PIXELS of the EXIF-corrected image (after rotation). A null box keeps the whole
 * frame. Crops only remove clutter at the edges; nothing is retouched beyond the shared grade.
 * These are the unlevelled versions: run level-photos.mjs afterwards (owner 2026-12-29).
 */
import { mkdir } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import { gradeImage } from './grade.mjs'

const here = path.dirname(fileURLToPath(import.meta.url))
const repoRoot = path.resolve(here, '..', '..')
const pickDir = path.join(repoRoot, 'brand', 'oldsite-picks')
const outDir = path.join(repoRoot, 'apps', 'website_marketing', 'public', 'images', 'projects')

/** @typedef {{ left: number, top: number, width: number, height: number }} Box */
/** @typedef {{ n: number, subject: string, file: string, box: Box | null, rotateDeg: number }} Pick */

/** @type {Pick[]} */
const PICKS = [
  // Shower with a light-up glass dove panel in a recessed niche, marble-look walls, bench, hex floor.
  // Whole frame. The dove panel is the same design as img_1930 and img_1945; provenance not confirmed.
  { n: 1, subject: 'niche-glass-bench', file: 'img_1951.jpeg', box: null, rotateDeg: 0 },
  // Shower with mosaic accent band, niche and pebble floor. Whole frame.
  { n: 2, subject: 'mosaic-band-pebble-floor', file: 'img_4225.jpeg', box: null, rotateDeg: 0 },
  // Same shower, rain head in frame, mosaic accent band, pebble floor. Whole frame.
  { n: 3, subject: 'mosaic-band-rain-head', file: 'img_4226.jpeg', box: null, rotateDeg: 0 },
  // Tiled recess with a stone mosaic insert (diamond border, white flower lattice). Whole frame.
  { n: 4, subject: 'stone-mosaic-niche', file: 'img_4228.jpeg', box: null, rotateDeg: 0 },
  // Shower with black fixtures, grab bar, niche and hex floor. Whole frame.
  { n: 5, subject: 'black-fixtures-hex-floor', file: 'img_4230.jpeg', box: null, rotateDeg: 0 },
  // Sliding glass door with black frame over a hex floor. Crop removes the towel at the left edge
  // and the cabinet edge at the right.
  {
    n: 6,
    subject: 'glass-door-black-frame',
    file: 'img_4231.jpeg',
    box: { left: 180, top: 0, width: 860, height: 1396 },
    rotateDeg: 0,
  },
  // Bronze-frame sliding door, hex mosaic floor and hex mosaic niche. Whole frame.
  { n: 7, subject: 'bronze-door-hex-niche', file: 'img_4239.jpeg', box: null, rotateDeg: 0 },
  // Hex mosaic niche and grab bar in a marble-look shower. Whole frame.
  { n: 8, subject: 'hex-niche-grab-bar', file: 'img_4240.jpeg', box: null, rotateDeg: 0 },
  // Brass fixtures, bench, marble-look walls, teal ceiling. Whole frame.
  { n: 9, subject: 'brass-fixtures-bench', file: 'img_4242.jpeg', box: null, rotateDeg: 0 },
  // Shower niche and bench in marble-look wall tile. Whole frame.
  { n: 10, subject: 'marble-niche-bench', file: 'img_4243.jpeg', box: null, rotateDeg: 0 },
  // Recessed niche and black hand shower on marble-look walls. Whole frame.
  { n: 11, subject: 'niche-black-shower-head', file: 'img_4249.jpeg', box: null, rotateDeg: 0 },
  // Glass-door shower with travertine-look walls and herringbone ceiling. Whole frame.
  { n: 12, subject: 'travertine-glass-shower', file: 'img_4266.jpeg', box: null, rotateDeg: 0 },
  // Corner glass shower with two corner shelves, marble-look wall tile. Whole frame.
  {
    n: 13,
    subject: 'corner-glass-shelves',
    file: 'img_9950_original-2.jpeg',
    box: null,
    rotateDeg: 0,
  },
  // Kitchen with white subway tile backsplash, dark cabinets, black floor tile. Whole frame.
  { n: 14, subject: 'kitchen-subway-backsplash', file: 'img_6110.jpeg', box: null, rotateDeg: 0 },
  // Shower niche on marble-look walls with a hex mosaic floor. Whole frame.
  { n: 15, subject: 'hex-floor-niche', file: 'img_4247.jpeg', box: null, rotateDeg: 0 },
]

/**
 * Load one pick: honour EXIF, optional straighten, optional crop; returns a lossless PNG buffer.
 * @param {Pick} pick
 */
async function loadPick(pick) {
  const source = path.join(pickDir, pick.file)
  const oriented = await sharp(source).rotate().png().toBuffer()
  const straightened =
    pick.rotateDeg === 0
      ? oriented
      : await sharp(oriented).rotate(pick.rotateDeg, { background: '#ffffff' }).png().toBuffer()
  const meta = await sharp(straightened).metadata()
  if (!meta.width || !meta.height) throw new Error(`no dimensions for ${pick.file}`)
  const box = pick.box ?? { left: 0, top: 0, width: meta.width, height: meta.height }
  if (box.left + box.width > meta.width || box.top + box.height > meta.height) {
    throw new Error(`crop for ${pick.file} exceeds ${meta.width}x${meta.height}`)
  }
  return sharp(straightened).extract(box).png().toBuffer()
}

async function main() {
  await mkdir(outDir, { recursive: true })
  for (const pick of PICKS) {
    const cropped = await loadPick(pick)
    const base = `work-${String(pick.n).padStart(2, '0')}-${pick.subject}`
    await (
      await gradeImage(cropped, { width: 2400, format: 'webp' })
    ).toFile(path.join(outDir, `${base}.webp`))
    await (
      await gradeImage(cropped, { width: 1200, format: 'webp' })
    ).toFile(path.join(outDir, `${base}-1200.webp`))
    console.log(
      'wrote',
      base,
      pick.box ? `(crop ${pick.box.width}x${pick.box.height})` : '(full frame)'
    )
  }
}

await main()
