'use client'

/**
 * Building blocks shared by the guides overview (BlogIndex), the article header (ArticleHeader) and the article's
 * related posts: tag pills, the grid card and the card grid.
 *
 * Reference: case-study-tags (js/7fd69c0.js), case-study-card + case-studies-grid (js/45598a1.js),
 * case-study-card-list + case-studies-list (js/5f93598.js). Card hover: the square media rounds to
 * --radius-large over 0.25 s and the title turns grey3 (CSS only, no JS).
 *
 * Library components: Tag inside Link (tag pills), Card (grid card and list row), Link (card, title and author
 * links).
 */

import { Card, Link, Tag } from '@otesse/design-system'
import NextLink from 'next/link'
import type { ReactNode } from 'react'

import { AssetPlaceholder, type SiteImage } from '@/components/site/AssetPlaceholder'
import { routes } from '@/lib/routes'
import { titleCase } from '@/lib/title-case'

import styles from './BlogIndexShared.module.css'

const c = (name: string): string => styles[name] ?? ''

export type BlogTag = {
  label: string
  /** Tag archive link. There is no tag route yet, so tags without it render as plain text. */
  href?: string
}

export type BlogAuthor = {
  name: string
  /** Author archive link. There is no author route yet; without it the name renders as plain text. */
  href?: string
}

/**
 * Heading level of the card titles. Default h3 (under an h2 section title, as on the article's related posts).
 * The blog hub passes h2, since its only h1 is the page title.
 */
export type HeadingLevel = 2 | 3

export type BlogPost = {
  slug: string
  title: string
  /** ISO date, YYYY-MM-DD. */
  date: string
  author: BlogAuthor
  tags: BlogTag[]
  /** Label of the square cover placeholder. Omit for a post without a cover. */
  mediaLabel?: string
  /** Real square cover; renders instead of the placeholder. Setting it also shows the cover. */
  image?: SiteImage
  /** Page views, used by "Most popular" sorting. */
  views?: number
}

/** True when a post has a cover slot (placeholder label or real image). */
export function hasPostMedia(post: BlogPost): boolean {
  return post.mediaLabel !== undefined || post.image !== undefined
}

/** "2026-10-30" -> "10.30.26" (grid card, article header). */
export function formatShortDate(iso: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso)
  if (!m) return '--.--.--'
  return `${m[2]}.${m[3]}.${(m[1] ?? '').slice(-2)}`
}

export type BlogTagsProps = { tags: BlogTag[]; className?: string }

export function BlogTags({ tags, className }: BlogTagsProps) {
  if (!tags.length) return null
  return (
    <ul className={`${c('tags')} ${className ?? ''}`}>
      {tags.map((tag, i) => (
        <li key={`${tag.label}-${i}`}>
          {tag.href ? (
            <Link
              href={tag.href}
              color="inherit"
              underline="never"
              linkComponent={NextLink}
              classNames={{ root: c('tagLink') }}
            >
              <Tag variant="filled" size="sm" classNames={{ root: c('tag') }}>
                {titleCase(tag.label)}
              </Tag>
            </Link>
          ) : (
            <Tag variant="filled" size="sm" classNames={{ root: c('tag') }}>
              {titleCase(tag.label)}
            </Tag>
          )}
        </li>
      ))}
    </ul>
  )
}

function AuthorName({ author }: { author: BlogAuthor }) {
  return author.href ? (
    <Link
      href={author.href}
      color="inherit"
      underline="never"
      linkComponent={NextLink}
      classNames={{ root: `${c('textLink')} ${c('author')}` }}
    >
      {author.name}
    </Link>
  ) : (
    <span className={c('author')}>{author.name}</span>
  )
}

