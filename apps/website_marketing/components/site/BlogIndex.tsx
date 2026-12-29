'use client'

/**
 * Guides overview (/blog). Title and intro, the newest guide as a featured card, a topic filter built from the
 * posts' tags, then a grid of the other guides.
 *
 * Every guide is in the server-rendered HTML. The filter only sets `hidden` on cards after the page has
 * hydrated, so crawlers and no-JS readers see every link. Reveal motion is the site's in-view rise (REVEAL)
 * with a 100 ms stagger per column; the design system Motion turns it off under reduced motion.
 *
 * Library components: Tabs (topic filter, pill indicator), Card (featured and grid cards), Link (card links),
 * Tag via BlogTags, Motion (reveal). Layout is page CSS in BlogIndex.module.css.
 */

import { Card, Link, Motion, Tabs, type TabItem, type TabsClassNames } from '@otesse/design-system'
import NextLink from 'next/link'
import { useMemo, useState, type ReactNode } from 'react'

import { AssetPlaceholder, type SiteImage } from '@/components/site/AssetPlaceholder'
import { routes } from '@/lib/routes'
import { titleCase } from '@/lib/title-case'

import { type BlogPost, BlogTags } from './BlogIndexShared'
import styles from './BlogIndex.module.css'
import { REVEAL, staggerDelay } from './TextFormattedAnimate'

const c = (name: string): string => styles[name] ?? ''

/** A guide as the overview shows it: the post, its summary dek, its updated date and its read time. */
export type GuideEntry = BlogPost & {
  /** The article's summary heading. */
  dek: string
  /** ISO date: the article's last edit, or its publish date when it has none. */
  updated: string
  /** Whole minutes of reading. */
  readMinutes: number
}

export type BlogIndexProps = {
  title: string
  intro: string
  /** Slug of the guide shown as the featured card. */
  featuredSlug: string
  /** Every guide, newest first. */
  guides: GuideEntry[]
  /** The page opens on a HeroModule that carries the title (h1); the index shows only the intro. */
  hasHero?: boolean
}

const ALL_TOPICS = 'all'
const GRID_COLUMNS = 3

/** Long English date in UTC, so the server and the browser print the same text. */
const UPDATED_FORMAT = new Intl.DateTimeFormat('en-US', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  timeZone: 'UTC',
})

function metaLine(guide: GuideEntry): string {
  const date = new Date(`${guide.updated}T00:00:00Z`)
  const updated = Number.isNaN(date.getTime()) ? guide.updated : UPDATED_FORMAT.format(date)
  return `Updated ${updated} · ${guide.readMinutes} min read`
}

/** Every tag used by a guide, most used first. */
function topicsOf(guides: readonly GuideEntry[]): string[] {
  const counts = new Map<string, number>()
  guides.forEach((guide) =>
    guide.tags.forEach((tag) => counts.set(tag.label, (counts.get(tag.label) ?? 0) + 1))
  )
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([label]) => label)
}

const matchesTopic = (guide: GuideEntry, topic: string): boolean =>
  topic === ALL_TOPICS || guide.tags.some((tag) => tag.label === topic)

const TAB_CLASSES: TabsClassNames = {
  root: c('tabs'),
  tabList: c('tabList'),
  tab: c('tab'),
  activeTab: c('tabActive'),
  label: c('tabLabel'),
  indicator: c('tabIndicator'),
}

const CARD_CLASSES = {
  root: c('card'),
  media: c('cardMedia'),
  content: c('cardContent'),
  header: c('cardHeader'),
  eyebrow: c('meta'),
  title: c('cardTitleSlot'),
  description: c('descSlot'),
  footer: c('footerSlot'),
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
      classNames={{ root: `${c('link')} ${className ?? ''}` }}
      {...(hidden ? { tabIndex: -1, 'aria-hidden': true } : {})}
    >
      {children}
    </Link>
  )
}

