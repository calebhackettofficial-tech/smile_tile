'use client'

/**
 * module-textFormatted: an eyebrow heading beside (or above) a rich-text body, with an optional footer line and CTA.
 * Rich text comes in as structured blocks (headings, paragraphs, lists, links), never as raw HTML.
 *
 * Reference pages and variants:
 * - legal/privacy-policy, legal/terms-of-use, legal/cookie-policy: one module each, `align="center"`, page title as
 *   the small eyebrow, `isFirst` (240 px top padding, 130 px on mobile). Bodies use h2/h3, paragraphs, bullet
 *   lists, bold text and links.
 * - articles/{slug}: three modules, `align="right"` (default). The first has `largeHeading` (32 px light heading
 *   in place of the eyebrow) and `isFirst`; the second ends with a CTA ("Read the full press release"); the
 *   others have no heading. Bodies use bold, italic, bullet lists and an external dotted-underline link.
 * - `align="left"` exists in the reference CMS (column layout, eyebrow above body) and is supported.
 *
 * Animation (js/eb8d2c2.js + js/d66f3a0.js): v-animate-in on the eyebrow (delay 0) and on the content (delay 0.2),
 * as design-system `Motion preset="in-view-up"`.
 *
 * Library components: Motion (reveal), TextBlock (rich-text root), Link (inline links and the pill CTA).
 */

import { Link, Motion, TextBlock } from '@otesse/design-system'
import NextLink from 'next/link'
import { LinkLabel } from './LinkLabel'
import { Fragment, type ReactNode } from 'react'

import { withHeadingIds } from '@/lib/article'
import { titleCase } from '@/lib/title-case'

import { REVEAL } from './TextFormattedAnimate'
import styles from './TextFormatted.module.css'

/** A guide opens on a large heading that is a full summary sentence; past this many characters it stays as typed. */
const SENTENCE_HEADING = 100

const c = (name: string): string => styles[name] ?? ''

/** A run of inline text. Plain strings are unstyled text. */
export type RichSpan =
  | string
  | {
      text: string
      bold?: boolean
      italic?: boolean
      /** Internal hrefs come from routes.*; external links get the dotted underline and open in a new tab. */
      href?: string
      external?: boolean
    }

/** One line of inline content: a single string or a list of spans. */
export type RichInline = string | RichSpan[]

export type RichBlock =
  | { type: 'paragraph'; content: RichInline }
  /** `id` is set on h2 blocks by withHeadingIds (TextFormatted headingIds). */
  | { type: 'heading'; level: 2 | 3; text: string; id?: string }
  | { type: 'list'; ordered?: boolean; items: RichInline[] }

export type RichTextProps = {
  blocks: RichBlock[]
  /** The reference's `apply-styles` (`.rich-text.is-styled`): 16 px light body and the block rhythm. Default true. */
  styled?: boolean
  className?: string
}

function renderSpan(span: RichSpan, key: number): ReactNode {
  if (typeof span === 'string') return <Fragment key={key}>{span}</Fragment>
  let node: ReactNode = span.text
  if (span.italic) node = <em>{node}</em>
  if (span.bold) node = <strong>{node}</strong>
  if (span.href !== undefined) {
    node = (
      <Link
        href={span.href}
        color="inherit"
        underline="never"
        external={span.external ?? false}
        showExternalIcon={false}
        linkComponent={span.external ? 'a' : NextLink}
        classNames={{ root: `${c('link')} ${span.external ? c('external') : ''}` }}
      >
        <LinkLabel external={span.external ?? false}>{node}</LinkLabel>
      </Link>
    )
  }
  return <Fragment key={key}>{node}</Fragment>
}

function renderInline(content: RichInline): ReactNode {
  if (typeof content === 'string') return content
  return content.map(renderSpan)
}

