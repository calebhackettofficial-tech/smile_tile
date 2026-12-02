'use client'

import { useEffect, useRef } from 'react'

import { AssetPlaceholder } from '@/components/site/AssetPlaceholder'
import { gsap, prefersReducedMotion } from '@/lib/gsap'

import styles from './Footer.module.css'
import { COPYRIGHT_LINES, COPYRIGHT_YEAR } from './HeaderNavData'

type FooterLink = { label: string; href?: string }

/* Four numbered columns; prefixes are "column.row" like the reference (Cta link-prefix). */
const FOOTER_NAV: FooterLink[][] = [
  [
    { label: 'Home', href: '#' },
    { label: 'Products', href: '#' },
    { label: 'Installation', href: '#' },
    { label: 'Company', href: '#' },
    { label: 'Subscribe' },
  ],
  [
    { label: 'Partners', href: '#' },
    { label: 'Articles', href: '#' },
    { label: 'News', href: '#' },
    { label: 'Governance', href: '#' },
    { label: 'Careers', href: '#' },
  ],
  [
    { label: 'LinkedIn', href: '#' },
    { label: 'X [Twitter]', href: '#' },
    { label: 'YouTube', href: '#' },
    { label: 'Instagram', href: '#' },
  ],
  [
    { label: 'Terms of Use', href: '#' },
    { label: 'Privacy Policy', href: '#' },
    { label: 'Cookies', href: '#' },
  ],
]

/**
 * Footer (reference component FooterMain, js/d66f3a0.js module 504).
 * Entry: v-animate-in-stagger { delay: 0.2 } on the inner wrapper, which tweens every
 * [data-ai-child] from y 40 / autoAlpha 0 (0.75s power4.out, stagger 0.1) once the
 * wrapper's top reaches the viewport bottom, created 500 ms after mount.
 */
export function Footer() {
  const innerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const inner = innerRef.current
    if (!inner || prefersReducedMotion()) return
    let ctx: ReturnType<typeof gsap.context> | undefined
    const timer = window.setTimeout(() => {
      ctx = gsap.context(() => {
        gsap.from(inner.querySelectorAll('[data-ai-child]'), {
          y: 40,
          autoAlpha: 0,
          duration: 0.75,
          ease: 'power4.out',
          delay: 0.2,
          stagger: 0.1,
          force3D: true,
          clearProps: 'y,opacity,visibility',
          scrollTrigger: { trigger: inner, start: 'top bottom', once: true },
        })
      }, inner)
    }, 500)
    return () => {
      window.clearTimeout(timer)
      ctx?.revert()
    }
  }, [])

  return (
    <footer className={styles.footer}>
      <div ref={innerRef} className={styles.inner}>
        <nav className={styles.nav}>
          {FOOTER_NAV.map((column, columnIndex) => (
            <ul key={columnIndex} className={styles.list} data-ai-child="">
              {column.map((link, linkIndex) => {
                const content = (
                  <div className={styles.textWrapper}>
                    <span aria-hidden="true" className={styles.prefix}>
                      {columnIndex + 1}.{linkIndex + 1}
                    </span>{' '}
                    {link.label}
                  </div>
                )
                return (
                  <li key={link.label}>
                    {link.href ? (
                      <a href={link.href} className={styles.link}>
                        {content}
                      </a>
                    ) : (
                      <button type="button" className={styles.link}>
                        {content}
                      </button>
                    )}
                  </li>
                )
              })}
            </ul>
          ))}
        </nav>
        <div className={styles.bottom}>
          <div className={styles.logo}>
            <AssetPlaceholder label="Footer logo animation" className={styles.logoAsset} />
          </div>
          <div className={styles.copyright}>
            <div className={styles.year} data-ai-child="">
              {COPYRIGHT_YEAR}
            </div>
            <div data-ai-child="">
              {COPYRIGHT_LINES[0]}
              <br />
              {COPYRIGHT_LINES[1]}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
