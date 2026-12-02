import type { SiteImage } from '@/components/site/AssetPlaceholder'

/**
 * Project case studies (/projects/{slug}). Lead-written copy.
 *
 * Every photo here is a real Smile Tile job (docs/assets/projects.md). Text states what the photos show
 * and how Smile Tile builds this kind of work (brand/company_info.txt). Job-specific history the photos
 * cannot prove (what was there before, what was found behind the wall) is listed for the owner in
 * docs/projects/case-study-questions.md and stays out of the copy until confirmed.
 * Client names never appear (the source folders are named after clients).
 */

export type CaseStudyStep = { title: string; text: string; image?: SiteImage }
export type CaseStudySpec = { label: string; value: string }

export type CaseStudy = {
  slug: string
  /** H1. */
  title: string
  metaTitle: string
  metaDescription: string
  /** Town, when known. Links to the town page when it is a served city. */
  citySlug?: string
  place: string
  /** One sentence under the H1. */
  summary: string
  /** First-viewport image. Portrait photos render as a split hero. */
  hero: SiteImage & { orientation: 'landscape' | 'portrait' }
  /** The issue: what the room needed and why it is hard. */
  brief: { heading: string; paragraphs: string[] }
  /** The process, in build order. */
  process: { heading: string; intro: string; steps: CaseStudyStep[] }
  /** The outcome: what was delivered, with the photos. */
  outcome: { heading: string; paragraphs: string[]; gallery: SiteImage[] }
  /** Palette of the finished room, from the spec. Optional: studies without it omit the section. */
  look?: { heading: string; text: string; palette: SiteImage }
  /** Materials and details, read from the photos. */
  spec: CaseStudySpec[]
  /** Service pages this job belongs to (slugs from lib/site.ts SERVICES). */
  services: string[]
  /** Guide slugs that explain the details in this job. */
  guides: string[]
}

