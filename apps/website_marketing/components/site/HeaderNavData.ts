/*
 * Placeholder navigation for the site header (desktop pill, mobile menu).
 * Structure mirrors the reference: four items with submenus, one plain item, two CTAs,
 * then a four-section footer inside the mobile menu. `external` items carry the "↗" mark
 * the reference draws after target=_blank links.
 */

import { CITY_SLUGS, routes, SERVICE_SLUGS } from '@/lib/routes'

export type NavLink = {
  label: string
  href: string
  external?: boolean
}

export type NavItem = NavLink & {
  submenu?: NavLink[]
}

export type NavFooterSection = {
  title: string
  links: NavLink[]
}

export const NAV_ITEMS: NavItem[] = [
  {
    label: 'Services',
    href: routes.services,
    submenu: [
      { label: 'Service_One', href: routes.service(SERVICE_SLUGS.serviceOne) },
      { label: 'Service_Two', href: routes.service(SERVICE_SLUGS.serviceTwo) },
      { label: 'All Services', href: routes.services },
    ],
  },
  {
    label: 'Locations',
    href: routes.locations,
    submenu: [
      { label: 'Overview', href: routes.locations },
      { label: 'City_One', href: routes.location(CITY_SLUGS.cityOne) },
      { label: 'City_Two', href: routes.location(CITY_SLUGS.cityTwo) },
    ],
  },
  {
    label: 'Company',
    href: routes.about,
    submenu: [
      { label: 'About', href: routes.about },
      { label: 'Team', href: `${routes.about}#team` },
      { label: 'Articles', href: routes.blog },
      { label: 'Partners', href: routes.partners },
    ],
  },
  {
    label: 'Investors',
    href: '#',
    external: true,
    submenu: [
      { label: 'Releases', href: '#', external: true },
      { label: 'Resources', href: '#', external: true },
      { label: 'Filings', href: '#', external: true },
    ],
  },
  { label: 'Shop', href: '#', external: true },
]

/** First CTA is the light one (white / grey3), second the dark one (blackfade / grey1). */
export const NAV_CTAS: NavLink[] = [
  { label: 'Get in Touch', href: '#' },
  { label: 'Careers', href: routes.careers },
]

export const NAV_FOOTER: NavFooterSection[] = [
  {
    title: 'Brand',
    links: [
      { label: 'Home', href: routes.home },
      { label: 'Services', href: routes.services },
      { label: 'Locations', href: routes.locations },
      { label: 'Company', href: routes.about },
    ],
  },
  {
    title: 'Partners',
    links: [
      { label: 'Articles', href: routes.blog },
      { label: 'News', href: '#', external: true },
      { label: 'Governance', href: '#', external: true },
      { label: 'Contact', href: '#', external: true },
    ],
  },
  {
    title: 'Social',
    links: [
      { label: 'Linkedin', href: '#', external: true },
      { label: 'X [Twitter]', href: '#', external: true },
      { label: 'YouTube', href: '#', external: true },
      { label: 'Instagram', href: '#', external: true },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Terms of Use', href: routes.terms },
      { label: 'Privacy Policy', href: routes.privacy },
      { label: 'Cookies', href: routes.cookies },
    ],
  },
]

export const COPYRIGHT_YEAR = '© 2026'
export const COPYRIGHT_LINES = ['All rights reserved, Company Name Inc.', 'City, State, Country']
