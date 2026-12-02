/**
 * Smile Tile video pipeline: fal.ai Seedance 2 -> mp4 under apps/website_marketing/public/videos.
 *
 * Usage:
 *   node scripts/assets/video.mjs <job.json> [--dry-run] [--force] [--max-usd=<n>]
 *
 * Job file: one JSON object
 *   {
 *     id:               slug, unique; ledger key
 *     endpoint:         fal model id, passed through as-is, e.g.
 *                       'bytedance/seedance-2.0/fast/text-to-video'  (draft tier)
 *                       'bytedance/seedance-2.0/text-to-video'        (final tier)
 *     prompt:           shot prompt (>= 10 chars)
 *     duration:         'auto' or an integer 4..15 (seconds)
 *     resolution:       '480p' | '720p' | '1080p' | '4k' (mini tier: '480p' | '720p')
 *     aspect_ratio:     'auto' | '21:9' | '16:9' | '4:3' | '1:1' | '3:4' | '9:16'
 *     seed?:            integer; recorded in the ledger either way
 *     generate_audio?:  boolean; endpoint default is true
 *     image_url?:       hosted start frame (image-to-video endpoints only)
 *     end_image_url?:   hosted end frame (image-to-video endpoints only)
 *     reference_images?: local file paths (reference-to-video endpoints only, max 9).
 *                       Uploaded to fal storage first; the hosted URLs go in the request.
 *     out:              path under apps/website_marketing/public/videos, no extension
 *                       (writes <out>.mp4)
 *   }
 *
 * The FAL key is read from process.env.FAL_KEY, else from my_brain/integrations/.env.
 * It is never printed, logged or written to disk. --dry-run never reads it.
 *
 * Every live run appends one line to scripts/assets/ledger.jsonl (kind: "video").
 * Ids already in the ledger are skipped unless --force. --dry-run prints the full
 * request body and cost estimate, with no network calls and no writes.
 * A live run is refused when the estimated cost is above --max-usd (default 5) or
 * when no published price exists for the job (the cost cannot be bounded).
 */
import { readFile, writeFile, appendFile, mkdir } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { dirname, resolve, join, basename, extname, relative, isAbsolute } from 'node:path'
import { fileURLToPath } from 'node:url'

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url))
const REPO_ROOT = resolve(SCRIPT_DIR, '..', '..')
const LEDGER = join(SCRIPT_DIR, 'ledger.jsonl')
const VIDEOS_DIR = join(REPO_ROOT, 'apps', 'website_marketing', 'public', 'videos')
const ENV_FILE = 'C:/Users/nmadd/Desktop/vs_code/my_brain/integrations/.env'
const FAL_QUEUE = 'https://queue.fal.run'
const FAL_STORAGE = 'https://rest.alpha.fal.ai'
const POLL_START_MS = 3000
const POLL_MAX_MS = 15000
const TIMEOUT_MS = 30 * 60 * 1000
const DEFAULT_MAX_USD = 5
const MAX_REFERENCE_IMAGES = 9

/**
 * Reference images on reference-to-video go in `image_urls`, max 9. Confirmed 2026-12-02 from
 * https://fal.ai/api/openapi/queue/openapi.json?endpoint_id=bytedance/seedance-2.0/reference-to-video,
 * which also lists resolution 480p | 720p | 1080p | 4k (mini: 480p | 720p) and no seed input.
 */
const REFERENCE_IMAGES_FIELD = 'image_urls'

const PRICE_SOURCE = 'https://fal.ai/models/bytedance/seedance-2.0/text-to-video'
/**
 * Published USD per second of output, audio on, keyed `${tier}|${resolution}`.
 * Source: fal Seedance 2.0 model page pricing text ("720p with audio $0.3034 / second",
 * "720p fast with audio $0.2419 / second", "1080p with audio $0.682 / second").
 * Not published (so a live run is refused): 480p, 2k, and fast 1080p. Seedance 2.5 is
 * not priced here.
 * The page prices text-to-video; image-to-video and reference-to-video are assumed to
 * match and the cost basis says so.
 */
const USD_PER_SECOND = {
  'standard|720p': 0.3034,
  'fast|720p': 0.2419,
  'standard|1080p': 0.682,
  // Mini tier, used for drafts (fal pricing; docs/assets/seedance-2-fal.md).
  'mini|480p': 0.0721,
  'mini|720p': 0.1547,
}

const ASPECTS = ['auto', '21:9', '16:9', '4:3', '1:1', '3:4', '9:16']
const CONTENT_TYPES = { '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp' }

