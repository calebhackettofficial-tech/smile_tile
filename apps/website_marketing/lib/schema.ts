/**
 * JSON-LD builders for Smile Tile. Every fact comes from lib/site.ts and every URL from
 * lib/routes.ts through lib/seo.ts. Nothing here invents reviews, ratings, prices, awards or
 * years in business.
 */

import { DEFAULT_SHARE_IMAGE, ORIGIN, absoluteUrl } from '@/lib/seo'
import { CITIES, site, type Service } from '@/lib/site'

export type JsonLdValue =
  string | number | boolean | null | JsonLdValue[] | { [key: string]: JsonLdValue }

export type JsonLdNode = { [key: string]: JsonLdValue }

/** The business node's @id. Service nodes point here as their provider. */
const BUSINESS_ID = `${ORIGIN}/#business`

/** The Lane County cities in the service area, as schema.org City places. */
const serviceAreas = (): JsonLdNode[] =>
  CITIES.map((city) => ({ '@type': 'City', name: `${city.name}, Oregon` }))

/** HomeAndConstructionBusiness: the one business entity for the whole site. */
export function businessSchema(): JsonLdNode {
  const profiles = [...site.profiles]
  return {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    '@id': BUSINESS_ID,
    name: site.name,
    legalName: site.legalName,
    url: ORIGIN,
    logo: absoluteUrl('/brand/smile-tile-logo.svg'),
    image: absoluteUrl(DEFAULT_SHARE_IMAGE),
    telephone: site.phone.e164,
    email: site.email,
    // Service-area business: town, state and country only unless the street is public.
    address: {
      '@type': 'PostalAddress',
      ...(site.publicStreetAddress
        ? { streetAddress: site.address.street, postalCode: site.address.postalCode }
        : {}),
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      addressCountry: site.address.country,
    },
    areaServed: serviceAreas(),
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [...site.hours.days],
      opens: site.hours.opens,
      closes: site.hours.closes,
    },
    identifier: {
      '@type': 'PropertyValue',
      propertyID: site.license.label,
      value: site.license.number,
    },
    hasCredential: {
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'license',
      name: `${site.license.label} contractor licence`,
      identifier: site.license.number,
      recognizedBy: {
        '@type': 'GovernmentOrganization',
        name: 'Oregon Construction Contractors Board',
      },
    },
    ...(profiles.length > 0 ? { sameAs: profiles } : {}),
  }
}

/** Service: one per service page, provided by the business. */
export function serviceSchema(service: Service, description?: string): JsonLdNode {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    serviceType: service.name,
    url: absoluteUrl(`/services/${service.slug}`),
    ...(description ? { description } : {}),
    provider: { '@id': BUSINESS_ID },
    areaServed: serviceAreas(),
  }
}

/** BreadcrumbList from a visible trail. Items are absolute URLs, Home first. */
export function breadcrumbSchema(crumbs: readonly { name: string; path: string }[]): JsonLdNode {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  }
}

export type ArticleInput = {
  headline: string
  description: string
  /** Route path, e.g. /blog/{slug}. */
  path: string
  datePublished: string
  /** Last meaningful edit (updated ?? date). Defaults to datePublished. */
  dateModified?: string | undefined
  /** Route path of the article's lead image, if it has one. */
  imagePath?: string | undefined
  /** Primary keyword the guide targets. */
  keywords?: string | undefined
  /** CSS selectors of the parts an assistant should read aloud (key takeaways, FAQ answers). */
  speakable?: readonly string[] | undefined
}

/** Article for a guide. The author is the named guide author, who works for the business (the publisher). */
export function articleSchema(input: ArticleInput): JsonLdNode {
  const author: JsonLdNode = {
    '@type': 'Person',
    name: site.guideAuthor.name,
    worksFor: { '@id': BUSINESS_ID },
  }
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: input.headline,
    description: input.description,
    mainEntityOfPage: absoluteUrl(input.path),
    datePublished: input.datePublished,
    dateModified: input.dateModified ?? input.datePublished,
    ...(input.imagePath ? { image: absoluteUrl(input.imagePath) } : {}),
    ...(input.keywords ? { keywords: input.keywords } : {}),
    author,
    publisher: {
      '@type': 'Organization',
      '@id': BUSINESS_ID,
      name: site.name,
      url: ORIGIN,
      logo: { '@type': 'ImageObject', url: absoluteUrl('/brand/smile-tile-logo.svg') },
    },
    ...(input.speakable && input.speakable.length > 0
      ? {
          speakable: {
            '@type': 'SpeakableSpecification',
            cssSelector: [...input.speakable],
          },
        }
      : {}),
  }
}

export type CaseStudyInput = {
  name: string
  description: string
  /** Route path, e.g. /projects/{slug}. */
  path: string
  /** Route path of the case study's hero photo. */
  imagePath: string
  /** Town and state as written on the page, e.g. "Oakridge, Oregon". */
  place: string
}

/**
 * CreativeWork for a project case study. The company is the provider (by @id), and the place is
 * the content location. Photos are real Smile Tile jobs; nothing here names a client.
 */
export function caseStudySchema(input: CaseStudyInput): JsonLdNode {
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: input.name,
    description: input.description,
    url: absoluteUrl(input.path),
    mainEntityOfPage: absoluteUrl(input.path),
    image: absoluteUrl(input.imagePath),
    about: { '@type': 'Thing', name: 'Tile and bathroom remodeling' },
    creator: { '@id': BUSINESS_ID },
    provider: { '@id': BUSINESS_ID },
    contentLocation: { '@type': 'Place', name: input.place },
  }
}

export type FaqItem = { question: string; answer: string }

/** FAQPage. Pass only questions whose answers are also visible on the page. */
export function faqPageSchema(items: readonly FaqItem[]): JsonLdNode {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  }
}

/**
 * JSON text for a script tag. `<`, `>` and `&` are escaped so no value can close the script
 * element early.
 */
export function serializeJsonLd(data: JsonLdValue): string {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
}

/**
 * ItemList of pages, in display order: one entry per listed route, each with its position and absolute
 * URL. Returned without @context so it nests inside a CollectionPage or another parent node.
 */
export function itemListSchema(
  name: string,
  items: readonly { name: string; path: string }[]
): JsonLdNode {
  return {
    '@type': 'ItemList',
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      url: absoluteUrl(item.path),
    })),
  }
}
