'use client'

/**
 * module-prefooter (css/76bc037.css, js/e828694.js module 694) with the inline newsletter form
 * (css/eb04da8.css .newsletterForm-inline, js/d66f3a0.js NewsletterFormInline).
 *
 * Reference pages and variants (all the same layout: full-width dark photo at 1440:700, 0.56 under
 * 768, 70 % opacity; large white heading left, newsletter form right):
 * - technology, factory g2, company: "Join the movement"-style heading, 2528x1228 photo.
 * - storage, solutions: "We Build Energy"-style heading.
 * Every reference page shows the newsletter form; the template allows hiding it (`newsletter` omitted).
 */

import { useState, type FormEvent } from 'react'

import { Button, Input } from '@otesse/design-system'

import { AssetPlaceholder, type SiteImage } from '@/components/site/AssetPlaceholder'
import { CtaAnchor, renderRichTitle, RevealIn, type CtaLink, type RichText } from '@/components/site/HeroShared'

import styles from './Prefooter.module.css'

// DS gap: Section and TextBlock are not exported from the package root (ds-v0.1.6); the section
// and text wrappers stay page-level elements.
const c = (name: string): string => styles[name] ?? ''

export type PrefooterNewsletter = {
  /** Email field placeholder, e.g. "Enter your email address". */
  placeholder: string
  /** Submit button label, e.g. "Subscribe". */
  submitLabel: string
}

export type PrefooterProps = {
  /** Large heading; `{ strong }` parts render grey, `\n` is a line break. */
  heading: RichText
  /** Label for the background photo placeholder. */
  mediaLabel: string
  /** Real background photo; renders instead of the placeholder. */
  image?: SiteImage
  /** Inline newsletter form on the right. Omit to hide it. */
  newsletter?: PrefooterNewsletter
  /** Primary call to action on the right (e.g. Start your project). Shown instead of, or above, the newsletter. */
  cta?: CtaLink
  /** Secondary line under the CTA, e.g. the phone number as a tel: link. */
  secondary?: CtaLink
  id?: string
}

// The reference enables the button only for a valid address (isEmailValid).
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function NewsletterInline({ placeholder, submitLabel }: PrefooterNewsletter) {
  const [email, setEmail] = useState('')
  // No list provider is wired yet, so submitting only stops the page from reloading.
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => event.preventDefault()
  return (
    <div className={c('newsletter')}>
      <form className={c('form')} onSubmit={handleSubmit}>
        <Input
          type="email"
          aria-label={placeholder}
          placeholder={placeholder}
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className={c('input')}
        />
        <Button
          type="submit"
          variant="primary"
          motion="none"
          focusRing="soft"
          disabled={!EMAIL_RE.test(email)}
          className={c('submit')}
        >
          {submitLabel}
        </Button>
      </form>
    </div>
  )
}

/*
 * v-animate-in on the heading block with the default values (delay 0).
 * Section `backgroundImage` waits for the real photo; until then the AssetPlaceholder holds its place.
 */
export function Prefooter({
  heading,
  mediaLabel,
  image,
  newsletter,
  cta,
  secondary,
  id,
}: PrefooterProps) {
  return (
    <section id={id} className={c('section')}>
      <div className={c('media')}>
        <AssetPlaceholder
          label={mediaLabel}
          image={image}
          sizes="100vw"
          className={c('mediaAsset')}
        />
      </div>
      <div className={c('content')}>
        <div className={c('inner')}>
          <div className={c('left')}>
            <RevealIn className={c('text')}>
              <h2>{renderRichTitle(heading)}</h2>
            </RevealIn>
          </div>
          <div className={c('right')}>
            {cta && (
              <RevealIn className={c('actions')}>
                <CtaAnchor cta={cta} variant="pill" className={c('cta')}>
                  {cta.label}
                </CtaAnchor>
                {secondary && (
                  <CtaAnchor cta={secondary} className={c('secondary')}>
                    {secondary.label}
                  </CtaAnchor>
                )}
              </RevealIn>
            )}
            {newsletter && <NewsletterInline {...newsletter} />}
          </div>
        </div>
      </div>
    </section>
  )
}
