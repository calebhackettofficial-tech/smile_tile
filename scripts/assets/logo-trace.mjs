// Traces the Smile Tile logo from the client artwork (brand/IMG_2278.PNG) into the shapes and gradients the site draws:
//   sm       the black S and M (currentColor on the site)
//   eyes     the two eye arcs (same ink colour, kept apart for the markOnly variant)
//   i, l, e  one shape per letter, each with its own ink-to-aqua linear gradient
//   tee      the T, fading in from clear through white to aqua, and teeRim, the brighter line just inside its edge
// The PNG has real transparency, so nothing here is judged by eye. Shapes are traced with potrace from the alpha
// channel at 2x (7212 x 3594; one unit = half a source pixel). Every gradient is a least-squares plane fitted to the
// artwork's own pixels: green / 252 for I, L and E (black to #00fcff), alpha for the T. The script stops if a fit is off
// by more than 2%, which would mean the artwork is not the linear gradient assumed here.
// Writes brand/logo/smile-tile-{logo,logo-light,mark,mark-light}.svg, the same four into
// apps/website_marketing/public/brand/, and apps/website_marketing/components/site/logo-artwork.ts for Logo.tsx.
// Run from the repo root: node scripts/assets/logo-trace.mjs, then icons.mjs and og.mjs.
import { writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import sharp from 'sharp'
import potraceLib from 'potrace'

const { Potrace } = potraceLib
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const siteDir = path.join(root, 'apps/website_marketing')
const SCALE = 2 // output units per source pixel
const INK = '#000000'
const AQUA = '#00fcff'
const AQUA_GREEN = 252 // the green channel of AQUA
const MAX_FIT_ERROR = 0.02
const MARK_TRANSFORM = 'translate(500 388) scale(0.14) translate(-3570 -346)'

// The T has straight edges and its left end fades to nothing, so it cannot be traced. These corners come from straight
// lines fitted to the half-strength points of each edge: the whole letter, and the centre line of its inner rim, where
// the artwork's outline overlaps the fill and doubles the aqua.
const TEE_PATH = 'M2822 1688L4297 1690L4313 2138L3765 2144L3833 3589L3384 3589L3338 2145L2835 2146z'
const TEE_RIM_PATH = 'M2862 1727L4259 1729L4272 2100L3724 2105L3792 3550L3422 3550L3376 2106L2873 2107z'
const TEE_RIM_WIDTH = 26
// The artwork's T is see-through aqua, seen on white as white running into aqua. Drawn that way it goes murky on photos
// and the black footer, so the letter is drawn as the colour it has on white: it fades in over the first part of the
// gradient and is solid after that. On white the result is identical to the artwork.
const TEE_SOLID_AT = 0.25
const TEE_PALE = '#bffeff' // 25% aqua over white

const { data, info } = await sharp(path.join(root, 'brand/IMG_2278.PNG')).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
const { width: W, height: H } = info
const N = W * H
const green = (i) => data[i * 4 + 1]
const alpha = (i) => data[i * 4 + 3]

// The connected letter (8 neighbours, any visible pixel) that contains the source pixel x, y.
function letterAt(x0, y0) {
  const seed = y0 * W + x0
  if (alpha(seed) < 250) throw new Error(`no solid artwork at ${x0}, ${y0}`)
  const mask = new Uint8Array(N)
  const stack = [seed]
  mask[seed] = 1
  while (stack.length) {
    const i = stack.pop()
    const x = i % W, y = (i - x) / W
    for (let ny = Math.max(0, y - 1); ny <= Math.min(H - 1, y + 1); ny++) {
      for (let nx = Math.max(0, x - 1); nx <= Math.min(W - 1, x + 1); nx++) {
        const j = ny * W + nx
        if (!mask[j] && alpha(j) > 8) { mask[j] = 1; stack.push(j) }
      }
    }
  }
  return mask
}

// Traces the alpha edge of the given letters. The padding keeps shapes that touch the image border closed.
async function trace(masks) {
  const PAD = 8
  const grey = Buffer.alloc(N, 255)
  for (const mask of masks) for (let i = 0; i < N; i++) if (mask[i]) grey[i] = 255 - alpha(i)
  const padded = await sharp(grey, { raw: { width: W, height: H, channels: 1 } })
    .extend({ top: PAD, bottom: PAD, left: PAD, right: PAD, background: '#ffffff' })
    .png()
    .toBuffer()
  const png = await sharp(padded)
    .resize((W + 2 * PAD) * SCALE, (H + 2 * PAD) * SCALE, { kernel: 'cubic' })
    .blur(4)
    .png()
    .toBuffer()
  const p = new Potrace({ turdSize: 50, alphaMax: 1, optCurve: true, optTolerance: 2, threshold: 128, blackOnWhite: true })
  await new Promise((resolve, reject) => p.loadImage(png, (err) => (err ? reject(err) : resolve())))
  const match = /d="([^"]*)"/.exec(p.getPathTag(''))
  if (!match) throw new Error('potrace produced no path')
  return compactPath(match[1], PAD * SCALE)
}

