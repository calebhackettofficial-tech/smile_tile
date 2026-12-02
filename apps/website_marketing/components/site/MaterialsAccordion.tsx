'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import type { CSSProperties, ReactNode, TransitionEvent } from 'react'

import { AssetPlaceholder } from '@/components/site/AssetPlaceholder'
import { gsap, prefersReducedMotion, ScrollTrigger } from '@/lib/gsap'

import styles from './MaterialsAccordion.module.css'

const c = (name: string): string => styles[name] ?? ''

type Layer = { title: ReactNode; description: string }

/* Eight layers, as in the reference. Titles keep the subscript structure of the originals. */
const LAYERS: Layer[] = [
  {
    title: 'Layer One',
    description: 'Short layer description goes here in about twelve words of text',
  },
  {
    title: (
      <>
        Ab<sub>X</sub>Cd<sub>Y</sub> Layer
      </>
    ),
    description: 'Short layer description goes here explaining what this layer does for the panel',
  },
  {
    title: (
      <>
        Ef<sub>X</sub>Gh<sub>Y</sub>
      </>
    ),
    description: 'Short layer description goes here explaining what this layer does for the cell',
  },
  {
    title: 'Layer Four',
    description:
      'A short layer description goes here to explain what this layer is used for in practice',
  },
  {
    title: 'Layer Five',
    description:
      'Longer layer description goes here with a little more detail about the material. A second sentence adds more detail.',
  },
  {
    title: 'Layer Six',
    description:
      'Short layer description goes here explaining what this layer does for the electrons',
  },
  {
    title: 'Layer Seven',
    description: 'Short layer description goes here explaining what this layer collects',
  },
  { title: 'Layer Eight', description: 'Short layer description goes here with about ten words' },
]

/* v-animate-in defaults (js/d66f3a0.js, directive "animate-in"): from y 40, autoAlpha 0, 0.75s power4.out, once. */
const ANIMATE_IN = {
  y: 40,
  duration: 0.75,
  ease: 'power4.out',
  force3D: true,
  autoAlpha: 0,
  clearProps: 'y,opacity,visibility',
}

/* ModulePartsDropdown (js/e244216.js): clicks use 0.5s, the start-open item opens with 0s. */
const TOGGLE_MS = 500

function IconPlus() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={c('iconPlus')}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M13 5V4H11V5V11H5H4V13H5H11V19V20H13V19V13H19H20V11H19H13V5ZM13 11V13H11V11H13Z"
        fill="currentColor"
      />
    </svg>
  )
}

function IconMinus() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={c('iconMinus')}
    >
      <path d="M11 11V13H4V11H11ZM20 13H13V11H20V13Z" fill="currentColor" />
    </svg>
  )
}

export function MaterialsAccordion() {
  const bgRef = useRef<HTMLDivElement>(null)
  const headingRef = useRef<HTMLDivElement>(null)
  const dropdownRefs = useRef<(HTMLDivElement | null)[]>([])
  const innerRefs = useRef<(HTMLDivElement | null)[]>([])

  // Media shown in the visual. Changes only when a dropdown opens (reference: setActiveIndex on "open").
  const [activeIndex, setActiveIndex] = useState(0)
  // Every dropdown keeps its own open flag; opening one closes the others.
  const [openStates, setOpenStates] = useState<boolean[]>(() => LAYERS.map((_, i) => i === 0))
  // Start-open item opens with 0 ms, every click uses 500 ms.
  const [durationMs, setDurationMs] = useState(0)
  const [innerHeights, setInnerHeights] = useState<number[]>(() => LAYERS.map(() => 0))

  const measure = useCallback(() => {
    setInnerHeights(innerRefs.current.map((el) => el?.scrollHeight ?? 0))
  }, [])

  useEffect(() => {
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [measure])

  const toggle = (index: number) => {
    setDurationMs(TOGGLE_MS)
    const willOpen = !openStates[index]
    if (willOpen) {
      setOpenStates(LAYERS.map((_, i) => i === index))
      setActiveIndex(index)
    } else {
      setOpenStates((prev) => prev.map((open, i) => (i === index ? false : open)))
    }
  }

  const onTransitionEnd = (event: TransitionEvent<HTMLDivElement>) => {
    if (event.propertyName === 'max-height' && event.target === event.currentTarget) {
      window.setTimeout(() => ScrollTrigger.refresh(), 10)
    }
  }

  // Background shrink + round on scroll out (js/5a7f5bc.js, initRadiusSt): >= 1081px only, scrubbed.
  useEffect(() => {
    const bg = bgRef.current
    if (!bg || prefersReducedMotion()) return
    const mm = gsap.matchMedia()
    mm.add('(min-width: 1081px)', () => {
      gsap
        .timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: bg, start: 'bottom bottom-=25%', end: '+=50%', scrub: true },
        })
        .to(
          bg,
          { scale: () => (100 - 800 / window.innerWidth) / 100, force3D: true, borderRadius: 80 },
          0
        )
    })
    return () => mm.revert()
  }, [])

  // v-animate-in on the heading and on each dropdown, created 500 ms after mount like the reference directive.
  useEffect(() => {
    const heading = headingRef.current
    if (!heading || prefersReducedMotion()) return
    let ctx: ReturnType<typeof gsap.context> | undefined
    const timer = window.setTimeout(() => {
      ctx = gsap.context(() => {
        const targets = [
          heading,
          ...dropdownRefs.current.filter((el): el is HTMLDivElement => el !== null),
        ]
        targets.forEach((el) => {
          gsap.from(el, { ...ANIMATE_IN, scrollTrigger: { trigger: el, once: true } })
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
      <div ref={bgRef} className={c('bg')} />
      <div className={c('inner')}>
        <div className={c('media')}>
          {LAYERS.map((_, index) => (
            <AssetPlaceholder
              key={index}
              label={`Layer ${index + 1} visual 1:1`}
              className={`${c('mediaItem')} ${activeIndex === index ? c('isActive') : ''}`}
              style={{ position: 'absolute' }}
            />
          ))}
        </div>
        <div className={c('content')}>
          <div className={c('accordions')}>
            <div ref={headingRef} className={c('heading')}>
              <h2>Section</h2>
            </div>
            {LAYERS.map((layer, index) => {
              const isOpen = openStates[index] ?? false
              const bodyStyle = {
                '--inner-height': `${innerHeights[index] ?? 0}px`,
                '--dropdown-duration': `${durationMs}ms`,
              } as CSSProperties
              return (
                <div
                  key={index}
                  ref={(el) => {
                    dropdownRefs.current[index] = el
                  }}
                  className={`${c('dropdown')} ${isOpen ? c('isOpen') : ''}`}
                >
                  <header className={c('header')} onClick={() => toggle(index)}>
                    <div className={c('title')}>
                      <span>{layer.title}</span>
                    </div>
                    <div
                      role="button"
                      tabIndex={0}
                      aria-label="Toggle dropdown"
                      aria-expanded={isOpen}
                      className={`${c('toggle')} ${isOpen ? c('isOpen') : ''}`}
                      onKeyDown={(event) => {
                        if (event.key === 'Enter' || event.key === ' ') {
                          event.preventDefault()
                          toggle(index)
                        }
                      }}
                    >
                      <IconPlus />
                      <IconMinus />
                    </div>
                  </header>
                  <div
                    className={`${c('body')} ${isOpen ? c('isOpen') : ''}`}
                    style={bodyStyle}
                    onTransitionEnd={onTransitionEnd}
                  >
                    <div
                      ref={(el) => {
                        innerRefs.current[index] = el
                      }}
                      className={c('bodyInner')}
                    >
                      <p>{layer.description}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
