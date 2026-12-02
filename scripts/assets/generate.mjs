/**
 * Smile Tile image pipeline: fal.ai generation -> raw download -> the shared grade -> WebP.
 *
 * Usage:
 *   node scripts/assets/generate.mjs <jobs.json> [--dry-run] [--force]
 *
 * Job file: JSON array of
 *   { id, model: 'seedream' | 'gpt', prompt, aspect: 'W:H', width, out, quality?, seed? }
 *   - id:      unique slug, used for the raw file name and ledger key
 *   - prompt:  subject prompt; scripts/assets/house-style.txt is appended to every prompt
 *   - aspect:  e.g. "3:2"; height is derived and rounded to a multiple of 16
 *   - width:   raw render width in px (height follows aspect)
 *   - out:     path under apps/website_marketing/public/images without extension
 *              (writes <out>.webp at 2400px longest edge and <out>-1200.webp at 1200px)
 *   - quality: GPT only, 'low' | 'medium' | 'high' (default 'medium')
 *   - seed:    Seedream only (random when omitted; always recorded in the ledger)
 *
 * The FAL key is read from process.env.FAL_KEY, else from my_brain/integrations/.env.
 * It is never printed or written to disk.
 *
 * Every output is appended to scripts/assets/ledger.jsonl (provenance). Ids already in the
 * ledger are skipped unless --force. --dry-run prints the plan and cost, with no calls and no writes.
 */
import { readFile, writeFile, appendFile, mkdir } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { dirname, resolve, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { randomInt } from 'node:crypto'
import sharp from 'sharp'
import { gradeImage } from './grade.mjs'

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url))
const REPO_ROOT = resolve(SCRIPT_DIR, '..', '..')
const RAW_DIR = join(SCRIPT_DIR, 'raw')
const LEDGER = join(SCRIPT_DIR, 'ledger.jsonl')
const HOUSE_STYLE = join(SCRIPT_DIR, 'house-style.txt')
const IMAGES_DIR = join(REPO_ROOT, 'apps', 'website_marketing', 'public', 'images')
const ENV_FILE = 'C:/Users/nmadd/Desktop/vs_code/my_brain/integrations/.env'
const FULL_PX = 2400
const SMALL_PX = 1200

/** Model table: fal endpoint + published price. Seedream price is per image (fal model page). */
const MODELS = {
  seedream: {
    endpoint: 'fal-ai/bytedance/seedream/v5/lite/text-to-image',
    label: 'Seedream v5 Lite (text-to-image)',
    usdPerImage: 0.035,
    costBasis: 'fal model page: $0.035 per image (flat)',
  },
  gpt: {
    endpoint: 'openai/gpt-image-2',
    label: 'GPT Image 2 (text-to-image)',
    usdPerImage: null, // token-priced; see gptCostEstimate()
    costBasis: 'fal model page cost table (GPT Image 2, medium quality), nearest pixel count',
  },
}

/**
 * GPT Image 2 published canonical costs (fal model page), keyed by quality and pixel count.
 * Anything not listed is estimated from the nearest published size.
 */
const GPT_TABLE = {
  low: [
    [786432, 0.005], // 1024x768
    [1048576, 0.006], // 1024x1024
    [1572864, 0.005], // 1024x1536
  ],
  medium: [
    [786432, 0.037], // 1024x768
    [1048576, 0.053], // 1024x1024
    [1572864, 0.042], // 1024x1536
  ],
  high: [
    [786432, 0.145],
    [1048576, 0.211],
    [1572864, 0.165],
  ],
}

function gptCostEstimate(width, height, quality) {
  const rows = GPT_TABLE[quality]
  const px = width * height
  let best = rows[0]
  for (const row of rows) if (Math.abs(row[0] - px) < Math.abs(best[0] - px)) best = row
  // Scale linearly from the nearest published size when the size is not in the table.
  return { usd: best[1] * (px / best[0]), exact: best[0] === px }
}

function dimensionsFor(width, aspect) {
  const m = /^(\d+(?:\.\d+)?):(\d+(?:\.\d+)?)$/.exec(String(aspect))
  if (!m) throw new Error(`bad aspect "${aspect}" (want W:H)`)
  const ratio = Number(m[2]) / Number(m[1])
  const w = Math.round(width / 16) * 16
  const h = Math.round((width * ratio) / 16) * 16
  return { width: w, height: h }
}

