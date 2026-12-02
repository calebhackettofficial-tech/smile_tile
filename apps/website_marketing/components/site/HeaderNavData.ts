/*
 * Navigation for the site header (desktop pill, mobile menu, mobile bar) and the copyright lines
 * that the header and footer share. Every business value reads lib/site.ts; every path reads lib/routes.ts.
 */

import { CITIES, site, SERVICES, telHref, mailHref } from '@/lib/site'
import { routes } from '@/lib/routes'

export type NavLink = {
  label: string
  href: string
}

export type NavItem = NavLink & {
  submenu?: NavLink[]
}

export type NavFooterSection = {
  title: string
  links: NavLink[]
}

const SERVICE_LINKS: NavLink[] = [
  ...SERVICES.map((service) => ({ label: service.name, href: routes.service(service.slug) })),
  { label: 'All services', href: routes.services },
]

const AREA_LINKS: NavLink[] = [
  ...CITIES.map((city) => ({ label: city.name, href: routes.location(city.slug) })),
  { label: 'All areas', href: routes.locations },
]

export const NAV_ITEMS: NavItem[] = [
  { label: 'Services', href: routes.services, submenu: SERVICE_LINKS },
  { label: 'Projects', href: routes.projects },
  { label: 'Service areas', href: routes.locations, submenu: AREA_LINKS },
  { label: 'About', href: routes.about },
  { label: 'Guides', href: routes.blog },
]

/** Right-hand contact group: the phone link (tel:) and the primary quote pill. */
export const NAV_PHONE: NavLink = { label: site.phone.display, href: telHref }
export const NAV_QUOTE: NavLink = { label: 'Get a quote', href: routes.contact }

export const NAV_FOOTER: NavFooterSection[] = [
  {
    title: 'Services',
    links: SERVICES.map((service) => ({ label: service.name, href: routes.service(service.slug) })),
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: routes.about },
      { label: 'Projects', href: routes.projects },
      { label: 'Guides', href: routes.blog },
      { label: 'Get a quote', href: routes.contact },
    ],
  },
  {
    title: 'Contact',
    links: [
      { label: site.phone.display, href: telHref },
      { label: site.email, href: mailHref },
    ],
  },
]

export const COPYRIGHT_YEAR = `© ${new Date().getFullYear()}`
export const COPYRIGHT_LINES = [site.legalName, `${site.license.label} #${site.license.number}`]
