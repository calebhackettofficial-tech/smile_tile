/**
 * Checks every post waiting in autoblog/posts/ against the writing rules (autoblog/writing-rules.md).
 * Runs on each pull request that touches autoblog/, so an edit made during review is checked too.
 *
 *   node scripts/autoblog/check.mjs
 */

import { checkPost, linkablePaths, loadConfig, loadGuides, loadSite, markdownToBlocks, readPosts } from './lib.mjs'

const config = loadConfig()
const facts = await loadSite()
const guides = loadGuides()
const paths = linkablePaths(facts, guides)
const posts = readPosts()

let failed = 0
for (const post of posts) {
  const others = [
    ...guides.map((g) => ({ title: g.title, keyword: g.keyword, slug: g.slug })),
    ...posts.filter((p) => p !== post).map((p) => ({ title: p.meta.title, keyword: p.meta.keyword, slug: p.meta.slug })),
  ]
  const problems = checkPost(post, { config, paths, cities: facts.cities, services: facts.services, others })
  try {
    markdownToBlocks(post.body, facts.siteUrl, post.meta.slug ?? post.file)
  } catch (error) {
    problems.push(`The text could not be converted: ${error.message}`)
  }
  if (problems.length > 0) {
    failed++
    console.log(`::error file=autoblog/posts/${post.file}::${problems.join(' ')}`)
  } else console.log(`ok  ${post.file}`)
}
console.log(`${posts.length - failed} of ${posts.length} posts pass.`)
if (failed > 0) process.exit(1)
