'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

import { AssetPlaceholder } from '@/components/site/AssetPlaceholder'
import { gsap, prefersReducedMotion } from '@/lib/gsap'

import styles from './Carousel.module.css'

/** CSS-module class lookup (the module type is an index signature). */
const c = (name: string): string => styles[name] ?? ''
const cx = (...names: (string | false)[]): string =>
  names
    .filter((n): n is string => Boolean(n))
    .map(c)
    .join(' ')

type Item = { title: string; text: string; asset: string }

const HEADING = 'Section name'

const ITEMS: Item[] = [
  {
    title: 'Slide',
    text: 'A short statement about the first product goes here in about twelve words.',
    asset: 'Product photo portrait 4:5',
  },
  {
    title: 'Detail',
    text: 'A longer statement about the second product goes here, written to run for roughly twenty words—with a short clause at the end.',
    asset: 'Product photo portrait 4:5',
  },
]

/* The hidden "text-longer" block holds the longest item text so the column height never changes. */
const LONGER_TEXT = ITEMS.reduce((a, b) => (b.text.length > a.length ? b.text : a), '')

/* v-animate-in defaults (js/d66f3a0.js): from y 40, autoAlpha 0, 0.75s power4.out, once. */
const ANIMATE_IN = {
  y: 40,
  duration: 0.75,
  ease: 'power4.out',
  force3D: true,
  autoAlpha: 0,
  clearProps: 'y,opacity,visibility',
}

/* fade-up: .25s leave, then .25s enter (mode out-in). */
const FADE_MS = 250

type Phase = 'idle' | 'leave' | 'enterFrom' | 'enter'

export function Carousel() {
  const headingRef = useRef<HTMLHeadingElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const markerRef = useRef<HTMLSpanElement>(null)
  const navItemRefs = useRef<(HTMLButtonElement | null)[]>([])

  // 3 items start on the middle one in the reference; 2 items start on the first.
  const [activeIndex, setActiveIndex] = useState(ITEMS.length === 3 ? 1 : 0)
  const [shownIndex, setShownIndex] = useState(activeIndex)
  const [phase, setPhase] = useState<Phase>('idle')

  const swapTimer = useRef<number | undefined>(undefined)

  /* Text swap: fade the old text up and out, then the new text up and in. */
  const goToIndex = (i: number) => {
    if (i === activeIndex) return
    setActiveIndex(i)
    window.clearTimeout(swapTimer.current)
    if (prefersReducedMotion()) {
      setShownIndex(i)
      setPhase('idle')
      return
    }
    setPhase('leave')
    swapTimer.current = window.setTimeout(() => {
      setShownIndex(i)
      setPhase('enterFrom')
    }, FADE_MS)
  }
  const goToNext = () => goToIndex(activeIndex < ITEMS.length - 1 ? activeIndex + 1 : 0)

  useEffect(() => () => window.clearTimeout(swapTimer.current), [])

  /* Scroll-in for heading and text. */
  useEffect(() => {
    const heading = headingRef.current
    const text = textRef.current
    if (!heading || !text || prefersReducedMotion()) return

    let ctx: ReturnType<typeof gsap.context> | undefined
    const timer = window.setTimeout(() => {
      ctx = gsap.context(() => {
        gsap.from(heading, { ...ANIMATE_IN, scrollTrigger: { trigger: heading, once: true } })
        gsap.from(text, { ...ANIMATE_IN, scrollTrigger: { trigger: text, once: true } })
      })
    }, 500)

    return () => {
      window.clearTimeout(timer)
      ctx?.revert()
    }
  }, [])

  /* Marker slides under the active nav item: x + width, 0.4s elastic.out(0.75, 1). */
  const moveMarker = useCallback((index: number) => {
    const marker = markerRef.current
    const item = navItemRefs.current[index]
    if (!marker || !item) return
    const vars = { x: item.offsetLeft, width: item.getBoundingClientRect().width }
    if (prefersReducedMotion()) gsap.set(marker, vars)
    else gsap.to(marker, { ...vars, duration: 0.4, ease: 'elastic.out(0.75, 1)', overwrite: true })
  }, [])

  useEffect(() => {
    moveMarker(activeIndex)
  }, [activeIndex, moveMarker])

  useEffect(() => {
    let timer: number | undefined
    const onResize = () => {
      window.clearTimeout(timer)
      timer = window.setTimeout(() => moveMarker(activeIndex), 250)
    }
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('resize', onResize)
      window.clearTimeout(timer)
    }
  }, [activeIndex, moveMarker])

  useEffect(() => {
    const marker = markerRef.current
    return () => {
      if (marker) gsap.killTweensOf(marker)
    }
  }, [])

  useEffect(() => {
    if (phase === 'enterFrom') {
      let raf2 = 0
      const raf1 = window.requestAnimationFrame(() => {
        raf2 = window.requestAnimationFrame(() => setPhase('enter'))
      })
      return () => {
        window.cancelAnimationFrame(raf1)
        window.cancelAnimationFrame(raf2)
      }
    }
    if (phase === 'enter') {
      const timer = window.setTimeout(() => setPhase('idle'), FADE_MS)
      return () => window.clearTimeout(timer)
    }
    return undefined
  }, [phase])

  const shownItem = ITEMS[shownIndex]
  const textClass = cx(
    (phase === 'leave' || phase === 'enter' || phase === 'enterFrom') && 'fadeActive',
    phase === 'leave' && 'fadeLeaveTo',
    phase === 'enterFrom' && 'fadeEnterFrom'
  )

  return (
    <section className={c('section')}>
      <div className={c('inner')}>
        <div className={c('content')}>
          <h2 ref={headingRef} className={c('heading')}>
            {HEADING}
          </h2>
          <div ref={textRef} className={c('text')}>
            <p className={textClass || undefined}>{shownItem?.text}</p>
            <div className={c('textLonger')} aria-hidden="true" tabIndex={-1}>
              {LONGER_TEXT}
            </div>
          </div>
        </div>
        <div className={c('carouselCol')}>
          <div className={c('carousel')}>
            <div className={c('media')} onClick={goToNext}>
              {ITEMS.map((item, i) => (
                <div key={item.title} className={cx('item', activeIndex === i && 'itemActive')}>
                  <AssetPlaceholder label={item.asset} className={c('asset')} />
                </div>
              ))}
            </div>
            <div className={c('nav')}>
              <div className={c('navInner')}>
                {ITEMS.map((item, i) => (
                  <button
                    key={item.title}
                    type="button"
                    ref={(el) => {
                      navItemRefs.current[i] = el
                    }}
                    className={cx('navItem', activeIndex === i && 'navItemActive')}
                    aria-pressed={activeIndex === i}
                    onClick={() => goToIndex(i)}
                  >
                    {item.title}
                  </button>
                ))}
                <span ref={markerRef} className={c('marker')} aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
