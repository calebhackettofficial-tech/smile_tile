'use client'

import { Fragment, useEffect, useRef } from 'react'

import { gsap, prefersReducedMotion } from '@/lib/gsap'

import styles from './TextModule.module.css'

const c = (name: string): string => styles[name] ?? ''

type TextModuleProps = {
  heading: string
  /** Paragraphs joined with a blank line (the reference uses <br><br> inside one <p>). */
  paragraphs: string[]
  ctaLabel: string
  ctaHref: string
}

/*
 * v-animate-in (js/d66f3a0.js): from { y: 40, autoAlpha: 0 }, 0.75 s, power4.out, ScrollTrigger { trigger: el, once },
 * created 500 ms after bind. module-text (js/540feb5.js) is not module 0 here, so revealDelay is 0.1:
 * eyebrow delay 0.1, content block delay 0.2.
 */
function TextModule({ heading, paragraphs, ctaLabel, ctaHref }: TextModuleProps) {
  const eyebrowRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const eyebrow = eyebrowRef.current
    const content = contentRef.current
    if (!eyebrow || !content || prefersReducedMotion()) return
    const items: [HTMLElement, number][] = [
      [eyebrow, 0.1],
      [content, 0.2],
    ]
    const props = 'y,transform,opacity,visibility'
    // Hide at once so the blocks do not flash visible during the reference's 500 ms wait.
    items.forEach(([el]) => gsap.set(el, { y: 40, autoAlpha: 0 }))
    let ctx: ReturnType<typeof gsap.context> | undefined
    const timer = window.setTimeout(() => {
      ctx = gsap.context(() => {
        items.forEach(([el, delay]) => {
          gsap.to(el, {
            y: 0,
            autoAlpha: 1,
            delay,
            duration: 0.75,
            ease: 'power4.out',
            force3D: true,
            clearProps: props,
            scrollTrigger: { trigger: el, once: true },
          })
        })
      })
    }, 500)
    return () => {
      window.clearTimeout(timer)
      ctx?.revert()
      items.forEach(([el]) => gsap.set(el, { clearProps: props }))
    }
  }, [])

  return (
    <section className={c('section')}>
      <div className={c('inner')}>
        <div ref={eyebrowRef} className={c('eyebrow')}>
          <h2>{heading}</h2>
        </div>
        <div ref={contentRef} className={c('content')}>
          <div className={c('text')}>
            <p>
              {paragraphs.map((paragraph, i) => (
                <Fragment key={i}>
                  {i > 0 && (
                    <>
                      <br />
                      <br />
                    </>
                  )}
                  {paragraph}
                </Fragment>
              ))}
            </p>
          </div>
          <a href={ctaHref} className={c('cta')}>
            {ctaLabel}
          </a>
        </div>
      </div>
    </section>
  )
}

export function MissionText() {
  return (
    <TextModule
      heading="Mission"
      paragraphs={[
        'Placeholder copy describes what the company is building here, so readers see the scope, scale, and the value it brings.',
        'Placeholder statement for this section goes here. Readers need these placeholder lines to see what the company does each day.',
      ]}
      ctaLabel="Learn More"
      ctaHref="#"
    />
  )
}

export function SupplyChainText() {
  return (
    <TextModule
      heading="Supply Chain"
      paragraphs={[
        'Placeholder text about the common materials used here, such as stone, glass and steel. The company is building a placeholder supply line.',
      ]}
      ctaLabel="Learn More"
      ctaHref="#"
    />
  )
}
