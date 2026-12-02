'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import type { CSSProperties, MouseEvent as ReactMouseEvent } from 'react'
import { Flip } from 'gsap/Flip'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'

import { Link } from '@otesse/design-system'
import NextLink from 'next/link'

import { AssetPlaceholder } from '@/components/site/AssetPlaceholder'
import { gsap, prefersReducedMotion } from '@/lib/gsap'

import styles from './Header.module.css'
import { NAV_CTAS, NAV_ITEMS } from './HeaderNavData'

gsap.registerPlugin(Flip, ScrollToPlugin)

type SubmenuStyle = CSSProperties & {
  '--submenu-max-height': string
  '--submenu-content-max-height': string
}

/** Logo click on the home page scrolls to the top instead of navigating (HeaderMain.onClickLogo). */
export function scrollToTop(event: ReactMouseEvent<HTMLAnchorElement>, duration: number) {
  event.preventDefault()
  if (prefersReducedMotion()) {
    window.scrollTo(0, 0)
    return
  }
  gsap.to(window, { scrollTo: { y: 0 }, duration, ease: 'expo.inOut' })
}

/**
 * Desktop header (reference component HeaderMain, js/d66f3a0.js module 500):
 * big logo top left, floating dark pill nav top right, one shared submenu panel that drops
 * under the pill on hover, and a GSAP Flip that brings a small logo into the pill once the
 * page scrolls past one viewport height.
 *
 * Library components: Link (logo links and the pill CTAs). The nav itself (shared submenu panel, Flip on
 * scroll) stays hand-built until the library Navbar has it.
 */