/** A text-styled link: the library Link with the site's inherited type. */
function PlainLink({
  href,
  className,
  hidden = false,
  children,
}: {
  href: string
  className?: string
  hidden?: boolean
  children: ReactNode
}) {
  return (
    <Link
      href={href}
      color="inherit"
      underline="never"
      linkComponent={NextLink}
      classNames={{ root: `${c('textLink')} ${className ?? ''}` }}
      {...(hidden ? { tabIndex: -1, 'aria-hidden': true } : {})}
    >
      {children}
    </Link>
  )
}

/** Columns at each width: the grid is 1 column on phones, 2 from tablet, 3-5 on desktop (BlogIndexShared.module.css). */
const GRID_SIZES: Record<3 | 4 | 5, string> = {
  3: '(min-width: 1180px) 33vw, (min-width: 768px) 50vw, 100vw',
  4: '(min-width: 1180px) 25vw, (min-width: 768px) 50vw, 100vw',
  5: '(min-width: 1180px) 20vw, (min-width: 768px) 50vw, 100vw',
}

export function BlogCard({
  post,
  headingLevel = 3,
  sizes = '100vw',
}: {
  post: BlogPost
  headingLevel?: HeadingLevel
  sizes?: string
}) {
  const href = routes.article(post.slug)
  const HeadingTag = headingLevel === 2 ? 'h2' : 'h3'
  return (
    <Card
      variant="ghost"
      padding="none"
      radius="none"
      density="compact"
      // Hover zoom/rounding stays a page-level CSS rule on the media wrapper. DS gap: Card.mediaHoverZoom
      media={
        hasPostMedia(post) ? (
          <PlainLink href={href} className={c('cardMedia')} hidden>
            <AssetPlaceholder
              label={post.mediaLabel ?? ''}
              image={post.image}
              sizes={sizes}
              className={c('cardAsset')}
            />
          </PlainLink>
        ) : undefined
      }
      eyebrow={
        <>
          {formatShortDate(post.date)} · Posted by <AuthorName author={post.author} />
        </>
      }
      title={
        <PlainLink href={href}>
          <HeadingTag className={c('cardTitle')}>{titleCase(post.title)}</HeadingTag>
        </PlainLink>
      }
      footer={<BlogTags tags={post.tags} />}
      classNames={{
        root: c('card'),
        media: c('cardMediaSlot'),
        content: c('cardContent'),
        header: c('cardHeader'),
        eyebrow: c('cardMeta'),
        title: c('cardTitleSlot'),
      }}
    />
  )
}

export type BlogGridProps = {
  posts: BlogPost[]
  columns?: 3 | 4 | 5
  headingLevel?: HeadingLevel
  /** Image sizes override; defaults from the column count. */
  sizes?: string
}

export function BlogGrid({ posts, columns = 3, headingLevel = 3, sizes }: BlogGridProps) {
  const imageSizes = sizes ?? GRID_SIZES[columns]
  return (
    <div className={`${c('grid')} ${c(`cols${columns}`)}`}>
      {posts.map((post, i) => (
        <BlogCard
          key={`${post.slug}-${i}`}
          post={post}
          headingLevel={headingLevel}
          sizes={imageSizes}
        />
      ))}
    </div>
  )
}

export type BlogRelatedPostsProps = {
  /** "You might also like..." in the reference. */
  title: string
  /** The first four are shown. */
  posts: BlogPost[]
}

/** case-study-related-posts (js/4a21645.js): four-column grid under an article; a swipe row on mobile. */
export function BlogRelatedPosts({ title, posts }: BlogRelatedPostsProps) {
  const items = posts.slice(0, 4)
  if (!items.length) return null
  return (
    <section className={c('related')}>
      <div className={c('relatedInner')}>
        <h2 className={c('relatedTitle')}>{titleCase(title)}</h2>
        {/* Phones swipe a row of 85vw cards (BlogIndexShared.module.css), so they ask for 85vw. */}
        <BlogGrid
          posts={items}
          columns={4}
          sizes="(min-width: 1180px) 25vw, (min-width: 768px) 50vw, 85vw"
        />
      </div>
    </section>
  )
}
