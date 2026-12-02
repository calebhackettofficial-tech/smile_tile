import type { FactoryAssetProps } from '@/components/site/FactoryAsset'
import type { HeadlineProps } from '@/components/site/Headline'
import type { MediaProps } from '@/components/site/Media'
import type { MediaAccordionProps } from '@/components/site/MediaAccordion'
import type { PrefooterProps } from '@/components/site/Prefooter'
import type { StatsProps } from '@/components/site/Stats'
import type { TextModuleProps } from '@/components/site/TextModule'
import { siteOneCard, siteTwoCard } from '@/content/pages/locations'
import { CITIES } from '@/lib/site'

/**
 * Location detail pages, keyed by city slug.
 * - cityOne (reference factory_g1-dallas.html): headline, media, text, mediaAccordion (light),
 *   stats, factoryAsset linking to cityTwo.
 * - cityTwo (reference factory_g2-austin.html): headline, media, text, stats, factoryAsset linking
 *   to cityOne, prefooter.
 */
export type LocationDetailContent = {
  title: string
  description: string
  headline: HeadlineProps
  media: MediaProps
  text: TextModuleProps
  accordion?: MediaAccordionProps
  stats: StatsProps
  factoryAsset: FactoryAssetProps
  prefooter?: PrefooterProps
}

export type CitySlug = (typeof CITIES)[number]['slug']

const cityOne: LocationDetailContent = {
  title: 'Site One',
  description: 'Placeholder description of the first site and the work done there.',
  headline: { headline: ['Site_01 ', { strong: 'Work: Built by locals' }], isFirst: true },
  media: { asset: 'Site one video 16:9', aspect: '16 / 9' },
  text: {
    heading: 'Locations',
    text: 'Site_01 delivers high-quality placeholder work using local and regional materials. The company is committed to building a steady local supply line.',
  },
  accordion: {
    scheme: 'light',
    items: [
      {
        title: 'Preparing',
        description: 'High-speed placeholder prep step cuts waste.',
        mediaLabel: 'Step one video 1:1',
      },
      {
        title: 'Placement',
        description:
          'Guided placement tools greatly reduce breakage, creating less need for rework.',
        mediaLabel: 'Step two video 1:1',
      },
      {
        title: 'Sealing',
        description: 'Solvent-free placeholder sealing keeps out moisture.',
        mediaLabel: 'Step three video 1:1',
      },
      {
        title: 'Framing',
        description: 'Snap-fit metal trim finishes edges.',
        mediaLabel: 'Step four video 1:1',
      },
      {
        title: 'Testing',
        description: 'Full placeholder inspection on every job ensures decades of reliable use.',
        mediaLabel: 'Step five video 1:1',
      },
    ],
  },
  stats: {
    heading: 'Site_01_Stats',
    stats: [
      { number: '0', suffix: 'GW/year', caption: 'Placeholder Output Capacity' },
      { number: '0.0', suffix: 'million', caption: 'Total Square Feet' },
      { prefix: '~', number: '00,000', suffix: '/day', caption: 'Avg Units Produced' },
    ],
  },
  factoryAsset: siteTwoCard,
}

const cityTwo: LocationDetailContent = {
  title: 'Site Two',
  description: 'Placeholder description of the second site and its opening plan.',
  headline: { headline: ['Site_02 ', { strong: 'Work: Coming Soon' }], isFirst: true },
  media: { asset: 'Site two video 16:9', aspect: '16 / 9' },
  text: {
    heading: 'Locations',
    text: 'The company has begun work on the first 0.0GW phase of the second placeholder site. The main frame is complete and tools delivered. The team is targeting a start of work in a future month.',
  },
  stats: {
    heading: 'Site_02_Stats',
    stats: [
      { number: '0.0', suffix: 'GW/year', caption: 'Est. Placeholder Capacity' },
      { number: '00', suffix: '%', caption: 'Targeted Resource Reuse' },
      { number: '000', suffix: 'thousand', caption: 'Total Square Feet' },
    ],
  },
  factoryAsset: siteOneCard,
  prefooter: {
    heading: 'Join the list',
    mediaLabel: 'Prefooter photo 2528:1228',
    newsletter: { placeholder: 'Enter your email address', submitLabel: 'Subscribe' },
  },
}

/** Every Lane County city gets a page. Placeholder content alternates until real copy exists. */
export const locationDetails: Record<CitySlug, LocationDetailContent> = Object.fromEntries(
  CITIES.map((city, index): [CitySlug, LocationDetailContent] => [
    city.slug,
    index % 2 === 0 ? cityOne : cityTwo,
  ])
)
