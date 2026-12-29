/**
 * Prepares the real job photos for the site: honour EXIF rotation, optional small straighten,
 * crop out distracting edges, then the shared colour grade (grade.mjs). Writes two WebP sizes per
 * photo: <project>-<n>.webp (2400px wide, or native width if smaller; never upscaled) and
 * <project>-<n>-1200.webp (1200px wide).
 *
 * Usage: node scripts/assets/prepare-projects.mjs
 *
 * Crop boxes are in PIXELS of the EXIF-corrected image (after rotation), so they are stable
 * across re-runs. Originals are read only; duplicates "(1)"/"(2)" are byte copies and are not used.
 * These are the unlevelled versions: run level-photos.mjs afterwards (owner 2026-12-29).
 */
import { mkdir } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import { gradeImage } from './grade.mjs'

const here = path.dirname(fileURLToPath(import.meta.url))
const repoRoot = path.resolve(here, '..', '..')
const brandDir = path.join(repoRoot, 'brand')
const outDir = path.join(repoRoot, 'apps', 'website_marketing', 'public', 'images', 'projects')

/** @typedef {{ left: number, top: number, width: number, height: number }} Box */
/** @typedef {{ n: number, file: string, box: Box, rotateDeg?: number }} Shot */

/** @type {Record<string, { folder: string, shots: Shot[] }>} */
const PROJECTS = {
  'oakridge-onyx-shower': {
    folder: 'Oakridge Bathroom Remodel',
    shots: [
      // Portrait, shower with window, curb and hex floor. Crop removes the door jamb on the
      // left and right edges and the unfinished toilet flange at the bottom right (display y > 1745).
      { n: 1, file: 'IMG_7050.JPG', box: { left: 403, top: 0, width: 2419, height: 3518 } },
      // Landscape, shower from the doorway with the wide curb. Crop removes the flange at the
      // right end of the curb (x > 1625 in display space) and the sliver of window at the top edge.
      { n: 2, file: 'IMG_7054.JPG', box: { left: 0, top: 150, width: 3276, height: 2874 } },
      // Portrait, shower with window. Crop trims the wall edge at the right (x > 1480 display).
      { n: 3, file: 'IMG_7056.JPG', box: { left: 0, top: 0, width: 2984, height: 4032 } },
    ],
  },
  'black-marble-bath': {
    folder: 'Stan Bathroom Remodel',
    shots: [
      // Doorway view: vanity, vessel sinks, toilet, wood slat wainscot. Crop removes the door frame at left.
      { n: 1, file: 'IMG_7066.jpg', box: { left: 120, top: 0, width: 680, height: 1498 } },
      // Vanity with vessel sinks and wood slat wainscot. Crop removes the counter edge at right.
      { n: 2, file: 'IMG_7067.jpg', box: { left: 0, top: 0, width: 1065, height: 1482 } },
      // Glass-door shower with pebble floor. Crop removes the toilet at bottom left and the counter at right.
      { n: 3, file: 'IMG_7068.jpg', box: { left: 120, top: 0, width: 795, height: 1489 } },
    ],
  },
}

/** Load the file, honour EXIF, optionally straighten, crop; returns a lossless PNG buffer. */
async function cropShot(source, { box, rotateDeg = 0 }) {
  const oriented = await sharp(source).rotate().png().toBuffer()
  const straightened =
    rotateDeg === 0
      ? oriented
      : await sharp(oriented).rotate(rotateDeg, { background: '#ffffff' }).png().toBuffer()
  return sharp(straightened).extract(box).png().toBuffer()
}

async function main() {
  await mkdir(outDir, { recursive: true })
  for (const [project, { folder, shots }] of Object.entries(PROJECTS)) {
    for (const shot of shots) {
      const source = path.join(brandDir, folder, shot.file)
      const cropped = await cropShot(source, shot)
      const base = `${project}-${shot.n}`
      await (
        await gradeImage(cropped, { width: 2400, format: 'webp' })
      ).toFile(path.join(outDir, `${base}.webp`))
      await (
        await gradeImage(cropped, { width: 1200, format: 'webp' })
      ).toFile(path.join(outDir, `${base}-1200.webp`))
      console.log('wrote', base, `(${shot.box.width}x${shot.box.height} crop)`)
    }
  }
}

await main()
