'use client'

/**
 * module-news + card-news (css/a1607b2.css, js/0799fd7.js modules 623 and 693).
 *
 * Exports: NewsModule (prop-driven, NewsProps) and News (homepage content, no props).
 *
 * Reference pages and variants:
 * - home: eyebrow, intro text, four external news cards (25 % each on desktop).
 * - p4tf: same layout, four cards.
 * The CSS also handles 2 or 3 cards (33.33 % each), an optional CTA under the text, and cards
 * without a link (rendered as a <div>, default cursor).
 */

import { Card } from '@otesse/design-system'

import { AssetPlaceholder, type SiteImage } from '@/components/site/AssetPlaceholder'
import {
  CtaAnchor,
  renderRich,
  RevealIn,
  staggerDelay,
  type CtaLink,
} from '@/components/site/HeroShared'
import { newsContent } from '@/content/home/news'
import { titleCase } from '@/lib/title-case'

import styles from './News.module.css'

/** CSS-module class lookup (the module type is an index signature). */
// DS gap: Section and TextBlock are not exported from the package root (ds-v0.1.6); the section
// and text wrappers stay page-level elements.
const c = (name: string): string => styles[name] ?? ''

export type NewsItem = {
  /** Display date, e.g. "00.00.0000". */
  date: string
  title: string
  /** Label for the 1:1 photo placeholder. */
  mediaLabel: string
  /** Real 1:1 photo; renders instead of the placeholder. */
  image?: SiteImage
  /** Card link. The reference news cards open external press releases in a new tab. */
  link?: Omit<CtaLink, 'label'>
}

export type NewsProps = {
  heading: string
  /** Intro statement; `\n` is a line break. */
  text?: string
  cta?: CtaLink
  /** 2 or 3 items get 33.33 % width on desktop, 4 get 25 %. */
  items: NewsItem[]
  id?: string
}

/* card-news: the design-system Card, wrapped in the design-system Link when it has a link. */
function NewsCard({ item }: { item: NewsItem }) {
  const card = (
    <Card
      variant="ghost"
      padding="none"
      radius="none"
      mediaPlacement="top"
      media={
        // DS gap: Card.mediaHoverZoom (zoom and corner rounding stay page-level CSS rules)
        <AssetPlaceholder
          label={item.mediaLabel}
          image={item.image}
          sizes="(max-width: 767px) calc(100vw - 24px), (max-width: 1179.98px) 50vw, 25vw"
          className={c('cardAsset')}
        />
      }
      eyebrow={<span>{item.date}</span>}
      title={<h3>{titleCase(item.title)}</h3>}
      classNames={{
        root: c('card'),
        content: c('cardContent'),
        header: c('cardHeader'),
        media: c('cardMedia'),
        eyebrow: c('cardDate'),
        title: c('cardTitle'),
      }}
      styles={{ title: { marginTop: 'var(--margin-xl)' } }}
    />
  )
  if (!item.link) return card
  return (
    <CtaAnchor cta={item.link} className={c('cardLink')}>
      {card}
    </CtaAnchor>
  )
}

/*
 * js/0799fd7.js: eyebrow v-animate-in (delay 0), content v-animate-in delay 0.2, card list
 * v-animate-in-stagger { delay: 0.1 } (default stagger 0.1).
 * DS gap: MotionGroup.motionDistance/motionDuration/motionEasing and an item className (the
 * items carry the column width), so the stagger is one RevealIn per card with its own delay.
 */
export function NewsModule({ heading, text, cta, items, id }: NewsProps) {
  return (
    <section id={id} className={c('section')}>
      <div className={c('inner')}>
        <RevealIn className={c('eyebrow')}>
          <h2>{titleCase(heading)}</h2>
        </RevealIn>
        <RevealIn motionDelay={200} className={c('content')}>
          {text && (
            <div className={c('text')}>
              <p>{renderRich(text)}</p>
            </div>
          )}
          {cta && (
            <CtaAnchor cta={cta} variant="pill" className={c('cta')}>
              {cta.label}
            </CtaAnchor>
          )}
        </RevealIn>
      </div>
      <div data-total={items.length} className={c('list')}>
        {items.map((item, index) => (
          <RevealIn key={index} motionDelay={staggerDelay(index, 0.1, 0.1)} className={c('item')}>
            <NewsCard item={item} />
          </RevealIn>
        ))}
      </div>
    </section>
  )
}

/** The homepage news module with the home content (no props). */
export function News() {
  return <NewsModule {...newsContent} />
}
