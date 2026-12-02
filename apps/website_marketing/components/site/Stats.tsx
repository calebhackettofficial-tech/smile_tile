'use client'

import { useEffect, useRef } from 'react'

import { AssetPlaceholder } from '@/components/site/AssetPlaceholder'
import { gsap, prefersReducedMotion } from '@/lib/gsap'

import styles from './Stats.module.css'

/** CSS-module class lookup (the module type is an index signature). */
const c = (name: string): string => styles[name] ?? ''

type Stat = { prefix?: string; number: string; suffix?: string; caption: string }

const STATS: Stat[] = [
  { prefix: '($', number: '00.0', suffix: 'M)', caption: 'Q0 0000 Stat caption' },
  { number: '0,000', suffix: 'MW', caption: 'Q0 0000 Stat caption' },
  { prefix: '$', number: '000.0', suffix: 'M', caption: 'Q0 0000 Stat caption' },
]

/* v-animate-in defaults (js/d66f3a0.js): from y 40, autoAlpha 0, 0.75s power4.out, once. */
const ANIMATE_IN = {
  y: 40,
  duration: 0.75,
  ease: 'power4.out',
  force3D: true,
  autoAlpha: 0,
  clearProps: 'y,opacity,visibility',
}

export function Stats() {
  const eyebrowRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const eyebrow = eyebrowRef.current
    const content = contentRef.current
    const statsEl = statsRef.current
    if (!eyebrow || !content || !statsEl || prefersReducedMotion()) return

    let ctx: ReturnType<typeof gsap.context> | undefined
    // The reference directives wait 500 ms before creating their tweens.
    const timer = window.setTimeout(() => {
      ctx = gsap.context(() => {
        gsap.from(eyebrow, { ...ANIMATE_IN, scrollTrigger: { trigger: eyebrow, once: true } })
        gsap.from(content, {
          ...ANIMATE_IN,
          delay: 0.3,
          scrollTrigger: { trigger: content, once: true },
        })
        gsap.from(statsEl.querySelectorAll('[data-ai-child]'), {
          ...ANIMATE_IN,
          delay: 0.1,
          stagger: 0.25,
          scrollTrigger: { trigger: statsEl, start: 'top bottom', once: true },
        })
      })
    }, 500)

    return () => {
      window.clearTimeout(timer)
      ctx?.revert()
    }
  }, [])

  return (
    <section className={c('section')}>
      <div className={c('inner')}>
        <div ref={eyebrowRef} className={c('eyebrow')}>
          <h2>Section</h2>
        </div>
        <div ref={contentRef} className={c('content')}>
          <div className={c('text')}>
            <p>A short company statement goes here in about ten words.</p>
          </div>
          <a href="#" className={c('cta')}>
            Learn More
          </a>
          <div ref={statsRef} className={c('stats')}>
            {STATS.map((stat, index) => (
              <div key={index} data-ai-child="" className={c('stat')}>
                <div className={c('statWrapper')}>
                  {stat.prefix ? <span>{stat.prefix}</span> : null}
                  <span>{stat.number}</span>
                  {stat.suffix ? <span>{stat.suffix}</span> : null}
                </div>
                <div className={c('statCaption')}>{stat.caption}</div>
              </div>
            ))}
          </div>
        </div>
        <div className={c('media')}>
          <AssetPlaceholder label="Company photo 1:1" className={c('mediaAsset')} />
        </div>
      </div>
    </section>
  )
}
