
import type { HeroProps } from '@/components/site/Hero'
import type { MediaCardProps } from '@/components/site/MediaCard'
import type { MediaGroupLayout } from '@/components/site/MediaGroup'
import type { PrefooterProps } from '@/components/site/Prefooter'
import type { HeadlineProps } from '@/components/site/Headline'
import type { TextModuleProps } from '@/components/site/TextModule'
import { quoteActions } from '@/content/pages/cta'
import { CASE_STUDIES } from '@/content/projects/case-studies'
import { artPhotos } from '@/content/stained-glass/stained-glass'
import { routes } from '@/lib/routes'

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

export const projectsTitle = 'Projects: Tile and Bathroom Work in Lane County'
export const projectsDescription =
  'Tile showers, niches, tile floors and backsplashes by Smile Tile in Lane County, Oregon, with the materials and steps behind each one.'

const IMG = '/images/projects'

export const projectsHero = {
  mediaLabel: 'Projects hero image',
  image: {
    src: `${IMG}/white-oak-double-vanity-arched-mirrors.webp`,
    alt: 'Bathroom with a wood double vanity, two arched mirrors, brass lights and a marble hex tile floor',
    position: '50% 55%',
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
  text: 'A walk-in shower with onyx-look large-format porcelain on the walls, a taupe hex tile floor and a tiled curb at the front. The window sits in the back wall.',
} satisfies TextModuleProps

export const oakridgeGroup: { layout: MediaGroupLayout; cards: MediaCardProps[] } = {
  layout: 'left-leading',
  cards: [
    {
      asset: 'Oakridge shower, full height 2:3',
      image: {
        src: `${IMG}/oakridge-onyx-shower-1-1200.webp`,
        alt: 'Walk-in shower with onyx-look porcelain wall tile, a window, a hex tile floor and a tiled curb',
        position: '50% 40%',
      },
      caption: 'Onyx-look large-format porcelain, hex tile floor, tiled curb.',
    },
    {
      asset: 'Oakridge shower floor 1:1',
      image: {
        src: `${IMG}/oakridge-onyx-shower-2-1200.webp`,
        alt: 'Shower floor of taupe hex tile with onyx-look wall tile behind it',
        position: '50% 35%',
      },
      caption: 'Taupe hex tile floor, onyx-look wall tile, square chrome drain.',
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
        alt: 'Shower with a frameless glass sliding door, black veined wall tile and a pebble tile floor',
      },
      caption: 'Frameless glass sliding door, black veined wall tile, pebble tile floor.',
    },
  ],
}

export const galleryText = {
  heading: 'More work',
  text: 'Niches, benches, grab bars and patterned tile floors from more jobs.',
} satisfies TextModuleProps

