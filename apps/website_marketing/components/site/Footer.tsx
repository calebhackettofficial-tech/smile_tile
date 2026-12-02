'use client'

import { Link, Motion } from '@otesse/design-system'
import NextLink from 'next/link'

import Image from 'next/image'

import { routes } from '@/lib/routes'
import { CITIES, mailHref, SERVICES, site, telHref } from '@/lib/site'

import styles from './Footer.module.css'
import { REVEAL, REVEAL_STAGGER } from './TextFormattedAnimate'

type FooterLink = { label: string; href: string }
type FooterColumn = { title: string; links: FooterLink[] }

/* Three link columns, then the contact column. Prefixes are "column.row" as in the reference. */
const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: 'Services',
    links: [
      { label: 'All services', href: routes.services },
      ...SERVICES.map((service) => ({ label: service.name, href: routes.service(service.slug) })),
    ],
  },
  {
    title: 'Service areas',
    links: [
      { label: 'All service areas', href: routes.locations },
      ...CITIES.map((city) => ({ label: city.name, href: routes.location(city.slug) })),
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: routes.about },
      { label: 'Projects', href: routes.projects },
      { label: 'Guides', href: routes.blog },
      { label: 'Contact', href: routes.contact },
    ],
  },
]

/** Legal and machine-readable links. `internal: false` renders a plain anchor for a file, not a route. */
const LEGAL_LINKS: { label: string; href: string; internal: boolean }[] = [
  { label: 'Privacy', href: routes.privacy, internal: true },
  { label: 'Terms', href: routes.terms, internal: true },
  { label: 'Cookies', href: routes.cookies, internal: true },
  { label: 'Accessibility', href: routes.accessibility, internal: true },
  { label: 'Sitemap', href: routes.sitemapPage, internal: true },
  { label: 'sitemap.xml', href: '/sitemap.xml', internal: false },
]

/** v-animate-in-stagger { delay: 0.2 } on the footer's children. */
const revealDelay = (index: number): number => 200 + index * REVEAL_STAGGER

/**
 * Site footer. Keeps the reference footer's layout and motion: a black panel, numbered link
 * columns that rise in on view (Motion `in-view-up`, staggered), a logo box and a copyright line.
 * Columns: Services, Service areas (all twelve cities), Company, and Contact (tel, mailto, the
 * registered address and the CCB licence). The bottom row carries the legal pages and sitemap.xml.
 */
export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <nav aria-label="Footer" className={styles.nav}>
          {FOOTER_COLUMNS.map((column, columnIndex) => (
            <Motion
              key={column.title}
              as="div"
              preset="in-view-up"
              {...REVEAL}
              motionDelay={revealDelay(columnIndex)}
              className={styles.column}
            >
              <h2 className={styles.title}>{column.title}</h2>
              <ul className={styles.list}>
                {column.links.map((link, linkIndex) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      color="inherit"
                      underline="never"
                      linkComponent={NextLink}
                      className={styles.link}
                    >
                      <span className={styles.textWrapper}>
                        <span aria-hidden="true" className={styles.prefix}>
                          {columnIndex + 1}.{linkIndex + 1}
                        </span>{' '}
                        {link.label}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </Motion>
          ))}

          <Motion
            as="div"
            preset="in-view-up"
            {...REVEAL}
            motionDelay={revealDelay(FOOTER_COLUMNS.length)}
            className={styles.column}
          >
            <h2 className={styles.title}>Contact</h2>
            <ul className={styles.list}>
              <li>
                <Link
                  href={telHref}
                  external={false}
                  color="inherit"
                  underline="never"
                  className={styles.link}
                >
                  {site.phone.display}
                </Link>
              </li>
              <li>
                <Link
                  href={mailHref}
                  external={false}
                  color="inherit"
                  underline="never"
                  className={styles.link}
                >
                  {site.email}
                </Link>
              </li>
              <li className={styles.plain}>
                {site.address.street}
                <br />
                {site.address.city}, {site.address.region} {site.address.postalCode}
              </li>
              <li className={styles.plain}>
                {site.license.label} #{site.license.number}
              </li>
            </ul>
          </Motion>
        </nav>

        <div className={styles.bottom}>
          <div className={styles.logo}>
            {/* Light logo: the footer panel is black. */}
            <Link
              href={routes.home}
              color="inherit"
              underline="never"
              linkComponent={NextLink}
              className={styles.logoLink}
            >
              <Image
                src="/brand/logo-light.svg"
                alt="Smile Tile"
                width={544}
                height={80}
                unoptimized
                className={styles.logoAsset}
              />
            </Link>
          </div>
          <div className={styles.copyright}>
            <Motion
              preset="in-view-up"
              {...REVEAL}
              motionDelay={revealDelay(0)}
              className={styles.year}
            >
              &copy; {year}
            </Motion>
            <Motion preset="in-view-up" {...REVEAL} motionDelay={revealDelay(1)}>
              {site.legalName}
              <br />
              {site.address.city}, Oregon
            </Motion>
          </div>
        </div>

        <nav aria-label="Legal" className={styles.legal}>
          <ul className={styles.legalList}>
            {LEGAL_LINKS.map((link) => (
              <li key={link.href}>
                {link.internal ? (
                  <Link
                    href={link.href}
                    color="inherit"
                    underline="never"
                    linkComponent={NextLink}
                    className={styles.link}
                  >
                    {link.label}
                  </Link>
                ) : (
                  <Link href={link.href} color="inherit" underline="never" className={styles.link}>
                    {link.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  )
}