// Potrace emits absolute M, C, L and Z. Points are rounded to integers first, and the relative deltas are taken
// between the rounded points, so rounding never drifts.
function compactPath(d, pad) {
  const tokens = d.match(/[MCLZ]|-?\d+(?:\.\d+)?/g)
  const out = []
  let cx = 0, cy = 0, sx = 0, sy = 0
  let cmd = null
  let i = 0
  while (i < tokens.length) {
    const t = tokens[i]
    if (/^[MCLZ]$/.test(t)) {
      cmd = t
      i++
      if (cmd === 'Z') { out.push('z'); cx = sx; cy = sy }
      continue
    }
    if (cmd === 'M') {
      cx = sx = Math.round(+tokens[i] - pad); cy = sy = Math.round(+tokens[i + 1] - pad)
      out.push(`M${cx} ${cy}`)
      i += 2
      cmd = null
    } else if (cmd === 'C') {
      const v = []
      for (let k = 0; k < 6; k++) v.push(Math.round(+tokens[i + k] - pad))
      const rel = [v[0] - cx, v[1] - cy, v[2] - cx, v[3] - cy, v[4] - cx, v[5] - cy]
      out.push(`c${rel.join(' ').replace(/ -/g, '-')}`)
      cx = v[4]; cy = v[5]
      i += 6
    } else if (cmd === 'L') {
      const x = Math.round(+tokens[i] - pad), y = Math.round(+tokens[i + 1] - pad)
      out.push(`l${(x - cx)} ${(y - cy)}`.replace(/ -/g, '-'))
      cx = x; cy = y
      i += 2
    } else {
      throw new Error(`unexpected token ${t} at ${i}`)
    }
  }
  return out.join('')
}

// Fits value = a x + b y + c over the chosen pixels and returns the matching SVG gradient vector (0 to 1), in output
// units, passing through the middle of those pixels.
function fitGradient(name, use, value) {
  let n = 0, sx = 0, sy = 0, sv = 0
  const points = []
  for (let i = 0; i < N; i++) {
    if (!use(i)) continue
    const x = i % W, y = (i - x) / W, v = value(i)
    points.push([x, y, v])
    n++; sx += x; sy += y; sv += v
  }
  if (n < 5000) throw new Error(`${name}: too few gradient pixels (${n})`)
  const mx = sx / n, my = sy / n, mv = sv / n
  let xx = 0, xy = 0, yy = 0, xv = 0, yv = 0
  for (const [x, y, v] of points) {
    const dx = x - mx, dy = y - my, dv = v - mv
    xx += dx * dx; xy += dx * dy; yy += dy * dy; xv += dx * dv; yv += dy * dv
  }
  const det = xx * yy - xy * xy
  const a = (xv * yy - yv * xy) / det
  const b = (yv * xx - xv * xy) / det
  let worst = 0
  for (const [x, y, v] of points) worst = Math.max(worst, Math.abs(mv + a * (x - mx) + b * (y - my) - v))
  console.log(`${name}: gradient over ${n} px, worst error ${(worst * 100).toFixed(2)}%`)
  if (worst > MAX_FIT_ERROR) throw new Error(`${name}: not a linear gradient`)
  const g = a * a + b * b
  const at = (t) => [Math.round((mx + (a * (t - mv)) / g) * SCALE), Math.round((my + (b * (t - mv)) / g) * SCALE)]
  const [x1, y1] = at(0)
  const [x2, y2] = at(1)
  return { x1, y1, x2, y2 }
}

const letters = { i: letterAt(2170, 1400), l: letterAt(2500, 1650), e: letterAt(3100, 1000) }
const shapes = {
  sm: await trace([letterAt(100, 960), letterAt(1500, 1500)]),
  eyes: await trace([letterAt(930, 60), letterAt(2700, 60)]),
  i: await trace([letters.i]),
  l: await trace([letters.l]),
  e: await trace([letters.e]),
  tee: TEE_PATH,
  teeRim: TEE_RIM_PATH,
}
const inkToAqua = (name) =>
  fitGradient(name, (i) => letters[name][i] && alpha(i) === 255 && green(i) > 12 && green(i) < 240, (i) => green(i) / AQUA_GREEN)
