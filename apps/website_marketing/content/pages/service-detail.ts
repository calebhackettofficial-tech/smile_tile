import type { FactoryAssetProps } from '@/components/site/FactoryAsset'
import type { HeroProps } from '@/components/site/Hero'
import type { HeadlineProps } from '@/components/site/Headline'
import type { MaterialsAccordionProps } from '@/components/site/MaterialsAccordion'
import type { MediaCardProps } from '@/components/site/MediaCard'
import type { MediaFormFactorProps } from '@/components/site/MediaFormFactor'
import type { MediaGroupLayout } from '@/components/site/MediaGroup'
import type { PrefooterProps } from '@/components/site/Prefooter'
import type { ProductOverlayItem } from '@/components/site/ProductOverlay'
import type { StatsProps } from '@/components/site/Stats'
import type { TextModuleProps } from '@/components/site/TextModule'
import { routes, SERVICE_SLUGS } from '@/lib/routes'
import { SERVICES } from '@/lib/site'

/*
 * Service detail pages, keyed by every SERVICES slug (lib/site.ts). Each service follows one reference layout:
 * - serviceOne (reference technology.html): hero (first, 1.44:1, CTA to #formfactor), two image-only
 *   mediaCards (right-leading), headline #formfactor, two mediaFormFactors (equal), stats, text, four
 *   overlay mediaCards (equal), materialsAccordion #design, factoryAsset to location one, prefooter.
 * - serviceTwo (reference storage.html): hero (first, 1.6:1, scroll-next), text, three overlay
 *   mediaCards (equal), headline, two image-only mediaCards (right-leading), text, stats, prefooter.
 * The overlay mediaCards open ProductOverlay with the matching `overlays` slug.
 */

export type ServiceSlug = (typeof SERVICES)[number]['slug']

type CardGroup = { layout: MediaGroupLayout; cards: MediaCardProps[] }

type ServiceMeta = { title: string; description: string }

export type ServiceOneContent = {
  layout: 'serviceOne'
  meta: ServiceMeta
  hero: HeroProps
  introGroup: CardGroup
  formFactorHeadline: HeadlineProps
  formFactors: MediaFormFactorProps[]
  stats: StatsProps
  text: TextModuleProps
  detailGroup: CardGroup
  materials: MaterialsAccordionProps
  factory: FactoryAssetProps
  prefooter: PrefooterProps
  overlays: ProductOverlayItem[]
}

export type ServiceTwoContent = {
  layout: 'serviceTwo'
  meta: ServiceMeta
  hero: HeroProps
  introText: TextModuleProps
  detailGroup: CardGroup
  headline: HeadlineProps
  imageGroup: CardGroup
  text: TextModuleProps
  stats: StatsProps
  prefooter: PrefooterProps
  overlays: ProductOverlayItem[]
}

export type ServiceDetailContent = ServiceOneContent | ServiceTwoContent

const NEWSLETTER = { placeholder: 'Enter your email address', submitLabel: 'Subscribe' }

// No contact form URL yet; the reference opens an external form in a new tab.
const CONTACT_CTA = { label: 'Get in touch', href: '#', external: true }

const serviceOnePath = routes.service('custom-tile-showers')

