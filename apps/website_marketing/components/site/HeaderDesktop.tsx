'use client'

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { CSSProperties, MouseEvent as ReactMouseEvent } from 'react'
import { Flip } from 'gsap/Flip'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'

import { Link } from '@otesse/design-system'
import { handoffScrollY } from '@/components/site/headerHandoff'
import { Logo } from '@/components/site/Logo'

/** Bottom of the top-left logo: 36px header padding + 44px logo. */
const LOGO_BOTTOM_DESKTOP = 80
import NextLink from 'next/link'
import { usePathname } from 'next/navigation'

import { gsap, prefersReducedMotion } from '@/lib/gsap'
import { site } from '@/lib/site'
import { titleCase } from '@/lib/title-case'

import styles from './Header.module.css'
import { NAV_EMAIL, NAV_PHONE, NAV_QUOTE, navItemsFor } from './HeaderNavData'

gsap.registerPlugin(Flip, ScrollToPlugin)

type SubmenuStyle = CSSProperties & {
  '--submenu-max-height': string
  '--submenu-content-max-height': string
}

/**
 * Logo click: on the home page it scrolls back to the top (HeaderMain.onClickLogo); on every other page
 * it is a normal link home. Modified clicks (new tab, new window) are left to the browser.
 */
export function scrollToTop(event: ReactMouseEvent<HTMLAnchorElement>, duration: number) {
  if (window.location.pathname !== '/') return
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return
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

  const [scrolled, setScrolled] = useState(false)
  const [isNavHover, setNavHover] = useState(false)
  const [isSubmenuHover, setSubmenuHover] = useState(false)
  const [isNavFocus, setNavFocus] = useState(false)
  // The item whose menu the panel shows (owner 2026-12-02: the mega menu follows the hovered item).
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const [submenuMaxHeight, setSubmenuMaxHeight] = useState(0)
  const [submenuContentMaxHeight, setSubmenuContentMaxHeight] = useState(0)
  const openIndexRef = useRef<number | null>(null)
  const navItems = navItemsFor(usePathname())

  // Keyboard users open the submenus by focusing into the nav, the same as hovering it.
  const activeHasMenu = activeIndex !== null && Boolean(navItems[activeIndex]?.submenu?.length)
  const isSubmenuVisible = (isNavHover || isSubmenuHover || isNavFocus) && activeHasMenu

  // checkSubmenuHeight: the panel runs from its own top to the bottom of the tallest list, with the
  // same space below the last link as above the first. Layout offsets (not getBoundingClientRect) so
  // the lists' reveal transform never skews the measurement. Re-run after fonts load, on resize and
  // every time a menu opens, so the panel always fits its contents (owner 2026-12-02).
  const checkSubmenuHeight = useCallback((index: number | null) => {
    const wrapper = wrapperRef.current
    const active = index === null ? null : (sectionRefs.current[index] ?? null)
    const sections = active ? [active] : []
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
    // Panel anchored to the hovered item (owner 2026-12-02): the links sit under the item's label with
    // the same inset left and right as above them, and the panel fits the longest link.
    if (active) {
      const item = active.parentElement
      const inner = wrapper.parentElement
      if (item && inner) {
        const range = document.createRange()
        range.selectNodeContents(active)
        const textWidth = range.getBoundingClientRect().width
        const listLeft = item.offsetLeft + active.offsetLeft
        const pad = Math.max(24, top)
        const width = Math.min(inner.clientWidth, Math.ceil(textWidth + pad * 2))
        const left = Math.min(Math.max(0, listLeft - pad), inner.clientWidth - width)
        wrapper.style.setProperty('--submenu-left', left + 'px')
        wrapper.style.setProperty('--submenu-width', width + 'px')
      }
    }
    setSubmenuContentMaxHeight(contentMax)
    // Never shorter than the tallest list plus the panel padding.
    setSubmenuMaxHeight(Math.ceil(Math.max(bottom + top, contentMax + 36)))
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
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      flipRef.current?.kill()
    }
  }, [applyScrolled])

  // The panel and the lists open and close together from one flag (data-submenu-visible on navInner,
  // CSS in Header.module.css), so the links can never outlive the panel. Re-measure on every open.
  // Layout effect: the panel takes its place before paint. It slides only when the pointer moves from
  // one open menu to another (data-switching); a fresh open appears in place.
  useLayoutEffect(() => {
    const wrapper = wrapperRef.current
    if (!isSubmenuVisible) {
      openIndexRef.current = null
      return
    }
    if (wrapper) {
      const prev = openIndexRef.current
      if (prev !== null && prev !== activeIndex) wrapper.dataset['switching'] = 'true'
      else delete wrapper.dataset['switching']
    }
    openIndexRef.current = activeIndex
    const measure = () => checkSubmenuHeight(activeIndex)
    measure()
    void document.fonts.ready.then(measure)
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [isSubmenuVisible, activeIndex, checkSubmenuHeight])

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
            // mouseover (not mouseenter) so a pointer already over the nav at load still opens it.
            onMouseOver={() => setNavHover(true)}
            onMouseLeave={() => setNavHover(false)}
            data-submenu-visible={isSubmenuVisible}
            onKeyDown={(event) => {
              // Escape dismisses the open menu (WCAG 1.4.13) and keeps focus on the item.
              if (event.key !== 'Escape' || !isSubmenuVisible) return
              setNavHover(false)
              setSubmenuHover(false)
              setNavFocus(false)
              setActiveIndex(null)
            }}
            onFocus={(event) => {
              // Keyboard focus opens the menus; a mouse click that leaves focus on a link does not.
              if ((event.target as HTMLElement).matches(':focus-visible')) setNavFocus(true)
            }}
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
            {navItems.map((item, index) => (
              <div
                key={item.label}
                className={styles.navItem}
                onMouseOver={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
              >
                <NextLink href={item.href} className={styles.navItemLink}>
                  <div className={styles.textWrapper}>
                    {titleCase(item.label)}
                    {item.submenu?.length ? <span className={styles.menuDot} aria-hidden="true" /> : null}
                  </div>
                </NextLink>
                {item.submenu?.length ? (
                  <ul
                    ref={(el) => {
                      sectionRefs.current[index] = el
                    }}
                    className={styles.submenuSection}
                    data-active={activeIndex === index}
                  >
                    {item.submenu.map((sub) => (
                      <li key={sub.label} className={styles.submenuItem}>
                        <NextLink href={sub.href}>
                          <div className={styles.textWrapper}>{titleCase(sub.label)}</div>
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
              href={NAV_EMAIL.href}
              external={false}
              color="inherit"
              underline="never"
              aria-label={`Email ${site.email}`}
              className={styles.phone}
            >
              {NAV_EMAIL.label}
            </Link>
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
              <span className={styles.ctaText}>{titleCase(NAV_QUOTE.label)}</span>
            </Link>
          </div>
        </nav>
      </div>
    </header>
  )
}
