'use client'

/**
 * module-headline (css/e6c96c2.css, js/c4f2152.js module 685).
 *
 * Reference pages and variants:
 * - manufacturing, factory g1, factory g2, company: page's first module (isFirst: 240 px top
 *   padding, 0.25 s reveal delay); headline with a grey `<strong>` second part.
 * - technology: mid-page, anchor id "formfactor", grey second part.
 * - storage, solutions: mid-page, one-colour headline.
 * The reference template also allows an optional CTA (blurred dark pill); no page uses it.
 */

import {
  CtaAnchor,
  renderRichTitle,
  RevealIn,
  type CtaLink,
  type RichText,
} from '@/components/site/HeroShared'

import styles from './Headline.module.css'

// DS gap: Section and TextBlock are not exported from the package root (ds-v0.1.6); the section
// and text wrappers stay page-level elements.
const c = (name: string): string => styles[name] ?? ''

export type HeadlineProps = {
  /** `{ strong }` parts render grey (the reference's `<strong>`); `\n` is a line break. */
  headline: RichText
  cta?: CtaLink
  /**
   * Page's first module: padding-top 240 px (130 px under 768), reveal delay 0.25, and the
   * headline renders as the page's h1 (h2 otherwise).
   */
  isFirst?: boolean
  /** Anchor id (technology uses "formfactor" for the hero CTA). */
  id?: string
}

/* v-animate-in on the inner block, delay 0.25 on module 0, else 0 (js/c4f2152.js). */
export function Headline({ headline, cta, isFirst = false, id }: HeadlineProps) {
  const HeadingTag = isFirst ? 'h1' : 'h2'
  return (
    <section
      id={id}
      className={`${c('section')} ${isFirst ? c('first') : ''}`}
      data-hero={isFirst ? 'true' : undefined}
    >
      <RevealIn motionDelay={isFirst ? 250 : 0} className={c('inner')}>
        <div className={c('headline')}>
          <HeadingTag>{renderRichTitle(headline)}</HeadingTag>
        </div>
        {cta && (
          <CtaAnchor cta={cta} variant="pill" className={c('cta')}>
            {cta.label}
          </CtaAnchor>
        )}
      </RevealIn>
    </section>
  )
}
