/**
 * The daily publisher. Puts the next approved post from autoblog/posts/ on the site.
 *
 *   node scripts/autoblog/publish-today.mjs            publish today's post (needs SANITY_API_WRITE_TOKEN)
 *   node scripts/autoblog/publish-today.mjs --dry-run  say which post would go out, and change nothing
 *
 * At most one post a day, only on the days in autoblog/config.json, oldest file first. A post that is already in
 * Sanity, published or taken down at /post, is never sent again, so a post taken down stays down.
 * When the queue is empty, nothing goes out: posting only continues while someone keeps approving batches.
 */

import { readFileSync } from 'node:fs'
import path from 'node:path'

import {
  ROOT,
  checkPost,
  documentId,
  entryKey,
  linkablePaths,
  loadConfig,
  loadGuides,
  loadSite,
  markdownToBlocks,
  pacificDay,
  pacificWeekday,
  readPosts,
  sanityMutate,
  sanityPosts,
  sanityUploadImage,
} from './lib.mjs'

const dryRun = process.argv.includes('--dry-run')
if (!dryRun && !process.env['SANITY_API_WRITE_TOKEN']) {
  console.error('SANITY_API_WRITE_TOKEN is not set.')
  process.exit(1)
}

const config = loadConfig()
const facts = await loadSite()
const paths = linkablePaths(facts, loadGuides())
const today = pacificDay()
const weekday = pacificWeekday()

if (!config.publishDays.includes(weekday)) {
  console.log(`${weekday} is not a publishing day.`)
  process.exit(0)
}

const existing = await sanityPosts()
const ids = new Set(existing.map((p) => p.id.replace(/^(drafts|versions\.[^.]+)\./, '')))
const keys = new Set(existing.map((p) => entryKey(p.id)))
const ours = existing.filter((p) => p.id.replace(/^(drafts|versions\.[^.]+)\./, '').startsWith('autoblog-'))
if (ours.some((p) => !p.id.startsWith('drafts.') && pacificDay(new Date(p.createdAt)) === today)) {
  console.log(`A post already went out today (${today}).`)
  process.exit(0)
}

const posts = readPosts()
const queue = posts.filter((post) => {
  if (ids.has(documentId(post.meta.slug))) return false
  if (post.meta.publishOn && post.meta.publishOn > today) return false
  return true
})

let next
for (const post of queue) {
  const others = posts.filter((p) => p !== post).map((p) => ({ slug: p.meta.slug }))
  const problems = checkPost(post, { config, paths, cities: facts.cities, services: facts.services, others })
  if (keys.has(entryKey(documentId(post.meta.slug)))) problems.push('Its web address would clash with a post already on the site.')
  if (problems.length > 0) {
    console.warn(`Skipping ${post.file}: ${problems.join(' ')}`)
    continue
  }
  next = post
  break
}

if (!next) {
  console.log('No approved post is waiting. Merge the next weekly batch to keep posting.')
  process.exit(0)
}
const left = queue.length - 1
console.log(`${dryRun ? 'Would publish' : 'Publishing'} ${next.file}. ${left} more approved post${left === 1 ? '' : 's'} waiting.`)
if (left < 3) console.log('::warning::Fewer than three approved posts are left. Review and merge the open weekly batch.')
if (dryRun) process.exit(0)

/** The post's photo: a Sanity asset already there (a real job photo), or a site image uploaded now. */
async function photoField(meta) {
  if (!meta.photo) return undefined
  let asset = meta.photo.startsWith('sanity:') ? meta.photo.slice('sanity:'.length) : undefined
  if (!asset) {
    const file = path.join(ROOT, meta.photo)
    if (!file.startsWith(path.join(ROOT, 'apps/website_marketing/public/images/'))) throw new Error(`Photo path ${meta.photo} is outside the site images.`)
    const type = file.endsWith('.webp') ? 'image/webp' : file.endsWith('.png') ? 'image/png' : 'image/jpeg'
    asset = await sanityUploadImage(readFileSync(file), type, path.basename(file))
  }
  return { _type: 'image', asset: { _type: 'reference', _ref: asset }, ...(meta.photoAlt ? { alt: meta.photoAlt } : {}) }
}

const id = documentId(next.meta.slug)
const photo = await photoField(next.meta)
await sanityMutate([
  {
    createIfNotExists: {
      _id: id,
      _type: 'blogPost',
      title: next.meta.title,
      ...(photo ? { photo } : {}),
      body: markdownToBlocks(next.body, facts.siteUrl, id),
      topic: next.meta.topic,
      seo: { _type: 'seo', description: next.meta.description },
      // Read by content/pages/cms-posts.ts: show the guide author's name, like the written guides.
      ...(config.byline === 'guide' ? { byline: 'guide' } : {}),
    },
  },
])
console.log(`Published "${next.meta.title}" as ${id}. It shows on the site within about a minute.`)
