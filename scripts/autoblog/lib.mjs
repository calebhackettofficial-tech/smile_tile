/**
 * Shared code for the daily blog pipeline (autoblog/README.md).
 *
 * - Posts wait as Markdown files in autoblog/posts/. A file on the default branch has been approved
 *   (its pull request was merged), so it may be published.
 * - Published posts are ordinary Sanity `blogPost` documents, the same ones the Studio and the posting
 *   page (/post) write, so the site shows them the same way and the crew can take one down at /post.
 * - Business facts come from apps/website_marketing/lib/site.ts (read with Node's type stripping), so
 *   nothing here repeats them.
 */

import { createHash } from 'node:crypto'
import { readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
export const AUTOBLOG = path.join(ROOT, 'autoblog')
export const POSTS_DIR = path.join(AUTOBLOG, 'posts')
const SITE_APP = path.join(ROOT, 'apps/website_marketing')

/* ------------------------------------------------------------------ config, plan, site facts */

export function loadConfig() {
  return JSON.parse(readFileSync(path.join(AUTOBLOG, 'config.json'), 'utf8'))
}

export function loadPlan() {
  return JSON.parse(readFileSync(path.join(AUTOBLOG, 'plan.json'), 'utf8'))
}

export function savePlan(plan) {
  writeFileSync(path.join(AUTOBLOG, 'plan.json'), `${JSON.stringify(plan, null, 2)}\n`)
}

export function loadWritingRules(config) {
  return readFileSync(path.join(AUTOBLOG, 'writing-rules.md'), 'utf8')
    .replaceAll('{{minWords}}', String(config.minWords))
    .replaceAll('{{maxWords}}', String(config.maxWords))
}

/** site, CITIES and SERVICES from lib/site.ts. Needs Node 22.18+ (or --experimental-strip-types). */
export async function loadSite() {
  const mod = await import(pathToFileURL(path.join(SITE_APP, 'lib/site.ts')).href)
  const siteUrl = (process.env['AUTOBLOG_SITE_URL'] || mod.site.url).replace(/\/$/, '')
  return { site: mod.site, cities: mod.CITIES, services: mod.SERVICES, siteUrl }
}

/** The topics the Studio offers (apps/studio/schemaTypes/posts.ts TOPICS). */
export const TOPICS = ['Showers', 'Materials', 'Planning', 'Costs and permits', 'Stained glass and tile art']

/** The written guides in content/articles/: slug, title and primary keyword, read from the files. */
export function loadGuides() {
  const dir = path.join(SITE_APP, 'content/articles')
  return readdirSync(dir)
    .filter((file) => file.endsWith('.ts'))
    .map((file) => {
      const source = readFileSync(path.join(dir, file), 'utf8')
      const constTitle = source.match(/const TITLE = '([^']+)'/)?.[1]
      const title = source.match(/^\s+title: '([^']+)'/m)?.[1] ?? constTitle ?? ''
      const keyword = source.match(/primaryKeyword: '([^']+)'/)?.[1] ?? ''
      return { slug: file.replace(/\.ts$/, ''), title, keyword }
    })
}

/** Every site path a post may link to, with what is on it. Mirrors lib/routes.ts. */
export function linkablePaths({ services, cities }, guides) {
  return [
    ...services.map((s) => ({ path: `/services/${s.slug}`, label: `${s.name} (service page)` })),
    ...cities.map((c) => ({ path: `/locations/${c.slug}`, label: `${c.name}, Oregon (town page)` })),
    ...guides.map((g) => ({ path: `/blog/${g.slug}`, label: `${g.title} (guide)` })),
    { path: '/services', label: 'All services' },
    { path: '/locations', label: 'Service area' },
    { path: '/projects', label: 'Finished jobs with photos' },
    { path: '/stained-glass', label: 'Stained glass and tile art' },
    { path: '/stained-glass/process', label: 'How the stained glass is made' },
    { path: '/about', label: 'About Smile Tile' },
    { path: '/blog', label: 'All guides and posts' },
    { path: '/contact', label: 'Contact and free estimate' },
  ]
}

/* ------------------------------------------------------------------ post files */

/**
 * A post file: frontmatter of `key: value` lines (values are JSON strings, so quotes and colons are safe),
 * then the Markdown body.
 */
export function parsePost(source, file = '') {
  const match = source.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/)
  if (!match) throw new Error(`${file}: no frontmatter`)
  const meta = {}
  for (const line of match[1].split('\n')) {
    const at = line.indexOf(':')
    if (at < 1) continue
    const key = line.slice(0, at).trim()
    const raw = line.slice(at + 1).trim()
    meta[key] = raw.startsWith('"') ? JSON.parse(raw) : raw
  }
  return { file, meta, body: match[2].trim() }
}

