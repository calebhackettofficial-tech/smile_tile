/*
 * Navigation for the site header (desktop pill, mobile menu, mobile bar) and the copyright lines
 * that the header and footer share. Every business value reads lib/site.ts; every path reads lib/routes.ts.
 */

import { site, SERVICES, telHref, mailHref } from '@/lib/site'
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

/* No "All services" item in the dropdown (owner 2026-12-04); the Services label itself links to the overview. */
/* The stained glass service sits under "Stained glass" only, so the menu names it once (owner 2026-12-29). */
const STAINED_GLASS_SERVICE = 'stained-glass-and-tile-art'

const SERVICE_LINKS: NavLink[] = SERVICES.filter((service) => service.slug !== STAINED_GLASS_SERVICE).map(
  (service) => ({ label: service.name, href: routes.service(service.slug) }),
)

const STAINED_GLASS_LINKS: NavLink[] = [
  { label: 'What we make', href: routes.stainedGlass },
  { label: 'How a stained-glass panel is made', href: routes.stainedGlassProcess },
  { label: 'Stained glass service', href: routes.service(STAINED_GLASS_SERVICE) },
]

/* General contracting has its own tab under Projects, so people can find it (owner 2026-12-29). */
const PROJECT_LINKS: NavLink[] = [
  { label: 'Tile and bathrooms', href: routes.projects },
  { label: 'General contracting', href: routes.generalContracting },
]

/** First item on every page except home (owner 2026-12-02); the logo stays leftmost. */
export const NAV_HOME: NavItem = { label: 'Home', href: routes.home }

/** What the server calls the home page when Vercel refreshes it after a deploy. The browser says "/". */
const HOME_ON_SERVER = '/index'

/** The header items for a path: Home leads everywhere but on the home page. */
export function navItemsFor(pathname: string): NavItem[] {
  return pathname === routes.home || pathname === HOME_ON_SERVER ? NAV_ITEMS : [NAV_HOME, ...NAV_ITEMS]
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Services', href: routes.services, submenu: SERVICE_LINKS },
  { label: 'Projects', href: routes.projects, submenu: PROJECT_LINKS },
  { label: 'Stained glass', href: routes.stainedGlass, submenu: STAINED_GLASS_LINKS },
  { label: 'About', href: routes.about },
  { label: 'Guides', href: routes.blog },
]

/** Right-hand contact group: the phone link (tel:) and the primary pill that starts a project. */
export const NAV_PHONE: NavLink = { label: site.phone.display, href: telHref }
/* Email button in the header (owner 2026-12-04: contractors reach out by email). */
export const NAV_EMAIL: NavLink = { label: 'Email', href: mailHref }
export const NAV_QUOTE: NavLink = { label: 'Start your project', href: routes.contact }

/* Small links under the phone menu. Same sections as the main footer (components/site/Footer.tsx), but the
   services match the menu above them, so stained glass is not listed twice. */
export const NAV_FOOTER: NavFooterSection[] = [
  {
    title: 'Services',
    links: [
      { label: 'All services', href: routes.services },
      ...SERVICE_LINKS,
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: routes.about },
      { label: 'Service locations', href: routes.locations },
      { label: 'Projects', href: routes.projects },
      { label: 'General contracting', href: routes.generalContracting },
      { label: 'Guides', href: routes.blog },
      { label: 'Contact', href: routes.contact },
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
