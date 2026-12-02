/**
 * Canonical URL tree for the marketing site, per seo_strategy/frameworks/url-architecture.md:
 * lowercase, hyphenated, no trailing slash. Single-vertical site, so services are /services/{service}.
 * Locations are /locations/{city} (city slug carries the state code, e.g. portland-or).
 *
 * Service, city and article slugs are PLACEHOLDERS until the real offering, cities and articles
 * are named. Change them here only; every link and page reads this file.
 *
 * Reference page -> canonical route:
 *   /                          -> /
 *   /solutions                 -> /services             (overview of all offerings = services hub)
 *   /technology                -> /services/{serviceOne}
 *   /storage                   -> /services/{serviceTwo}
 *   /manufacturing             -> /locations            (overview of all sites = locations hub)
 *   /factory/g1-dallas         -> /locations/{cityOne}
 *   /factory/g2-austin         -> /locations/{cityTwo}
 *   /company                   -> /about
 *   /p4tf                      -> /partners
 *   /careers                   -> /careers
 *   /articles                  -> /blog
 *   /articles/{slug}           -> /blog/{slug}
 *   /legal/privacy-policy      -> /privacy
 *   /legal/terms-of-use        -> /terms
 *   /legal/cookie-policy       -> /cookies
 */

export const SERVICE_SLUGS = {
  serviceOne: 'service-one',
  serviceTwo: 'service-two',
} as const

export const CITY_SLUGS = {
  cityOne: 'city-one-st',
  cityTwo: 'city-two-st',
} as const

/** Ten placeholder articles, matching the reference hub's card count. */
export const ARTICLE_SLUGS = [
  'placeholder-article-1',
  'placeholder-article-2',
  'placeholder-article-3',
  'placeholder-article-4',
  'placeholder-article-5',
  'placeholder-article-6',
  'placeholder-article-7',
  'placeholder-article-8',
  'placeholder-article-9',
  'placeholder-article-10',
] as const

export const routes = {
  home: '/',
  services: '/services',
  service: (slug: string) => `/services/${slug}`,
  locations: '/locations',
  location: (slug: string) => `/locations/${slug}`,
  about: '/about',
  partners: '/partners',
  careers: '/careers',
  blog: '/blog',
  article: (slug: string) => `/blog/${slug}`,
  privacy: '/privacy',
  terms: '/terms',
  cookies: '/cookies',
} as const

/** Every canonical page, for the sitemap and link checks. */
export const allRoutes: string[] = [
  routes.home,
  routes.services,
  ...Object.values(SERVICE_SLUGS).map(routes.service),
  routes.locations,
  ...Object.values(CITY_SLUGS).map(routes.location),
  routes.about,
  routes.partners,
  routes.careers,
  routes.blog,
  ...ARTICLE_SLUGS.map(routes.article),
  routes.privacy,
  routes.terms,
  routes.cookies,
]
