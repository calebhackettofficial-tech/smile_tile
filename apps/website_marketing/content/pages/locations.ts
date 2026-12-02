import type { HeroProps } from '@/components/site/Hero'
import type { MediaCardProps } from '@/components/site/MediaCard'
import type { PrefooterProps } from '@/components/site/Prefooter'
import type { TextModuleProps } from '@/components/site/TextModule'
import { cityImages } from '@/content/pages/city-images'
import { quoteActions } from '@/content/pages/cta'
import { routes } from '@/lib/routes'
import { CITIES, site } from '@/lib/site'

/* Service areas hub (/locations): headline, two-sentence intro, the twelve towns grouped, quote prefooter. */

export const locationsMeta = {
  title: 'Lane County tile and bathroom service areas',
  description: `Smile Tile serves twelve Lane County, Oregon towns from Creswell: tile showers, bathroom and kitchen remodels. Oregon CCB #${site.license.number}.`,
  canonical: routes.locations,
}

const locationsHeroImage = cityImages['locations']?.['hero']

/** Service areas hero (owner 2026-12-02: every page opens on a hero). */
export const locationsHero = {
  mediaLabel: 'Service areas hero image',
  ...(locationsHeroImage ? { image: locationsHeroImage } : {}),
  headline: 'Service areas',
  isFirst: true,
} satisfies HeroProps

export const locationsIntro = {
  text: 'Smile Tile is based in Creswell, Lane County, and works from there across the county. We take tile shower, bathroom and kitchen work in these twelve towns, from Eugene and Springfield to Oakridge and Westfir on Highway 58.',
  cta: { label: 'Start your project', href: routes.contact },
  afterHeadline: true,
} satisfies TextModuleProps

const GROUPS: { heading: string; slugs: string[] }[] = [
  { heading: 'Eugene–Springfield metro', slugs: ['eugene-or', 'springfield-or'] },
  { heading: 'South county', slugs: ['creswell-or', 'cottage-grove-or', 'lowell-or'] },
  { heading: 'West', slugs: ['veneta-or', 'florence-or', 'dunes-city-or'] },
  { heading: 'North', slugs: ['coburg-or', 'junction-city-or'] },
  { heading: 'Highway 58', slugs: ['oakridge-or', 'westfir-or'] },
]

/** One block per group: a heading, then a row of city cards linking to each location page. */
export const locationGroups: { title: string; cards: MediaCardProps[] }[] = GROUPS.map(
  (group) => ({
    title: group.heading,
    cards: group.slugs.flatMap((slug): MediaCardProps[] => {
      const city = CITIES.find((c) => c.slug === slug)
      if (!city) return []
      const image = cityImages['locations']?.[`card-${city.slug}`]
      return [
        {
          asset: `${city.name} tile project photo 1:1`,
          ...(image ? { image } : {}),
          cta: { label: city.name, href: routes.location(city.slug) },
        },
      ]
    }),
  })
)

const locationsImage = cityImages['locations']?.['prefooter']

export const locationsPrefooter = {
  heading: 'Start your project',
  mediaLabel: 'Service area wide photo 2528:1228',
  ...(locationsImage ? { image: locationsImage } : {}),
  ...quoteActions,
} satisfies PrefooterProps