function renderBlock(block: RichBlock, key: number): ReactNode {
  switch (block.type) {
    case 'paragraph':
      return <p key={key}>{renderInline(block.content)}</p>
    case 'heading':
      return block.level === 2 ? (
        <h2 key={key} id={block.id}>
          {titleCase(block.text)}
        </h2>
      ) : (
        <h3 key={key}>{titleCase(block.text)}</h3>
      )
    case 'list': {
      const items = block.items.map((item, i) => <li key={i}>{renderInline(item)}</li>)
      return block.ordered ? <ol key={key}>{items}</ol> : <ul key={key}>{items}</ul>
    }
  }
}

/** The reference's RichText component. Also used by the team bio overlay. */
export function RichText({ blocks, styled = true, className }: RichTextProps) {
  const classes = [c('richText'), styled ? c('styled') : '', className ?? '']
    .filter(Boolean)
    .join(' ')
  return (
    <TextBlock align="left" maxWidth="none" spacing="none" className={classes}>
      <div className={c('flow')}>{blocks.map(renderBlock)}</div>
    </TextBlock>
  )
}

export type TextFormattedProps = {
  /** Eyebrow heading (small mono caption with a square), or a 32 px heading when `largeHeading`. */
  heading?: string
  largeHeading?: boolean
  /** right: eyebrow left, body right (default). center: stacked and centred. left: stacked, left-aligned. */
  align?: 'left' | 'center' | 'right'
  blocks: RichBlock[]
  /** Mono uppercase line under the body. */
  footer?: string
  cta?: { label: string; href: string; external?: boolean }
  /** Give every h2 an id (headingSlug of its text) for the "On this page" links. Guide bodies only. */
  headingIds?: boolean
  /** Inside the guide reading column: no section padding, full-width content. */
  inColumn?: boolean
  /** First module on the page: 240 px top padding (130 px on mobile), and the heading renders as the page h1. */
  isFirst?: boolean
  /**
   * First-module top spacing (240 px, 130 px on mobile) without making the heading the page h1. For a module that
   * follows another h1, e.g. the article body under ArticleHeader. `isFirst` implies it.
   */
  firstSpacing?: boolean
  id?: string
}

const ALIGN_CLASS = { left: 'alignLeft', center: 'alignCenter', right: 'alignRight' } as const

export function TextFormatted({
  heading,
  largeHeading = false,
  align = 'right',
  blocks,
  footer,
  cta,
  isFirst = false,
  firstSpacing = false,
  headingIds = false,
  inColumn = false,
  id,
}: TextFormattedProps) {
  const Heading = isFirst ? 'h1' : 'h2'
  const rendered = headingIds ? withHeadingIds(blocks) : blocks

  return (
    <section
      id={id}
      className={`${c('section')} ${isFirst || firstSpacing ? c('isFirst') : ''} ${inColumn ? c('inColumn') : ''}`}
    >
      <div className={`${c('inner')} ${c(ALIGN_CLASS[align])}`}>
        <Motion
          preset="in-view-up"
          {...REVEAL}
          className={`${c('eyebrow')} ${largeHeading ? c('eyebrowLarge') : ''}`}
        >
          {heading ? (
            <Heading className={c('heading')} data-hero={isFirst ? 'true' : undefined}>
              {heading.length > SENTENCE_HEADING ? heading : titleCase(heading)}
            </Heading>
          ) : null}
        </Motion>
        <Motion preset="in-view-up" {...REVEAL} motionDelay={200} className={c('content')}>
          {blocks.length > 0 && (
            <div className={c('text')}>
              <RichText blocks={rendered} />
            </div>
          )}
          {footer ? (
            <div className={c('footer')}>
              <p>{footer}</p>
            </div>
          ) : null}
          {cta ? (
            <Link
              href={cta.href}
              variant="pill"
              color="inherit"
              external={cta.external ?? false}
              showExternalIcon={false}
              linkComponent={cta.external ? 'a' : NextLink}
              classNames={{ root: c('cta') }}
            >
              <LinkLabel external={cta.external ?? false}>{titleCase(cta.label)}</LinkLabel>
            </Link>
          ) : null}
        </Motion>
      </div>
    </section>
  )
}
