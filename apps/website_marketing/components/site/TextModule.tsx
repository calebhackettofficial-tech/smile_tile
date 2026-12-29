'use client'

/**
 * module-text (css/5f8825e.css, js/540feb5.js module 697).
 *
 * Exports: TextModule (prop-driven, TextModuleProps), MissionText and SupplyChainText (homepage).
 *
 * Reference pages and variants (all use the default `alignment: 'right'`):
 * - home: "Mission" (two paragraphs, internal CTA) and "Supply Chain" (one paragraph, internal CTA).
 * - technology: eyebrow + one line, no CTA.
 * - storage: two modules, eyebrow + text + external CTA ("Get in touch").
 * - solutions: eyebrow + text + external CTA.
 * - manufacturing, factory g1/g2: eyebrow + text, no CTA; follows the page headline.
 * - company: "Team" eyebrow + text; and a quote with no eyebrow plus a caption footer (attribution).
 * - p4tf: eyebrow + two paragraphs, no CTA.
 * - article: quote with no eyebrow plus footer.
 * The CSS also supports `align-left` and `align-center` (stacked eyebrow over content).
 */

import type { ReactNode } from 'react'

import { CtaAnchor, renderRich, RevealIn, type CtaLink } from '@/components/site/HeroShared'
import { MediaGroupSizesContext } from '@/components/site/MediaGroup'
import { missionTextContent, supplyChainTextContent } from '@/content/home/text'
import { titleCase } from '@/lib/title-case'

import styles from './TextModule.module.css'

// DS gap: Section and TextBlock are not exported from the package root (ds-v0.1.6); the section
// and text wrappers stay page-level elements.
const c = (name: string): string => styles[name] ?? ''

export type TextModuleProps = {
  /** Caption eyebrow with the square marker. Omit for a quote (the eyebrow column stays empty). */
  heading?: string
  /** Large section heading above the text, the size of a Headline. Use instead of `heading`. */
  title?: string
  /**
   * One small MediaCard in the left half, beside the title and text, sized so the whole section fits
   * on one screen (owner 2026-12-29). Phones show it under the text.
   */
  media?: ReactNode
  /** Large text; `\n` is a line break, `\n\n` a paragraph gap (the reference's nl2br). */
  text?: string
  /** Caption line under the text, e.g. a quote attribution. */
  footer?: string
  cta?: CtaLink
  /** Solid button, like the header's quote button. Default: outlined. */
  ctaPrimary?: boolean
  /** Default 'right': eyebrow left half, content right half. 'left' and 'center' stack them. */
  alignment?: 'left' | 'center' | 'right'
  /**
   * Page's first module: padding-top 240 px (130 px under 768), reveal delay 0.25, and the heading
   * renders as the page's h1.
   */
  isFirst?: boolean
  /** Second module right after a Headline: reveal delay 0.33 instead of 0.1. */
  afterHeadline?: boolean
  id?: string
}

/*
 * v-animate-in (js/d66f3a0.js) with revealDelay (js/540feb5.js): 0.25 on module 0, 0.33 on
 * module 1 after a headline, else 0.1. Eyebrow at revealDelay, content block at revealDelay + 0.1.
 */
export function TextModule({
  heading,
  title,
  media,
  text,
  footer,
  cta,
  ctaPrimary = false,
  alignment = 'right',
  isFirst = false,
  afterHeadline = false,
  id,
}: TextModuleProps) {
  const delay = isFirst ? 250 : afterHeadline ? 330 : 100
  const HeadingTag = isFirst ? 'h1' : 'h2'

  const sectionClass = `${c('section')} ${isFirst ? c('first') : ''}`
  const innerClass = `${c('inner')} ${alignment === 'right' ? '' : c('stacked')} ${media ? c('withMedia') : ''} ${
    alignment === 'center' ? c('alignCenter') : ''
  }`

  return (
    <section id={id} className={sectionClass}>
      <div className={innerClass}>
        {media ? (
          <RevealIn motionDelay={delay} className={c('mediaColumn')}>
            <div className={c('media')}>
              <MediaGroupSizesContext.Provider value="(min-width: 768px) 40vw, 320px">
                {media}
              </MediaGroupSizesContext.Provider>
            </div>
          </RevealIn>
        ) : (
          <RevealIn motionDelay={delay} className={c('eyebrow')}>
            {heading && <HeadingTag>{titleCase(heading)}</HeadingTag>}
          </RevealIn>
        )}
        <RevealIn motionDelay={delay + 100} className={c('content')}>
          {title && <HeadingTag className={c('title')}>{titleCase(title)}</HeadingTag>}
          {text && (
            <div className={c('text')}>
              <p>{renderRich(text)}</p>
            </div>
          )}
          {footer && (
            <div className={c('footer')}>
              <p>{renderRich(footer)}</p>
            </div>
          )}
          {cta && (
            <CtaAnchor
              cta={cta}
              variant="pill"
              className={`${c('cta')} ${ctaPrimary ? c('ctaPrimary') : ''}`}
            >
              {cta.label}
            </CtaAnchor>
          )}
        </RevealIn>
      </div>
    </section>
  )
}

/** Homepage "Mission" module (no props). */
export function MissionText() {
  return <TextModule {...missionTextContent} />
}

/** Homepage "Supply Chain" module (no props). */
export function SupplyChainText() {
  return <TextModule {...supplyChainTextContent} />
}