function validateJobs(jobs) {
  if (!Array.isArray(jobs) || jobs.length === 0)
    throw new Error('job file must be a non-empty array')
  const seen = new Set()
  for (const j of jobs) {
    if (!j || typeof j !== 'object') throw new Error('job is not an object')
    if (!/^[a-z0-9][a-z0-9_-]*$/.test(j.id ?? '')) throw new Error(`bad id "${j.id}"`)
    if (seen.has(j.id)) throw new Error(`duplicate id "${j.id}"`)
    seen.add(j.id)
    if (!MODELS[j.model]) throw new Error(`${j.id}: model must be seedream or gpt`)
    if (typeof j.prompt !== 'string' || j.prompt.trim().length < 10)
      throw new Error(`${j.id}: prompt missing`)
    if (!Number.isInteger(j.width) || j.width < 512 || j.width > 4096)
      throw new Error(`${j.id}: width out of range`)
    if (
      typeof j.out !== 'string' ||
      j.out.includes('..') ||
      j.out.startsWith('/') ||
      /\.\w+$/.test(j.out)
    ) {
      throw new Error(`${j.id}: out must be a relative path without extension`)
    }
    if (j.quality !== undefined && !['low', 'medium', 'high'].includes(j.quality)) {
      throw new Error(`${j.id}: quality must be low|medium|high`)
    }
  }
}

async function readLedger() {
  if (!existsSync(LEDGER)) return []
  const text = await readFile(LEDGER, 'utf8')
  return text
    .split('\n')
    .filter((l) => l.trim())
    .map((l) => JSON.parse(l))
}

/** Build the exact request body for one job (this object is what gets sent and logged). */
function buildRequest(job, houseStyle) {
  const model = MODELS[job.model]
  const { width, height } = dimensionsFor(job.width, job.aspect)
  const prompt = [job.prompt.trim(), houseStyle].filter(Boolean).join(' ')
  if (job.model === 'seedream') {
    const seed = Number.isInteger(job.seed) ? job.seed : randomInt(1, 2147483647)
    return {
      endpoint: model.endpoint,
      body: {
        prompt,
        image_size: { width, height },
        num_images: 1,
        enable_safety_checker: true,
        seed,
      },
      seed,
      size: { width, height },
      cost: { usd: model.usdPerImage, basis: model.costBasis },
    }
  }
  const quality = job.quality ?? 'medium'
  const cost = gptCostEstimate(width, height, quality)
  return {
    endpoint: model.endpoint,
    body: {
      prompt,
      image_size: { width, height },
      quality,
      num_images: 1,
      output_format: 'png',
      background: 'opaque',
      enable_safety_checker: true,
    },
    seed: null, // GPT Image 2 has no seed parameter on fal
    size: { width, height },
    cost: {
      usd: Number(cost.usd.toFixed(4)),
      basis: `${model.costBasis}${cost.exact ? '' : ' (scaled from nearest size)'}`,
    },
  }
}

function loadFalKey() {
  if (process.env.FAL_KEY) return process.env.FAL_KEY.trim()
  return null
}

async function resolveFalKey() {
  const fromEnv = loadFalKey()
  if (fromEnv) return fromEnv
  const text = await readFile(ENV_FILE, 'utf8')
  const m = text.match(/^FAL_KEY\s*=\s*"?([^"\r\n]+)"?/m)
  if (!m) throw new Error('FAL_KEY not set in process.env or in the integrations .env')
  return m[1].trim()
}

