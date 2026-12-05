import type { Metadata } from 'next'

import type { HeroProps } from '@/components/site/Hero'
import type { PrefooterProps } from '@/components/site/Prefooter'
import type { MaterialsAccordionProps } from '@/components/site/MaterialsAccordion'
import type { RichBlock, TextFormattedProps } from '@/components/site/TextFormatted'
import type { TextModuleProps } from '@/components/site/TextModule'
import { quoteActions } from '@/content/pages/cta'
import { routes } from '@/lib/routes'
import { socialMetadata } from '@/lib/seo'
import { CITIES, site } from '@/lib/site'

/**
 * About page (/about): facts only, from brand/company_info.txt, lib/site.ts and docs/brand/research.md.
 * No founding year, team names, headcount, awards or warranties are published here.
 *
 * The Team modules are removed: no real people were supplied. Restore a Team module from git history
 * once the owner gives real names, roles and consent.
 */

const aboutTitle = 'About Smile Tile, Tile Contractor in Creswell'
const aboutDescription = `Smile Tile Inc. is a tile and bathroom remodeling contractor in Creswell, Oregon. ${site.license.label} #${site.license.number}, serving Lane County.`

export const aboutMetadata: Metadata = {
  title: aboutTitle,
  description: aboutDescription,
  alternates: { canonical: routes.about },
  ...socialMetadata(aboutTitle, aboutDescription, routes.about),
}

export const aboutHero = {
  mediaLabel: 'About hero image',
  image: {
    src: '/images/projects/work-09-brass-fixtures-bench-1200.webp',
    alt: 'Shower with marble-look wall tile, nickel fixtures and a tiled bench',
    position: '50% 45%',
    priority: true,
  },
  mediaAspect: 16 / 9,
  headline: 'About Smile Tile',
  isFirst: true,
} satisfies HeroProps

export const aboutMission = {
  heading: 'Who we are',
  text: 'Smile Tile Inc. is a tile and bathroom remodeling contractor based in Creswell, Oregon. We build showers, bathrooms and kitchens, and we make custom mosaic and light-up stained-glass tile art to go with them. We work across Lane County.',
} satisfies TextModuleProps

/*
 * Each principle has a real project photo. Every item needs an image: a missing one would show
 * its placeholder label on the live page.
 */
export const aboutHowWeWork = {
  heading: 'How we work',
  items: [
    {
      title: 'Demolition to finish',
      description:
        'Demolition, framing, tile and grout are planned as one job, starting from the first visit.',
      image: {
        src: '/images/projects/work-05-black-fixtures-hex-floor-1200.webp',
        alt: 'Walk-in shower with black fixtures, a grab bar, a wall niche and a grey hex mosaic floor',
      },
    },
    {
      title: 'Old work comes out',
      description:
        'Old showers and backsplashes are demolished down to the framing. Water damage in the wood is repaired before anything new goes in.',
      image: {
        src: '/images/projects/work-08-hex-niche-grab-bar-1200.webp',
        alt: 'Shower with a grab bar, a valve and a hex mosaic niche on marble-look tile',
      },
    },
    {
      title: 'Framing before tile',
      description:
        'Pony walls, curbs, benches, pocket shelves and niches are framed and checked before the tile goes on.',
      image: {
        src: '/images/projects/work-10-marble-niche-bench-1200.webp',
        alt: 'Shower with a built-in white stone bench and a recessed niche on marble-look tile',
      },
    },
    {
      title: 'Waterproofing before tile',
      description:
        'Prep and waterproofing are finished and checked right before any tile is set.',
      image: {
        src: '/images/projects/work-15-hex-floor-niche-1200.webp',
        alt: 'Shower with a grey hex mosaic floor and a recessed niche on marble-look tile',
      },
    },
    {
      title: 'Mosaic and glass art',
      description:
        'Custom mosaic tile and light-up stained-glass art, set into niches, walls and backsplashes.',
      image: {
        src: '/images/projects/work-04-stone-mosaic-niche-1200.webp',
        alt: 'Tiled shower recess framed by a stone mosaic diamond border with a white lattice insert',
      },
    },
  ],
} satisfies MaterialsAccordionProps

/* Towns the client listed by mistake (owner 2026-12-04); left off the About page. */
const NOT_ON_ABOUT = new Set(['oakridge-or', 'florence-or', 'westfir-or', 'dunes-city-or'])
const aboutCities = CITIES.filter((city) => !NOT_ON_ABOUT.has(city.slug))

/** Lane County towns in the owner's order, each linked to its city page. */
const areaBlocks: RichBlock[] = [
  {
    type: 'paragraph',
    content: `We serve ${aboutCities.length} towns in ${site.county}, Oregon, from our base in Creswell.`,
  },
  {
    type: 'list',
    items: aboutCities.map((city) => [{ text: city.name, href: routes.location(city.slug) }]),
  },
]

export const aboutServiceArea = {
  heading: 'Service area',
  blocks: areaBlocks,
  cta: { label: 'See all service areas', href: routes.locations },
} satisfies TextFormattedProps

export const aboutCredentials = {
  heading: 'Credentials',
  blocks: [
    {
      type: 'paragraph',
      content: [
        `${site.legalName}, ${site.license.label} license `,
        { text: `#${site.license.number}`, bold: true },
        '. Check the license on the ',
        {
          text: 'Oregon CCB license search',
          href: 'https://search.ccb.state.or.us/search/',
          external: true,
        },
        '.',
      ],
    },
    {
      type: 'paragraph',
      content: `${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}. ${site.phone.display}.`,
    },
  ],
} satisfies TextFormattedProps

/** Closing quote prefooter (Prefooter module, with the shared quote and phone links). */
export const aboutPrefooter = {
  heading: "Planning a shower or bath? Tell us about the room.",
  mediaLabel: 'Finished shower, wide photo',
  image: {
    src: '/images/projects/work-15-hex-floor-niche-1200.webp',
    alt: 'Shower with a grey hex mosaic floor and a recessed niche on marble-look tile',
  },
  ...quoteActions,
} satisfies PrefooterProps
