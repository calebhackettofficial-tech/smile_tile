/**
 * The ONE colour grade for every Smile Tile image: generated (fal) and the client's real job photos.
 * Every asset passes through gradeImage() so the whole site reads as one shoot.
 *
 * Look ("Willamette daylight"): soft overcast north-window light, warm-neutral whites (never blue,
 * never yellow), gently lifted blacks, saturation held back ~12%, a faint sea-glass green in the
 * shadows and a faint warm stone tone in the highlights, fine grain. Matches the site palette:
 * off-white #f0efe9, near-black #0f0e12, stone greys.
 *
 * Usage: node scripts/assets/grade.mjs <in> <out.webp|out.jpg|out.avif> [--width 2400]
 * Change GRADE values only with the owner; regrade every asset after any change.
 */
import sharp from 'sharp'

export const GRADE = {
  /** Channel mix: warm-neutral balance (slight R lift, slight B cut). */
  recomb: [
    [1.03, 0.0, -0.01],
    [0.0, 1.0, 0.0],
    [-0.01, 0.01, 0.96],
  ],
  /** Lift blacks / soften contrast: out = a * in + b (per channel, 0-255). Shadows get a sea-glass lean. */
  linear: { a: [0.92, 0.93, 0.92], b: [12, 15, 14] },
  modulate: { saturation: 0.88, brightness: 1.02 },
  gamma: 1.04,
  /** Grain strength (0-255 noise amplitude), blended softly. */
  grain: 5,
}

/** Grade one image buffer/path; returns a sharp pipeline (resize optional). */
export async function gradeImage(input, { width, format = 'webp', quality = 82 } = {}) {
  let img = sharp(input).rotate() // honour EXIF orientation
  if (width) img = img.resize({ width, withoutEnlargement: true })
  const base = await img
    .recomb(GRADE.recomb)
    .linear(GRADE.linear.a, GRADE.linear.b)
    .modulate(GRADE.modulate)
    .gamma(GRADE.gamma)
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true })
  const { data, info } = base
  // Deterministic fine grain (seeded LCG) so re-runs give identical files.
  let seed = 1234567
  for (let i = 0; i < data.length; i += info.channels) {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff
    const n = ((seed / 0x7fffffff) * 2 - 1) * GRADE.grain
    for (let c = 0; c < 3; c++) data[i + c] = Math.max(0, Math.min(255, data[i + c] + n))
  }
  const out = sharp(data, { raw: info })
  if (format === 'avif') return out.avif({ quality: quality - 22 })
  if (format === 'jpg' || format === 'jpeg') return out.jpeg({ quality, mozjpeg: true })
  return out.webp({ quality })
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split(/[\\/]/).pop())) {
  const [, , inPath, outPath, ...rest] = process.argv
  if (!inPath || !outPath) {
    console.error('usage: node scripts/assets/grade.mjs <in> <out> [--width N]')
    process.exit(1)
  }
  const wIdx = rest.indexOf('--width')
  const width = wIdx >= 0 ? Number(rest[wIdx + 1]) : undefined
  const format = outPath.split('.').pop()
  const pipeline = await gradeImage(inPath, { width, format })
  await pipeline.toFile(outPath)
  console.log('graded', inPath, '->', outPath)
}
