/**
 * Breadcrumb trails, built in one place so the visible trail and the BreadcrumbList JSON-LD
 * cannot disagree. Every trail starts at Home. Paths come from lib/routes.ts, never typed by hand.
 * The last crumb is the current page.
 */

import { routes } from '@/lib/routes'
import type { City, Service } from '@/lib/site'

export type Crumb = { readonly name: string; readonly path: string }

const HOME: Crumb = { name: 'Home', path: routes.home }
const SERVICES_CRUMB: Crumb = { name: 'Services', path: routes.services }
const AREAS_CRUMB: Crumb = { name: 'Service areas', path: routes.locations }
const GUIDES_CRUMB: Crumb = { name: 'Guides', path: routes.blog }
const PROJECTS_CRUMB: Crumb = { name: 'Projects', path: routes.projects }
const STAINED_GLASS_CRUMB: Crumb = { name: 'Stained glass', path: routes.stainedGlass }

function trail(...crumbs: Crumb[]): Crumb[] {
  return [HOME, ...crumbs]
}

export const breadcrumbs = {
  /** `/services` */
  services: (): Crumb[] => trail(SERVICES_CRUMB),
  /** `/services/{service}` */
  service: (service: Service): Crumb[] =>
    trail(SERVICES_CRUMB, { name: service.name, path: routes.service(service.slug) }),
  /** `/locations` */
  locations: (): Crumb[] => trail(AREAS_CRUMB),
  /** `/locations/{city}` */
  location: (city: City): Crumb[] =>
    trail(AREAS_CRUMB, { name: city.name, path: routes.location(city.slug) }),
  /** `/blog` */
  guides: (): Crumb[] => trail(GUIDES_CRUMB),
  /** `/blog/{slug}` */
  article: (title: string, slug: string): Crumb[] =>
    trail(GUIDES_CRUMB, { name: title, path: routes.article(slug) }),
  /** `/projects/general-contracting` */
  generalContracting: (): Crumb[] =>
    trail(PROJECTS_CRUMB, { name: 'General contracting', path: routes.generalContracting }),
  /** `/projects/{slug}`: Home, Projects, then the case study title. */
  project: (title: string, slug: string): Crumb[] =>
    trail(PROJECTS_CRUMB, { name: title, path: routes.project(slug) }),
  /** `/stained-glass` */
  stainedGlass: (): Crumb[] => trail(STAINED_GLASS_CRUMB),
  /** `/stained-glass/process` */
  stainedGlassProcess: (): Crumb[] =>
    trail(STAINED_GLASS_CRUMB, { name: 'How it is made', path: routes.stainedGlassProcess }),
  /** `/stained-glass/{slug}`: Home, Stained glass, then the design study title. */
  stainedGlassDesign: (title: string, slug: string): Crumb[] =>
    trail(STAINED_GLASS_CRUMB, { name: title, path: routes.stainedGlassDesign(slug) }),
  /** A top-level page, e.g. `/about`, `/privacy`. */
  page: (name: string, path: string): Crumb[] => trail({ name, path }),
}
