import type { Metadata } from 'next'

import type { HeroProps } from '@/components/site/Hero'
import type { MediaCardProps } from '@/components/site/MediaCard'
import type { MediaGroupLayout } from '@/components/site/MediaGroup'
import type { PrefooterProps } from '@/components/site/Prefooter'
import type { HeadlineProps } from '@/components/site/Headline'
import type { TextModuleProps } from '@/components/site/TextModule'
import { quoteActions } from '@/content/pages/cta'
import { CASE_STUDIES } from '@/content/projects/case-studies'
import { routes } from '@/lib/routes'
import { socialMetadata } from '@/lib/seo'

/**
 * Projects page (/projects): real Smile Tile jobs only, from docs/assets/projects.md.
 * Images are graded WebP in public/images/projects, served at their -1200 size.
 *
 * Owner caveats applied here:
 * - work-01 (niche glass bench) and work-12 (travertine glass shower) are left out entirely until
 *   the owner confirms the glass panel is Smile Tile's own and the shower is complete.
 * - work-02 and work-03 are near duplicates: only work-02 is used.
 * - work-04 is not captioned as light-up glass (the insert is not lit in the frame).
 * - work-13 is not called custom work (it is a standard shower pan).
 * - Captions state materials and what is visible, nothing about clients.
 */

const projectsTitle = 'Projects: Tile and Bathroom Work in Lane County'
const projectsDescription =
  'Tile showers, niches, mosaic floors and backsplashes by Smile Tile in Lane County, Oregon, with the materials and steps behind each one.'

export const projectsMetadata: Metadata = {
  title: projectsTitle,
  description: projectsDescription,
  alternates: { canonical: routes.projects },
  ...socialMetadata(projectsTitle, projectsDescription, routes.projects),
}

const IMG = '/images/projects'

export const projectsHero = {
  mediaLabel: 'Projects hero image',
  image: {
    src: `${IMG}/oakridge-onyx-shower-2-1200.webp`,
    alt: 'Shower floor of taupe hex mosaic tile with a tiled curb and onyx-look wall tile above it',
    position: '50% 60%',
    priority: true,
  },
  mediaAspect: 16 / 9,
  headline: 'Projects',
  isFirst: true,
} satisfies HeroProps

export const projectsIntro = {
  text: 'Photos of Smile Tile work, with the materials in each.',
} satisfies TextModuleProps

export const oakridgeText = {
  heading: 'Oakridge, OR',
  text: 'A walk-in shower with onyx-look large-format porcelain on the walls, a taupe hex mosaic floor and a tiled curb at the front. The window sits in the back wall.',
} satisfies TextModuleProps

export const oakridgeGroup: { layout: MediaGroupLayout; cards: MediaCardProps[] } = {
  layout: 'left-leading',
  cards: [
    {
      asset: 'Oakridge shower, full height 2:3',
      image: {
        src: `${IMG}/oakridge-onyx-shower-1-1200.webp`,
        alt: 'Walk-in shower with onyx-look porcelain wall tile, a window, a hex mosaic floor and a tiled curb',
        position: '50% 40%',
      },
      caption: 'Onyx-look large-format porcelain, hex mosaic floor, tiled curb.',
    },
    {
      asset: 'Oakridge shower floor 1:1',
      image: {
        src: `${IMG}/oakridge-onyx-shower-2-1200.webp`,
        alt: 'Shower floor of taupe hex mosaic tile with a tiled curb and onyx-look wall tile above it',
        position: '50% 70%',
      },
      caption: 'Taupe hex mosaic floor, tiled curb with onyx-look trim, square chrome drain.',
    },
  ],
}

export const blackBathText = {
  heading: 'Black veined bath',
  text: 'Black veined tile on the floor and the shower walls, two glass vessel sinks on a black vanity, and a wood slat wainscot.',
} satisfies TextModuleProps

/**
 * Source photos are phone shots in low light, so they stay at card size.
 * black-marble-bath-1 (narrow doorway view) is not used.
 */
export const blackBathGroup: { layout: MediaGroupLayout; cards: MediaCardProps[] } = {
  layout: 'equal',
  cards: [
    {
      asset: 'Black veined bath, vanity 2:3',
      image: {
        src: `${IMG}/black-marble-bath-2-1200.webp`,
        alt: 'Vanity with two glass vessel sinks, a wood slat wainscot wall and a black veined porcelain floor',
      },
      caption: 'Two glass vessel sinks, black vanity, wood slat wainscot.',
    },
    {
      asset: 'Black veined bath, shower 1:2',
      image: {
        src: `${IMG}/black-marble-bath-3-1200.webp`,
        alt: 'Shower with a frameless glass sliding door, black veined wall tile and a pebble mosaic floor',
      },
      caption: 'Frameless glass sliding door, black veined wall tile, pebble mosaic floor.',
    },
  ],
}

export const galleryText = {
  heading: 'More work',
  text: 'Niches, benches, grab bars and mosaic floors from more jobs.',
} satisfies TextModuleProps

