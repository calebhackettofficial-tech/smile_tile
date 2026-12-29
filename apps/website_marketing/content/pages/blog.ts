import type { SiteImage } from '@/components/site/AssetPlaceholder'
import type { ArticleHeaderProps } from '@/components/site/ArticleHeader'
import type { BlogIndexProps, GuideEntry } from '@/components/site/BlogIndex'
import type { BlogPost, BlogRelatedPostsProps } from '@/components/site/BlogIndexShared'
import type { TextFormattedProps } from '@/components/site/TextFormatted'
import type { TextModuleProps } from '@/components/site/TextModule'
import * as bathroomRemodelCostLaneCounty from '@/content/articles/bathroom-remodel-cost-lane-county'
import * as bathroomRemodelPermitOregon from '@/content/articles/bathroom-remodel-permit-oregon'
import * as curblessShowerGuide from '@/content/articles/curbless-shower-guide'
import * as epoxyVsCementGrout from '@/content/articles/epoxy-vs-cement-grout'
import * as stainedGlassInShowers from '@/content/articles/stained-glass-in-showers'
import * as howLongDoesABathroomRemodelTake from '@/content/articles/how-long-does-a-bathroom-remodel-take'
import * as showerBenchIdeas from '@/content/articles/shower-bench-ideas'
import * as showerNicheGuide from '@/content/articles/shower-niche-guide'
import * as showerWaterproofingExplained from '@/content/articles/shower-waterproofing-explained'
import * as tubToShowerConversionCost from '@/content/articles/tub-to-shower-conversion-cost'
import { ARTICLE_IMAGE_READY } from '@/content/pages/article-images'

export type ArticleContent = {
  header: ArticleHeaderProps
  /** Summary: textFormatted with the large heading. */
  summary: TextFormattedProps
  /** Quote: module-text with no eyebrow and an attribution footer. */
  quote: TextModuleProps
  /** Body: textFormatted ending with the external CTA. */
  body: TextFormattedProps
  /** Forward-looking note: textFormatted with no heading. */
  note: TextFormattedProps
  related: BlogRelatedPostsProps
  /**
   * AEO fields (seo_strategy/seo_content/article-format.md). Optional until every article carries them;
   * the article page renders each block only when present.
   */
  /** Key takeaways: 2-3 answer-first sentences, primary fact first. Speakable target. */
  takeaways?: readonly string[]
  /** 5-8 questions; each answer one plain paragraph of 30-60 words. Emitted as FAQPage. */
  faq?: readonly { question: string; answer: string }[]
  /** Last meaningful edit, YYYY-MM-DD: schema dateModified and sitemap lastmod. */
  updated?: string
  /** Primary keyword the article targets (one per article). Not rendered. */
  primaryKeyword?: string
  /** Meta and JSON-LD description, 120 to 155 characters. Unset, the summary heading is used. */
  description?: string
}

/** Shape every article file in content/articles/ exports. */
type ArticleModule = {
  post: BlogPost
  content: Omit<ArticleContent, 'related'>
}

const ARTICLE_MODULES: readonly ArticleModule[] = [
  bathroomRemodelCostLaneCounty,
  bathroomRemodelPermitOregon,
  curblessShowerGuide,
  epoxyVsCementGrout,
  stainedGlassInShowers,
  howLongDoesABathroomRemodelTake,
  showerBenchIdeas,
  showerNicheGuide,
  showerWaterproofingExplained,
  tubToShowerConversionCost,
]

const RELATED_COUNT = 4

/** The cover for a slug, once its image file is listed in article-images.ts. */
function coverImage(slug: string, alt: string): SiteImage | undefined {
  const cover = ARTICLE_IMAGE_READY[slug]
  if (!cover) return undefined
  return { src: cover === true ? `/images/site/articles/${slug}.webp` : cover, alt }
}

const articles = ARTICLE_MODULES.map(({ post, content }) => {
  const image = coverImage(post.slug, content.header.mediaLabel ?? post.title)
  return {
    post: image ? { ...post, image } : post,
    content: image ? { ...content, header: { ...content.header, image } } : content,
  }
})

/** Newest first. ISO dates sort correctly as strings. */
const sortedArticles = [...articles].sort((a, b) => b.post.date.localeCompare(a.post.date))

/** Hub list: every post, newest first. */
const posts: BlogPost[] = sortedArticles.map((article) => article.post)

/** The four posts after this one in the hub list, wrapping round. */
function relatedPosts(slug: string): BlogPost[] {
  const index = posts.findIndex((p) => p.slug === slug)
  const others: BlogPost[] = []
  for (let i = 1; others.length < RELATED_COUNT && i < posts.length; i += 1) {
    const post = posts[(index + i) % posts.length]
    if (post && post.slug !== slug) others.push(post)
  }
  return others
}

/** Per-slug article content, keyed by slug, with related posts. */
export const articleContentBySlug: ReadonlyMap<string, ArticleContent> = new Map(
  sortedArticles.map(({ post, content }): [string, ArticleContent] => [
    post.slug,
    {
      ...content,
      related: {
        title: 'You might also like...',
        posts: relatedPosts(post.slug),
      },
    },
  ])
)

const WORDS_PER_MINUTE = 200
/** Keys whose string values are visible text in a content tree. Link targets and image sources are skipped. */
const TEXT_KEYS: ReadonlySet<string> = new Set(['heading', 'text', 'content', 'items', 'blocks'])

/** Words of visible text in a content tree (headings, paragraphs, list items). */
function countWords(node: unknown): number {
  if (typeof node === 'string') return node.split(/\s+/).filter(Boolean).length
  if (Array.isArray(node)) return node.reduce<number>((sum, item) => sum + countWords(item), 0)
  if (node !== null && typeof node === 'object') {
    return Object.entries(node).reduce(
      (sum, [key, value]) => (TEXT_KEYS.has(key) ? sum + countWords(value) : sum),
      0
    )
  }
  return 0
}

/** Whole minutes at 200 words a minute, never less than one. */
function readMinutes(content: Omit<ArticleContent, 'related'>): number {
  const words = countWords([content.summary, content.quote, content.body, content.note])
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE))
}

/** Hub entries: every post with its summary dek, its updated date (falls back to the publish date) and read time. */
const guides: GuideEntry[] = sortedArticles.map(({ post, content }) => ({
  ...post,
  dek: content.summary.heading ?? content.header.title,
  updated: content.updated ?? post.date,
  readMinutes: readMinutes(content),
}))

/** Guides overview (/blog). The featured guide is the newest post unless a slug is set here. */
export const blogIndexContent: BlogIndexProps & { posts: BlogPost[] } = {
  title: 'Tile and bathroom guides',
  intro:
    'Plain answers on showers, waterproofing, grout and remodel costs in Lane County, written by the people who set the tile.',
  featuredSlug: sortedArticles[0]?.post.slug ?? '',
  guides,
  posts,
}
