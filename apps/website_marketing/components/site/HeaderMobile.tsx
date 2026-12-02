'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import type { MouseEvent as ReactMouseEvent } from 'react'

import { Button, Link } from '@otesse/design-system'
import NextLink from 'next/link'

import { AssetPlaceholder } from '@/components/site/AssetPlaceholder'
import { gsap, prefersReducedMotion } from '@/lib/gsap'

import styles from './Header.module.css'
import { scrollToTop } from './HeaderDesktop'
import { COPYRIGHT_LINES, COPYRIGHT_YEAR, NAV_CTAS, NAV_FOOTER, NAV_ITEMS } from './HeaderNavData'

type MobileEntry =
  | { kind: 'item'; item: (typeof NAV_ITEMS)[number] }
  | { kind: 'cta'; cta: (typeof NAV_CTAS)[number]; ctaIndex: number }

const ENTRIES: MobileEntry[] = [
  ...NAV_ITEMS.map((item): MobileEntry => ({ kind: 'item', item })),
  ...NAV_CTAS.map((cta, ctaIndex): MobileEntry => ({ kind: 'cta', cta, ctaIndex })),
]

/**
 * Mobile and tablet header (reference component HeaderMobile, js/d66f3a0.js module 502):
 * logo + "Menu" toggle; the toggle drops a full-screen black menu (max-height 0 -> viewport,
 * items fade down in a stagger), with accordion submenus behind chevrons.
 *
 * Library components: Link (logo and pill CTAs), Button (menu toggle and submenu chevrons). The top-drop menu
 * panel and its item stagger stay hand-built until the library MobileMenu has them.
 */
export function HeaderMobile() {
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
    // Logo hides past 75% of the viewport (onScroll).
    const onScroll = () => setScrolled(window.scrollY > 0.75 * window.innerHeight)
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
      // v-scroll-lock on the inner panel.
      document.body.style.overflow = 'hidden'
      nav.style.display = 'block'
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
    },
    []
  )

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
    <header className={`${styles.root} ${styles.mobile}`}>
      <div className={styles.mobileInner}>
        <Link
          href="/"
          aria-label="Home"
          color="inherit"
          underline="never"
          linkComponent={NextLink}
          className={styles.mobileLogo}
          data-scrolled={scrolled}
          data-open={isOpen}
          onClick={onLogoClick}
        >
          <AssetPlaceholder label="Logo" className={styles.mobileLogoAsset} />
        </Link>
        <Button
          variant="ghost"
          focusRing="soft"
          className={styles.toggle}
          styleOverrides={{ height: 'auto' }}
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
          <span>Menu</span>
        </Button>
      </div>

      {/* DS gap: MobileMenu.position='top'/itemStagger */}
      <nav ref={navRef} className={styles.mNav}>
        <div ref={innerRef} className={styles.mNavInner}>
          <ul ref={listRef} className={styles.mNavList}>
            {ENTRIES.map((entry, index) => {
              if (entry.kind === 'cta') {
                return (
                  <li
                    key={`cta-${entry.cta.label}`}
                    className={`${styles.mNavItem} ${styles.mNavItemCta}`}
                  >
                    <Link
                      href={entry.cta.href}
                      variant="pill"
                      color="inherit"
                      linkComponent={NextLink}
                      className={`${styles.cta} ${styles.mCta} ${entry.ctaIndex === 0 ? styles.mCtaGrey3 : styles.mCtaGrey1}`}
                    >
                      <span className={styles.ctaText}>{entry.cta.label}</span>
                    </Link>
                  </li>
                )
              }
              const { item } = entry
              const hasSubmenu = Boolean(item.submenu?.length)
              const open = openSubmenu === index
              return (
                <li key={item.label} className={styles.mNavItem} data-open={open}>
                  <a href={item.href} className={styles.mNavLink}>
                    <div
                      className={`${styles.textWrapper} ${item.external ? styles.external : ''}`}
                    >
                      {item.label}
                    </div>
                  </a>
                  {hasSubmenu ? (
                    <Button
                      variant="ghost"
                      iconOnly
                      focusRing="soft"
                      className={styles.mArrow}
                      styleOverrides={{ height: 'auto' }}
                      aria-label={item.label}
                      aria-expanded={open}
                      onClick={() => toggleSubmenu(index)}
                    >
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M7 9.5L12 14.5L17 9.5"
                          stroke="#0F0E12"
                          strokeWidth="2"
                          strokeLinecap="square"
                        />
                      </svg>
                    </Button>
                  ) : null}
                  {hasSubmenu ? (
                    <div
                      ref={(el) => {
                        submenuRefs.current[index] = el
                      }}
                      className={styles.mSubmenu}
                      data-open={open}
                    >
                      <ul className={styles.mSubmenuList}>
                        {item.submenu?.map((sub) => (
                          <li key={sub.label}>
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
                    </div>
                  ) : null}
                </li>
              )
            })}
            <li className={styles.mFooter}>
              <div className={styles.mFooterContent}>
                {NAV_FOOTER.map((section) => (
                  <div key={section.title} className={styles.mFooterSection}>
                    <h4 className={styles.mFooterTitle}>{section.title}</h4>
                    <ul className={styles.mFooterLinks}>
                      {section.links.map((link) => (
                        <li key={link.label}>
                          <a href={link.href}>
                            <div
                              className={`${styles.textWrapper} ${link.external ? styles.external : ''}`}
                            >
                              {link.label}
                            </div>
                          </a>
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
