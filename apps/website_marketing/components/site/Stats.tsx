'use client'

/**
 * module-stats (css/90890c9.css, js/da0e099.js module 695).
 *
 * Exports: StatsModule (prop-driven, StatsProps) and Stats (homepage content, no props).
 *
 * Reference pages and variants:
 * - home: eyebrow, text, internal CTA, three stats (prefix + number + suffix), 1:1 photo bottom-left.
 * - technology: eyebrow, text, three stats, no CTA, no photo.
 * - storage: eyebrow and three stats only (some stats have no suffix).
 * - factory g1 / g2: eyebrow and three stats only.
 */

import { AssetPlaceholder, type SiteImage } from '@/components/site/AssetPlaceholder'
import {
  CtaAnchor,
  renderRich,
  RevealIn,
  staggerDelay,
  type CtaLink,
} from '@/components/site/HeroShared'
import { statsContent } from '@/content/home/stats'
import { titleCase } from '@/lib/title-case'

import styles from './Stats.module.css'

/** CSS-module class lookup (the module type is an index signature). */
// DS gap: Section and TextBlock are not exported from the package root (ds-v0.1.6); the section
// and text wrappers stay page-level elements.
const c = (name: string): string => styles[name] ?? ''

export type StatItem = {
  prefix?: string
  number: string
  suffix?: string
  caption: string
}

export type StatsProps = {
  heading: string
  /** Large statement above the stats; `\n` is a line break. */
  text?: string
  cta?: CtaLink
  stats: StatItem[]
  /** Label for the optional 1:1 photo placeholder (bottom-left on desktop). Omit for no photo. */
  mediaLabel?: string
  /** Real 1:1 photo; renders instead of the placeholder (same slot as mediaLabel). */
  image?: SiteImage
  id?: string
}

/*
 * js/da0e099.js: eyebrow v-animate-in (delay 0), content v-animate-in delay 0.3, stat list
 * v-animate-in-stagger { stagger: 0.25, delay: 0.1 }.
 * DS gap: MotionGroup.motionDistance/motionDuration/motionEasing (and its 300 ms spread cap), so
 * the stagger is one RevealIn per stat with its own delay.
 */
export function StatsModule({ heading, text, cta, stats, mediaLabel, image, id }: StatsProps) {
  return (
    <section id={id} className={c('section')}>
      <div className={c('inner')}>
        <RevealIn className={c('eyebrow')}>
          <h2>{titleCase(heading)}</h2>
        </RevealIn>
        <RevealIn motionDelay={300} className={c('content')}>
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
          <div className={c('stats')}>
            {stats.map((stat, index) => (
              <RevealIn
                key={index}
                motionDelay={staggerDelay(index, 0.1, 0.25)}
                className={c('stat')}
              >
                <div className={c('statWrapper')}>
                  {stat.prefix ? <span>{stat.prefix}</span> : null}
                  <span>{stat.number}</span>
                  {stat.suffix ? <span>{stat.suffix}</span> : null}
                </div>
                <div className={c('statCaption')}>{stat.caption}</div>
              </RevealIn>
            ))}
          </div>
        </RevealIn>
        {mediaLabel && (
          <div className={c('media')}>
            <AssetPlaceholder
              label={mediaLabel}
              image={image}
              sizes="(max-width: 767px) calc(100vw - 24px), 30vw"
              className={c('mediaAsset')}
            />
          </div>
        )}
      </div>
    </section>
  )
}

/** The homepage stats module with the home content (no props). */
export function Stats() {
  return <StatsModule {...statsContent} />
}
