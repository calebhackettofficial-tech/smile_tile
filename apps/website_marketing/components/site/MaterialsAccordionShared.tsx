'use client'

/**
 * Shared pieces for MaterialsAccordion, MediaAccordion, Carousel, FactoryAsset and the media modules:
 * the plus/minus icons of the reference's ModulePartsDropdown (js/e244216.js, module 577), the title
 * sub/sup format, and the v-animate-in reveal (js/d66f3a0.js) as design-system Motion props.
 */

import { Fragment, useCallback, useEffect, useRef, useState } from 'react'
import type { CSSProperties, ReactNode, TransitionEvent } from 'react'

import type { MotionComponentProps } from '@otesse/design-system'

import { ScrollTrigger } from '@/lib/gsap'
import { titleCase } from '@/lib/title-case'

/**
 * v-animate-in as a design-system Motion: rise 40px and fade in over 0.75s (power4.out-like ease),
 * once, when the element scrolls into view. Spread onto `<Motion>`.
 */
export const REVEAL = {
  preset: 'in-view-up',
  motionDistance: 40,
  motionDuration: 750,
  motionEasing: [0.23, 1, 0.32, 1],
} as const satisfies Partial<MotionComponentProps>

/** The reference's spring-like dropdown ease as a cubic-bezier for design-system motion props. */
export const DROPDOWN_EASE = [0.23, 1, 0.32, 1] as const

/** ModulePartsDropdown open/close duration, ms. */
export const DROPDOWN_MS = 500

/**
 * Plus/minus toggle for the design-system Accordion's renderIcon: both icons stacked, the open
 * state cross-rotates them (styles come from the module's CSS classes).
 */
export function DropdownToggle({
  isOpen,
  classNames,
}: {
  isOpen: boolean
  classNames: { root: string; open: string; plus: string; minus: string }
}) {
  return (
    <span className={`${classNames.root} ${isOpen ? classNames.open : ''}`}>
      <IconPlus className={classNames.plus} />
      <IconMinus className={classNames.minus} />
    </span>
  )
}

/** v-animate-in-stagger step between siblings, in ms. */
export const REVEAL_STAGGER_MS = 100

/**
 * Asks ScrollTrigger to re-measure after a height change (an accordion panel opening or closing).
 * `afterMs` waits for the change to finish first.
 */
export function refreshScrollTriggers(afterMs = 0): void {
  window.setTimeout(() => ScrollTrigger.refresh(), afterMs + 10)
}

/**
 * A dropdown title that content files can write without JSX. A plain string, or parts where
 * `{ sub }` / `{ sup }` render as subscript / superscript (the reference's replaceSubSup filter,
 * e.g. "Si<sub>X</sub>N<sub>Y</sub>").
 */
export type AccordionTitle = string | ReadonlyArray<string | { sub: string } | { sup: string }>

export function renderAccordionTitle(title: AccordionTitle): ReactNode {
  if (typeof title === 'string') return titleCase(title)
  return title.map((part, i) => {
    if (typeof part === 'string') return <Fragment key={i}>{titleCase(part)}</Fragment>
    if ('sub' in part) return <sub key={i}>{part.sub}</sub>
    return <sup key={i}>{part.sup}</sup>
  })
}

/** The reference's nl2br filter. */
export function nl2br(text: string): ReactNode {
  return text.split('\n').map((line, i) => (
    <Fragment key={i}>
      {i > 0 && <br />}
      {line}
    </Fragment>
  ))
}

/** GSAP form of v-animate-in, kept for callers that still animate with GSAP. */
export const ANIMATE_IN = {
  y: 40,
  duration: 0.75,
  ease: 'power4.out',
  force3D: true,
  autoAlpha: 0,
  clearProps: 'y,opacity,visibility',
}

/* ModulePartsDropdown: clicks (and the close of the others) use 0.5s, the start-open item opens with 0s. */
const TOGGLE_MS = 500

export function IconPlus({ className }: { className: string }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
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

export function IconMinus({ className }: { className: string }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path d="M11 11V13H4V11H11ZM20 13H13V11H20V13Z" fill="currentColor" />
    </svg>
  )
}

/**
 * Hand-built dropdown-group state, kept for compatibility; MaterialsAccordion and MediaAccordion now use
 * the design-system Accordion. State for a group of dropdowns where opening one closes the others and selects its media
 * (reference: setActiveIndex on "open"). Closing keeps the media. The first item starts open.
 */
export function useDropdownGroup(count: number) {
  const innerRefs = useRef<(HTMLDivElement | null)[]>([])
  const [activeIndex, setActiveIndex] = useState(0)
  const [openStates, setOpenStates] = useState<boolean[]>(() =>
    Array.from({ length: count }, (_, i) => i === 0)
  )
  const [durationMs, setDurationMs] = useState(0)
  const [innerHeights, setInnerHeights] = useState<number[]>(() => Array<number>(count).fill(0))

  const measure = useCallback(() => {
    setInnerHeights(innerRefs.current.map((el) => el?.scrollHeight ?? 0))
  }, [])

  useEffect(() => {
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [measure, count])

  const toggle = (index: number) => {
    setDurationMs(TOGGLE_MS)
    if (!openStates[index]) {
      setOpenStates(Array.from({ length: count }, (_, i) => i === index))
      setActiveIndex(index)
    } else {
      setOpenStates((prev) => prev.map((open, i) => (i === index ? false : open)))
    }
  }

  const onTransitionEnd = (event: TransitionEvent<HTMLDivElement>) => {
    if (event.propertyName === 'max-height' && event.target === event.currentTarget) {
      refreshScrollTriggers()
    }
  }

  const isOpen = (index: number): boolean => openStates[index] ?? false

  const bodyStyle = (index: number) =>
    ({
      '--inner-height': `${innerHeights[index] ?? 0}px`,
      '--dropdown-duration': `${durationMs}ms`,
    }) as CSSProperties

  const innerRef = (index: number) => (el: HTMLDivElement | null) => {
    innerRefs.current[index] = el
  }

  return { activeIndex, isOpen, toggle, onTransitionEnd, bodyStyle, innerRef }
}
