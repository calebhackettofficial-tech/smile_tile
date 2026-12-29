import type { GuideEntry } from '@/components/site/BlogIndex'
import type { BlogPost } from '@/components/site/BlogIndexShared'
import type { RichBlock, RichSpan } from '@/components/site/TextFormatted'
import { articleContentBySlug, blogIndexContent, type ArticleContent } from '@/content/pages/blog'
import { articleWordCount, readingMinutes } from '@/lib/article'
import {
  cmsPhoto,
  entrySlug,
  excerpt,
  findEntry,
  getCmsPosts,
  text,
  type CmsBlock,
  type CmsPost,
} from '@/lib/cms'
import { ORIGIN } from '@/lib/seo'
import { site } from '@/lib/site'

/**
 * Blog posts added on the posting page (/post) or in the Studio (title, photo, text), in the same shape as the guides in
 * content/articles/ so both use one page and one list.
 */

const RELATED_COUNT = 4
const DEK_MAX = 180

const SAFE_LINK = /^(https?:|mailto:|tel:)/i

/** The calendar day in Oregon, so an evening post is not dated tomorrow. */
const OREGON_DAY = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'America/Los_Angeles',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
})
const day = (iso: string): string => OREGON_DAY.format(new Date(iso))

function toSpans(block: CmsBlock): RichSpan[] {
  return (block.children ?? []).flatMap((child): RichSpan[] => {
    if (!child.text) return []
    const marks = child.marks ?? []
    const href = block.markDefs?.find((def) => def._type === 'link' && marks.includes(def._key))?.href
    const link =
      href && SAFE_LINK.test(href)
        ? { href, external: /^http/i.test(href) && !href.startsWith(ORIGIN) }
        : {}
    return [
      {
        text: child.text,
        bold: marks.includes('strong'),
        italic: marks.includes('em'),
        ...link,
      },
    ]
  })
}

const plainText = (block: CmsBlock): string =>
  (block.children ?? []).map((child) => child.text ?? '').join('')

/** Studio text to the site's rich-text blocks. Empty lines are dropped; neighbouring list lines join into one list. */
export function toRichBlocks(body: readonly CmsBlock[]): RichBlock[] {
  const blocks: RichBlock[] = []
  let openList: 'bullet' | 'number' | undefined
  for (const block of body) {
    if (block._type !== 'block' || plainText(block).trim() === '') continue
    if (block.listItem === 'bullet' || block.listItem === 'number') {
      const last = blocks.at(-1)
      if (openList === block.listItem && last?.type === 'list') last.items.push(toSpans(block))
      else blocks.push({ type: 'list', ordered: block.listItem === 'number', items: [toSpans(block)] })
      openList = block.listItem
      continue
    }
    openList = undefined
    blocks.push(
      block.style === 'h2'
        ? { type: 'heading', level: 2, text: plainText(block).trim() }
        : { type: 'paragraph', content: toSpans(block) }
    )
  }
  return blocks
}

type PostEntry = { post: BlogPost; guide: GuideEntry; content: ArticleContent; metaTitle: string }

function toEntry(cms: CmsPost): PostEntry {
  const title = text(cms.title, 'Blog post')
  const slug = entrySlug(title, cms.id)
  const image = cmsPhoto(cms.photo, title)
  const date = day(cms.createdAt)
  const updated = day(cms.updatedAt)
  const tags = cms.topic ? [{ label: cms.topic }] : []
  // Posts from the daily blog pipeline (autoblog/) carry the guide author's byline, like the written guides.
  const authorName = cms.byline === 'guide' ? site.guideAuthor.name : site.name
  const firstText = (cms.body ?? [])
    .filter((block) => block._type === 'block' && block.style !== 'h2' && !block.listItem)
    .map(plainText)
    .join(' ')

  const post: BlogPost = {
    slug,
    title,
    date,
    author: { name: authorName },
    tags,
    ...(image ? { image } : {}),
  }
  const content: ArticleContent = {
    header: { title, date, authorName, tags, ...(image ? { image } : {}) },
    summary: { blocks: [] },
    quote: { text: '' },
    body: { blocks: toRichBlocks(cms.body ?? []) },
    note: { blocks: [] },
    related: { title: 'You might also like...', posts: [] },
    updated,
    description: text(cms.seo?.description, excerpt(firstText) || title),
  }
  return {
    post,
    content,
    metaTitle: text(cms.seo?.title, title),
    guide: {
      ...post,
      dek: excerpt(firstText, DEK_MAX),
      updated,
      readMinutes: readingMinutes(articleWordCount(content)),
    },
  }
}

/** The blog page: Studio posts and the written guides together, newest first. */
export async function getBlogGuides(): Promise<GuideEntry[]> {
  const added = (await getCmsPosts()).map((post) => toEntry(post).guide)
  return [...added, ...blogIndexContent.guides].sort((a, b) => b.date.localeCompare(a.date))
}

export type ArticlePageContent = {
  /** The canonical slug. Differs from the requested one after a title edit in the Studio. */
  slug: string
  metaTitle: string
  content: ArticleContent
}

/** One article: a written guide from content/articles/, else a Studio post with the newest others as related. */
export async function getArticlePage(slug: string): Promise<ArticlePageContent | undefined> {
  const written = articleContentBySlug.get(slug)
  if (written) return { slug, metaTitle: written.header.title, content: written }

  const cms = findEntry(await getCmsPosts(), slug)
  if (!cms) return undefined
  const entry = toEntry(cms)
  const others = (await getBlogGuides()).filter((guide) => guide.slug !== entry.post.slug)
  return {
    slug: entry.post.slug,
    metaTitle: entry.metaTitle,
    content: {
      ...entry.content,
      related: { ...entry.content.related, posts: others.slice(0, RELATED_COUNT) },
    },
  }
}