export function HeaderDesktop() {
  const navRef = useRef<HTMLElement>(null)
  const sectionRefs = useRef<(HTMLUListElement | null)[]>([])
  const ctasRowRef = useRef<HTMLDivElement>(null)
  const flipRef = useRef<ReturnType<typeof Flip.from> | null>(null)
  const scrolledRef = useRef(false)
  const firstVisibleRun = useRef(true)

  const [scrolled, setScrolled] = useState(false)
  const [isNavHover, setNavHover] = useState(false)
  const [isSubmenuHover, setSubmenuHover] = useState(false)
  const [submenuMaxHeight, setSubmenuMaxHeight] = useState(0)
  const [submenuContentMaxHeight, setSubmenuContentMaxHeight] = useState(0)

  const isSubmenuVisible = isNavHover || isSubmenuHover

  // checkSubmenuHeight: tallest section + 36px + (CTA row height + 7rem).
  const checkSubmenuHeight = useCallback(() => {
    const sections = sectionRefs.current.filter((el): el is HTMLUListElement => el !== null)
    if (!sections.length) return
    const contentMax = sections.reduce((max, el) => Math.max(max, el.offsetHeight), 0)
    // The reference adds 7rem with a 10px root; written here as 70px.
    const ctaSpace =
      ctasRowRef.current && NAV_CTAS.length ? ctasRowRef.current.offsetHeight + 70 : 0
    setSubmenuContentMaxHeight(contentMax)
    setSubmenuMaxHeight(contentMax + 36 + ctaSpace)
  }, [])

  // doFlip: Flip the pill, its logo and its items while toggling the scrolled state.
  const applyScrolled = useCallback((next: boolean, animate: boolean) => {
    const nav = navRef.current
    if (!nav) return
    flipRef.current?.kill()
    if (!animate || prefersReducedMotion()) {
      nav.dataset['scrolled'] = String(next)
      return
    }
    const targets = nav.querySelectorAll(
      `.${styles.navInner}, .${styles.navLogo}, .${styles.navLogoAsset}, .${styles.navItem}`
    )
    const state = Flip.getState(targets)
    nav.dataset['scrolled'] = String(next)
    flipRef.current = Flip.from(state, {
      duration: 0.5,
      absolute: false,
      nested: true,
      ease: 'power4.out',
      onEnter: (elements) =>
        gsap.fromTo(
          elements,
          { opacity: 0, x: 40, scale: 1 },
          { opacity: 1, x: 0, scale: 1, duration: 0.5, ease: 'power4.out', force3D: true }
        ),
      onLeave: (elements) =>
        gsap.fromTo(
          elements,
          { opacity: 1, scale: 1 },
          { opacity: 0, scale: 0.85, duration: 0.5, ease: 'power4.out' }
        ),
    })
  }, [])

  useEffect(() => {
    let first = true
    const onScroll = () => {
      const next = window.scrollY > window.innerHeight
      if (next === scrolledRef.current && !first) return
      scrolledRef.current = next
      setScrolled(next)
      applyScrolled(next, !first)
      first = false
    }
    const onResize = () => checkSubmenuHeight()
    onScroll()
    checkSubmenuHeight()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      flipRef.current?.kill()
    }
  }, [applyScrolled, checkSubmenuHeight])

  // showSubmenuSections / hideSubmenuSections.
  useEffect(() => {
    if (firstVisibleRun.current) {
      firstVisibleRun.current = false
      return
    }
    const targets: HTMLElement[] = sectionRefs.current.filter(
      (el): el is HTMLUListElement => el !== null
    )
    if (ctasRowRef.current) targets.push(ctasRowRef.current)
    if (!targets.length) return
    gsap.killTweensOf(targets)
    const reduced = prefersReducedMotion()
    if (isSubmenuVisible) {
      gsap.to(targets, {
        autoAlpha: 1,
        y: 0,
        duration: reduced ? 0 : 0.5,
        stagger: reduced ? 0 : 0.02,
        delay: reduced ? 0 : 0.15,
        ease: 'power4.out',
      })
    } else {
      gsap.to(targets, { autoAlpha: 0, duration: reduced ? 0 : 0.33, clearProps: 'all' })
    }
  }, [isSubmenuVisible])

  const innerStyle: SubmenuStyle = {
    '--submenu-max-height': `${submenuMaxHeight}px`,
    '--submenu-content-max-height': `${submenuContentMaxHeight}px`,
  }

  const onLogoClick = (event: ReactMouseEvent<HTMLAnchorElement>) => scrollToTop(event, 1.33)

  return (
    <header className={`${styles.root} ${styles.main}`}>
      <div className={styles.mainInner}>
        <Link
          href="/"
          aria-label="Home"
          color="inherit"
          underline="never"
          linkComponent={NextLink}
          className={styles.mainLogo}
          data-scrolled={scrolled}
          onClick={onLogoClick}
        >
          <AssetPlaceholder label="Logo" className={styles.mainLogoAsset} />
        </Link>
        {/* DS gap: Navbar.submenuMode/collapseOnScroll */}
        <nav ref={navRef} className={styles.nav}>
          <div
            className={styles.navInner}
            style={innerStyle}
            onMouseEnter={() => setNavHover(true)}
            onMouseLeave={() => setNavHover(false)}
          >
            <Link
              href="/"
              aria-label="Home"
              color="inherit"
              underline="never"
              linkComponent={NextLink}
              className={styles.navLogo}
              onClick={onLogoClick}
            >
              <AssetPlaceholder label="" className={styles.navLogoAsset} />
            </Link>
            {NAV_ITEMS.map((item, index) => (
              <div key={item.label} className={styles.navItem}>
                <a href={item.href} className={styles.navItemLink}>
                  <div className={`${styles.textWrapper} ${item.external ? styles.external : ''}`}>
                    {item.label}
                  </div>
                </a>
                {item.submenu?.length ? (
                  <ul
                    ref={(el) => {
                      sectionRefs.current[index] = el
                    }}
                    className={styles.submenuSection}
                  >
                    {item.submenu.map((sub) => (
                      <li key={sub.label} className={styles.submenuItem}>
                        <a href={sub.href}>
                          <div
                            className={`${styles.textWrapper} ${sub.external ? styles.external : ''}`}
                          >
                            {sub.label}
                          </div>
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ))}
            <div
              className={styles.submenuWrapper}
              data-visible={isSubmenuVisible}
              onMouseEnter={() => setSubmenuHover(true)}
              onMouseLeave={() => setSubmenuHover(false)}
            >
              <div ref={ctasRowRef} className={styles.ctasRow}>
                {NAV_CTAS.map((cta, index) => (
                  <Link
                    key={cta.label}
                    href={cta.href}
                    variant="pill"
                    color="inherit"
                    linkComponent={NextLink}
                    className={`${styles.cta} ${styles.submenuCta} ${index === 0 ? styles.ctaWhite : styles.ctaBlackfade}`}
                  >
                    <span className={styles.ctaText}>{cta.label}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </nav>
      </div>
    </header>
  )
}