const serviceOne: ServiceOneContent = {
  layout: 'serviceOne',
  meta: {
    title: 'Service One',
    description: 'Placeholder overview of the first service, its options and how the work is done.',
  },
  hero: {
    mediaLabel: 'Service one hero video 1.44:1',
    mediaAspect: 1.44,
    headline: 'Placeholder Leading Service Work',
    cta: { label: 'Discover', href: `${serviceOnePath}#formfactor` },
    isFirst: true,
  },
  introGroup: {
    layout: 'right-leading',
    cards: [{ asset: 'Service one detail photo 2:3' }, { asset: 'Service one wide photo 4:3' }],
  },
  formFactorHeadline: {
    headline: ['Two service options. ', { strong: 'Many possibilities.' }],
    id: 'formfactor',
  },
  formFactors: [
    {
      heading: 'Commercial',
      headingTag: '000 & 000 sq ft',
      text: 'A large-scale placeholder option planned for decades of steady, careful daily use. Designed for big sites.',
      colorScheme: 'dark',
      asset: 'Commercial option product 1:1',
      assetAspect: '1',
    },
    {
      heading: 'Residential',
      headingTag: '000 sq ft',
      text: 'Single-room placeholder work with dense detail delivers a lot of value for its small size.',
      colorScheme: 'light',
      asset: 'Residential option product 1558:1800',
      assetAspect: '1558 / 1800',
    },
  ],
  stats: {
    heading: 'Quality',
    text: 'Better Methods. Longer Life.',
    stats: [
      { number: '00', suffix: '%', caption: 'Placeholder Maximum Rating' },
      { prefix: '+', number: '00', suffix: '%', caption: 'Placeholder output per room vs average' },
      {
        prefix: '+',
        number: '00',
        suffix: 'hrs',
        caption: 'Hours saved per job yearly vs average',
      },
    ],
  },
  text: {
    heading: 'Durability',
    text: 'The company installs placeholder surfaces with a 30-year workmanship warranty.',
  },
  detailGroup: {
    layout: 'equal',
    cards: [
      {
        asset: 'Detail one photo 1:1',
        cta: { label: 'Detail One', overlay: 'service-one-detail-one' },
      },
      {
        asset: 'Detail two photo 1:1',
        cta: { label: 'Detail Two Placeholder Name', overlay: 'service-one-detail-two' },
      },
      {
        asset: 'Detail three photo 1:1',
        cta: { label: 'Detail Three', overlay: 'service-one-detail-three' },
      },
      {
        asset: 'Detail four photo 1:1',
        cta: { label: 'Detail four', overlay: 'service-one-detail-four' },
      },
    ],
  },
  materials: {
    id: 'design',
    heading:
      'Our promise: build a local supply line from placeholder materials found close to home in this region',
    items: [
      {
        title: 'Stone',
        description:
          'Surface: The region is a leading producer of high-grade placeholder stone, used across the work we do. There are major stone sources in several nearby areas and towns.',
        mediaLabel: 'Material 1 visual 1:1',
      },
      {
        title: 'Glass',
        description:
          'Finish: The region has a strong placeholder glass industry, with real capacity for recycling scrap glass, which adds to new production. Local ceramic can also be used.',
        mediaLabel: 'Material 2 visual 1:1',
      },
      {
        title: 'Clay',
        description:
          'Body: The region has large deposits of fine clay that is a key raw material in this work.',
        mediaLabel: 'Material 3 visual 1:1',
      },
      {
        title: 'Grout',
        description:
          'Sealant: As a large placeholder producer, the region has easy access to grout and binders, which are made at plants along the nearby coast.',
        mediaLabel: 'Material 4 visual 1:1',
      },
      {
        title: 'Membrane',
        description:
          'Water-Proofing: While most membrane used here is shipped in, a group of local schools is at work on a regional placeholder supply. Synthetic membrane is made from local inputs.',
        mediaLabel: 'Material 5 visual 1:1',
      },
      {
        title: 'Steel',
        description:
          'Framing: The region has very large steel stocks, with estimates of many thousand tons held in towns such as these four placeholder places.',
        mediaLabel: 'Material 6 visual 1:1',
      },
      {
        title: 'Brass',
        description:
          'Trim: The region has real brass stocks and made about 0,000 metric tons of trim in a recent year. Major mills are located in two nearby towns, with ongoing growth expected to boost future output.',
        mediaLabel: 'Material 7 visual 1:1',
      },
    ],
  },
  factory: {
    headline: 'Site_01',
    href: routes.location('coburg-or'),
    mediaLabel: 'Site one photo 1.83:1',
    location: { caption: '00.00000º N, -00.00000º W', mapLabel: 'Site one map' },
    production: {
      heading: 'Site_01_Stats',
      stats: [
        { value: '0GW/year', caption: 'Placeholder Output Capacity' },
        { value: '~00,000/day', caption: 'Avg Units Produced' },
      ],
    },
  },
  prefooter: {
    heading: 'Join the list',
    mediaLabel: 'Prefooter photo 2528:1228',
    newsletter: NEWSLETTER,
  },
  overlays: [
    {
      slug: 'service-one-detail-one',
      title: 'Detail One',
      text: 'Placeholder text explains what this detail is, why it matters, and how it changes the finished work. A second sentence adds a little more about how it is made.\n\nA short closing line sums it up.',
      mediaLabel: 'Detail one visual 1:1',
    },
    {
      slug: 'service-one-detail-two',
      title: 'Detail Two Placeholder Name',
      text: 'Placeholder text explains what this detail is, why it matters, and how it changes the finished work. A second sentence adds a little more about how it is made.\n\nA short closing line sums it up.',
      mediaLabel: 'Detail two visual 1:1',
    },
    {
      slug: 'service-one-detail-three',
      title: 'Detail Three',
      text: 'Placeholder text explains what this detail is, why it matters, and how it changes the finished work. A second sentence adds a little more about how it is made.\n\nA short closing line sums it up.',
      mediaLabel: 'Detail three visual 1:1',
    },
    {
      slug: 'service-one-detail-four',
      title: 'Detail Four',
      text: 'Placeholder text explains what this detail is, why it matters, and how it changes the finished work. A second sentence adds a little more about how it is made.\n\nA short closing line sums it up.',
      mediaLabel: 'Detail four visual 1:1',
    },
  ],
}

