// Traces the Smile Tile logo from the client artwork (brand/IMG_2278.PNG) into the four layers the site draws:
//   ink   the black SM and the dark left edges of ILE (currentColor on the site)
//   eyes  the two eye arcs (same ink colour, kept apart for the markOnly variant)
//   T     the pale T silhouette, drawn with a 70-unit aqua outline
//   aqua  the aqua I, L and E
// The artwork is read at 2x (7212 x 3594; one unit = one 2x pixel). Each layer is smoothed with a small blur and a
// re-threshold so pixel jaggies disappear, traced with potrace (turdSize 50, alphaMax 1, optTolerance 0.8), and
// written as integer relative path data. The T is found as one connected pale region (the white gaps separate it
// from the ILE), and its path is eroded by half the outline so the 70-unit stroke lands on the artwork edge.
// Writes brand/logo/smile-tile-{logo,logo-light,mark,mark-light}.svg, the same four into
// apps/website_marketing/public/brand/, and the path constants in apps/website_marketing/components/site/Logo.tsx.
// Run from the repo root: node scripts/assets/logo-trace.mjs
import { readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import sharp from 'sharp'
import potraceLib from 'potrace'

const { Potrace } = potraceLib
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const SOURCE = path.join(root, 'brand/IMG_2278.PNG')
// Working density: pixels of the work bitmap per source pixel. The output is always in 2x units (the viewBox frame),
// so each work pixel is FACTOR units. 1 keeps the trace at source resolution; 2 is the full 2x bitmap.
const DENSITY = Number(process.env.LOGO_DENSITY ?? 1)
const FACTOR = 2 / DENSITY
const W = Math.round(3606 * DENSITY) // the 3606 x 1797 source
const H = Math.round(1797 * DENSITY)
const N = W * H
const EYE_CUTOFF_Y = 440 * DENSITY // ink above this source row is an eye arc; SM and ILE start below ~475
const OUTLINE_HALF = 35 / FACTOR // half of the 70-unit T outline stroke, in work pixels
const BLUR_SIGMA = Number(process.env.LOGO_BLUR ?? 2.5)
const OPT_TOLERANCE = Number(process.env.LOGO_TOL ?? 1.0)
const ALPHA_MAX = Number(process.env.LOGO_ALPHA ?? 1.0)
const T_SEED = Math.round(1200 * DENSITY) * W + Math.round(1700 * DENSITY) // source (1700, 1200): inside the T stem
const INK = '#0f0e12'
const AQUA = '#12c6cf'
const TEE = '#9ff2f5'
const MARK_TRANSFORM = 'translate(500 388) scale(0.14) translate(-3570 -346)'
const MARK_SMILE = '<path d="M250 560 Q500 720 750 560" fill="none" stroke="#12c6cf" stroke-width="60" stroke-linecap="round"/>'

const { data } = await sharp(SOURCE)
  .flatten({ background: '#ffffff' })
  .resize(W, H, { kernel: 'lanczos3' })
  .raw()
  .toBuffer({ resolveWithObject: true })

// --- colour masks (1 = in the layer) ---
const ink = new Uint8Array(N)
const cyan = new Uint8Array(N)
const palish = new Uint8Array(N) // T candidate: pale fill (with its white fade) or the cyan outline
for (let i = 0; i < N; i++) {
  const o = i * 3
  const r = data[o], g = data[o + 1], b = data[o + 2]
  if (Math.max(r, g, b) < 110) ink[i] = 1
  else if (r < 128 && g >= 110 && b >= 110) cyan[i] = 1
  if ((g >= 235 && b >= 235 && r < 250) || (r < 60 && g > 200 && b > 200)) palish[i] = 1
}

// Flood fill over 8-connected pixels of mask, starting at seed.
function connected(mask, seed) {
  const out = new Uint8Array(N)
  const stack = [seed]
  out[seed] = 1
  while (stack.length) {
    const i = stack.pop()
    const x = i % W, y = (i - x) / W
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        const nx = x + dx, ny = y + dy
        if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue
        const j = ny * W + nx
        if (mask[j] && !out[j]) { out[j] = 1; stack.push(j) }
      }
    }
  }
  return out
}

if (!palish[T_SEED]) throw new Error('T seed is not on the pale fill')
const tRegion = connected(palish, T_SEED)

// Silhouette = the region plus any holes: whatever the border cannot reach without crossing the region.
const silhouette = new Uint8Array(N)
{
  const reach = new Uint8Array(N)
  const stack = []
  const push = (j) => { if (!tRegion[j] && !reach[j]) { reach[j] = 1; stack.push(j) } }
  for (let x = 0; x < W; x++) { push(x); push((H - 1) * W + x) }
  for (let y = 0; y < H; y++) { push(y * W); push(y * W + W - 1) }
  while (stack.length) {
    const i = stack.pop()
    const x = i % W
    if (x > 0) push(i - 1)
    if (x < W - 1) push(i + 1)
    if (i >= W) push(i - W)
    if (i < N - W) push(i + W)
  }
  for (let i = 0; i < N; i++) silhouette[i] = reach[i] ? 0 : 1
}

// Erode the silhouette by half the outline: chamfer distance (1, sqrt 2) to the outside, then threshold.
const dist = new Float32Array(N)
for (let i = 0; i < N; i++) dist[i] = silhouette[i] ? 1e9 : 0
const at = (x, y) => (x < 0 || y < 0 || x >= W || y >= H ? 0 : dist[y * W + x])
for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    const i = y * W + x
    if (!silhouette[i]) continue
    dist[i] = Math.min(dist[i], at(x - 1, y) + 1, at(x, y - 1) + 1, at(x - 1, y - 1) + Math.SQRT2, at(x + 1, y - 1) + Math.SQRT2)
  }
}
for (let y = H - 1; y >= 0; y--) {
  for (let x = W - 1; x >= 0; x--) {
    const i = y * W + x
    if (!silhouette[i]) continue
    dist[i] = Math.min(dist[i], at(x + 1, y) + 1, at(x, y + 1) + 1, at(x + 1, y + 1) + Math.SQRT2, at(x - 1, y + 1) + Math.SQRT2)
  }
}