const P = '/images/projects'

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'oakridge-walk-in-shower',
    title: 'A walk-in shower around a window in Oakridge',
    metaTitle: 'Walk-In Tile Shower with a Window, Oakridge',
    metaDescription:
      'Case study: an onyx-look porcelain walk-in shower with a window in the wet wall, a hex mosaic floor and a tiled curb, built by Smile Tile in Oakridge, Oregon.',
    citySlug: 'oakridge-or',
    place: 'Oakridge, Oregon',
    summary:
      'Large-format onyx-look porcelain, a taupe hex mosaic floor and a tiled curb, with the window kept in the back wall.',
    hero: {
      src: `${P}/oakridge-onyx-shower-2.webp`,
      alt: 'Shower floor of taupe hex mosaic tile with a tiled curb and onyx-look wall tile above it',
      position: '50% 60%',
      priority: true,
      orientation: 'landscape',
    },
    brief: {
      heading: 'The issue',
      paragraphs: [
        'A window in a shower wall is the wettest point in a bathroom. Water lands on the sill, sits there, and finds the framing below if the sill is flat or the seams are open.',
        'This shower keeps its window in the back wall. The work was to build a walk-in with large tile on the walls and a small mosaic on the floor, and to make the window opening as watertight as the rest of the shower.',
      ],
    },
    process: {
      heading: 'The process',
      intro: 'Built in the order every Smile Tile shower follows, with extra attention at the window.',
      steps: [
        {
          title: 'Open and check',
          image: {
            src: '/images/projects/illustrations/oakridge-step-1-open-and-check.webp',
            alt: 'Illustration: a shower wall opened to the studs, with the old valve and pipes exposed, a window rough opening and one new stud',
          },
          text: 'The old surround comes out to the studs. Framing around the window and below the sill is checked for soft wood, and anything damaged is cut out and replaced.',
        },
        {
          title: 'Pitch the floor',
          image: {
            src: '/images/projects/illustrations/oakridge-step-2-pitch-the-floor.webp',
            alt: 'Illustration: a mortar pre-slope in an open shower pan, sloping down to a centre drain with studs visible around it',
          },
          text: 'The shower floor is sloped to the drain before any waterproofing goes on, so water never sits under the tile.',
        },
        {
          title: 'Waterproof the opening',
          image: {
            src: '/images/projects/illustrations/oakridge-step-3-waterproof-the-opening.webp',
            alt: 'Illustration: orange and blue sheet membrane covering the shower walls and pan and folding into a window opening with a pitched sill',
          },
          text: 'Membrane covers the walls and pan and wraps into the window opening. The sill is pitched toward the shower so water runs off it.',
        },
        {
          title: 'Flood test',
          image: {
            src: '/images/projects/illustrations/oakridge-step-4-flood-test.webp',
            alt: 'Illustration: water standing in a membrane-lined shower pan over a plugged drain',
          },
          text: 'The pan holds water with the drain plugged before any tile is set. A leak shows here, not in the ceiling below a year later.',
        },
        {
          title: 'Set the large format',
          image: {
            src: '/images/projects/illustrations/oakridge-step-5-set-the-large-format.webp',
            alt: 'Illustration: large onyx-look porcelain panels on a flat shower wall with thin grout joints, a trowel-combed mortar bed and a level, beside a window',
          },
          text: 'Large porcelain panels need a flat wall and full mortar coverage. The layout is planned so cuts land at the corners and the window, not in the middle of a wall.',
        },
        {
          title: 'Floor, curb and grout',
          image: {
            src: '/images/projects/illustrations/oakridge-step-6-floor-curb-and-grout.webp',
            alt: 'Illustration: taupe hex mosaic on a pitched shower floor running to a square chrome grate, with a tiled curb in wall tile',
          },
          text: 'Hex mosaic goes down on the pitched floor, the curb is wrapped in the wall tile, and the joints are grouted and cleaned.',
        },
      ],
    },
    outcome: {
      heading: 'The outcome',
      paragraphs: [
        'A walk-in shower with onyx-look walls from the curb to the window head, a taupe hex floor that drains to a square chrome grate, and a tiled curb trimmed in the wall tile.',
        'The large panels keep grout lines to a minimum on the walls. The small hex on the floor gives grip underfoot and follows the slope without lippage.',
      ],
      gallery: [
        {
          src: `${P}/oakridge-onyx-shower-1.webp`,
          alt: 'Walk-in shower with onyx-look porcelain wall tile, a window, a hex mosaic floor and a tiled curb',
        },
        {
          src: `${P}/oakridge-onyx-shower-3.webp`,
          alt: 'Shower with onyx-look porcelain walls, a small window and a mosaic hex floor',
        },
        {
          src: `${P}/oakridge-onyx-shower-2.webp`,
          alt: 'Shower floor of taupe hex mosaic tile with a tiled curb and onyx-look wall tile above it',
        },
      ],
    },
    look: {
      heading: 'The look',
      text: 'Onyx-look large-format porcelain runs from the curb to the window head, with a taupe hex mosaic on the floor. The curb is trimmed in the same wall tile, and a square chrome grate sits at the drain.',
      palette: {
        src: '/images/projects/illustrations/oakridge-material-palette.webp',
        alt: 'Illustration: flat-lay of onyx-look porcelain, a taupe hex mosaic sheet, a square chrome grate and a curb trim sample on plaster',
      },
    },
    spec: [
      { label: 'Walls', value: 'Onyx-look large-format porcelain' },
      { label: 'Floor', value: 'Taupe hex mosaic' },
      { label: 'Entry', value: 'Tiled curb, trimmed in the wall tile' },
      { label: 'Drain', value: 'Square chrome grate' },
      { label: 'Feature', value: 'Window kept in the back wall' },
    ],
    services: ['custom-tile-showers', 'bathroom-remodeling'],
    guides: ['shower-waterproofing-explained', 'curbless-shower-guide'],
  },
  {
    slug: 'black-veined-bathroom',
    title: 'A black-veined bathroom with a pebble shower floor',
    metaTitle: 'Black-Veined Porcelain Bathroom Remodel',
    metaDescription:
      'A full bathroom in black-veined porcelain with a pebble mosaic shower floor, a sliding glass door and twin glass vessel sinks, by Smile Tile.',
    place: 'Lane County, Oregon',
    summary:
      'One dark porcelain carried across the floor and the shower walls, with a pebble mosaic shower floor and twin glass vessel sinks.',
    hero: {
      src: `${P}/black-marble-bath-2.webp`,
      alt: 'Vanity with two glass vessel sinks, a wood slat wainscot wall and a black veined porcelain floor',
      priority: true,
      orientation: 'portrait',
    },
    brief: {
      heading: 'The issue',
      paragraphs: [
        'Dark, heavily veined tile shows every flaw in the install. A lipped edge catches light, a crooked joint breaks the vein pattern, and a wrong cut at a doorway reads from across the room.',
        'The room called for one material running from the bathroom floor into the shower, a shower floor with more grip than a large tile can give, and a vanity wall that sets the dark stone off.',
      ],
    },
    process: {
      heading: 'The process',
      intro: 'A full bathroom remodel, run as one job from demolition to the last fixture.',
      steps: [
        {
          title: 'Demolition and framing',
          image: {
            src: '/images/projects/illustrations/black-veined-step-1-demolition-and-framing.webp',
            alt: 'Illustration: a bathroom framed back to bare studs and joists, the shower valve and drains in place, a straightedge across the subfloor',
          },
          text: 'The room is taken back to the subfloor and studs. Framing is squared and the floor is checked for flat, because large dark tile magnifies any dip.',
        },
        {
          title: 'Shower pan and membrane',
          image: {
            src: '/images/projects/illustrations/black-veined-step-2-shower-pan-and-membrane.webp',
            alt: 'Illustration: a grey membrane covering a shower pan pitched to a centre drain, turned up the walls with taped seams',
          },
          text: 'The shower floor is pitched to the drain and the walls and pan are waterproofed, then flood tested before tile.',
        },
        {
          title: 'Lay out the veining',
          image: {
            src: '/images/projects/illustrations/black-veined-step-3-lay-out-the-veining.webp',
            alt: 'Illustration: black-veined porcelain tiles dry-laid on a plaster surface, with the veins continuing across the joints',
          },
          text: 'Veined porcelain is dry-laid and the pieces are ordered so the pattern runs across the floor instead of repeating side by side.',
        },
        {
          title: 'Floor and shower walls',
          image: {
            src: '/images/projects/illustrations/black-veined-step-4-floor-and-shower-walls.webp',
            alt: 'Illustration: black-veined porcelain set flush on a bathroom floor and shower wall, with thin pale grout joints and leveling clips',
          },
          text: 'The same porcelain is set on the floor and the shower walls, with a leveling system to keep edges flush.',
        },
        {
          title: 'Pebble floor',
          image: {
            src: '/images/projects/illustrations/black-veined-step-5-pebble-floor.webp',
            alt: 'Illustration: a pebble mosaic floor in a pitched shower pan, with the drain at the centre',
          },
          text: 'Pebble mosaic goes down in the shower, where the many grout joints give grip and follow the slope to the drain.',
        },
        {
          title: 'Fixtures and glass',
          image: {
            src: '/images/projects/illustrations/black-veined-step-6-fixtures-and-glass.webp',
            alt: 'Illustration: a sliding glass shower door on a top track above a pebble floor, and a black vanity with two glass vessel sinks against a wood slat wainscot',
          },
          text: 'The sliding glass door, vanity, vessel sinks and fixtures go in last, after grout has cured.',
        },
      ],
    },
    outcome: {
      heading: 'The outcome',
      paragraphs: [
        'A bathroom in one dark, veined porcelain from the doorway to the shower, a pebble shower floor behind a frameless sliding door, and a black vanity with two glass vessel sinks set against a wood slat wainscot.',
        'The warm wood and clear glass keep the dark stone from closing the room in.',
      ],
      gallery: [
        {
          src: `${P}/black-marble-bath-3.webp`,
          alt: 'Shower with a frameless glass sliding door, black veined wall tile and a pebble mosaic floor',
        },
        {
          src: `${P}/black-marble-bath-1.webp`,
          alt: 'Bathroom with black veined porcelain floor, glass vessel sinks on a black vanity and a wood slat wainscot',
        },
        {
          src: `${P}/black-marble-bath-2.webp`,
          alt: 'Vanity with two glass vessel sinks, a wood slat wainscot wall and a black veined porcelain floor',
        },
      ],
    },
    look: {
      heading: 'The look',
      text: 'Black-veined porcelain covers the floor and the shower walls, with a pebble mosaic in the shower floor. The wood slat wainscot, the black vanity with twin glass vessel sinks and the frameless sliding glass door finish the room.',
      palette: {
        src: '/images/projects/illustrations/black-veined-material-palette.webp',
        alt: 'Illustration: flat-lay of black-veined porcelain, a pebble mosaic sheet, a glass panel edge, a wood slat and a black vanity front on plaster',
      },
    },
    spec: [
      { label: 'Floor and shower walls', value: 'Black-veined porcelain' },
      { label: 'Shower floor', value: 'Pebble mosaic' },
      { label: 'Shower door', value: 'Frameless sliding glass' },
      { label: 'Vanity', value: 'Black, twin glass vessel sinks' },
      { label: 'Wall finish', value: 'Wood slat wainscot' },
    ],
    services: ['bathroom-remodeling', 'custom-tile-showers'],
    guides: ['bathroom-remodel-cost-lane-county', 'how-long-does-a-bathroom-remodel-take'],
  },
]

export const CASE_STUDY_SLUGS: string[] = CASE_STUDIES.map((c) => c.slug)

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((c) => c.slug === slug)
}
