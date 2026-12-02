'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import type { CSSProperties, MouseEvent as ReactMouseEvent } from 'react'
import { Flip } from 'gsap/Flip'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'

import { Link } from '@otesse/design-system'
import { handoffScrollY } from '@/components/site/headerHandoff'
import { Logo } from '@/components/site/Logo'

/** Bottom of the top-left logo: 36px header padding + 44px logo. */
const LOGO_BOTTOM_DESKTOP = 80
import NextLink from 'next/link'

import { gsap, prefersReducedMotion } from '@/lib/gsap'

import styles from './Header.module.css'
import { NAV_ITEMS, NAV_PHONE, NAV_QUOTE } from './HeaderNavData'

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
 * big logo top left, floating dark pill nav top right with the phone and the quote pill beside it,
 * one shared submenu panel that drops under the pill on hover, and a GSAP Flip that brings a small
 * logo into the pill once the page scrolls past one viewport height.
 *
 * Library components: Link (logo, phone, quote pill). The nav itself (shared submenu panel, Flip on
 * scroll) stays hand-built until the library Navbar has it.
 */
export function HeaderDesktop() {
  const navRef = useRef<HTMLElement>(null)
  const sectionRefs = useRef<(HTMLUListElement | null)[]>([])
  const wrapperRef = useRef<HTMLDivElement>(null)
  const flipRef = useRef<ReturnType<typeof Flip.from> | null>(null)
  const scrolledRef = useRef(false)
  const firstVisibleRun = useRef(true)

  const [scrolled, setScrolled] = useState(false)
  const [isNavHover, setNavHover] = useState(false)
  const [isSubmenuHover, setSubmenuHover] = useState(false)
  const [isNavFocus, setNavFocus] = useState(false)
  const [submenuMaxHeight, setSubmenuMaxHeight] = useState(0)
  const [submenuContentMaxHeight, setSubmenuContentMaxHeight] = useState(0)

  // Keyboard users open the submenus by focusing into the nav, the same as hovering it.
  const isSubmenuVisible = isNavHover || isSubmenuHover || isNavFocus

  // checkSubmenuHeight: the panel runs from its own top to the bottom of the tallest list, with the
  // same space below the last link as above the first. Layout offsets (not getBoundingClientRect) so
  // the lists' reveal transform never skews the measurement. Re-run after fonts load, on resize and
  // every time a menu opens, so the panel always fits its contents (owner 2026-12-02).
  const checkSubmenuHeight = useCallback(() => {
    const wrapper = wrapperRef.current
    const sections = sectionRefs.current.filter((el): el is HTMLUListElement => el !== null)
    if (!wrapper || !sections.length) return
    let top = Infinity
    let bottom = 0
    let contentMax = 0
    for (const section of sections) {
      const item = section.parentElement
      if (!item) continue
      const sectionTop = item.offsetTop + section.offsetTop - wrapper.offsetTop
      top = Math.min(top, sectionTop)
      bottom = Math.max(bottom, sectionTop + section.offsetHeight)
      contentMax = Math.max(contentMax, section.offsetHeight)
    }
    if (!Number.isFinite(top)) return
    setSubmenuContentMaxHeight(contentMax)
    setSubmenuMaxHeight(Math.ceil(bottom + top))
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
      // Hand off while the logo still sits on the hero, so it never shows over the page behind it.
      const next = window.scrollY > handoffScrollY(LOGO_BOTTOM_DESKTOP)
      if (next === scrolledRef.current && !first) return
      scrolledRef.current = next
      setScrolled(next)
      applyScrolled(next, !first)
      first = false
    }
    const onResize = () => checkSubmenuHeight()
    onScroll()
    checkSubmenuHeight()
    void document.fonts.ready.then(checkSubmenuHeight)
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
    if (!targets.length) return
    gsap.killTweensOf(targets)
    const reduced = prefersReducedMotion()
    if (isSubmenuVisible) {
      checkSubmenuHeight()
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
  }, [isSubmenuVisible, checkSubmenuHeight])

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
          aria-label="Smile Tile, home"
          color="inherit"
          underline="never"
          linkComponent={NextLink}
          className={styles.mainLogo}
          data-scrolled={scrolled}
          onClick={onLogoClick}
        >
          <Logo className={styles.mainLogoAsset} />
          <span className={styles.logoName}>Smile Tile</span>
        </Link>
        <nav ref={navRef} className={styles.nav} aria-label="Main">
          <div
            className={styles.navInner}
            style={innerStyle}
            onMouseEnter={() => setNavHover(true)}
            onMouseLeave={() => setNavHover(false)}
            onFocus={() => setNavFocus(true)}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setNavFocus(false)
            }}
          >
            <Link
              href="/"
              aria-label="Smile Tile, home"
              color="inherit"
              underline="never"
              linkComponent={NextLink}
              className={styles.navLogo}
              onClick={onLogoClick}
            >
              <Logo className={styles.navLogoAsset} />
            </Link>
            {NAV_ITEMS.map((item, index) => (
              <div key={item.label} className={styles.navItem}>
                <NextLink href={item.href} className={styles.navItemLink}>
                  <div className={styles.textWrapper}>{item.label}</div>
                </NextLink>
                {item.submenu?.length ? (
                  <ul
                    ref={(el) => {
                      sectionRefs.current[index] = el
                    }}
                    className={styles.submenuSection}
                  >
                    {item.submenu.map((sub) => (
                      <li key={sub.label} className={styles.submenuItem}>
                        <NextLink href={sub.href}>
                          <div className={styles.textWrapper}>{sub.label}</div>
                        </NextLink>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ))}
            <div
              ref={wrapperRef}
              className={styles.submenuWrapper}
              data-visible={isSubmenuVisible}
              onMouseEnter={() => setSubmenuHover(true)}
              onMouseLeave={() => setSubmenuHover(false)}
            />
          </div>
          <div className={styles.contactPill}>
            <Link
              href={NAV_PHONE.href}
              external={false}
              color="inherit"
              underline="never"
              className={styles.phone}
            >
              {NAV_PHONE.label}
            </Link>
            <Link
              href={NAV_QUOTE.href}
              variant="pill"
              color="inherit"
              linkComponent={NextLink}
              className={`${styles.cta} ${styles.ctaPrimary}`}
            >
              <span className={styles.ctaText}>{NAV_QUOTE.label}</span>
            </Link>
          </div>
        </nav>
      </div>
    </header>
  )
}
