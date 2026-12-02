import type { SiteImage } from '@/components/site/AssetPlaceholder'
import type { ArticleHeaderProps } from '@/components/site/ArticleHeader'
import type { BlogIndexProps } from '@/components/site/BlogIndex'
import type { BlogPost, BlogRelatedPostsProps } from '@/components/site/BlogIndexShared'
import type { TextFormattedProps } from '@/components/site/TextFormatted'
import type { TextModuleProps } from '@/components/site/TextModule'
import * as bathroomRemodelCostLaneCounty from '@/content/articles/bathroom-remodel-cost-lane-county'
import * as bathroomRemodelPermitOregon from '@/content/articles/bathroom-remodel-permit-oregon'
import * as curblessShowerGuide from '@/content/articles/curbless-shower-guide'
import * as epoxyVsCementGrout from '@/content/articles/epoxy-vs-cement-grout'
import * as glassMosaicTileShowers from '@/content/articles/glass-mosaic-tile-showers'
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
  glassMosaicTileShowers,
  howLongDoesABathroomRemodelTake,
  showerBenchIdeas,
  showerNicheGuide,
  showerWaterproofingExplained,
  tubToShowerConversionCost,
]

const RELATED_COUNT = 4

/** The cover for a slug, once its image file is listed in article-images.ts. */
function coverImage(slug: string, alt: string): SiteImage | undefined {
  return ARTICLE_IMAGE_READY[slug] ? { src: `/images/site/articles/${slug}.webp`, alt } : undefined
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

/** Blog hub (reference pages/articles.html): title, search, popular tags, all posts. */
export const blogIndexContent = {
  title: 'Guides',
  posts,
} satisfies BlogIndexProps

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