/** fal queue: submit, poll status_url until COMPLETED, then fetch response_url. */
async function falQueueRun(endpoint, body, key) {
  const submit = await fetch(`https://queue.fal.run/${endpoint}`, {
    method: 'POST',
    headers: { Authorization: `Key ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  const submitText = await submit.text()
  if (!submit.ok)
    throw new Error(`submit ${endpoint} -> ${submit.status}: ${submitText.slice(0, 400)}`)
  const queued = JSON.parse(submitText)
  const { request_id: requestId, status_url: statusUrl, response_url: responseUrl } = queued
  if (!requestId || !statusUrl || !responseUrl)
    throw new Error(`unexpected queue reply: ${submitText.slice(0, 200)}`)

  const deadline = Date.now() + 10 * 60 * 1000
  for (;;) {
    if (Date.now() > deadline) throw new Error(`timed out waiting for ${requestId}`)
    await new Promise((r) => setTimeout(r, 2000))
    const s = await fetch(statusUrl, { headers: { Authorization: `Key ${key}` } })
    const st = await s.json()
    if (st.status === 'COMPLETED') break
    if (st.status === 'FAILED' || st.error)
      throw new Error(`fal ${requestId} failed: ${JSON.stringify(st).slice(0, 400)}`)
  }
  const r = await fetch(responseUrl, { headers: { Authorization: `Key ${key}` } })
  const resText = await r.text()
  if (!r.ok) throw new Error(`result ${requestId} -> ${r.status}: ${resText.slice(0, 400)}`)
  return { requestId, result: JSON.parse(resText) }
}

async function download(url, dest) {
  const r = await fetch(url)
  if (!r.ok) throw new Error(`download ${url} -> ${r.status}`)
  const buf = Buffer.from(await r.arrayBuffer())
  await writeFile(dest, buf)
  return buf
}

/** Resize the raw so its longest edge is `px` (no enlargement), then grade to WebP. */
async function writeGraded(rawPath, px, outPath) {
  const fitted = await sharp(rawPath)
    .rotate()
    .resize({ width: px, height: px, fit: 'inside', withoutEnlargement: true })
    .png()
    .toBuffer()
  const pipeline = await gradeImage(fitted, { format: 'webp' })
  await mkdir(dirname(outPath), { recursive: true })
  const info = await pipeline.toFile(outPath)
  return { path: outPath, width: info.width, height: info.height }
}

async function main() {
  const argv = process.argv.slice(2)
  const dryRun = argv.includes('--dry-run')
  const force = argv.includes('--force')
  const jobPath = argv.find((a) => !a.startsWith('--'))
  if (!jobPath) {
    console.error('usage: node scripts/assets/generate.mjs <jobs.json> [--dry-run] [--force]')
    process.exit(1)
  }

  const jobs = JSON.parse(await readFile(resolve(jobPath), 'utf8'))
  validateJobs(jobs)
  const houseStyle = (await readFile(HOUSE_STYLE, 'utf8')).trim()
  const ledger = await readLedger()
  const done = new Set(ledger.map((r) => r.id))

  const plan = jobs.map((job) => {
    const req = buildRequest(job, houseStyle)
    const skip = done.has(job.id) && !force
    return { job, req, skip }
  })

  let total = 0
  for (const { job, req, skip } of plan) {
    const status = skip ? 'SKIP (in ledger, use --force)' : dryRun ? 'PLAN' : 'RUN'
    console.log(`\n[${status}] ${job.id}  model=${job.model}  endpoint=${req.endpoint}`)
    console.log(
      `  size: ${req.size.width}x${req.size.height}  out: apps/website_marketing/public/images/${job.out}.webp (+ -1200)`
    )
    console.log(`  cost estimate: $${req.cost.usd.toFixed(4)}  (${req.cost.basis})`)
    console.log(`  request: ${JSON.stringify(req.body)}`)
    if (!skip) total += req.cost.usd
  }
  console.log(
    `\nEstimated spend for this run: $${total.toFixed(4)} across ${plan.filter((p) => !p.skip).length} image(s).`
  )

  if (dryRun) {
    console.log('Dry run: no fal calls, no files written.')
    return
  }

  const key = await resolveFalKey()
  for (const { job, req, skip } of plan) {
    if (skip) continue
    const rawPath = join(RAW_DIR, `${job.id}.png`)
    await mkdir(RAW_DIR, { recursive: true })
    const { requestId, result } = await falQueueRun(req.endpoint, req.body, key)
    const imageUrl = result?.images?.[0]?.url
    if (!imageUrl) throw new Error(`${job.id}: no image in fal result`)
    await download(imageUrl, rawPath)
    const seed = result.seed ?? req.seed

    const full = await writeGraded(rawPath, FULL_PX, join(IMAGES_DIR, `${job.out}.webp`))
    const small = await writeGraded(rawPath, SMALL_PX, join(IMAGES_DIR, `${job.out}-1200.webp`))

    const row = {
      id: job.id,
      model: job.model,
      endpoint: req.endpoint,
      job_prompt: job.prompt,
      house_style: houseStyle,
      prompt: req.body.prompt,
      request: req.body,
      seed,
      fal_request_id: requestId,
      fal_image_url: imageUrl,
      cost_usd_estimate: req.cost.usd,
      cost_basis: req.cost.basis,
      aspect: job.aspect,
      requested_width: job.width,
      raw: `scripts/assets/raw/${job.id}.png`,
      outputs: [
        {
          path: `apps/website_marketing/public/images/${job.out}.webp`,
          width: full.width,
          height: full.height,
        },
        {
          path: `apps/website_marketing/public/images/${job.out}-1200.webp`,
          width: small.width,
          height: small.height,
        },
      ],
      grade: 'scripts/assets/grade.mjs gradeImage',
      forced: force && done.has(job.id),
      created_at: new Date().toISOString(),
    }
    await appendFile(LEDGER, JSON.stringify(row) + '\n')
    console.log(
      `done ${job.id}  fal=${requestId}  seed=${seed}  ${full.width}x${full.height} + ${small.width}x${small.height}`
    )
  }
}

main().catch((err) => {
  console.error(err.message)
  process.exit(1)
})
