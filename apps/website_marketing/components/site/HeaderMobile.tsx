'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import type { MouseEvent as ReactMouseEvent } from 'react'

import NextLink from 'next/link'
import { usePathname } from 'next/navigation'

import { Button, Link } from '@otesse/design-system'
import { handoffScrollY } from '@/components/site/headerHandoff'
import { Logo } from '@/components/site/Logo'
import { gsap, prefersReducedMotion } from '@/lib/gsap'
import { mailHref, site, telHref } from '@/lib/site'
import { titleCase } from '@/lib/title-case'

import styles from './Header.module.css'
import { scrollToTop } from './HeaderDesktop'
import { COPYRIGHT_LINES, COPYRIGHT_YEAR, NAV_FOOTER, NAV_QUOTE, navItemsFor } from './HeaderNavData'

/** Bottom of the mobile logo: header padding + 30px logo. */
const LOGO_BOTTOM_MOBILE = 66

/**
 * While the menu is open, every other top-level body element (the page) is inert, so focus and the
 * screen reader stay in the menu. Returns the function that undoes it.
 */
function inertPageExcept(keep: HTMLElement): () => void {
  const touched: HTMLElement[] = []
  Array.from(document.body.children).forEach((el) => {
    if (el instanceof HTMLElement && !el.contains(keep) && !el.inert) {
      el.inert = true
      touched.push(el)
    }
  })
  return () => {
    touched.forEach((el) => {
      el.inert = false
    })
  }
}

/**
 * Mobile and tablet header (reference component HeaderMobile, js/d66f3a0.js module 502):
 * logo, then on the right a call icon, the "Start your project" pill and a "Menu" toggle that stay visible
 * in the bar. The toggle drops a full-screen black menu (max-height 0 -> viewport, items fade down in
 * a stagger), with accordion submenus behind a dot marker (owner 2026-12-02: no chevrons).
 *
 * Library components: Link (logo, call icon, quote pill) and Button (menu toggle and submenu toggles).
 * The top-drop menu panel and its item stagger stay hand-built until the library MobileMenu has them.
 */
