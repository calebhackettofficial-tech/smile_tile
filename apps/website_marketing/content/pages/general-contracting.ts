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
 * Photos: the owner is sending them. Real jobs only, never generated. Add each one to `contractingGroup.cards`;
 * the gallery stays off the page while the list is empty.
 */

export const contractingTitle = 'General Contracting in Lane County'
export const contractingDescription = `Smile Tile is a general contractor as well as a tile crew: remodels, framing, water damage repair and house builds in Lane County. Oregon CCB #${site.license.number}.`

export const contractingHero = {
  mediaLabel: 'General contracting hero image',
  // Stand-in from a real kitchen job until the owner's building photos arrive.
  image: {
    src: '/images/projects/white-oak-kitchen-long-view.webp',
    alt: 'Finished kitchen with a wood island, white cabinets and a tiled wall',
    position: '50% 55%',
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
  cards: [],
}

/** On /projects, the way in for people who land there first. */
export const contractingTeaser = {
  heading: 'General contracting',
  text: 'We also general contract, and we have worked on building houses.',
  cta: { label: 'See general contracting', href: routes.generalContracting },
} satisfies TextModuleProps

export const contractingPrefooter = {
  heading: 'Remodeling or building? Tell us about the job.',
  mediaLabel: 'Kitchen, wide photo',
  image: {
    src: '/images/projects/white-oak-kitchen-island-stools-1200.webp',
    alt: 'Kitchen with a wood island, stools and white cabinets',
  },
  ...quoteActions,
} satisfies PrefooterProps
