/**
 * The weekly writer. Writes the next batch of blog posts into autoblog/posts/ for review.
 *
 *   node scripts/autoblog/write-week.mjs            write the batch (needs ANTHROPIC_API_KEY)
 *   node scripts/autoblog/write-week.mjs --plan     only show which topics and photos it would use
 *
 * It never publishes anything. The GitHub workflow (.github/workflows/autoblog-write.yml) commits the files
 * to a branch and opens a pull request; merging that pull request is the approval.
 * AUTOBLOG_SUMMARY names the file that receives the pull request's description.
 */

import { existsSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

import Anthropic from '@anthropic-ai/sdk'

import {
  POSTS_DIR,
  ROOT,
  TOPICS,
  checkPost,
  documentId,
  linkablePaths,
  loadConfig,
  loadGuides,
  loadPlan,
  loadSite,
  loadWritingRules,
  normalizeUrl,
  pacificDay,
  parsePost,
  readPosts,
  sanityPosts,
  sanityQuery,
  savePlan,
  serializePost,
  slugify,
} from './lib.mjs'

/** Claude Opus 5.6 list prices per token, and web search per call, for the cost line in the pull request. */
const PRICE = { input: 4 / 1e6, output: 20 / 1e6, search: 10 / 1000 }

const planOnly = process.argv.includes('--plan')
const config = loadConfig()
const plan = loadPlan()
const facts = await loadSite()
const guides = loadGuides()
const paths = linkablePaths(facts, guides)
const posts = readPosts()
const inSanity = await sanityPosts().catch((error) => {
  console.warn(`Could not read Sanity (${error.message}); duplicate checks use the repo only.`)
  return []
})
const sanityIds = new Set(inSanity.map((p) => p.id.replace(/^(drafts|versions\.[^.]+)\./, '')))

/* ------------------------------------------------------------------ how many to write */

const waiting = posts.filter((post) => !sanityIds.has(documentId(post.meta.slug)))
const target = config.postsPerWeek * config.keepQueuedWeeks
const count = Math.min(config.postsPerWeek, Math.max(0, target - waiting.length))
const summary = []
if (count === 0) {
  console.log(`${waiting.length} approved posts are still waiting to go out, so no new batch this week.`)
  process.exit(0)
}

/* ------------------------------------------------------------------ what already exists */

const others = [
  ...guides.map((g) => ({ title: g.title, keyword: g.keyword, slug: g.slug })),
  ...posts.map((p) => ({ title: p.meta.title, keyword: p.meta.keyword, slug: p.meta.slug })),
  ...inSanity.filter((p) => p.title).map((p) => ({ title: p.title })),
]
const usedPlanIds = new Set(posts.map((p) => p.meta.planId))

const client = planOnly ? undefined : new Anthropic()
const usage = { input: 0, output: 0, searches: 0 }

function addUsage(message) {
  usage.input += (message.usage?.input_tokens ?? 0) + (message.usage?.cache_read_input_tokens ?? 0)
  usage.output += message.usage?.output_tokens ?? 0
  usage.searches += message.usage?.server_tool_use?.web_search_requests ?? 0
}

/** One streamed request, continued while the server pauses a long turn. Returns every assistant block. */
async function ask({ system, prompt, tools = [], effort = config.effort }) {
  const messages = [{ role: 'user', content: prompt }]
  const blocks = []
  for (let turn = 0; turn < 4; turn++) {
    const message = await client.beta.messages
      .stream({
        model: config.model,
        max_tokens: 32000,
        betas: ['server-side-fallback-2026-07-01'],
        fallbacks: 'default',
        output_config: { effort },
        system,
        tools,
        messages,
      })
      .finalMessage()
    addUsage(message)
    blocks.push(...message.content)
    if (message.stop_reason === 'refusal') throw new Error('Claude declined this topic.')
    if (message.stop_reason !== 'pause_turn') return blocks
    messages.push({ role: 'assistant', content: message.content })
  }
  throw new Error('The writing turn did not finish.')
}

const textOf = (blocks) => blocks.filter((b) => b.type === 'text').map((b) => b.text).join('')

/** Every web address that a search or fetch result in these blocks carries. */
function sourcesOf(blocks) {
  const found = new Set()
  const walk = (value) => {
    if (!value || typeof value !== 'object') return
    if (Array.isArray(value)) return value.forEach(walk)
    if (typeof value.url === 'string') found.add(normalizeUrl(value.url))
    Object.values(value).forEach(walk)
  }
  blocks.filter((b) => b.type === 'web_search_tool_result' || b.type === 'web_fetch_tool_result').forEach(walk)
  return found
}

/* ------------------------------------------------------------------ topics */

async function proposeTopics(needed) {
  const services = facts.services.map((s) => s.slug).join(', ')
  const towns = facts.cities.map((c) => c.slug).join(', ')
  const taken = [...others.map((o) => o.title), ...plan.topics.map((t) => t.title)].filter(Boolean)
  const blocks = await ask({
    effort: 'low',
    system: `You plan blog topics for ${facts.site.name}, a tile and remodeling contractor in ${facts.site.county}, Oregon.`,
    prompt: [
      `Propose ${needed + 5} new blog topics a Lane County homeowner would search for, about tile showers, bathroom and kitchen remodeling, backsplashes, or stained glass and tile art.`,
      'Each must answer one specific question, not repeat or closely overlap any title below, and avoid prices.',
      'At most one in four may be about a single town, and only with a real local angle.',
      '',
      'One topic per line, in this exact form, with nothing else in your reply:',
      'id | title (52 characters or fewer) | search keyword | service | town or none | topic',
      `id: lowercase-hyphenated. service: one of ${services}. town: one of ${towns}, or none. topic: one of ${TOPICS.join(', ')}.`,
      '',
      'Titles already used or planned:',
      ...taken.map((t) => `- ${t}`),
    ].join('\n'),
  })
  const known = new Set(plan.topics.map((t) => t.id))
  const added = []
  for (const line of textOf(blocks).split('\n')) {
    const [id, title, keyword, service, town, topic] = line.split('|').map((part) => part?.trim())
    if (!id || !title || !keyword || known.has(id)) continue
    if (!facts.services.some((s) => s.slug === service) || !TOPICS.includes(topic)) continue
    if (town !== 'none' && !facts.cities.some((c) => c.slug === town)) continue
    if ([...others, ...plan.topics].some((o) => o.title && (o.title.toLowerCase() === title.toLowerCase())))
      continue
    added.push({ id: slugify(id), title, keyword, service, town: town === 'none' ? null : town, topic, proposed: pacificDay() })
    known.add(id)
  }
  plan.topics.push(...added)
  savePlan(plan)
  summary.push(`Added ${added.length} new topics to autoblog/plan.json, since fewer than a week's worth were left. Edit or delete any of them in this pull request.`)
}

let open = plan.topics.filter((t) => !usedPlanIds.has(t.id))
if (open.length < count && !planOnly) {
  await proposeTopics(count - open.length)
  open = plan.topics.filter((t) => !usedPlanIds.has(t.id))
}
const chosen = open.slice(0, count)

/* ------------------------------------------------------------------ photos */

/** The graded site images for a service (content/pages/service-images.ts), never the real job photos there. */
async function siteImages(service) {
  const file = pathToFileURL(path.join(ROOT, 'apps/website_marketing/content/pages/service-images.ts')).href
  const { serviceImages } = await import(file).catch(
    () => ({ serviceImages: {} })
  )
  return Object.values(serviceImages[service] ?? {})
    .filter((image) => image?.src?.startsWith('/images/site/'))
    .map((image) => ({
      // The full-size file, without the -1200 card suffix.
      file: `apps/website_marketing/public${image.src.replace(/-1200\.webp$/, '.webp')}`,
      alt: image.alt,
    }))
    .filter((image) => existsSync(path.join(ROOT, image.file)))
}

const usedPhotos = new Set(posts.map((p) => p.meta.photo).filter(Boolean))
const photoUse = new Map()
for (const post of posts) if (post.meta.photo) photoUse.set(post.meta.photo, (photoUse.get(post.meta.photo) ?? 0) + 1)

const GENERIC = new Set(['tile', 'tiles', 'shower', 'showers', 'bathroom', 'with', 'and', 'the', 'for', 'how', 'what', 'wall', 'walls', 'floor'])
const words = (text) =>
  new Set(text.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter((w) => w.length > 2 && !GENERIC.has(w)))

/** A real job photo for the service from Sanity when one is unused, else a graded site image, least used first. */
async function pickPhoto(topic) {
  const jobs =
    (await sanityQuery(
      '*[_type == "project" && jobType == $service && count(photos[defined(asset)]) > 0] | order(_createdAt desc)[0...12]{ town, description, "asset": photos[defined(asset)][0].asset._ref, "alt": photos[defined(asset)][0].alt }',
      { service: topic.service }
    ).catch(() => [])) ?? []
  const job = jobs.find((j) => j.asset && !usedPhotos.has(`sanity:${j.asset}`))
  if (job) {
    usedPhotos.add(`sanity:${job.asset}`)
    const town = facts.cities.find((c) => c.slug === job.town)?.name ?? facts.site.county
    return {
      photo: `sanity:${job.asset}`,
      alt: job.alt || `${facts.services.find((s) => s.slug === topic.service)?.name} by ${facts.site.name} in ${town}`,
      job: { town, description: job.description },
    }
  }
  const images = await siteImages(topic.service)
  // The image whose description shares the most words with the topic, then the least used one.
  const uses = (file) => photoUse.get(file) ?? 0
  const want = words(`${topic.title} ${topic.keyword}`)
  const fit = (image) => [...words(image.alt)].filter((w) => want.has(w)).length - uses(image.file) * 0.6
  const image = images.sort((a, b) => fit(b) - fit(a))[0]
  if (!image) return { photo: '', alt: '' }
  photoUse.set(image.file, uses(image.file) + 1)
  return { photo: image.file, alt: image.alt }
}

/* ------------------------------------------------------------------ writing */

const rules = loadWritingRules(config)
const system = [
  rules,
  '',
  '## Business facts (the only facts about the business you may state)',
  `- Name: ${facts.site.name} (${facts.site.legalName}), licensed and bonded, ${facts.site.license.label} #${facts.site.license.number}.`,
  `- Based in ${facts.site.address.city}, Oregon. Serves ${facts.site.county}: ${facts.cities.map((c) => c.name).join(', ')}.`,
  `- Services: ${facts.services.map((s) => s.name).join(', ')}. Also general contracting.`,
  `- Free estimates. Hours: ${facts.site.hours.display}.`,
  '',
  '## How to answer',
  'Research first: use web search and web fetch to read two or three good sources on the question, and use what they say.',
  'Then reply with the finished post between <post> and </post>, and nothing after it, in this exact form:',
  '<post>',
  '---',
  'title: "The title"',
  'description: "The meta description"',
  '---',
  '',
  'The body in Markdown.',
  '</post>',
].join('\n')

function brief(topic, photo, revision) {
  const service = facts.services.find((s) => s.slug === topic.service)
  const town = facts.cities.find((c) => c.slug === topic.town)
  return [
    `Write a blog post for ${facts.site.name}. Today is ${pacificDay()}.`,
    '',
    `- Working title: ${topic.title}`,
    `- Search phrase it should answer: ${topic.keyword}`,
    `- Service: ${service.name}, which must be linked as /services/${service.slug}`,
    town ? `- Town: ${town.name}, Oregon, which must be named and linked as /locations/${town.slug}. Give the town real local substance from your research, never filler.` : '- Town: none. Write for all of Lane County.',
    photo.alt ? `- The post's photo shows: ${photo.alt}. Do not describe the photo as a Smile Tile job unless the brief says it is one.` : '- The post has no photo.',
    photo.job
      ? `- A real Smile Tile job you may mention, using only these facts: a ${service.name.toLowerCase()} in ${photo.job.town}. The crew wrote: "${photo.job.description}". Link it to /projects.`
      : '- No real job to mention.',
    '',
    'Site pages you may link to (use these paths exactly):',
    ...paths.map((p) => `- ${p.path}: ${p.label}`),
    '',
    'Already on the site or planned, so do not repeat these:',
    ...others.map((o) => `- ${o.title}`).filter((line) => line !== '- undefined'),
    ...(revision
      ? ['', 'Your first draft is below. Fix every problem listed, keep what works, and reply with the whole post again.', '', 'Problems:', ...revision.problems.map((p) => `- ${p}`), '', revision.draft]
      : []),
  ].join('\n')
}

function toPost(blocks, topic, photo, order) {
  const text = textOf(blocks)
  const inner = [...text.matchAll(/<post>([\s\S]*?)<\/post>/g)].at(-1)?.[1]?.trim()
  if (!inner) throw new Error('The reply had no <post> block.')
  const draft = parsePost(inner.endsWith('\n') ? inner : `${inner}\n`)
  const slug = slugify(draft.meta.title ?? topic.title)
  const queued = pacificDay()
  const meta = {
    title: draft.meta.title,
    description: draft.meta.description,
    slug,
    planId: topic.id,
    keyword: topic.keyword,
    service: topic.service,
    town: topic.town ?? '',
    topic: topic.topic,
    photo: photo.photo,
    photoAlt: photo.alt,
    queued,
  }
  return { file: `${queued}-${String(order).padStart(2, '0')}-${slug}.md`, meta, body: draft.body, raw: inner }
}

const written = []
const skipped = []
for (const [index, topic] of chosen.entries()) {
  const photo = await pickPhoto(topic)
  if (planOnly) {
    console.log(`${topic.id}: ${topic.title} | photo ${photo.photo || 'none'}`)
    continue
  }
  try {
    let blocks = await ask({ system, prompt: brief(topic, photo), tools: tools() })
    let sources = sourcesOf(blocks)
    let post = toPost(blocks, topic, photo, index + 1)
    let problems = checkPost(post, { config, paths, cities: facts.cities, services: facts.services, others, sources })
    if (problems.length > 0) {
      const again = await ask({ system, prompt: brief(topic, photo, { problems, draft: post.raw }), tools: tools() })
      blocks = [...blocks, ...again]
      sources = new Set([...sources, ...sourcesOf(again)])
      post = toPost(again, topic, photo, index + 1)
      problems = checkPost(post, { config, paths, cities: facts.cities, services: facts.services, others, sources })
    }
    if (problems.length > 0) {
      skipped.push({ topic, problems })
      continue
    }
    writeFileSync(path.join(POSTS_DIR, post.file), serializePost(post.meta, post.body))
    others.push({ title: post.meta.title, keyword: post.meta.keyword, slug: post.meta.slug })
    written.push(post)
    console.log(`Wrote ${post.file}`)
  } catch (error) {
    skipped.push({ topic, problems: [error.message] })
  }
}

function tools() {
  return [
    { type: 'web_search_20260318', name: 'web_search', max_uses: config.maxSearchesPerPost },
    { type: 'web_fetch_20260318', name: 'web_fetch', max_uses: config.maxSearchesPerPost },
  ]
}

if (planOnly) process.exit(0)

/* ------------------------------------------------------------------ pull request text */

const cost = usage.input * PRICE.input + usage.output * PRICE.output + usage.searches * PRICE.search
const lines = [
  `${written.length} new blog posts for the Smile Tile site, written ${pacificDay()}.`,
  '',
  '**Merging this pull request approves them.** The daily job then publishes one a day, oldest first. Nothing here is live until then.',
  '',
  'To review: open **Files changed**, read each post, and edit any file right here (the pencil on the file) or delete one you do not want. Comment with what to change, or close the pull request to drop the whole batch.',
  '',
  '| Post | Words | Photo |',
  '| --- | --- | --- |',
  ...written.map((p) => {
    const words = p.body.split(/\s+/).filter(Boolean).length
    const photo = p.meta.photo.startsWith('sanity:') ? 'real job photo' : p.meta.photo ? 'site image' : 'none'
    return `| ${p.meta.title} | ${words} | ${photo} |`
  }),
  '',
  ...(skipped.length
    ? ['Topics skipped because the draft failed the checks twice (they stay in the plan for next week):', ...skipped.map((s) => `- ${s.topic.title}: ${s.problems.join(' ')}`), '']
    : []),
  ...summary,
  '',
  `Writing cost about $${cost.toFixed(2)} (${usage.input.toLocaleString()} input and ${usage.output.toLocaleString()} output tokens, ${usage.searches} searches).`,
  '',
  'Check before merging: every outside link opens and says what the post claims, nothing reads like a job Smile Tile did not do, and the tone fits.',
]
const summaryFile = process.env['AUTOBLOG_SUMMARY']
if (summaryFile) writeFileSync(summaryFile, `${lines.join('\n')}\n`)
console.log(lines.join('\n'))
if (written.length === 0) process.exitCode = 1
