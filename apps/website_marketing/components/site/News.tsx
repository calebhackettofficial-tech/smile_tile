'use client'

import { useEffect, useRef } from 'react'

import { AssetPlaceholder } from '@/components/site/AssetPlaceholder'
import { gsap, prefersReducedMotion } from '@/lib/gsap'

import styles from './News.module.css'

/** CSS-module class lookup (the module type is an index signature). */
const c = (name: string): string => styles[name] ?? ''

type NewsItem = { date: string; title: string; media: string }

const NEWS: NewsItem[] = [
  { date: '00.00.0000', title: 'Card title placeholder for news item one', media: 'News photo 1' },
  { date: '00.00.0000', title: 'Card title placeholder for item two', media: 'News photo 2' },
  {
    date: '00.00.0000',
    title: 'Card title placeholder for the third news item',
    media: 'News photo 3',
  },
  {
    date: '00.00.0000',
    title: 'Card title placeholder for the fourth news item',
    media: 'News photo 4',
  },
]

/* v-animate-in / v-animate-in-stagger defaults (js/d66f3a0.js). */
const ANIMATE_IN = {
  y: 40,
  duration: 0.75,
  ease: 'power4.out',
  force3D: true,
  autoAlpha: 0,
  clearProps: 'y,opacity,visibility',
}

export function News() {
  const eyebrowRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const eyebrow = eyebrowRef.current
    const content = contentRef.current
    const list = listRef.current
    if (!eyebrow || !content || !list || prefersReducedMotion()) return

    let ctx: ReturnType<typeof gsap.context> | undefined
    // The reference directives wait 500 ms before creating their tweens.
    const timer = window.setTimeout(() => {
      ctx = gsap.context(() => {
        gsap.from(eyebrow, { ...ANIMATE_IN, scrollTrigger: { trigger: eyebrow, once: true } })
        gsap.from(content, {
          ...ANIMATE_IN,
          delay: 0.2,
          scrollTrigger: { trigger: content, once: true },
        })
        gsap.from(list.querySelectorAll('[data-ai-child]'), {
          ...ANIMATE_IN,
          delay: 0.1,
          stagger: 0.1,
          scrollTrigger: { trigger: list, start: 'top bottom', once: true },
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
          <h2>News</h2>
        </div>
        <div ref={contentRef} className={c('content')}>
          <div className={c('text')}>
            <p>Short intro line about the latest updates and other announcements</p>
          </div>
        </div>
      </div>
      <div ref={listRef} data-total={NEWS.length} className={c('list')}>
        {NEWS.map((item, index) => (
          <a key={index} href="#" data-ai-child="" className={`${c('card')} ${c('item')}`}>
            <div className={c('cardMedia')}>
              <AssetPlaceholder label={item.media} className={c('cardAsset')} />
            </div>
            <div className={c('cardContent')}>
              <div className={c('cardDate')}>
                <span>{item.date}</span>
              </div>
              <div className={c('cardTitle')}>
                <h3>{item.title}</h3>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
