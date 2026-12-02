'use client'

/**
 * module-carousel: caption heading + swapping statement text on the left, an image carousel with a
 * pill nav and sliding marker on the right (stacked below 768 px).
 *
 * Reference pages and variants:
 * - home: heading, 2 items, nav shown. No other reference page uses module-carousel.
 * The reference supports 2 or 3 items (3 starts on the middle one), an optional heading, a module
 * text used when an item has none, and showNav; all are props here.
 */

import { useCallback, useEffect, useRef, useState } from 'react'

import { Button, Carousel as DsCarousel, type CarouselSlide, Motion } from '@otesse/design-system'

import { AssetPlaceholder, type SiteImage } from '@/components/site/AssetPlaceholder'
import { REVEAL } from '@/components/site/MaterialsAccordionShared'
import { gsap, prefersReducedMotion } from '@/lib/gsap'

import { homeCarousel } from '@/content/home/carousel'

import styles from './Carousel.module.css'

/** CSS-module class lookup (the module type is an index signature). */
const c = (name: string): string => styles[name] ?? ''
const cx = (...names: (string | false)[]): string =>
  names
    .filter((n): n is string => Boolean(n))
    .map(c)
    .join(' ')

export type CarouselItem = {
  /** Nav pill label (reference falls back to "Untitled"). */
  title: string
  /** Text shown while this item is active; falls back to the module text. */
  text?: string
  /** Placeholder label for the item's image. */
  asset: string
  /** Real image for the item; renders instead of the placeholder. */
  image?: SiteImage
}

export type CarouselProps = {
  /** Mono caption heading above the text. */
  heading?: string
  /** Fallback text for items without their own text. */
  text?: string
  items: CarouselItem[]
  /** Pill nav with the sliding marker (reference carousel.showNav). Default true. */
  showNav?: boolean
  id?: string
}

/* fade-up text swap: .25s out, then .25s in (mode out-in). */
const FADE_MS = 250

/* Image crossfade: the reference's 666 ms opacity transition, split into the library's out-then-in halves (seconds). */
const IMAGE_FADE_S = 0.333

export function CarouselModule({ heading, text, items, showNav = true, id }: CarouselProps) {
  const markerRef = useRef<HTMLSpanElement>(null)
  const navItemRefs = useRef<(HTMLButtonElement | null)[]>([])

  // 3 items start on the middle one in the reference; 2 items start on the first.
  const [activeIndex, setActiveIndex] = useState(items.length === 3 ? 1 : 0)
  const [shownIndex, setShownIndex] = useState(activeIndex)
  const [textVisible, setTextVisible] = useState(true)
  const pendingIndex = useRef(activeIndex)

  /* Text swap: fade the old text out, then the new text in (design-system content-swap). */
  const goToIndex = (i: number) => {
    if (i === activeIndex) return
    setActiveIndex(i)
    pendingIndex.current = i
    if (prefersReducedMotion()) {
      setShownIndex(i)
      return
    }
    setTextVisible(false)
  }
  const goToNext = () => goToIndex(activeIndex < items.length - 1 ? activeIndex + 1 : 0)

  const onTextMotionComplete = (phase: 'enter' | 'exit') => {
    if (phase !== 'exit') return
    setShownIndex(pendingIndex.current)
    setTextVisible(true)
  }

  /* DS gap: Tabs.pillIndicator — the nav pill's sliding marker stays GSAP: x + width, 0.4s elastic.out(0.75, 1). */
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

  const activeText = items[shownIndex]?.text || text
  /* The hidden "text-longer" block holds the longest item text so the column height never changes. */
  const longerText =
    items.reduce((a, b) => (b.text && b.text.length > a.length ? b.text : a), '') || text

  const slides: CarouselSlide[] = items.map((item, i) => ({ id: i, content: item.asset }))

  return (
    <section id={id} className={c('section')}>
      <div className={c('inner')}>
        <div className={c('content')}>
          {heading && (
            <Motion {...REVEAL} as="h2" className={c('heading')}>
              {heading}
            </Motion>
          )}
          {activeText && (
            <Motion {...REVEAL} className={c('text')}>
              <Motion
                preset="content-swap"
                show={textVisible}
                motionDuration={FADE_MS}
                onMotionComplete={onTextMotionComplete}
                as="p"
                className={c('swapText')}
              >
                {activeText}
              </Motion>
              {longerText && (
                <div className={c('textLonger')} aria-hidden="true" tabIndex={-1}>
                  {longerText}
                </div>
              )}
            </Motion>
          )}
        </div>
        <div className={c('carouselCol')}>
          <div className={c('carousel')}>
            <DsCarousel
              items={slides}
              index={activeIndex}
              effect="fade"
              transitionDuration={IMAGE_FADE_S}
              navigation={false}
              pagination={false}
              swipeEnabled={false}
              ariaLabel={heading ?? 'Carousel'}
              onClick={goToNext}
              onSlideChange={(i) => goToIndex(i)}
              renderItem={(_slide, i) => (
                <AssetPlaceholder
                  label={items[i]?.asset ?? ''}
                  image={items[i]?.image}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className={c('asset')}
                />
              )}
              className={c('media')}
              classNames={{ viewport: c('viewport'), track: c('track'), slide: c('slide') }}
            />
            {showNav && (
              <div className={c('nav')}>
                <div className={c('navInner')}>
                  {items.map((item, i) => (
                    <Button
                      key={i}
                      type="button"
                      variant="ghost"
                      focusRing="soft"
                      ref={(el) => {
                        navItemRefs.current[i] = el
                      }}
                      className={cx('navItem', activeIndex === i && 'navItemActive')}
                      aria-pressed={activeIndex === i}
                      onClick={() => goToIndex(i)}
                    >
                      {item.title || 'Untitled'}
                    </Button>
                  ))}
                  <span ref={markerRef} className={c('marker')} aria-hidden="true" />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

/** Homepage carousel (content/home/carousel.ts). */
export function Carousel() {
  return <CarouselModule {...homeCarousel} />
}
