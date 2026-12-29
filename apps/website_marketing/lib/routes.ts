/**
 * Canonical URL tree for smiletile541.com, per seo_strategy/frameworks/url-architecture.md:
 * lowercase, hyphenated, no trailing slash. Single-vertical (tile and bathroom remodeling), so
 * services are /services/{service}; cities are /locations/{city-or}. Flat core pages: /about,
 * /projects (real job photos) with /projects/{slug} case studies, /contact, /privacy, /terms, /cookies, /accessibility, /sitemap (HTML).
 * Service and city lists live in lib/site.ts; change them there only.
 */

import { CASE_STUDY_SLUGS } from '@/content/projects/case-studies'
import { stainedGlassDesignStudies } from '@/content/stained-glass/stained-glass'

import { CITIES, SERVICES } from './site'

/** Service slugs, keyed by slug, from lib/site.ts. */
export const SERVICE_SLUGS = Object.fromEntries(SERVICES.map((s) => [s.slug, s.slug])) as Record<
  string,
  string
>

/** City slugs from lib/site.ts (Lane County, OR). */
export const CITY_SLUGS = Object.fromEntries(CITIES.map((c) => [c.slug, c.slug])) as Record<
  string,
  string
>

/** Guide articles, from docs/seo/keyword-research.md (DataForSEO demand, 2026-12-02). */
export const ARTICLE_SLUGS = [
  'bathroom-remodel-cost-lane-county',
  'shower-niche-guide',
  'curbless-shower-guide',
  'tub-to-shower-conversion-cost',
  'shower-waterproofing-explained',
  'how-long-does-a-bathroom-remodel-take',
  'shower-bench-ideas',
  'bathroom-remodel-permit-oregon',
  'epoxy-vs-cement-grout',
  'stained-glass-in-showers',
] as const

export const routes = {
  home: '/',
  services: '/services',
  service: (slug: string) => `/services/${slug}`,
  locations: '/locations',
  location: (slug: string) => `/locations/${slug}`,
  about: '/about',
  projects: '/projects',
  generalContracting: '/projects/general-contracting',
  project: (slug: string) => `/projects/${slug}`,
  stainedGlass: '/stained-glass',
  stainedGlassProcess: '/stained-glass/process',
  stainedGlassDesign: (slug: string) => `/stained-glass/${slug}`,
  contact: '/contact',
  sitemapPage: '/sitemap',
  blog: '/blog',
  article: (slug: string) => `/blog/${slug}`,
  privacy: '/privacy',
  terms: '/terms',
  cookies: '/cookies',
  accessibility: '/accessibility',
  /** The crew's private posting page. Not in allRoutes: never linked or listed. */
  post: '/post',
} as const

/** The design-study slugs, from content/stained-glass/stained-glass.ts. */
const DESIGN_STUDY_SLUGS = stainedGlassDesignStudies.map((study) => study.slug)

/** Every canonical page, for the sitemap and link checks. */
export const allRoutes: string[] = [
  routes.home,
  routes.services,
  ...Object.values(SERVICE_SLUGS).map(routes.service),
  routes.locations,
  ...Object.values(CITY_SLUGS).map(routes.location),
  routes.about,
  routes.projects,
  routes.generalContracting,
  ...CASE_STUDY_SLUGS.map(routes.project),
  routes.stainedGlass,
  routes.stainedGlassProcess,
  ...DESIGN_STUDY_SLUGS.map(routes.stainedGlassDesign),
  routes.contact,
  routes.sitemapPage,
  routes.blog,
  ...ARTICLE_SLUGS.map(routes.article),
  routes.privacy,
  routes.terms,
  routes.cookies,
  routes.accessibility,
]
