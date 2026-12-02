import type { SiteImage } from '@/components/site/AssetPlaceholder'
import type { HeadlineProps } from '@/components/site/Headline'
import type { MediaCardProps } from '@/components/site/MediaCard'
import type { PrefooterProps } from '@/components/site/Prefooter'
import type { RichBlock, RichSpan, TextFormattedProps } from '@/components/site/TextFormatted'
import type { TextModuleProps } from '@/components/site/TextModule'
import type { CityCopy, Source } from '@/content/copy-types'
import { city as coburg } from '@/content/cities/coburg-or'
import { city as cottageGrove } from '@/content/cities/cottage-grove-or'
import { city as creswell } from '@/content/cities/creswell-or'
import { city as dunesCity } from '@/content/cities/dunes-city-or'
import { city as eugene } from '@/content/cities/eugene-or'
import { city as florence } from '@/content/cities/florence-or'
import { city as junctionCity } from '@/content/cities/junction-city-or'
import { city as lowell } from '@/content/cities/lowell-or'
import { city as oakridge } from '@/content/cities/oakridge-or'
import { city as springfield } from '@/content/cities/springfield-or'
import { city as veneta } from '@/content/cities/veneta-or'
import { city as westfir } from '@/content/cities/westfir-or'
import { cityImages } from '@/content/pages/city-images'
import { quoteActions } from '@/content/pages/cta'
import { breadcrumbs, type Crumb } from '@/lib/breadcrumbs'
import { routes } from '@/lib/routes'
import type { FaqItem } from '@/lib/schema'
import { CITIES, SERVICES, site, type City } from '@/lib/site'

/** Copy for each city, keyed by slug. Adding a city means adding its copy file here. */
const COPY = {
  'coburg-or': coburg,
  'cottage-grove-or': cottageGrove,
  'creswell-or': creswell,
  'dunes-city-or': dunesCity,
  'eugene-or': eugene,
  'florence-or': florence,
  'junction-city-or': junctionCity,
  'lowell-or': lowell,
  'oakridge-or': oakridge,
  'springfield-or': springfield,
  'veneta-or': veneta,
  'westfir-or': westfir,
} satisfies Record<string, CityCopy>

export type CitySlug = keyof typeof COPY

/** Everything a /locations/{city} page renders, already mapped onto the site modules. */
export type LocationDetailContent = {
  title: string
  description: string
  canonical: string
  crumbs: Crumb[]
  /** City hero photo, the page's first module. Absent until the city's hero is stored. */
  hero?: SiteImage
  headline: HeadlineProps
  intro: TextModuleProps
  localContext: TextFormattedProps
  work: { text: TextFormattedProps; cards: MediaCardProps[] }
  permits: TextFormattedProps
  faq: { text: TextFormattedProps; schema: FaqItem[] }
  nearby: TextFormattedProps
  services: TextFormattedProps
  prefooter: PrefooterProps
}

const cityLink = (city: City): RichSpan[] => [{ text: city.name, href: routes.location(city.slug) }]

const isInternal = (href: string): boolean => href.startsWith('/')

function sourceSpan(source: Source): RichSpan[] {
  return [{ text: source.label, href: source.href, external: !isInternal(source.href) }]
}

function buildContent(city: City, copy: CityCopy): LocationDetailContent {
  const { name } = city
  const images = cityImages[city.slug]

  const permitOffice: RichSpan = copy.permits.href
    ? {
        text: copy.permits.office,
        bold: true,
        href: copy.permits.href,
        external: !isInternal(copy.permits.href),
      }
    : { text: copy.permits.office, bold: true }

  const nearby = copy.nearby.flatMap((slug) => {
    const near = CITIES.find((c) => c.slug === slug)
    return near ? [cityLink(near)] : []
  })

  const prefooterImage = images?.['prefooter']
  const heroImage = images?.['hero']

  return {
    title: copy.metaTitle,
    description: copy.metaDescription,
    canonical: routes.location(city.slug),
    crumbs: breadcrumbs.location(city),
    ...(heroImage ? { hero: heroImage } : {}),
    headline: { headline: copy.headline, isFirst: true },
    intro: {
      text: `${copy.intro} Call ${site.phone.display}.`,
      cta: { label: 'Start your project', href: routes.contact },
    },
    localContext: {
      align: 'left',
      blocks: [
        { type: 'heading', level: 2, text: copy.localContext.heading },
        ...copy.localContext.paragraphs.map((p): RichBlock => ({ type: 'paragraph', content: p })),
        { type: 'heading', level: 3, text: 'Sources' },
        { type: 'list', items: copy.localContext.sources.map(sourceSpan) },
      ],
    },
    work: {
      text: {
        align: 'left',
        blocks: [
          { type: 'heading', level: 2, text: `Common work in ${name}` },
          ...copy.commonWork.flatMap((item): RichBlock[] => [
            { type: 'heading', level: 3, text: item.title },
            { type: 'paragraph', content: item.text },
          ]),
        ],
      },
      cards: copy.commonWork.map((item, index): MediaCardProps => {
        const image = images?.[`work-${index + 1}`]
        return {
          asset: `${name}: ${item.title.toLowerCase()} photo 1:1`,
          ...(image ? { image } : {}),
        }
      }),
    },
    permits: {
      align: 'left',
      blocks: [
        { type: 'heading', level: 2, text: 'Permits' },
        { type: 'paragraph', content: [permitOffice] },
        { type: 'paragraph', content: copy.permits.text },
      ],
    },
    faq: {
      text: {
        align: 'left',
        blocks: [
          { type: 'heading', level: 2, text: `Questions about tile work in ${name}` },
          ...copy.faqs.flatMap((faq): RichBlock[] => [
            { type: 'heading', level: 3, text: faq.q },
            { type: 'paragraph', content: faq.a },
          ]),
        ],
      },
      schema: copy.faqs.map((faq) => ({ question: faq.q, answer: faq.a })),
    },
    nearby: {
      align: 'left',
      blocks: [
        { type: 'heading', level: 2, text: 'Nearby towns' },
        { type: 'list', items: nearby },
      ],
    },
    services: {
      align: 'left',
      blocks: [
        { type: 'heading', level: 2, text: 'Services' },
        {
          type: 'list',
          items: SERVICES.map((service) => [
            { text: service.name, href: routes.service(service.slug) },
          ]),
        },
      ],
    },
    prefooter: {
      heading: `Start your project in ${name}`,
      mediaLabel: `${name} finished tile shower, wide photo 2528:1228`,
      ...(prefooterImage ? { image: prefooterImage } : {}),
      ...quoteActions,
    },
  }
}

/** Content for one city page, or undefined for a slug that has no city. */
export function getLocationContent(slug: string): LocationDetailContent | undefined {
  const city = CITIES.find((c) => c.slug === slug)
  if (!city || !Object.hasOwn(COPY, slug)) return undefined
  return buildContent(city, COPY[slug as CitySlug])
}