// The plain fill inside the T, clear of its outline: the crossbar and the stem.
const teeFill = (i) => {
  const x = i % W, y = (i - x) / W
  return (x >= 1480 && x < 2100 && y >= 890 && y < 1035) || (x >= 1730 && x < 1850 && y >= 1100 && y < 1740)
}
const gradients = {
  tee: fitGradient('tee', teeFill, (i) => alpha(i) / 255),
  i: inkToAqua('i'),
  l: inkToAqua('l'),
  e: inkToAqua('e'),
}

// --- writers ---
const vector = ({ x1, y1, x2, y2 }) => `gradientUnits="userSpaceOnUse" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"`
const logoSvg = (ink) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-60 -60 7332 3714" role="img" aria-label="Smile Tile">
  <title>Smile Tile</title>
  <defs>
    <linearGradient id="tee" ${vector(gradients.tee)}><stop stop-color="${TEE_PALE}" stop-opacity="0"/><stop offset="${TEE_SOLID_AT}" stop-color="${TEE_PALE}"/><stop offset="1" stop-color="${AQUA}"/></linearGradient>
    <linearGradient id="rim" ${vector(gradients.tee)}><stop stop-color="${AQUA}" stop-opacity="0"/><stop offset="1" stop-color="${AQUA}"/></linearGradient>
${['i', 'l', 'e'].map((k) => `    <linearGradient id="${k}" ${vector(gradients[k])}><stop stop-color="${ink}"/><stop offset="1" stop-color="${AQUA}"/></linearGradient>`).join('\n')}
  </defs>
  <g fill-rule="evenodd">
    <path fill="${ink}" d="${shapes.sm}"/>
    <path fill="${ink}" d="${shapes.eyes}"/>
    <path fill="url(#tee)" d="${shapes.tee}"/>
    <path fill="none" stroke="url(#rim)" stroke-width="${TEE_RIM_WIDTH}" d="${shapes.teeRim}"/>
${['i', 'l', 'e'].map((k) => `    <path fill="url(#${k})" d="${shapes[k]}"/>`).join('\n')}
  </g>
</svg>
`
const markSvg = (ink) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" role="img" aria-label="Smile Tile mark">
  <title>Smile Tile mark</title>
  <g fill="${ink}" fill-rule="evenodd" transform="${MARK_TRANSFORM}">
    <path d="${shapes.eyes}"/>
  </g>
  <path d="M250 560 Q500 720 750 560" fill="none" stroke="${AQUA}" stroke-width="60" stroke-linecap="round"/>
</svg>
`
const outputs = {
  'smile-tile-logo.svg': logoSvg(INK),
  'smile-tile-logo-light.svg': logoSvg('#ffffff'),
  'smile-tile-mark.svg': markSvg(INK),
  'smile-tile-mark-light.svg': markSvg('#ffffff'),
}
for (const [name, svg] of Object.entries(outputs)) {
  await writeFile(path.join(root, 'brand/logo', name), svg)
  await writeFile(path.join(siteDir, 'public/brand', name), svg)
  console.log(`wrote ${name} ${Buffer.byteLength(svg)} bytes`)
}

const entries = (o, f) => Object.entries(o).map(([k, v]) => `  ${k}: ${f(v)},`).join('\n')
await writeFile(
  path.join(siteDir, 'components/site/logo-artwork.ts'),
  `// Generated by scripts/assets/logo-trace.mjs from the client artwork (brand/IMG_2278.PNG). Do not edit by hand.

export const LOGO_AQUA = '${AQUA}'
export const LOGO_TEE_PALE = '${TEE_PALE}'
export const LOGO_TEE_SOLID_AT = ${TEE_SOLID_AT}
export const LOGO_TEE_RIM_WIDTH = ${TEE_RIM_WIDTH}

export const LOGO_SHAPES = {
${entries(shapes, (d) => `'${d}'`)}
}

/** Gradient vectors in viewBox units: clear to aqua for the T, ink to aqua for I, L and E. */
export const LOGO_GRADIENTS = {
${entries(gradients, (g) => `{ x1: ${g.x1}, y1: ${g.y1}, x2: ${g.x2}, y2: ${g.y2} }`)}
}
`,
)
console.log('wrote components/site/logo-artwork.ts')