// --- layers ---
const eyes = new Uint8Array(N)
const inkBody = new Uint8Array(N)
const aqua = new Uint8Array(N)
const tPath = new Uint8Array(N)
for (let i = 0; i < N; i++) {
  if (ink[i]) {
    if (Math.floor(i / W) < EYE_CUTOFF_Y) eyes[i] = 1
    else inkBody[i] = 1
  }
  if (cyan[i] && !silhouette[i]) aqua[i] = 1
  if (dist[i] >= OUTLINE_HALF) tPath[i] = 1
}

// Blur the mask, re-threshold it, and trace the result.
async function traceMask(mask) {
  const raw = Buffer.alloc(N)
  for (let i = 0; i < N; i++) raw[i] = mask[i] ? 0 : 255
  const png = await sharp(raw, { raw: { width: W, height: H, channels: 1 } })
    .blur(BLUR_SIGMA)
    .threshold(128)
    .png()
    .toBuffer()
  const p = new Potrace({ turdSize: 50, alphaMax: ALPHA_MAX, optCurve: true, optTolerance: OPT_TOLERANCE, threshold: 128, blackOnWhite: true })
  await new Promise((resolve, reject) => p.loadImage(png, (err) => (err ? reject(err) : resolve())))
  const match = /d="([^"]*)"/.exec(p.getPathTag(''))
  if (!match) throw new Error('potrace produced no path')
  return compactPath(match[1])
}

// Potrace emits absolute M, C, L and Z. Points are rounded to integers first, and the relative deltas are taken
// between the rounded points, so rounding never drifts.
function compactPath(d) {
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
      cx = sx = Math.round(+tokens[i] * FACTOR); cy = sy = Math.round(+tokens[i + 1] * FACTOR)
      out.push(`M${cx} ${cy}`)
      i += 2
      cmd = null
    } else if (cmd === 'C') {
      const v = []
      for (let k = 0; k < 6; k++) v.push(Math.round(+tokens[i + k] * FACTOR))
      const rel = [v[0] - cx, v[1] - cy, v[2] - cx, v[3] - cy, v[4] - cx, v[5] - cy]
      out.push(`c${rel.join(' ').replace(/ -/g, '-')}`)
      cx = v[4]; cy = v[5]
      i += 6
    } else if (cmd === 'L') {
      const x = Math.round(+tokens[i] * FACTOR), y = Math.round(+tokens[i + 1] * FACTOR)
      out.push(`l${(x - cx)} ${(y - cy)}`.replace(/ -/g, '-'))
      cx = x; cy = y
      i += 2
    } else {
      throw new Error(`unexpected token ${t} at ${i}`)
    }
  }
  return out.join('')
}

const ids = {
  ink: await traceMask(inkBody),
  eyes: await traceMask(eyes),
  tee: await traceMask(tPath),
  aqua: await traceMask(aqua),
}
for (const [name, value] of Object.entries(ids)) console.log(`${name}: ${value.length} chars`)

// --- writers ---
const logoSvg = (inkColour) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-60 -60 7332 3714" role="img" aria-label="Smile Tile">
  <title>Smile Tile</title>
  <g fill-rule="evenodd">
    <path fill="${inkColour}" d="${ids.ink}"/>
    <path fill="${inkColour}" d="${ids.eyes}"/>
    <path fill="${TEE}" stroke="${AQUA}" stroke-width="70" stroke-linejoin="round" d="${ids.tee}"/>
    <path fill="${AQUA}" d="${ids.aqua}"/>
  </g>
</svg>
`
const markSvg = (inkColour) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" role="img" aria-label="Smile Tile mark">
  <title>Smile Tile mark</title>
  <g fill="${inkColour}" fill-rule="evenodd" transform="${MARK_TRANSFORM}">
    <path d="${ids.eyes}"/>
  </g>
  ${MARK_SMILE}
</svg>
`
const outputs = {
  'smile-tile-logo.svg': logoSvg(INK),
  'smile-tile-logo-light.svg': logoSvg('#ffffff'),
  'smile-tile-mark.svg': markSvg(INK),
  'smile-tile-mark-light.svg': markSvg('#ffffff'),
}
const siteDir = path.join(root, 'apps/website_marketing')
for (const [name, svg] of Object.entries(outputs)) {
  await writeFile(path.join(root, 'brand/logo', name), svg)
  await writeFile(path.join(siteDir, 'public/brand', name), svg)
  console.log(`wrote ${name} ${Buffer.byteLength(svg)} bytes`)
}

// Path constants in Logo.tsx
const logoTsx = path.join(siteDir, 'components/site/Logo.tsx')
let source = await readFile(logoTsx, 'utf8')
for (const [name, key] of [['ink', 'INK_D'], ['eyes', 'EYES_D'], ['tee', 'TEE_D'], ['aqua', 'AQUA_D']]) {
  const re = new RegExp(`const ${key} =\\n  "[^"]*"`)
  if (!re.test(source)) throw new Error(`constant ${key} not found in Logo.tsx`)
  source = source.replace(re, () => `const ${key} =\n  "${ids[name]}"`)
}
await writeFile(logoTsx, source)
console.log('updated Logo.tsx path constants')
