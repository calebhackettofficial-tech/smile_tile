'use client'

import { useEffect, useRef } from 'react'
import type { MouseEvent } from 'react'

import { AssetPlaceholder } from '@/components/site/AssetPlaceholder'
import { gsap, prefersReducedMotion } from '@/lib/gsap'

import styles from './MediaCards.module.css'

/** CSS-module class lookup (the module type is an index signature). */
const c = (name: string): string => styles[name] ?? ''

type Card = { title: string; href: string; asset: string }

const CARDS: Card[] = [
  { title: 'Site_01', href: '#', asset: 'Factory photo 1:1' },
  { title: 'Site_02', href: '#', asset: 'Factory photo 1:1' },
]

function ArrowRight() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6 12H18M18 12L12 6M18 12L12 18"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="square"
      />
    </svg>
  )
}

function MediaCard({ card }: { card: Card }) {
  const ctaRef = useRef<HTMLAnchorElement>(null)

  // Reference onClickMedia: a click anywhere on the media clicks the CTA link.
  const onClickMedia = (event: MouseEvent<HTMLDivElement>) => {
    const cta = ctaRef.current
    if (!cta || cta.contains(event.target as Node)) return
    cta.click()
  }

  return (
    <section className={c('card')} data-ai-child="">
      <div className={c('cardInner')}>
        <div className={c('media')} onClick={onClickMedia}>
          <div className={c('mediaFill')}>
            <AssetPlaceholder label={card.asset} className={c('asset')} />
          </div>
          <div className={c('cta')}>
            <a ref={ctaRef} href={card.href} className={c('ctaIcon')}>
              <div>{card.title}</div>
              <div className={c('iconWrapper')}>
                <ArrowRight />
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

/** module-group (is-equal) holding two module-mediaCard sections side by side. */
export function MediaCards() {
  const innerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const inner = innerRef.current
    if (!inner || prefersReducedMotion()) return

    let ctx: ReturnType<typeof gsap.context> | undefined
    // v-animate-in-stagger { delay: 0.2 } (js/d66f3a0.js): created after a 500 ms timeout.
    const timer = window.setTimeout(() => {
      ctx = gsap.context(() => {
        gsap.from(inner.querySelectorAll('[data-ai-child]'), {
          y: 40,
          duration: 0.75,
          ease: 'power4.out',
          delay: 0.2,
          force3D: true,
          stagger: 0.1,
          autoAlpha: 0,
          clearProps: 'y,opacity,visibility',
          scrollTrigger: { trigger: inner, start: 'top bottom', once: true },
        })
      })
    }, 500)

    return () => {
      window.clearTimeout(timer)
      ctx?.revert()
    }
  }, [])

  return (
    <section className={c('group')} data-total={CARDS.length}>
      <div ref={innerRef} className={c('groupInner')}>
        {CARDS.map((card) => (
          <MediaCard key={card.title} card={card} />
        ))}
      </div>
    </section>
  )
}
