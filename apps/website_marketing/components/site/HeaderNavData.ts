/*
 * Placeholder navigation for the site header (desktop pill, mobile menu).
 * Structure mirrors the reference: four items with submenus, one plain item, two CTAs,
 * then a four-section footer inside the mobile menu. `external` items carry the "↗" mark
 * the reference draws after target=_blank links.
 */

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
    label: 'Products',
    href: '#',
    submenu: [
      { label: 'Overview', href: '#' },
      { label: 'Ranges', href: '#' },
      { label: 'Samples', href: '#' },
    ],
  },
  {
    label: 'Installation',
    href: '#',
    submenu: [
      { label: 'Overview', href: '#' },
      { label: 'Site_One', href: '#' },
      { label: 'Site_Two', href: '#' },
    ],
  },
  {
    label: 'Company',
    href: '#',
    submenu: [
      { label: 'HQ_City', href: '#' },
      { label: 'Team', href: '#' },
      { label: 'Articles', href: '#' },
      { label: 'Press', href: '#' },
    ],
  },
  {
    label: 'Partners',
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
  { label: 'Careers', href: '#' },
]

export const NAV_FOOTER: NavFooterSection[] = [
  {
    title: 'Brand',
    links: [
      { label: 'Home', href: '#' },
      { label: 'Products', href: '#' },
      { label: 'Installation', href: '#' },
      { label: 'Company', href: '#' },
    ],
  },
  {
    title: 'Partners',
    links: [
      { label: 'Articles', href: '#' },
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
      { label: 'Terms of Use', href: '#' },
      { label: 'Privacy Policy', href: '#' },
      { label: 'Cookies', href: '#' },
    ],
  },
]

export const COPYRIGHT_YEAR = '© 2026'
export const COPYRIGHT_LINES = ['All rights reserved, Company Name Inc.', 'City, State, Country']
