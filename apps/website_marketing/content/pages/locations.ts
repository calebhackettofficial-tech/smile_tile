import type { FactoryAssetProps } from '@/components/site/FactoryAsset'
import type { HeadlineProps } from '@/components/site/Headline'
import type { TextModuleProps } from '@/components/site/TextModule'
import { CITY_SLUGS, routes } from '@/lib/routes'

/**
 * Locations hub (reference manufacturing.html): headline (first), text, then one FactoryAsset
 * per location, each linking to its location page.
 */

/** Location one's card. Shared with location two's page, which links back to it. */
export const siteOneCard = {
  headline: 'Site_01',
  href: routes.location(CITY_SLUGS.cityOne),
  mediaLabel: 'Site one photo 1.83:1',
  location: { caption: '00.00000º N, -00.00000º W', mapLabel: 'Site one map' },
  production: {
    heading: 'Site_01_Stats',
    stats: [
      { value: '0GW/year', caption: 'Placeholder Output Capacity' },
      { value: '~00,000/day', caption: 'Avg Units Produced' },
    ],
  },
} satisfies FactoryAssetProps

/** Location two's card. Shared with location one's page, which links on to it. */
export const siteTwoCard = {
  headline: 'Site_02',
  href: routes.location(CITY_SLUGS.cityTwo),
  mediaLabel: 'Site two photo 16:9',
  location: { caption: '00.00000º N, -00.00000º W', mapLabel: 'Site two map' },
  production: {
    heading: 'Site_02_Stats',
    stats: [
      { value: '0GW/year', caption: 'Est. Placeholder Capacity' },
      { value: '00%', caption: 'Target Resource Reuse' },
    ],
  },
} satisfies FactoryAssetProps

export const locationsHeadline = {
  headline: ['The future of placeholder work ', { strong: 'Built close to home' }],
  isFirst: true,
} satisfies HeadlineProps

export const locationsText = {
  heading: 'Locations',
  text: 'Placeholder copy describes how each site works. Modern tools and trained crews keep every job efficient and steady. Next up: a second site opening outside of a new city soon.',
  afterHeadline: true,
} satisfies TextModuleProps

export const locationsCards = [
  siteOneCard,
  siteTwoCard,
] as const satisfies readonly FactoryAssetProps[]