export const META_ORDER = [
  'title',
  'description',
  'slug',
  'planId',
  'keyword',
  'service',
  'town',
  'topic',
  'photo',
  'photoAlt',
  'queued',
  'publishOn',
]

export function serializePost(meta, body) {
  const keys = [...META_ORDER, ...Object.keys(meta).filter((key) => !META_ORDER.includes(key))]
  const lines = keys
    .filter((key) => meta[key] !== undefined && meta[key] !== null)
    .map((key) => `${key}: ${JSON.stringify(String(meta[key]))}`)
  return `---\n${lines.join('\n')}\n---\n\n${body.trim()}\n`
}

export function readPosts() {
  if (!existsSync(POSTS_DIR)) return []
  return readdirSync(POSTS_DIR)
    .filter((file) => file.endsWith('.md'))
    .sort()
    .map((file) => parsePost(readFileSync(path.join(POSTS_DIR, file), 'utf8'), file))
}

export function slugify(text) {
  return text
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 70)
    .replace(/-+$/, '')
}

/**
 * The Sanity id of a post. The site finds a post by the last six letters of its id (lib/cms.ts entryKey),
 * so the id ends in a hash of the slug rather than the slug's own last word.
 */
export function documentId(slug) {
  return `autoblog-${createHash('sha256').update(slug).digest('hex').slice(0, 10)}`
}

/** lib/cms.ts entryKey: the last six letters and digits of an id. */
export function entryKey(id) {
  return id.toLowerCase().replace(/[^a-z0-9]/g, '').slice(-6)
}

/* ------------------------------------------------------------------ Markdown to Sanity text */

const key = (...parts) => createHash('sha256').update(parts.join('/')).digest('hex').slice(0, 12)

const INLINE = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*|\*([^*]+)\*|_([^_]+)_/g

/** One line of Markdown to spans and link definitions. Links to site paths become absolute (SAFE_LINK in cms-posts.ts). */
function inline(text, siteUrl, seed) {
  const children = []
  const markDefs = []
  let last = 0
  let n = 0
  const push = (value, marks = []) => {
    if (!value) return
    children.push({ _type: 'span', _key: key(seed, 'span', n++), text: value, marks })
  }
  for (const match of text.matchAll(INLINE)) {
    push(text.slice(last, match.index))
    const [, linkText, href, bold, italic, italic2] = match
    if (linkText) {
      const defKey = key(seed, 'link', n)
      markDefs.push({ _key: defKey, _type: 'link', href: href.startsWith('/') ? `${siteUrl}${href}` : href })
      push(linkText, [defKey])
    } else if (bold) push(bold, ['strong'])
    else push(italic ?? italic2, ['em'])
    last = match.index + match[0].length
  }
  push(text.slice(last))
  return { children, markDefs }
}

/** The Markdown this pipeline writes (## headings, paragraphs, - and 1. lists, bold, italic, links) to Portable Text. */
export function markdownToBlocks(markdown, siteUrl, seed) {
  const blocks = []
  const lines = markdown.replace(/\r/g, '').split('\n')
  let paragraph = []
  const flush = () => {
    if (paragraph.length === 0) return
    const index = blocks.length
    blocks.push({ _type: 'block', _key: key(seed, index), style: 'normal', ...inline(paragraph.join(' '), siteUrl, `${seed}/${index}`) })
    paragraph = []
  }
  for (const raw of lines) {
    const line = raw.trim()
    if (line === '') {
      flush()
      continue
    }
    const heading = line.match(/^#{2,3}\s+(.*)$/)
    const bullet = line.match(/^[-*]\s+(.*)$/)
    const numbered = line.match(/^\d+[.)]\s+(.*)$/)
    if (heading) {
      flush()
      blocks.push({ _type: 'block', _key: key(seed, blocks.length), style: 'h2', ...inline(heading[1], siteUrl, `${seed}/${blocks.length}`) })
    } else if (bullet || numbered) {
      flush()
      const item = (bullet ?? numbered)[1]
      const at = blocks.length
      blocks.push({
        _type: 'block',
        _key: key(seed, at),
        style: 'normal',
        listItem: bullet ? 'bullet' : 'number',
        level: 1,
        ...inline(item, siteUrl, `${seed}/${at}`),
      })
    } else paragraph.push(line)
  }
  flush()
  return blocks
}

/* ------------------------------------------------------------------ checks */

