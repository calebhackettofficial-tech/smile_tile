'use client'

/**
 * Article header (reference: case-study-hero, js/4a21645.js): title on the left two thirds with a
 * "← Back to …" link sitting 30 px above it, date · author line and tag pills on the right third.
 * With a cover (`mediaLabel`) the cover fills the section behind a black gradient and the text turns white;
 * without one the header is plain on the page background.
 *
 * Reference page: articles/{slug} (with cover). No reveal animation in the reference.
 *
 * Library components: Link (back link), Tag via BlogTags.
 */

import { Link } from '@otesse/design-system'
import NextLink from 'next/link'
import type { ReactNode } from 'react'

import { AssetPlaceholder, type SiteImage } from '@/components/site/AssetPlaceholder'
import { routes } from '@/lib/routes'
import { titleCase } from '@/lib/title-case'

import { type BlogTag, BlogTags, formatShortDate } from './BlogIndexShared'
import styles from './ArticleHeader.module.css'

const c = (name: string): string => styles[name] ?? ''

export type ArticleHeaderProps = {
  title: string
  /** ISO date, YYYY-MM-DD; shown as MM.DD.YY. */
  date: string
  authorName: string
  tags: BlogTag[]
  /** Label of the full-bleed cover placeholder. Omit for the plain variant. */
  mediaLabel?: string
  /** Real cover image; shown behind the gradient. Setting it also makes the cover variant. */
  image?: SiteImage
  /** Default "← Back to Articles". */
  backLabel?: string
  /** Default routes.blog. */
  backHref?: string
  /** Default "Posted by". */
  postedByLabel?: string
  /** Line under the title (updated date, reading time, author). */
  details?: ReactNode
}

export function ArticleHeader({
  title,
  date,
  authorName,
  tags,
  mediaLabel,
  image,
  backLabel = '← Back to Articles',
  backHref = routes.blog,
  postedByLabel = 'Posted by',
  details,
}: ArticleHeaderProps) {
  const hasImage = mediaLabel !== undefined || image !== undefined
  return (
    <section
      className={`${c('hero')} ${hasImage ? c('hasImage') : ''}`}
      data-header-on-image={hasImage ? 'true' : undefined}
      data-hero="true"
    >
      {hasImage && (
        <div className={c('background')} aria-hidden="true">
          <AssetPlaceholder
            label={mediaLabel ?? image?.alt ?? ''}
            image={image}
            sizes="100vw"
            className={c('backgroundAsset')}
          />
        </div>
      )}
      <div className={c('inner')}>
        <div className={c('left')}>
          <h1 className={c('title')}>{titleCase(title)}</h1>
          {details ? <div className={c('details')}>{details}</div> : null}
          <Link
            href={backHref}
            color="inherit"
            underline="never"
            linkComponent={NextLink}
            classNames={{ root: c('back') }}
          >
            {titleCase(backLabel)}
          </Link>
        </div>
        <div className={c('right')}>
          {details ? null : (
            <p className={c('meta')}>
              {formatShortDate(date)} · {postedByLabel} {authorName}
            </p>
          )}
          <BlogTags tags={tags} />
        </div>
      </div>
    </section>
  )
}