/** The cover as a second link to the guide. Hidden from assistive tech; the title link is the one read out. */
function GuideCover({
  guide,
  image,
  sizes,
}: {
  guide: GuideEntry
  image: SiteImage | undefined
  sizes: string
}) {
  return (
    <PlainLink href={routes.article(guide.slug)} className={c('cover')} hidden>
      <AssetPlaceholder
        label={guide.mediaLabel ?? guide.title}
        image={image}
        sizes={sizes}
        className={c('coverAsset')}
      />
    </PlainLink>
  )
}

function FeaturedGuide({ guide, visible }: { guide: GuideEntry; visible: boolean }) {
  return (
    <div hidden={!visible}>
      <Motion as="div" preset="in-view-up" {...REVEAL} className={c('featured')}>
        <Card
          variant="ghost"
          padding="none"
          radius="none"
          density="compact"
          media={
            <GuideCover
              guide={guide}
              image={guide.image ? { ...guide.image, priority: true } : undefined}
              sizes="(min-width: 1080px) 58vw, 100vw"
            />
          }
          eyebrow={metaLine(guide)}
          title={
            <PlainLink href={routes.article(guide.slug)}>
              <h2 className={c('featuredTitle')}>{titleCase(guide.title)}</h2>
            </PlainLink>
          }
          description={<p className={c('dek')}>{guide.dek}</p>}
          footer={<BlogTags tags={guide.tags} />}
          classNames={{ ...CARD_CLASSES, root: `${CARD_CLASSES.root} ${c('featuredCard')}` }}
        />
      </Motion>
    </div>
  )
}

function GridGuide({ guide, index, visible }: { guide: GuideEntry; index: number; visible: boolean }) {
  return (
    <div hidden={!visible} className={c('item')}>
      <Motion
        as="div"
        preset="in-view-up"
        {...REVEAL}
        motionDelay={staggerDelay(index, GRID_COLUMNS)}
        className={c('motion')}
      >
        <Card
          variant="ghost"
          padding="none"
          radius="none"
          density="compact"
          media={
            <GuideCover
              guide={guide}
              image={guide.image}
              sizes="(min-width: 1180px) 33vw, (min-width: 768px) 50vw, 100vw"
            />
          }
          eyebrow={metaLine(guide)}
          title={
            <PlainLink href={routes.article(guide.slug)}>
              <h2 className={c('cardTitle')}>{titleCase(guide.title)}</h2>
            </PlainLink>
          }
          description={<p className={c('dek')}>{guide.dek}</p>}
          footer={<BlogTags tags={guide.tags} />}
          classNames={CARD_CLASSES}
        />
      </Motion>
    </div>
  )
}

export function BlogIndex({ title, intro, featuredSlug, guides, hasHero = false }: BlogIndexProps) {
  const [topic, setTopic] = useState<string>(ALL_TOPICS)

  const featured = guides.find((guide) => guide.slug === featuredSlug) ?? guides[0]
  const rest = useMemo(
    () => guides.filter((guide) => guide.slug !== featured?.slug),
    [guides, featured]
  )
  const topicTabs = useMemo<TabItem[]>(
    () => [
      { id: ALL_TOPICS, label: 'All' },
      ...topicsOf(guides).map((label) => ({ id: label, label: titleCase(label) })),
    ],
    [guides]
  )

  if (!featured) return null

  return (
    <section className={c('page')}>
      <div className={c('inner')}>
        {hasHero ? (
          <div className={c('head')}>
            <p className={c('lead')}>{intro}</p>
          </div>
        ) : (
          <header className={c('head')} data-hero="true">
            <h1 className={c('title')}>{titleCase(title)}</h1>
            <p className={c('lead')}>{intro}</p>
          </header>
        )}

        <FeaturedGuide guide={featured} visible={matchesTopic(featured, topic)} />

        <div className={c('filter')}>
          <Tabs
            tabs={topicTabs}
            activeTab={topic}
            onChange={(id) => setTopic(id)}
            variant="pills"
            size="small"
            ariaLabel="Filter guides by topic"
            classNames={TAB_CLASSES}
          />
        </div>

        <div className={c('grid')}>
          {rest.map((guide, index) => (
            <GridGuide
              key={guide.slug}
              guide={guide}
              index={index}
              visible={matchesTopic(guide, topic)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
