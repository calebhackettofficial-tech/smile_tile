'use client'

import { Button, Link, Motion } from '@otesse/design-system'
import NextLink from 'next/link'

import { AssetPlaceholder } from '@/components/site/AssetPlaceholder'
import { routes } from '@/lib/routes'

import styles from './Footer.module.css'
import { COPYRIGHT_LINES, COPYRIGHT_YEAR } from './HeaderNavData'
import { REVEAL, REVEAL_STAGGER } from './TextFormattedAnimate'

type FooterLink = { label: string; href?: string }

/* Four numbered columns; prefixes are "column.row" like the reference (Cta link-prefix). */
const FOOTER_NAV: FooterLink[][] = [
  [
    { label: 'Home', href: routes.home },
    { label: 'Services', href: routes.services },
    { label: 'Locations', href: routes.locations },
    { label: 'Company', href: routes.about },
    { label: 'Subscribe' },
  ],
  [
    { label: 'Partners', href: routes.partners },
    { label: 'Articles', href: routes.blog },
    { label: 'News', href: '#' },
    { label: 'Governance', href: '#' },
    { label: 'Careers', href: routes.careers },
  ],
  [
    { label: 'LinkedIn', href: '#' },
    { label: 'X [Twitter]', href: '#' },
    { label: 'YouTube', href: '#' },
    { label: 'Instagram', href: '#' },
  ],
  [
    { label: 'Terms of Use', href: routes.terms },
    { label: 'Privacy Policy', href: routes.privacy },
    { label: 'Cookies', href: routes.cookies },
  ],
]

/** v-animate-in-stagger { delay: 0.2 } on the footer's children. */
const revealDelay = (index: number): number => 200 + index * REVEAL_STAGGER

/**
 * Footer (reference component FooterMain, js/d66f3a0.js module 504).
 * Entry: v-animate-in-stagger { delay: 0.2 }: each column and copyright line rises 40 px and fades in
 * (0.75 s, power4.out, 0.1 s apart) as it enters the viewport, as design-system `Motion preset="in-view-up"`.
 *
 * Library components: Link (footer links), Button (Subscribe), Motion (reveal). The column layout stays
 * page-level until the library Footer takes classNames.
 */
export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        {/* DS gap: Footer.classNames */}
        <nav className={styles.nav}>
          {FOOTER_NAV.map((column, columnIndex) => (
            <Motion
              key={columnIndex}
              as="ul"
              preset="in-view-up"
              {...REVEAL}
              motionDelay={revealDelay(columnIndex)}
              className={styles.list}
            >
              {column.map((link, linkIndex) => {
                const content = (
                  <span className={styles.textWrapper}>
                    <span aria-hidden="true" className={styles.prefix}>
                      {columnIndex + 1}.{linkIndex + 1}
                    </span>{' '}
                    {link.label}
                  </span>
                )
                return (
                  <li key={link.label}>
                    {link.href ? (
                      <Link
                        href={link.href}
                        color="inherit"
                        underline="never"
                        linkComponent={NextLink}
                        className={styles.link}
                      >
                        {content}
                      </Link>
                    ) : (
                      <Button variant="ghost" focusRing="soft" className={styles.link}>
                        {content}
                      </Button>
                    )}
                  </li>
                )
              })}
            </Motion>
          ))}
        </nav>
        <div className={styles.bottom}>
          <div className={styles.logo}>
            <AssetPlaceholder label="Footer logo animation" className={styles.logoAsset} />
          </div>
          <div className={styles.copyright}>
            <Motion
              preset="in-view-up"
              {...REVEAL}
              motionDelay={revealDelay(0)}
              className={styles.year}
            >
              {COPYRIGHT_YEAR}
            </Motion>
            <Motion preset="in-view-up" {...REVEAL} motionDelay={revealDelay(1)}>
              {COPYRIGHT_LINES[0]}
              <br />
              {COPYRIGHT_LINES[1]}
            </Motion>
          </div>
        </div>
      </div>
    </footer>
  )
}
