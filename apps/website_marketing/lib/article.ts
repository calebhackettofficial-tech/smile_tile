/**
 * Pure helpers for the guide (article) page: heading ids and the "On this page" list, the date line,
 * the word count and reading time. No DOM and no browser locale, so server and client render the same text.
 */

import type { RichBlock, RichInline } from '@/components/site/TextFormatted'
import type { ArticleContent } from '@/content/pages/blog'

/** Id of the reading column. The progress bar in the "On this page" panel reads its position. */
export const ARTICLE_COLUMN_ID = 'article-text'

/** Reading speed behind the "N min read" line. */
export const READING_WPM = 225

/** Ids the article page already uses, so a body heading never collides with them. */
const RESERVED_IDS: readonly string[] = [
  'main-content',
  ARTICLE_COLUMN_ID,
  'key-takeaways',
  'questions',
]

/** URL-safe slug from heading text: "Glass & Mosaic Tile" -> "glass-mosaic-tile". */
export function headingSlug(text: string): string {
  const slug = text
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
  return slug || 'section'
}

/**
 * Copies the blocks with an id on every h2. A repeated heading gets -2, -3. Used by TextFormatted
 * (headingIds) and by articleHeadings, so the rendered ids and the list always agree.
 */
export function withHeadingIds(blocks: readonly RichBlock[]): RichBlock[] {
  const taken = new Set<string>(RESERVED_IDS)
  return blocks.map((block) => {
    if (block.type !== 'heading' || block.level !== 2) return block
    const base = headingSlug(block.text)
    let id = base
    for (let n = 2; taken.has(id); n += 1) id = `${base}-${n}`
    taken.add(id)
    return { ...block, id }
  })
}

/** Every h2 in the blocks, in order, as anchor targets. */
export function articleHeadings(blocks: readonly RichBlock[]): { id: string; text: string }[] {
  return withHeadingIds(blocks).flatMap((block) =>
    block.type === 'heading' && block.level === 2 && block.id
      ? [{ id: block.id, text: block.text }]
      : []
  )
}

/** "2026-12-02" -> "December 2, 2026". Fixed en-US and UTC so the server and the browser print the same. */
export function formatArticleDate(iso: string): string {
  const day = new Date(`${iso.slice(0, 10)}T00:00:00Z`)
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(day)
}

function inlineText(content: RichInline): string {
  if (typeof content === 'string') return content
  return content.map((span) => (typeof span === 'string' ? span : span.text)).join('')
}

function blocksText(blocks: readonly RichBlock[]): string {
  return blocks
    .map((block) => {
      switch (block.type) {
        case 'paragraph':
          return inlineText(block.content)
        case 'heading':
          return block.text
        case 'list':
          return block.items.map(inlineText).join(' ')
      }
    })
    .join(' ')
}

/** Words in every text part of a guide: summary, quote, body, note, takeaways and FAQ. */
export function articleWordCount(content: ArticleContent): number {
  const parts: string[] = [
    content.summary.heading ?? '',
    blocksText(content.summary.blocks),
    content.quote.text ?? '',
    content.quote.footer ?? '',
    blocksText(content.body.blocks),
    content.body.footer ?? '',
    blocksText(content.note.blocks),
    ...(content.takeaways ?? []),
    ...(content.faq ?? []).flatMap((item) => [item.question, item.answer]),
  ]
  return parts.join(' ').split(/\s+/).filter(Boolean).length
}

/** Whole minutes at READING_WPM, never below one. */
export function readingMinutes(words: number): number {
  return Math.max(1, Math.round(words / READING_WPM))
}
