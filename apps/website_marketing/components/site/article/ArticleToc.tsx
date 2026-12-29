'use client'

/**
 * "On this page" for a guide. Two renders, one CSS switch at 1180 px:
 * - Desktop: a quiet rounded panel beside the reading column, sticky under the floating header. It holds
 *   the section links, a reading-progress bar and the quote and phone CTA card.
 * - Below 1180 px: the same links in a DS Accordion disclosure above the body. Not sticky.
 *
 * Scroll-spy: an IntersectionObserver band just under the header marks the section being read (aria-current
 * "location"). Links ease through Lenis (scrollToAnchor) and fall back to a plain jump under reduced motion.
 *
 * Library components: Accordion (mobile disclosure), Link (section links), CtaAnchor (CTA card, HeroShared).
 */

import { useEffect, useRef, useState } from 'react'

import { Accordion, Link } from '@otesse/design-system'

import { CtaAnchor } from '@/components/site/HeroShared'
import { scrollToAnchor } from '@/components/site/scroll/anchorScroll'
import { phoneCta, quoteCta } from '@/content/pages/cta'
import { titleCase } from '@/lib/title-case'

import styles from './ArticleToc.module.css'

const c = (name: string): string => styles[name] ?? ''

export type ArticleTocItem = { id: string; text: string }

/** Where a section rests when reached: just under the floating header (96 px) with air. */
const TOP_LINE_PX = 112

type TocListProps = {
  items: readonly ArticleTocItem[]
  activeId: string | null
  onNavigate: (id: string) => void
}

function TocList({ items, activeId, onNavigate }: TocListProps) {
  return (
    <ol className={c('list')}>
      {items.map((item) => {
        const current = item.id === activeId
        return (
          <li key={item.id}>
            <Link
              href={`#${item.id}`}
              linkComponent="a"
              color="inherit"
              underline="never"
              aria-current={current ? 'location' : undefined}
              classNames={{ root: `${c('link')} ${current ? c('linkActive') : ''}` }}
              onClick={(event) => {
                event.preventDefault()
                onNavigate(item.id)
              }}
            >
              {titleCase(item.text)}
            </Link>
          </li>
        )
      })}
    </ol>
  )
}

export function ArticleToc({
  items,
  columnId,
}: {
  items: readonly ArticleTocItem[]
  /** Id of the reading column whose scroll position drives the progress bar. */
  columnId: string
}) {
  const [activeId, setActiveId] = useState<string | null>(null)
  const fillRef = useRef<HTMLDivElement>(null)

  // Scroll-spy: the topmost section currently inside the reading band.
  useEffect(() => {
    const targets = items.flatMap((item) => {
      const element = document.getElementById(item.id)
      return element ? [element] : []
    })
    if (targets.length === 0) return

    // Active = the last section whose top has passed the top line; before the first one, the first.
    const first = targets[0]
    if (!first) return
    const pick = () => {
      let active = first
      for (const target of targets) {
        if (target.getBoundingClientRect().top <= TOP_LINE_PX) active = target
      }
      setActiveId(active.id)
    }

    let frame = 0
    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        frame = 0
        pick()
      })
    }

    const observer = new IntersectionObserver(pick, { rootMargin: `-${TOP_LINE_PX}px 0px -66% 0px` })
    targets.forEach((target) => observer.observe(target))
    window.addEventListener('scroll', onScroll, { passive: true })
    pick()

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [items])

  // Reading progress of the column: starts when its top passes mid-screen, full when its bottom reaches the bottom.
  useEffect(() => {
    const fill = fillRef.current
    const column = document.getElementById(columnId)
    if (!fill || !column) return

    let frame = 0
    const update = () => {
      frame = 0
      const rect = column.getBoundingClientRect()
      const line = window.innerHeight * 0.5
      const span = rect.height - line
      const done = span <= 0 ? 1 : Math.min(1, Math.max(0, (line - rect.top) / span))
      fill.style.transform = `scaleX(${done})`
    }
    const onChange = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onChange, { passive: true })
    window.addEventListener('resize', onChange)
    return () => {
      window.removeEventListener('scroll', onChange)
      window.removeEventListener('resize', onChange)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [columnId])

  const navigate = (id: string) => {
    const element = document.getElementById(id)
    if (!element) return
    setActiveId(id)
    scrollToAnchor(element, TOP_LINE_PX)
    window.history.replaceState(null, '', `#${id}`)
  }

  return (
    <>
      <div className={c('panel')}>
        <p className={c('eyebrow')}>On This Page</p>
        <div className={c('progress')} aria-hidden="true">
          <div ref={fillRef} className={c('progressFill')} />
        </div>
        <nav aria-label="On this page">
          <TocList items={items} activeId={activeId} onNavigate={navigate} />
        </nav>
        <div className={c('cta')}>
          <CtaAnchor cta={quoteCta} variant="pill" className={c('ctaPrimary')}>
            {quoteCta.label}
          </CtaAnchor>
          <CtaAnchor cta={phoneCta} className={c('ctaPhone')}>
            {phoneCta.label}
          </CtaAnchor>
        </div>
      </div>

      <div className={c('disclosure')}>
        <Accordion
          items={[
            {
              id: 'on-this-page',
              title: 'On This Page',
              content: (
                <nav aria-label="On this page">
                  <TocList items={items} activeId={activeId} onNavigate={navigate} />
                </nav>
              ),
            },
          ]}
          mode="single"
          collapsible
          variant="bordered"
          headingLevel={2}
          classNames={{
            root: c('accordion'),
            trigger: c('trigger'),
            content: c('disclosureContent'),
          }}
        />
      </div>
    </>
  )
}