export function wordCount(markdown) {
  return markdown
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[#*_>`-]/g, ' ')
    .split(/\s+/)
    .filter(Boolean).length
}

export function linksIn(markdown) {
  return [...markdown.matchAll(/\[([^\]]+)\]\(([^)\s]+)\)/g)].map((m) => ({ text: m[1], href: m[2] }))
}

/** Directories, forums, social sites and the competitors in docs/brand/research.md. */
const BLOCKED_HOSTS = [
  'yelp.com', 'houzz.com', 'angi.com', 'angieslist.com', 'homeadvisor.com', 'thumbtack.com', 'facebook.com',
  'instagram.com', 'reddit.com', 'nextdoor.com', 'pinterest.com', 'tiktok.com', 'youtube.com', 'bathfitter.com',
  'bathplanet.com', 'castileconstructioninc.com', 'neilkelly.com', 'powersbathremodel.com', 'rptile.com',
  'scharconstruction.com', 'integrityremodel.com', 'blockrenovation.com',
]

const BANNED_PHRASES = [
  /!/, /\$\s?\d/, /\bwarrant(y|ies)\b/i, /\bguarantee/i, /\bfully insured\b/i, /\bfamily[- ]owned\b/i,
  /\byears of experience\b/i, /\baward/i, /\bin this article\b/i, /\bwhether you'?re\b/i, /\bin today'?s\b/i,
  /\bdelve/i, /\bgame[- ]changer/i, /\bdream bathroom/i, /[—–]/,
]
const BANNED_HEADINGS = /^#{2,3}\s+(conclusion|final thoughts|wrapping up|summary|in summary)\b/im

const tokens = (text) =>
  new Set(
    text
      .toLowerCase()
      .replace(/[^a-z0-9 ]/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length > 2 && !['the', 'and', 'for', 'how', 'what', 'your', 'with', 'from', 'that'].includes(w))
  )

export function similarity(a, b) {
  const x = tokens(a)
  const y = tokens(b)
  if (x.size === 0 || y.size === 0) return 0
  let shared = 0
  for (const word of x) if (y.has(word)) shared++
  return shared / new Set([...x, ...y]).size
}

/**
 * The rules in autoblog/writing-rules.md that a script can check. Returns a list of problems in plain words.
 * `others` are the titles and keywords already on the site or in the queue (not this post).
 * `sources`, when given, is every address Claude opened or was shown in the session that wrote the post.
 */