/** Old-site picks. work-01, work-12 and work-03 are held back, see the file header. */
export const galleryGroup: { layout: MediaGroupLayout; cards: MediaCardProps[] } = {
  layout: 'equal',
  cards: [
    {
      asset: 'work-02 mosaic band 1:1',
      image: {
        src: `${IMG}/work-02-mosaic-band-pebble-floor-1200.webp`,
        alt: 'Shower with a linear mosaic accent band, a wall niche and a pebble floor',
      },
      caption: 'Linear mosaic accent band with gold grout, pebble floor.',
    },
    {
      asset: 'work-04 stone mosaic niche 1:1',
      image: {
        src: `${IMG}/work-04-stone-mosaic-niche-1200.webp`,
        alt: 'Tiled shower recess framed by a stone mosaic diamond border with a white lattice insert',
      },
      caption: 'Stone mosaic diamond border and lattice insert on travertine-look tile.',
    },
    {
      asset: 'work-05 black fixtures 1:1',
      image: {
        src: `${IMG}/work-05-black-fixtures-hex-floor-1200.webp`,
        alt: 'Walk-in shower with black fixtures, a grab bar, a wall niche and a grey hex mosaic floor',
      },
      caption: 'Black fixtures, grab bar, grey hex mosaic floor.',
    },
    {
      asset: 'work-06 black frame door 1:1',
      image: {
        src: `${IMG}/work-06-glass-door-black-frame-1200.webp`,
        alt: 'Shower with a black-frame sliding glass door, black grab bars and a grey hex floor',
      },
      caption: 'Black-frame sliding glass door, marble-look wall tile.',
    },
    {
      asset: 'work-07 bronze door 1:1',
      image: {
        src: `${IMG}/work-07-bronze-door-hex-niche-1200.webp`,
        alt: 'Shower with a bronze-frame sliding glass door and a hex mosaic niche',
      },
      caption: 'Bronze-frame sliding glass door, hex mosaic niche.',
    },
    {
      asset: 'work-08 hex niche grab bar 1:1',
      image: {
        src: `${IMG}/work-08-hex-niche-grab-bar-1200.webp`,
        alt: 'Shower with a grab bar, a valve and a hex mosaic niche on marble-look tile',
      },
      caption: 'Brushed-nickel grab bar and valve, hex mosaic niche.',
    },
    {
      asset: 'work-09 brass fixtures 1:1',
      image: {
        src: `${IMG}/work-09-brass-fixtures-bench-1200.webp`,
        alt: 'Shower with brass fixtures, a linear mosaic accent band and a wall niche',
      },
      caption: 'Linear mosaic band with brass grout lines, brass rain head.',
    },
    {
      asset: 'work-10 marble niche bench 1:1',
      image: {
        src: `${IMG}/work-10-marble-niche-bench-1200.webp`,
        alt: 'Shower with a built-in white stone bench and a recessed niche on marble-look tile',
      },
      caption: 'White stone bench top, recessed niche, hex mosaic floor.',
    },
    {
      asset: 'work-11 black hand shower 1:1',
      image: {
        src: `${IMG}/work-11-niche-black-shower-head-1200.webp`,
        alt: 'Shower with a black hand shower and a recessed niche on marble-look wall tile',
      },
      caption: 'Black hand shower and valve, recessed niche.',
    },
    {
      asset: 'work-13 corner shelves 1:1',
      image: {
        src: `${IMG}/work-13-corner-glass-shelves-1200.webp`,
        alt: 'Corner glass shower with marble-look tile walls and two corner shelves',
      },
      caption: 'Two corner shelves in a glass corner shower, with marble-look wall tile.',
    },
    {
      asset: 'work-14 kitchen backsplash 1:1',
      image: {
        src: `${IMG}/work-14-kitchen-subway-backsplash-1200.webp`,
        alt: 'Kitchen with a white subway tile backsplash, dark green cabinets and a butcher-block counter',
      },
      caption: 'White subway tile backsplash, dark grout, butcher-block counter.',
    },
    {
      asset: 'work-15 hex floor niche 1:1',
      image: {
        src: `${IMG}/work-15-hex-floor-niche-1200.webp`,
        alt: 'Shower with a grey hex mosaic floor and a recessed niche on marble-look tile',
      },
      caption: 'Grey hex mosaic floor, recessed niche.',
    },
  ],
}

/** Case studies, above the photo gallery. Titles, places and summaries come from case-studies.ts. */
/* A big section title (owner 2026-12-04), not the small square label. */
export const caseStudiesHeadline = {
  headline: 'Case studies',
} satisfies HeadlineProps

/** One MediaCard per case study; the caption carries the title, place and summary. */
export const caseStudiesGroup: { layout: MediaGroupLayout; cards: MediaCardProps[] } = {
  layout: 'equal',
  cards: CASE_STUDIES.map((study) => ({
    asset: `${study.title} photo`,
    image: { src: study.hero.src, alt: study.hero.alt, position: study.hero.position ?? '50% 50%' },
    cta: { label: 'View the case study', href: routes.project(study.slug) },
    caption: `${study.title}. ${study.place}. ${study.summary}`,
  })),
}

/** Closing quote prefooter (Prefooter module, with the shared quote and phone links). */
export const projectsPrefooter = {
  heading: "Planning a shower or bath? Tell us about the room.",
  mediaLabel: 'Oakridge shower, wide photo',
  image: {
    src: `${IMG}/oakridge-onyx-shower-3-1200.webp`,
    alt: 'Walk-in shower with onyx-look porcelain wall tile and a hex mosaic floor',
  },
  ...quoteActions,
} satisfies PrefooterProps