function tierOf(endpoint) {
  if (endpoint.startsWith('bytedance/seedance-2.0/fast/')) return 'fast'
  if (endpoint.startsWith('bytedance/seedance-2.0/mini/')) return 'mini'
  if (endpoint.startsWith('bytedance/seedance-2.0/')) return 'standard'
  return null
}

function modeOf(endpoint) {
  if (endpoint.endsWith('/image-to-video')) return 'image-to-video'
  if (endpoint.endsWith('/reference-to-video')) return 'reference-to-video'
  return 'text-to-video'
}

function round4(n) {
  return Math.round(n * 10000) / 10000
}

/** Cost estimate. usd is null when no published price bounds the job. */
function estimateCost(job) {
  if (job.generate_audio === false)
    return { usd: null, basis: 'UNKNOWN: no published price for audio-off output' }
  const tier = tierOf(job.endpoint)
  const rate = tier ? USD_PER_SECOND[`${tier}|${job.resolution}`] : undefined
  if (rate === undefined)
    return {
      usd: null,
      basis: `UNKNOWN: no published price for ${job.endpoint} at ${job.resolution} (see ${PRICE_SOURCE})`,
    }
  // 'auto' duration is costed at the 15 s maximum so the cap is never under-estimated.
  const seconds = job.duration === 'auto' ? 15 : job.duration
  const extra = job.duration === 'auto' ? '; auto duration costed at 15 s max' : ''
  const modeNote =
    modeOf(job.endpoint) === 'text-to-video'
      ? ''
      : '; mode price assumed equal to text-to-video (not separately published)'
  return {
    usd: round4(rate * seconds),
    basis: `${rate}/s x ${seconds}s, audio on (${PRICE_SOURCE})${extra}${modeNote}`,
  }
}

