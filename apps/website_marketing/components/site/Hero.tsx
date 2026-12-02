'use client'

import { useEffect, useRef } from 'react'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'

import { AssetPlaceholder } from '@/components/site/AssetPlaceholder'
import { gsap, prefersReducedMotion } from '@/lib/gsap'

import styles from './Hero.module.css'

const c = (name: string): string => styles[name] ?? ''

gsap.registerPlugin(ScrollToPlugin)

type Reveal = { el: HTMLElement; delay: number; y?: number; duration?: number }

/*
 * v-animate-in defaults (js/d66f3a0.js): from { y: 40, autoAlpha: 0 }, 0.75 s, power4.out, ScrollTrigger once,
 * created 500 ms after bind. The hero is module 0, so revealDelay is 0.5 (js/53e9f45.js): headline 0.5,
 * CTA 0.6, corner card 0.7 with y 20, 0.66 s.
 */
function animateIn(items: Reveal[]): () => void {
  if (prefersReducedMotion()) return () => undefined
  let ctx: ReturnType<typeof gsap.context> | undefined
  // Hide at once so the content does not flash visible during the reference's 500 ms wait.
  items.forEach(({ el, y = 40 }) => gsap.set(el, { y, autoAlpha: 0 }))
  const timer = window.setTimeout(() => {
    ctx = gsap.context(() => {
      items.forEach(({ el, delay, duration = 0.75 }) => {
        gsap.to(el, {
          y: 0,
          autoAlpha: 1,
          delay,
          duration,
          ease: 'power4.out',
          force3D: true,
          clearProps: 'y,transform,opacity,visibility',
          scrollTrigger: { trigger: el, once: true },
        })
      })
    })
  }, 500)
  return () => {
    window.clearTimeout(timer)
    ctx?.revert()
    items.forEach(({ el }) => gsap.set(el, { clearProps: 'y,transform,opacity,visibility' }))
  }
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const bgRef = useRef<HTMLDivElement>(null)
  const headlineRef = useRef<HTMLDivElement>(null)
  const ctaRef = useRef<HTMLButtonElement>(null)
  const cornerRef = useRef<HTMLAnchorElement>(null)

  // Entrance.
  useEffect(() => {
    const headline = headlineRef.current
    const cta = ctaRef.current
    const corner = cornerRef.current
    if (!headline || !cta || !corner) return
    return animateIn([
      { el: headline, delay: 0.5 },
      { el: cta, delay: 0.6 },
      { el: corner, delay: 0.7, y: 20, duration: 0.66 },
    ])
  }, [])

  // Scroll-out: the background shrinks 8 px per side and rounds to 80 px as its bottom leaves (js/53e9f45.js initRadiusSt).
  useEffect(() => {
    const bg = bgRef.current
    if (!bg || prefersReducedMotion()) return
    const mm = gsap.matchMedia()
    mm.add('(min-width: 1081px)', () => {
      gsap
        .timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: bg, start: 'bottom bottom-=33%', end: '+=33%', scrub: true },
        })
        .to(
          bg,
          { scale: () => (100 - 1600 / window.innerWidth) / 100, force3D: true, borderRadius: 80 },
          0
        )
    })
    return () => mm.revert()
  }, [])

  // CTA type "scroll-next" (js/53e9f45.js module 619): scroll to the next module, 1.33 s expo.inOut.
  const handleDiscover = () => {
    const next = sectionRef.current?.nextElementSibling
    if (!next) return
    if (prefersReducedMotion()) {
      next.scrollIntoView()
      return
    }
    gsap.to(window, { scrollTo: { y: next }, duration: 1.33, ease: 'expo.inOut' })
  }

  return (
    <section ref={sectionRef} className={c('section')}>
      <div ref={bgRef} className={c('bg')}>
        <AssetPlaceholder
          label="Hero video 16:9"
          className={`${c('bgMedia')} ${c('bgMediaFirst')}`}
        />
      </div>
      <div className={c('inner')}>
        <div className={c('content')}>
          <div className={c('left')}>
            <div ref={headlineRef} className={c('headline')}>
              Placeholder headline for hero section
            </div>
            <button ref={ctaRef} type="button" className={c('cta')} onClick={handleDiscover}>
              Discover
            </button>
          </div>
          <div className={c('right')}>
            <a ref={cornerRef} href="#" className={c('corner')}>
              <div className={c('cornerContent')}>
                <h2 className={c('cornerHeading')}>Announcement</h2>
                <p className={c('cornerText')}>Placeholder news title for this card</p>
              </div>
              <div className={c('cornerMedia')}>
                <div className={c('cornerMediaFrame')}>
                  <AssetPlaceholder label="Photo 1:1" className={c('cornerMediaAsset')} />
                </div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