/** New job photos (white-oak-*, Dec 2026) first, then old-site picks. work-01, work-12 and work-03 are held back, see the file header. */
export const galleryGroup: { layout: MediaGroupLayout; cards: MediaCardProps[] } = {
  layout: 'equal',
  cards: [
    {
      asset: 'stained-glass peacock 1:1',
      image: artPhotos.peacock,
      caption: 'Backlit stained-glass peacock in black subway tile, on a dimmer.',
    },
    {
      asset: 'herringbone floor letter 1:1',
      image: artPhotos.letterFloor,
      caption: 'Stone herringbone floor with a letter A set into it.',
    },
    {
      asset: 'vine tile shower 1:1',
      image: artPhotos.vineTile,
      caption: 'Three-shelf niche and a raised vine tile band.',
    },
    {
      asset: 'heated floor 1:1',
      image: {
        src: `${IMG}/heated-floor-cable-1200.webp`,
        alt: 'Bathroom floor with yellow heating cable laid in a blue mat, the first floor tiles going on top',
      },
      caption: 'Heated floor going in: heating cable in a mat, tile on top.',
    },
    {
      asset: 'white-oak powder room 1:1',
      image: {
        src: `${IMG}/white-oak-powder-room-wallpaper-1200.webp`,
        alt: 'Powder room with green patterned wallpaper over white wainscot, a pedestal sink and a marble basketweave floor',
        position: '50% 60%',
      },
      caption: 'Marble basketweave floor in a powder room with white wainscot.',
    },
    {
      asset: 'white-oak walk-in shower 1:1',
      image: {
        src: `${IMG}/white-oak-shower-black-door-toilet-1200.webp`,
        alt: 'Walk-in shower with white handmade wall tile, a black sliding glass door, a long niche and a marble basketweave floor',
        position: '50% 30%',
      },
      caption: 'Walk-in shower in white handmade tile with a long niche and a basketweave floor.',
    },
    {
      asset: 'white-oak vanity 1:1',
      image: {
        src: `${IMG}/white-oak-vanity-wood-gold-1200.webp`,
        alt: 'Wood double vanity on brass legs under two arched mirrors, on a marble hex tile floor',
        position: '45% 50%',
      },
      caption: 'Marble hex floor under a wood and brass double vanity.',
    },
    {
      asset: 'white-oak tub shower 1:1',
      image: {
        src: `${IMG}/white-oak-tub-shower-zellige-1200.webp`,
        alt: 'Tub shower with white handmade wall tile, a recessed niche, a brass shower set and a marble hex floor',
        position: '50% 45%',
      },
      caption: 'White handmade tile tub surround with a niche, marble hex floor.',
    },
    {
      asset: 'white-oak double vanity 1:1',
      image: {
        src: `${IMG}/white-oak-double-vanity-arched-mirrors-1200.webp`,
        alt: 'Wood double vanity under arched mirrors and brass sconces, with a white tile wall and a marble hex floor',
        position: '50% 50%',
      },
      caption: 'Tiled wall behind a wood double vanity, marble hex floor.',
    },
    {
      asset: 'white-oak black wall bath 1:1',
      image: {
        src: `${IMG}/white-oak-bath-black-wall-shower-1200.webp`,
        alt: 'Bathroom with a glass walk-in shower in white handmade tile, a black wall, a wood vanity and a marble basketweave floor',
        position: '35% 50%',
      },
      caption: 'Walk-in shower in white handmade tile, marble basketweave floor.',
    },
    {
      asset: 'white-oak pantry floor 1:1',
      image: {
        src: `${IMG}/white-oak-pantry-hex-floor-1200.webp`,
        alt: 'Walk-in pantry with white shelving and a marble hex mosaic floor',
        position: '50% 60%',
      },
      caption: 'Marble hex mosaic floor through a walk-in pantry.',
    },
    {
      asset: 'white-oak laundry room 1:1',
      image: {
        src: `${IMG}/white-oak-laundry-sink-1200.webp`,
        alt: 'Laundry room with a white farmhouse sink, brass faucet and a marble basketweave floor',
        position: '50% 55%',
      },
      caption: 'Marble basketweave floor in a laundry room.',
    },
    {
      asset: 'work-02 tile band 1:1',
      image: {
        src: `${IMG}/work-02-tile-band-pebble-floor-1200.webp`,
        alt: 'Shower with a linear tile accent band, a wall niche and a pebble floor',
      },
      caption: 'Linear tile accent band with gold grout, pebble floor.',
    },
    {
      asset: 'work-04 stone tile niche 1:1',
      image: {
        src: `${IMG}/work-04-stone-border-niche-1200.webp`,
        alt: 'Tiled shower recess framed by a stone tile diamond border with a white lattice insert',
      },
      caption: 'Stone diamond border and lattice insert on travertine-look tile.',
    },
    {
      asset: 'work-05 black fixtures 1:1',
      image: {
        src: `${IMG}/work-05-black-fixtures-hex-floor-1200.webp`,
        alt: 'Walk-in shower with black fixtures, a grab bar, a wall niche and a grey hex tile floor',
      },
      caption: 'Black fixtures, grab bar, grey hex tile floor.',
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
        alt: 'Shower with a bronze-frame sliding glass door and a hex tile niche',
      },
      caption: 'Bronze-frame sliding glass door, hex tile niche.',
    },
    {
      asset: 'work-08 hex niche grab bar 1:1',
      image: {
        src: `${IMG}/work-08-hex-niche-grab-bar-1200.webp`,
        alt: 'Shower with a grab bar, a valve and a hex tile niche on marble-look tile',
      },
      caption: 'Brushed-nickel grab bar and valve, hex tile niche.',
    },
    {
      asset: 'work-09 brass fixtures 1:1',
      image: {
        src: `${IMG}/work-09-brass-fixtures-bench-1200.webp`,
        alt: 'Shower with brass fixtures, a linear tile accent band and a wall niche',
      },
      caption: 'Linear tile band with brass grout lines, brass rain head.',
    },
    {
      asset: 'work-10 marble niche bench 1:1',
      image: {
        src: `${IMG}/work-10-marble-niche-bench-1200.webp`,
        alt: 'Shower with a built-in white stone bench and marble-look wall tile',
      },
      caption: 'White stone bench top, marble-look wall tile.',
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
        alt: 'Shower with a grey hex tile floor and marble-look wall tile',
      },
      caption: 'Grey hex tile floor, marble-look wall tile.',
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
    alt: 'Walk-in shower with onyx-look porcelain wall tile and a hex tile floor',
  },
  ...quoteActions,
} satisfies PrefooterProps