export function HeaderMobile() {
  const pathname = usePathname()
  const headerRef = useRef<HTMLElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const wasOpen = useRef(false)
  const restoreInert = useRef<(() => void) | null>(null)
  const navRef = useRef<HTMLElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const submenuRefs = useRef<(HTMLDivElement | null)[]>([])
  const firstOpenRun = useRef(true)

  const [isOpen, setOpen] = useState(false)
  const [openSubmenu, setOpenSubmenu] = useState<number | null>(null)
  const [scrolled, setScrolled] = useState(false)

  // updateSubmenuHeights: --submenu-height = list scrollHeight.
  const updateSubmenuHeights = useCallback(() => {
    submenuRefs.current.forEach((submenu) => {
      const list = submenu?.firstElementChild
      if (submenu && list && list.scrollHeight) {
        submenu.style.setProperty('--submenu-height', `${list.scrollHeight}px`)
      }
    })
  }, [])

  useEffect(() => {
    // The logo hides while it still sits on the hero, so it never shows over the page behind it.
    const onScroll = () => setScrolled(window.scrollY > handoffScrollY(LOGO_BOTTOM_MOBILE))
    const onResize = () => {
      updateSubmenuHeights()
      const nav = navRef.current
      if (nav && nav.style.display === 'block')
        gsap.set(nav, { maxHeight: window.innerHeight, delay: 0.1 })
    }
    onScroll()
    updateSubmenuHeights()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
    }
  }, [updateSubmenuHeights])

  // onNavEnter / onNavLeave (Vue <transition :css="false"> around a v-show nav).
  useEffect(() => {
    if (firstOpenRun.current) {
      firstOpenRun.current = false
      return
    }
    const nav = navRef.current
    const inner = innerRef.current
    const list = listRef.current
    if (!nav || !inner || !list) return
    const items = Array.from(list.children)
    const reduced = prefersReducedMotion()
    gsap.killTweensOf(nav)
    gsap.killTweensOf(items)

    if (isOpen) {
      wasOpen.current = true
      // v-scroll-lock on the inner panel.
      document.body.style.overflow = 'hidden'
      if (headerRef.current) restoreInert.current = inertPageExcept(headerRef.current)
      nav.style.display = 'block'
      // Move focus into the menu so keyboard users start inside the open overlay.
      list.querySelector<HTMLAnchorElement>('a')?.focus({ preventScroll: true })
      gsap.fromTo(
        nav,
        { maxHeight: 0 },
        {
          maxHeight: window.innerHeight,
          duration: reduced ? 0 : 0.66,
          force3D: true,
          ease: 'power4.inOut',
          onComplete: updateSubmenuHeights,
        }
      )
      if (!reduced) {
        gsap.fromTo(
          items,
          { opacity: 0, y: -20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.66,
            ease: 'power4.out',
            stagger: 0.05,
            force3D: true,
            clearProps: 'all',
            delay: 0.25,
          }
        )
      }
    } else {
      document.body.style.overflow = ''
      restoreInert.current?.()
      restoreInert.current = null
      // Focus returns to the Menu toggle after a close (not on the first mount).
      if (wasOpen.current) {
        wasOpen.current = false
        toggleRef.current?.focus({ preventScroll: true })
      }
      gsap.fromTo(
        nav,
        { maxHeight: window.innerHeight },
        {
          maxHeight: 0,
          duration: reduced ? 0 : 0.66,
          ease: 'power4.inOut',
          force3D: true,
          onComplete: () => {
            inner.scrollTop = 0
            setOpenSubmenu(null)
            nav.style.display = 'none'
          },
        }
      )
    }
  }, [isOpen, updateSubmenuHeights])

  useEffect(
    () => () => {
      document.body.style.overflow = ''
      restoreInert.current?.()
    },
    []
  )

  // Escape closes the open menu.
  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [isOpen])

  const toggleSubmenu = (index: number) => {
    if (openSubmenu === index) {
      updateSubmenuHeights()
      setOpenSubmenu(null)
    } else {
      setOpenSubmenu(index)
    }
  }

  const onLogoClick = (event: ReactMouseEvent<HTMLAnchorElement>) => scrollToTop(event, 1)

  return (
    <header ref={headerRef} className={`${styles.root} ${styles.mobile}`}>
      <div className={styles.mobileInner}>
        <Link
          href="/"
          aria-label="Smile Tile, home"
          color="inherit"
          underline="never"
          linkComponent={NextLink}
          className={styles.mobileLogo}
          data-scrolled={scrolled}
          data-open={isOpen}
          onClick={onLogoClick}
        >
          <Logo className={styles.mobileLogoAsset} />
          <span className={styles.logoName}>Smile Tile</span>
        </Link>
        <div className={styles.mobileActions}>
          <Link
            href={mailHref}
            aria-label={`Email ${site.email}`}
            color="inherit"
            underline="never"
            external={false}
            className={styles.callIcon}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="m22 7-10 6L2 7" />
            </svg>
          </Link>
          <Link
            href={telHref}
            aria-label={`Call ${site.phone.display}`}
            color="inherit"
            underline="never"
            external={false}
            className={styles.callIcon}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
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
          <Button
            ref={toggleRef}
            variant="ghost"
            focusRing="soft"
            className={styles.toggle}
            styleOverrides={{ height: 'auto' }}
            aria-label="Menu"
            aria-expanded={isOpen}
            onClick={() => setOpen((open) => !open)}
          >
            <span>
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M7.25 16.75V19.25H4.75V16.75H7.25ZM13.25 16.75V19.25H10.75V16.75H13.25ZM19.25 16.75V19.25H16.75V16.75H19.25ZM7.25 10.75V13.25H4.75V10.75H7.25ZM13.25 10.75V13.25H10.75V10.75H13.25ZM19.25 10.75V13.25H16.75V10.75H19.25ZM7.25 4.75V7.25H4.75V4.75H7.25ZM13.25 4.75V7.25H10.75V4.75H13.25ZM19.25 4.75V7.25H16.75V4.75H19.25Z"
                  fill="white"
                  stroke="white"
                  strokeWidth="0.5"
                />
                <path
                  className={styles.toggleX}
                  d="M18.3643 7.0498L13.4141 12L18.3643 16.9502L16.9502 18.3643L12 13.4141L7.0498 18.3643L5.63574 16.9502L10.5859 12L5.63574 7.0498L7.0498 5.63574L12 10.5859L16.9502 5.63574L18.3643 7.0498ZM11 11V13H13V11H11Z"
                  fill="white"
                />
              </svg>
            </span>
            <span className={styles.toggleLabel}>Menu</span>
          </Button>
        </div>
      </div>

      {/* DS gap: MobileMenu.position='top'/itemStagger */}
      <nav ref={navRef} className={styles.mNav} aria-label="Mobile">
        <div ref={innerRef} className={styles.mNavInner}>
          <ul ref={listRef} className={styles.mNavList}>
            {navItemsFor(pathname).map((item, index) => {
              const hasSubmenu = Boolean(item.submenu?.length)
              const open = openSubmenu === index
              return (
                <li key={item.label} className={styles.mNavItem} data-open={open}>
                  <NextLink href={item.href} className={styles.mNavLink}>
                    <div className={styles.textWrapper}>{titleCase(item.label)}</div>
                  </NextLink>
                  {hasSubmenu ? (
                    <Button
                      variant="ghost"
                      iconOnly
                      focusRing="soft"
                      className={styles.mArrow}
                      aria-label={`${item.label} submenu`}
                      aria-expanded={open}
                      onClick={() => toggleSubmenu(index)}
                    >
                      <span className={styles.menuDot} aria-hidden="true" />
                    </Button>
                  ) : null}
                  {hasSubmenu ? (
                    <div
                      ref={(el) => {
                        submenuRefs.current[index] = el
                      }}
                      className={styles.mSubmenu}
                      data-open={open}
                      inert={!open}
                    >
                      <ul className={styles.mSubmenuList}>
                        {item.submenu?.map((sub) => (
                          <li key={sub.label}>
                            <NextLink href={sub.href}>
                              <div className={styles.textWrapper}>{titleCase(sub.label)}</div>
                            </NextLink>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </li>
              )
            })}
            <li className={styles.mFooter}>
              <div className={styles.mFooterContent}>
                {NAV_FOOTER.map((section) => (
                  <div key={section.title} className={styles.mFooterSection}>
                    <p className={styles.mFooterTitle}>{section.title}</p>
                    <ul className={styles.mFooterLinks}>
                      {section.links.map((link) => (
                        <li key={link.label}>
                          {link.href.startsWith('/') ? (
                            <NextLink href={link.href}>
                              <div className={styles.textWrapper}>{titleCase(link.label)}</div>
                            </NextLink>
                          ) : (
                            <a href={link.href}>
                              <div className={styles.textWrapper}>{titleCase(link.label)}</div>
                            </a>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </li>
            <li className={styles.mCopyright}>
              <div>{COPYRIGHT_YEAR}</div>
              <div className={styles.mCopyrightText}>
                {COPYRIGHT_LINES[0]}
                <br />
                {COPYRIGHT_LINES[1]}
              </div>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  )
}