export function checkPost(post, { config, paths, cities, services, others, sources }) {
  const problems = []
  const { meta, body } = post
  for (const field of ['title', 'description', 'slug', 'keyword', 'service', 'topic', 'queued'])
    if (!meta[field]) problems.push(`Missing ${field}.`)
  if (meta.title && meta.title.length > 52) problems.push(`Title is ${meta.title.length} characters; keep it to 52.`)
  if (meta.description && (meta.description.length < 120 || meta.description.length > 155))
    problems.push(`Description is ${meta.description.length} characters; keep it between 120 and 155.`)
  if (meta.topic && !TOPICS.includes(meta.topic)) problems.push(`Topic "${meta.topic}" is not one of the blog's filters.`)
  const service = services.find((s) => s.slug === meta.service)
  if (!service) problems.push(`Service "${meta.service}" is not on the site.`)
  const town = meta.town ? cities.find((c) => c.slug === meta.town) : undefined
  if (meta.town && !town) problems.push(`Town "${meta.town}" is not on the site.`)

  const words = wordCount(body)
  if (words < config.minWords || words > config.maxWords)
    problems.push(`Body is ${words} words; keep it between ${config.minWords} and ${config.maxWords}.`)
  const headings = body.match(/^##\s+/gm)?.length ?? 0
  if (headings < 3) problems.push(`Body has ${headings} ## headings; use at least three.`)
  if (/^#\s/m.test(body)) problems.push('Use ## for headings; the title is the only top heading.')
  if (/^\s*(#|[-*]\s|\d+[.)]\s)/.test(body)) problems.push('Open with a paragraph that answers the question, not a heading or a list.')
  for (const pattern of BANNED_PHRASES) {
    const hit = `${meta.title}\n${meta.description}\n${body}`.match(pattern)
    if (hit) problems.push(`Contains "${hit[0]}", which the writing rules rule out.`)
  }
  if (BANNED_HEADINGS.test(body)) problems.push('Has a "Conclusion"-style heading.')
  if (town && !body.includes(town.name)) problems.push(`The post is about ${town.name} but never names it.`)

  const allowed = new Set(paths.map((p) => p.path))
  const links = linksIn(body)
  const internal = links.filter((l) => l.href.startsWith('/'))
  const external = links.filter((l) => !l.href.startsWith('/'))
  for (const link of internal)
    if (!allowed.has(link.href.split('#')[0])) problems.push(`Links to ${link.href}, which is not a page on the site.`)
  if (internal.length < 2) problems.push('Link to at least two other pages on the site.')
  if (service && !internal.some((l) => l.href === `/services/${service.slug}`))
    problems.push(`Link to the service page /services/${service.slug}.`)
  if (town && !internal.some((l) => l.href === `/locations/${town.slug}`)) problems.push(`Link to the town page /locations/${town.slug}.`)
  if (!internal.some((l) => l.href === '/contact')) problems.push('Close with a link to /contact.')
  if (external.length > 4) problems.push(`Has ${external.length} outside links; keep it to four.`)
  for (const link of external) {
    let url
    try {
      url = new URL(link.href)
    } catch {
      problems.push(`"${link.href}" is not a web address.`)
      continue
    }
    if (url.protocol !== 'https:') problems.push(`${link.href} is not https.`)
    if (BLOCKED_HOSTS.some((host) => url.hostname === host || url.hostname.endsWith(`.${host}`)))
      problems.push(`Links to ${url.hostname}, a directory, forum or competitor.`)
    if (sources && !sources.has(normalizeUrl(link.href))) problems.push(`${link.href} was not a page opened while writing.`)
  }

  for (const other of others) {
    if (other.slug && other.slug === meta.slug) problems.push(`Another post already uses the address ${meta.slug}.`)
    if (other.keyword && meta.keyword && other.keyword.toLowerCase() === meta.keyword.toLowerCase())
      problems.push(`"${other.title}" already targets "${meta.keyword}".`)
    if (other.title && meta.title && similarity(other.title, meta.title) >= 0.6)
      problems.push(`Title is too close to "${other.title}".`)
  }
  return problems
}

export function normalizeUrl(href) {
  try {
    const url = new URL(href)
    url.hash = ''
    return url.href.replace(/\/$/, '')
  } catch {
    return href
  }
}

/* ------------------------------------------------------------------ Sanity */

const API_VERSION = '2025-02-19'
export const SANITY_PROJECT = process.env['SANITY_PROJECT_ID'] || 'jnj7nnn4'
export const SANITY_DATASET = process.env['SANITY_DATASET'] || 'production'

async function sanity(pathname, init = {}, token = process.env['SANITY_API_WRITE_TOKEN']) {
  const response = await fetch(`https://${SANITY_PROJECT}.api.sanity.io/v${API_VERSION}${pathname}`, {
    ...init,
    headers: { ...init.headers, ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    signal: AbortSignal.timeout(30_000),
  })
  if (!response.ok) throw new Error(`Sanity answered ${response.status}: ${(await response.text()).slice(0, 300)}`)
  return response.json()
}

/** A GROQ query. Drafts are included only with a token (`raw` perspective). */
export async function sanityQuery(groq, params = {}) {
  const search = new URLSearchParams({ query: groq, perspective: process.env['SANITY_API_WRITE_TOKEN'] ? 'raw' : 'published' })
  for (const [name, value] of Object.entries(params)) search.set(`$${name}`, JSON.stringify(value))
  return (await sanity(`/data/query/${SANITY_DATASET}?${search}`)).result
}

export async function sanityMutate(mutations) {
  return sanity(`/data/mutate/${SANITY_DATASET}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ mutations }),
  })
}

export async function sanityUploadImage(bytes, contentType, filename) {
  const { document } = await sanity(`/assets/images/${SANITY_DATASET}?filename=${encodeURIComponent(filename)}`, {
    method: 'POST',
    headers: { 'Content-Type': contentType },
    body: bytes,
  })
  return document._id
}

/** Every blog post in Sanity (published and, with a token, taken down), for duplicate checks and the queue. */
export async function sanityPosts() {
  return (
    (await sanityQuery(
      '*[_type == "blogPost"]{ "id": _id, "createdAt": _createdAt, title, "description": seo.description }'
    )) ?? []
  )
}

/* ------------------------------------------------------------------ dates */

const PACIFIC = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Los_Angeles', year: 'numeric', month: '2-digit', day: '2-digit' })
const PACIFIC_WEEKDAY = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Los_Angeles', weekday: 'short' })

/** "2027-01-04", the calendar day in Oregon. */
export const pacificDay = (date = new Date()) => PACIFIC.format(date)
/** "Mon". */
export const pacificWeekday = (date = new Date()) => PACIFIC_WEEKDAY.format(date)
