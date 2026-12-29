import type { HeroProps } from '@/components/site/Hero'
import type { MediaCardProps } from '@/components/site/MediaCard'
import type { MediaGroupLayout } from '@/components/site/MediaGroup'
import type { PrefooterProps } from '@/components/site/Prefooter'
import type { TextModuleProps } from '@/components/site/TextModule'
import { quoteActions } from '@/content/pages/cta'
import { routes } from '@/lib/routes'
import { site } from '@/lib/site'

/**
 * General contracting page (/projects/general-contracting), under Projects in the menu (owner 2026-12-29:
 * keep it simple, so visitors can see Smile Tile also general contracts and has worked on building houses).
 *
 * Say "worked on building houses", never that Smile Tile builds whole houses, until the owner confirms it.
 * Photos: real jobs only, never generated. These are one garage addition, the owner's own (2026-12-29), in build
 * order, cropped by scripts/assets/level-photos.mjs from brand/house-builds (location data removed). Photos that show
 * someone's face stay out until they say yes.
 */

const IMG = '/images/projects'

export const contractingTitle = 'General Contracting in Lane County'
export const contractingDescription = `Smile Tile is a general contractor as well as a tile crew: remodels, framing, water damage repair and house builds in Lane County. Oregon CCB #${site.license.number}.`

export const contractingHero = {
  mediaLabel: 'General contracting hero image',
  image: {
    src: `${IMG}/garage-addition-roof-framing.webp`,
    alt: 'Garage addition being framed onto a house, with the roof rafters up and the old shingle roof beside it',
    position: '72% 40%',
    priority: true,
  },
  mediaAspect: 16 / 9,
  headline: 'General contracting',
  isFirst: true,
} satisfies HeroProps

export const contractingIntro = {
  heading: 'More than tile',
  text: `Smile Tile is a general contractor too. We remodel kitchens and bathrooms, and we have worked on building houses.\n\nWe are licensed with the Oregon Construction Contractors Board, CCB #${site.license.number}.`,
} satisfies TextModuleProps

export const contractingScope = {
  heading: 'What we take on',
  text: 'Tearing out old finishes, adding framing, repairing water-damaged wood, and the tile at the end. If your job needs other trades, ask us about running the whole thing.',
} satisfies TextModuleProps

export const contractingGroup: { layout: MediaGroupLayout; cards: MediaCardProps[] } = {
  layout: 'equal',
  cards: [
    {
      asset: 'Garage addition, walls framed 1:1',
      image: {
        src: `${IMG}/garage-addition-walls-framed-1200.webp`,
        alt: 'Garage addition with framed walls and a sheathed roof, tied into the side of a blue house',
      },
      caption: 'Walls framed and the roof sheathed.',
    },
    {
      asset: 'Garage addition, roofing 1:1',
      image: {
        src: `${IMG}/garage-addition-roofing-1200.webp`,
        alt: 'Crew laying shingles over white underlayment on the garage addition roof, on a foggy day',
        position: '50% 30%',
      },
      caption: 'New shingles going on, tied into the old roof.',
    },
    {
      asset: 'Garage addition, finished 1:1',
      image: {
        src: `${IMG}/garage-addition-finished-1200.webp`,
        alt: 'Garage addition with tan siding, white trim and a concrete driveway, next to the blue house',
      },
      caption: 'Siding and trim up, with a concrete floor and drive.',
    },
  ],
}

export const contractingGarage = {
  heading: 'Garage addition',
  text: 'A garage added onto the side of a house, from framing and roofing to siding.',
} satisfies TextModuleProps

/** On /projects, the way in for people who land there first. */
export const contractingTeaser = {
  heading: 'General contracting',
  text: 'We also general contract, and we have worked on building houses.',
  cta: { label: 'See general contracting', href: routes.generalContracting },
} satisfies TextModuleProps

export const contractingPrefooter = {
  heading: 'Remodeling or building? Tell us about the job.',
  mediaLabel: 'Garage addition, wide photo',
  image: {
    src: `${IMG}/garage-addition-finished-wide.webp`,
    alt: 'Garage addition with tan lap siding, white trim and a new shingle roof',
  },
  ...quoteActions,
} satisfies PrefooterProps
