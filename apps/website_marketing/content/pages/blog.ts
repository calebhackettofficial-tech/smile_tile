import type { ArticleHeaderProps } from '@/components/site/ArticleHeader'
import type { BlogIndexProps } from '@/components/site/BlogIndex'
import { BLOG_POSTS_PLACEHOLDER } from '@/components/site/BlogIndexPlaceholder'
import type { BlogPost, BlogRelatedPostsProps } from '@/components/site/BlogIndexShared'
import type { TextFormattedProps } from '@/components/site/TextFormatted'
import {
  ARTICLE_BODY_PLACEHOLDER,
  ARTICLE_NOTE_PLACEHOLDER,
  ARTICLE_SUMMARY_PLACEHOLDER,
} from '@/components/site/TextFormattedPlaceholder'
import type { TextModuleProps } from '@/components/site/TextModule'
import { ARTICLE_SLUGS } from '@/lib/routes'

/** Blog hub (reference pages/articles.html): title, search, popular tags, ten posts. */
export const blogIndexContent = {
  title: 'Articles',
  posts: BLOG_POSTS_PLACEHOLDER,
} satisfies BlogIndexProps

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

const RELATED_COUNT = 4

/** The four posts after this one in the hub list, wrapping round. */
function relatedPosts(slug: string): BlogPost[] {
  const index = BLOG_POSTS_PLACEHOLDER.findIndex((p) => p.slug === slug)
  const others: BlogPost[] = []
  for (let i = 1; others.length < RELATED_COUNT && i < BLOG_POSTS_PLACEHOLDER.length; i += 1) {
    const post = BLOG_POSTS_PLACEHOLDER[(index + i) % BLOG_POSTS_PLACEHOLDER.length]
    if (post && post.slug !== slug) others.push(post)
  }
  return others
}

function articleContent(post: BlogPost): ArticleContent {
  return {
    header: {
      title: post.title,
      date: post.date,
      authorName: post.author.name,
      tags: post.tags,
      mediaLabel: 'Article cover 16:9',
    },
    summary: {
      heading:
        'Placeholder headline sentence that sums up the article and its main announcement in one line.',
      largeHeading: true,
      blocks: ARTICLE_SUMMARY_PLACEHOLDER,
    },
    quote: {
      text: '“Placeholder quote from a company leader about why this work matters, what it shows about the product and the team, and how it fits the plan for the years ahead. Placeholder words continue here to match the length of the reference quote, closing on the value it brings to customers.”',
      footer: '- Person Name, Title at Company Name',
    },
    body: {
      blocks: ARTICLE_BODY_PLACEHOLDER,
      cta: { label: 'Read the full press release', href: '#', external: true },
    },
    note: {
      blocks: ARTICLE_NOTE_PLACEHOLDER,
    },
    related: {
      title: 'You might also like...',
      posts: relatedPosts(post.slug),
    },
  }
}

/** Per-slug article content, keyed by every slug in ARTICLE_SLUGS that has a hub post. */
export const articleContentBySlug: ReadonlyMap<string, ArticleContent> = new Map(
  ARTICLE_SLUGS.flatMap((slug) => {
    const post = BLOG_POSTS_PLACEHOLDER.find((p) => p.slug === slug)
    return post ? [[slug, articleContent(post)] as const] : []
  })
)
