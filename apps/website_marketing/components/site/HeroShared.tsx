'use client'

/**
 * Shared pieces for the Hero, TextModule, Stats, News, Headline and Prefooter modules:
 * the CTA link type, a small rich-text format for content files, the CTA link built on the
 * design-system Link, and the reference's v-animate-in reveal built on the design-system Motion.
 */

import NextLink from 'next/link'
import { Fragment, type ReactNode, type Ref } from 'react'

import { Link, Motion, type MotionComponentProps } from '@otesse/design-system'

import { gsap, prefersReducedMotion } from '@/lib/gsap'
import { titleCase, titleCaseParts } from '@/lib/title-case'

import { LinkLabel } from './LinkLabel'

/** A CTA or card link. `external` opens in a new tab (the reference's external CTA type). */
export type CtaLink = {
  label: string
  href: string
  external?: boolean
}

/**
 * Rich text that content files can express without JSX. A plain string, or a list of parts where
 * `{ strong }` renders in grey3 (the reference's `<strong>` highlight) and `'\n'` inside a string
 * becomes a line break (the reference's nl2br filter).
 */
export type RichText = string | ReadonlyArray<string | { strong: string }>

function withBreaks(text: string, keyPrefix: string): ReactNode[] {
  return text.split('\n').map((line, i) => (
    <Fragment key={`${keyPrefix}-${i}`}>
      {i > 0 && <br />}
      {line}
    </Fragment>
  ))
}

export function renderRich(text: RichText): ReactNode {
  if (typeof text === 'string') return withBreaks(text, 't')
  return text.map((part, i) =>
    typeof part === 'string' ? (
      <Fragment key={i}>{withBreaks(part, `p${i}`)}</Fragment>
    ) : (
      <strong key={i}>{withBreaks(part.strong, `s${i}`)}</strong>
    )
  )
}

/** renderRich for titles: the whole title in title capitals (lib/title-case.ts). */
export function renderRichTitle(text: RichText): ReactNode {
  if (typeof text === 'string') return renderRich(titleCase(text))
  const cased = titleCaseParts(text.map((part) => (typeof part === 'string' ? part : part.strong)))
  return renderRich(
    text.map((part, i) => {
      const value = cased[i] ?? ''
      return typeof part === 'string' ? value : { strong: value }
    })
  )
}

type LinkProps = {
  cta: { href: string; external?: boolean }
  className: string
  children: ReactNode
  ref?: Ref<HTMLAnchorElement>
  'data-ai-child'?: string
  /**
   * `pill` renders the design-system pill link (the module CSS class sets its `--link-pill-*`
   * tokens); `plain` (default) is an unstyled link surface for cards.
   */
  variant?: 'pill' | 'plain'
}

/**
 * The design-system Link. Internal links render through next/link (`linkComponent`); external
 * ones open in a new tab. The library's external icon is off to match the reference, and the
 * focus ring shows for keyboard focus only.
 */
export function CtaAnchor({
  cta,
  className,
  children,
  ref,
  variant = 'plain',
  ...rest
}: LinkProps) {
  const external = cta.external === true
  return (
    <Link
      ref={ref}
      href={cta.href}
      external={external}
      linkComponent={external ? 'a' : NextLink}
      variant={variant === 'pill' ? 'pill' : 'default'}
      color="inherit"
      underline="never"
      showExternalIcon={false}
      className={`focus:ring-0 focus-visible:ring-2 ${className}`}
      {...rest}
    >
      <LinkLabel external={external}>
        {typeof children === 'string' ? titleCase(children) : children}
      </LinkLabel>
    </Link>
  )
}

/**
 * v-animate-in (js/d66f3a0.js): from { y: 40, autoAlpha: 0 }, 0.75 s, power4.out, once, when the
 * element's top enters the viewport. The design-system `in-view-up` preset with those values.
 */
export const revealMotion = {
  preset: 'in-view-up',
  motionDistance: 40,
  motionDuration: 750,
  motionEasing: [0.23, 1, 0.32, 1],
} as const satisfies Partial<MotionComponentProps>

/** A design-system Motion with the v-animate-in values. `motionDelay` is in ms. */
export function RevealIn(props: MotionComponentProps) {
  return <Motion {...revealMotion} {...props} />
}

/** Milliseconds for the stagger item at `index` (v-animate-in-stagger: delay + index * stagger, s). */
export function staggerDelay(index: number, delay: number, stagger: number): number {
  return Math.round((delay + index * stagger) * 1000)
}

export type Reveal = {
  /** One element, or a list revealed with a stagger (v-animate-in-stagger). */
  targets: HTMLElement | HTMLElement[]
  delay?: number
  y?: number
  duration?: number
  stagger?: number
  /** ScrollTrigger trigger; defaults to the first target. */
  trigger?: HTMLElement
}

const CLEAR = 'y,transform,opacity,visibility'

/**
 * GSAP version of v-animate-in, kept for callers that still pass element refs. The modules in
 * this folder now use `RevealIn` (design-system Motion) instead.
 * Returns the cleanup for useEffect; does nothing under prefers-reduced-motion.
 */
export function animateIn(items: Reveal[]): () => void {
  if (prefersReducedMotion()) return () => undefined
  const live = items.filter((item) =>
    Array.isArray(item.targets) ? item.targets.length > 0 : true
  )
  live.forEach(({ targets, y = 40 }) => gsap.set(targets, { y, autoAlpha: 0 }))
  let ctx: ReturnType<typeof gsap.context> | undefined
  const timer = window.setTimeout(() => {
    ctx = gsap.context(() => {
      live.forEach(({ targets, delay = 0, duration = 0.75, stagger, trigger }) => {
        const first = Array.isArray(targets) ? targets[0] : targets
        gsap.to(targets, {
          y: 0,
          autoAlpha: 1,
          delay,
          duration,
          ease: 'power4.out',
          force3D: true,
          clearProps: CLEAR,
          ...(stagger === undefined ? {} : { stagger }),
          scrollTrigger: { trigger: trigger ?? first ?? null, start: 'top bottom', once: true },
        })
      })
    })
  }, 500)
  return () => {
    window.clearTimeout(timer)
    ctx?.revert()
    live.forEach(({ targets }) => gsap.set(targets, { clearProps: CLEAR }))
  }
}

/** Collects the `[data-ai-child]` children of a list for a stagger reveal. */
export function aiChildren(list: HTMLElement): HTMLElement[] {
  return Array.from(list.querySelectorAll<HTMLElement>('[data-ai-child]'))
}