function validateJob(job) {
  if (!job || typeof job !== 'object' || Array.isArray(job)) throw new Error('job must be one JSON object')
  if (!/^[a-z0-9][a-z0-9_-]*$/.test(job.id ?? '')) throw new Error(`bad id "${job.id}"`)
  if (typeof job.endpoint !== 'string' || !/^[a-z0-9][a-z0-9._/-]*[a-z0-9]$/.test(job.endpoint) || job.endpoint.includes('..'))
    throw new Error(`${job.id}: endpoint must be a fal model id, e.g. bytedance/seedance-2.0/fast/text-to-video`)
  if (typeof job.prompt !== 'string' || job.prompt.trim().length < 10) throw new Error(`${job.id}: prompt missing`)
  if (job.duration !== 'auto' && !(Number.isInteger(job.duration) && job.duration >= 4 && job.duration <= 15))
    throw new Error(`${job.id}: duration must be 'auto' or an integer 4..15`)
  if (typeof job.resolution !== 'string' || !/^(480p|720p|1080p|4k)$/.test(job.resolution))
    throw new Error(`${job.id}: resolution must be 480p, 720p, 1080p or 4k`)
  if (!ASPECTS.includes(job.aspect_ratio)) throw new Error(`${job.id}: aspect_ratio must be one of ${ASPECTS.join(' ')}`)
  if (job.seed !== undefined && !Number.isInteger(job.seed)) throw new Error(`${job.id}: seed must be an integer`)
  if (job.generate_audio !== undefined && typeof job.generate_audio !== 'boolean')
    throw new Error(`${job.id}: generate_audio must be a boolean`)
  for (const k of ['image_url', 'end_image_url'])
    if (job[k] !== undefined && (typeof job[k] !== 'string' || !/^https:\/\//.test(job[k])))
      throw new Error(`${job.id}: ${k} must be an https URL`)
  if (job.reference_images !== undefined) {
    if (!Array.isArray(job.reference_images) || job.reference_images.length > MAX_REFERENCE_IMAGES)
      throw new Error(`${job.id}: reference_images must be an array of up to ${MAX_REFERENCE_IMAGES} paths`)
  }
  const mode = modeOf(job.endpoint)
  if (job.image_url !== undefined && mode !== 'image-to-video') throw new Error(`${job.id}: image_url needs an image-to-video endpoint`)
  if (job.end_image_url !== undefined && mode !== 'image-to-video') throw new Error(`${job.id}: end_image_url needs an image-to-video endpoint`)
  if (job.reference_images?.length && mode !== 'reference-to-video')
    throw new Error(`${job.id}: reference_images needs a reference-to-video endpoint`)
  if (typeof job.out !== 'string' || job.out.includes('..') || job.out.startsWith('/') || /\.\w+$/.test(job.out))
    throw new Error(`${job.id}: out must be a relative path without extension`)
  const target = resolve(VIDEOS_DIR, `${job.out}.mp4`)
  const rel = relative(VIDEOS_DIR, target)
  if (rel.startsWith('..') || isAbsolute(rel)) throw new Error(`${job.id}: out escapes the videos folder`)
}

async function readLedger() {
  if (!existsSync(LEDGER)) return []
  const text = await readFile(LEDGER, 'utf8')
  return text
    .split('\n')
    .filter((l) => l.trim())
    .map((l) => JSON.parse(l))
}

/** Request body for one job. refUrls are hosted URLs (live) or placeholders (dry-run). */
function buildRequest(job, refUrls) {
  const body = {
    prompt: job.prompt.trim(),
    duration: String(job.duration),
    resolution: job.resolution,
    aspect_ratio: job.aspect_ratio,
  }
  if (job.generate_audio !== undefined) body.generate_audio = job.generate_audio
  if (job.seed !== undefined) body.seed = job.seed
  if (job.image_url !== undefined) body.image_url = job.image_url
  if (job.end_image_url !== undefined) body.end_image_url = job.end_image_url
  if (refUrls.length) body[REFERENCE_IMAGES_FIELD] = refUrls
  return { endpoint: job.endpoint, body, cost: estimateCost(job) }
}

/** The key is read only on live runs and never printed. */
async function resolveFalKey() {
  if (process.env.FAL_KEY) return process.env.FAL_KEY.trim()
  const text = await readFile(ENV_FILE, 'utf8')
  const m = text.match(/^FAL_KEY\s*=\s*"?([^"\r\n]+)"?/m)
  if (!m) throw new Error('FAL_KEY not set in process.env or in the integrations .env')
  return m[1].trim()
}

/** Upload a local image to fal storage and return its hosted URL. */
async function uploadToFal(filePath, key) {
  const type = CONTENT_TYPES[extname(filePath).toLowerCase()]
  if (!type) throw new Error(`${filePath}: unsupported image type (png, jpg, webp)`)
  const bytes = await readFile(filePath)
  const init = await fetch(`${FAL_STORAGE}/storage/upload/initiate?storage_type=fal-cdn-v3`, {
    method: 'POST',
    headers: { Authorization: `Key ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ file_name: basename(filePath), content_type: type }),
  })
  if (!init.ok) throw new Error(`upload initiate ${basename(filePath)} -> ${init.status}`)
  const { upload_url: uploadUrl, file_url: fileUrl } = await init.json()
  if (!uploadUrl || !fileUrl) throw new Error(`upload initiate ${basename(filePath)}: unexpected reply`)
  const put = await fetch(uploadUrl, { method: 'PUT', headers: { 'Content-Type': type }, body: bytes })
  if (!put.ok) throw new Error(`upload ${basename(filePath)} -> ${put.status}`)
  return fileUrl
}

/** fal queue: submit, poll status_url with backoff until COMPLETED, then fetch response_url. */
async function falQueueRun(endpoint, body, key) {
  const headers = { Authorization: `Key ${key}` }
  const submit = await fetch(`${FAL_QUEUE}/${endpoint}`, {
    method: 'POST',
    headers: { ...headers, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  const submitText = await submit.text()
  if (!submit.ok) throw new Error(`submit ${endpoint} -> ${submit.status}: ${submitText.slice(0, 400)}`)
  const queued = JSON.parse(submitText)
  const { request_id: requestId, status_url: statusUrl, response_url: responseUrl } = queued
  if (!requestId || !statusUrl || !responseUrl) throw new Error(`unexpected queue reply: ${submitText.slice(0, 200)}`)

  const deadline = Date.now() + TIMEOUT_MS
  let delay = POLL_START_MS
  for (;;) {
    if (Date.now() > deadline) throw new Error(`timed out waiting for ${requestId}`)
    await new Promise((r) => setTimeout(r, delay))
    delay = Math.min(Math.round(delay * 1.5), POLL_MAX_MS)
    const s = await fetch(statusUrl, { headers })
    if (!s.ok) throw new Error(`status ${requestId} -> ${s.status}`)
    const st = await s.json()
    if (st.status === 'COMPLETED') break
    if (st.status === 'FAILED' || st.error) throw new Error(`fal ${requestId} failed: ${JSON.stringify(st).slice(0, 400)}`)
  }
  const r = await fetch(responseUrl, { headers })
  const resText = await r.text()
  if (!r.ok) throw new Error(`result ${requestId} -> ${r.status}: ${resText.slice(0, 400)}`)
  return { requestId, result: JSON.parse(resText) }
}

async function download(url, dest) {
  const r = await fetch(url)
  if (!r.ok) throw new Error(`download -> ${r.status}`)
  const buf = Buffer.from(await r.arrayBuffer())
  await writeFile(dest, buf)
  return buf.length
}

function parseMaxUsd(argv) {
  const arg = argv.find((a) => a.startsWith('--max-usd='))
  if (!arg) return DEFAULT_MAX_USD
  const n = Number(arg.slice('--max-usd='.length))
  if (!Number.isFinite(n) || n <= 0) throw new Error('--max-usd must be a positive number, e.g. --max-usd=5')
  return n
}

async function main() {
  const argv = process.argv.slice(2)
  const dryRun = argv.includes('--dry-run')
  const force = argv.includes('--force')
  const maxUsd = parseMaxUsd(argv)
  const jobPath = argv.find((a) => !a.startsWith('--'))
  if (!jobPath) {
    console.error('usage: node scripts/assets/video.mjs <job.json> [--dry-run] [--force] [--max-usd=<n>]')
    process.exit(1)
  }

  const job = JSON.parse(await readFile(resolve(jobPath), 'utf8'))
  validateJob(job)
  const ledger = await readLedger()
  const alreadyDone = ledger.some((r) => r.id === job.id)
  const skip = alreadyDone && !force

  // Reference images: checked locally in both modes; uploaded only on a live run.
  const refPaths = (job.reference_images ?? []).map((p) => resolve(p))
  for (const p of refPaths) {
    if (!existsSync(p)) throw new Error(`${job.id}: reference image not found: ${p}`)
    if (!CONTENT_TYPES[extname(p).toLowerCase()]) throw new Error(`${job.id}: unsupported reference image type: ${p}`)
  }
  const placeholders = refPaths.map((p) => `<hosted url for ${basename(p)}>`)

  const req = buildRequest(job, placeholders)
  const outPath = join(VIDEOS_DIR, `${job.out}.mp4`)
  const status = skip ? 'SKIP (in ledger, use --force)' : dryRun ? 'PLAN' : 'RUN'

  console.log(`\n[${status}] ${job.id}  endpoint=${req.endpoint}`)
  console.log(`  out: apps/website_marketing/public/videos/${job.out}.mp4`)
  console.log(`  body: ${JSON.stringify(req.body, null, 2).split('\n').join('\n  ')}`)
  console.log(`  cost estimate: ${req.cost.usd === null ? 'UNKNOWN' : '$' + req.cost.usd.toFixed(4)}  (${req.cost.basis})`)
  console.log(`  max-usd cap: $${maxUsd}`)

  if (skip) {
    console.log('Nothing to do: id already in the ledger (use --force to regenerate).')
    return
  }
  if (dryRun) {
    console.log(
      `Dry run: no uploads, no fal calls, no files written. A live run ${
        req.cost.usd === null ? 'would be REFUSED (cost unknown)' : req.cost.usd > maxUsd ? 'would be REFUSED (over --max-usd)' : 'would be allowed'
      }.`
    )
    return
  }
  if (req.cost.usd === null) throw new Error(`refusing live run: ${req.cost.basis}`)
  if (req.cost.usd > maxUsd)
    throw new Error(`refusing live run: estimated $${req.cost.usd.toFixed(4)} is above --max-usd=${maxUsd}`)

  const key = await resolveFalKey()
  const refUrls = []
  for (const p of refPaths) refUrls.push(await uploadToFal(p, key))
  const live = buildRequest(job, refUrls)

  const { requestId, result } = await falQueueRun(live.endpoint, live.body, key)
  const videoUrl = result?.video?.url
  if (!videoUrl) throw new Error(`${job.id}: no video in fal result`)
  await mkdir(VIDEOS_DIR, { recursive: true })
  const bytes = await download(videoUrl, outPath)
  const seed = result.seed ?? job.seed ?? null

  const row = {
    kind: 'video',
    id: job.id,
    endpoint: live.endpoint,
    fal_request_id: requestId,
    seed,
    duration: job.duration,
    resolution: job.resolution,
    aspect_ratio: job.aspect_ratio,
    prompt: job.prompt.trim(),
    request: live.body,
    fal_video_url: videoUrl,
    cost_usd_estimate: live.cost.usd,
    cost_basis: live.cost.basis,
    outputs: [{ path: `apps/website_marketing/public/videos/${job.out}.mp4`, bytes }],
    forced: force && alreadyDone,
    created_at: new Date().toISOString(),
  }
  await appendFile(LEDGER, JSON.stringify(row) + '\n')
  console.log(`done ${job.id}  fal=${requestId}  seed=${seed}  ${bytes} bytes -> ${row.outputs[0].path}`)
}

main().catch((err) => {
  console.error(err.message)
  process.exit(1)
})