const serviceTwo: ServiceTwoContent = {
  layout: 'serviceTwo',
  meta: {
    title: 'Service Two',
    description:
      'Placeholder overview of the second service, what it includes and how it is delivered.',
  },
  hero: {
    mediaLabel: 'Service two hero image 1.6:1',
    mediaAspect: 1.6,
    headline: 'Placeholder Scale Modular Work',
    cta: { label: 'Discover', action: 'scroll-next' },
    isFirst: true,
  },
  introText: {
    heading: 'Service Two',
    text: 'Placeholder work turns plans into rooms and rooms into homes. It is how local growth shapes the places we live. This service has changed the trade, making it more flexible and reliable.',
    cta: CONTACT_CTA,
  },
  detailGroup: {
    layout: 'equal',
    cards: [
      {
        asset: 'Option one photo 1:1',
        cta: { label: 'Option', overlay: 'service-two-option-one' },
      },
      {
        asset: 'Option two photo 1:1',
        cta: { label: 'Modular', overlay: 'service-two-option-two' },
      },
      {
        asset: 'Option three photo 1:1',
        cta: { label: 'Combined', overlay: 'service-two-option-three' },
      },
    ],
  },
  headline: {
    headline: 'Placeholder work and care are the building blocks of every home',
  },
  imageGroup: {
    layout: 'right-leading',
    cards: [{ asset: 'Service two detail photo 2:3' }, { asset: 'Service two wide photo 4:3' }],
  },
  text: {
    heading: 'Plan to Finish',
    text: 'The company plans and installs the work, delivering reliability.',
    cta: CONTACT_CTA,
  },
  stats: {
    heading: 'Track Record',
    stats: [
      { number: '0,000', caption: 'Projects Delivered' },
      { number: '00', caption: 'Years experience' },
      { number: '00', suffix: '+', caption: 'Years aftercare support' },
    ],
  },
  prefooter: {
    heading: 'We Build Spaces',
    mediaLabel: 'Prefooter photo 1440:700',
    newsletter: NEWSLETTER,
  },
  overlays: [
    {
      slug: 'service-two-option-one',
      title: 'Option',
      text: 'Placeholder text explains what this option is, why it matters, and how it changes the finished work. A second sentence adds a little more about how it is delivered.\n\nA short closing line sums it up.',
      mediaLabel: 'Option one visual 1:1',
    },
    {
      slug: 'service-two-option-two',
      title: 'Modular',
      text: 'Placeholder text explains what this option is, why it matters, and how it changes the finished work. A second sentence adds a little more about how it is delivered.\n\nA short closing line sums it up.',
      mediaLabel: 'Option two visual 1:1',
    },
    {
      slug: 'service-two-option-three',
      title: 'Combined',
      text: 'Placeholder text explains what this option is, why it matters, and how it changes the finished work. A second sentence adds a little more about how it is delivered.\n\nA short closing line sums it up.',
      mediaLabel: 'Option three visual 1:1',
    },
  ],
}

/** Every service gets a page. Placeholder content alternates layouts until real copy exists. */
export const serviceDetailContent: Record<ServiceSlug, ServiceDetailContent> = Object.fromEntries(
  SERVICES.map((service, index): [ServiceSlug, ServiceDetailContent] => {
    const base = index % 2 === 0 ? serviceOne : serviceTwo
    return [service.slug, { ...base, meta: { ...base.meta, title: service.name } }]
  })
)

export function isServiceSlug(value: string): value is ServiceSlug {
  return Object.values<string>(SERVICE_SLUGS).includes(value)
}

/** Content for a service slug, or undefined when the slug is not a service. */
export function getServiceContent(value: string): ServiceDetailContent | undefined {
  const found: ServiceDetailContent | undefined = Object.hasOwn(serviceDetailContent, value)
    ? serviceDetailContent[value]
    : undefined
  return found
}
