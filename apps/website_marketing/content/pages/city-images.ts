import type { SiteImage } from '@/components/site/AssetPlaceholder'

/**
 * Real images for the location pages and the service-area hub, keyed by slug, then by slot.
 * - City pages: the key is the city slug (lib/site.ts CITIES). Slots: `work-{n}` (the n-th
 *   commonWork item of content/cities/{slug}.ts, counting from 1), `hero` and `prefooter`.
 * - Service areas hub: the key is `locations`. Slots: `card-{slug}` and `prefooter`.
 * A slot with no entry renders its labelled placeholder until the image is graded and stored.
 *
 * Work cards are picked by topic (WORK_PICKS): each image shows the job named in its commonWork
 * title, and the four picks on one page are always different.
 */

const CITY_SLUGS = [
  'coburg-or',
  'cottage-grove-or',
  'creswell-or',
  'eugene-or',
  'junction-city-or',
  'lowell-or',
  'springfield-or',
  'veneta-or',
] as const

type CitySlug = (typeof CITY_SLUGS)[number]

/** Work-card images, named by what they show. Every one is a bathroom detail or a bathroom build stage. */
const WORK = {
  hexFloor: { src: '/images/site/services/detail-01-1200.webp', alt: 'Bathroom with a grey hex tile floor, a wood vanity and a window' },
  zellige: { src: '/images/site/services/detail-03-1200.webp', alt: 'Sage-green handmade zellige tile with uneven edges and pale grout' },
  niche: { src: '/images/guides/niche-accent-band-1200.webp', alt: 'Recessed shower niche in a band of accent tile between marble-look walls' },
  fernGlass: { src: '/images/site/services/detail-05-1200.webp', alt: 'Back-lit stained glass fern panel in amber and green' },
  riverGlass: { src: '/images/site/services/detail-06-1200.webp', alt: 'Back-lit stained glass panel with blue and grey ribbons of glass' },
  curbless: { src: '/images/site/services/detail-07-1200.webp', alt: 'Brushed brass linear drain set into a curbless porcelain shower floor' },
  valve: { src: '/images/site/services/detail-08-1200.webp', alt: 'Matte black shower valve trim on a porcelain wall' },
  bench: { src: '/images/site/services/detail-10-1200.webp', alt: 'Tiled shower bench edge with a bullnose porcelain edge beside a glass screen' },
  pocketNiche: { src: '/images/site/services/shower-skylight-1200.webp', alt: 'Tile shower under a skylight with a tall recessed niche' },
  curb: { src: '/images/site/services/detail-12-1200.webp', alt: 'Tiled shower curb with a mitred porcelain edge in soft light' },
  framing: { src: '/images/site/process/framing-1200.webp', alt: 'Bathroom framing with fir studs and a window, and a drain set in the floor' },
  rot: { src: '/images/site/process/rot-repair-1200.webp', alt: 'Bathroom subfloor opened around a drain pipe, with a moisture meter on the floor' },
  preSlope: { src: '/images/site/process/pre-slope-1200.webp', alt: 'Grey mortar bed sloping to a square drain in a shower floor, with a level on the edge' },
  membrane: { src: '/images/site/process/membrane-1200.webp', alt: 'Sheet waterproofing membrane sealed at an inside corner of a shower' },
  flood: { src: '/images/site/process/flood-test-1200.webp', alt: 'White shower pan with a drain plug and blue tape, ready for a flood test' },
} satisfies Record<string, SiteImage>

type WorkKey = keyof typeof WORK

/**
 * The four work-card images per city, in commonWork order. Each pick matches its item's title:
 * shower rebuilds get a pan or membrane, water-damaged wood gets framing or rot repair, niches and
 * glass get a niche or glass panel, curbless entries get the linear drain.
 */
const WORK_PICKS: Record<CitySlug, [WorkKey, WorkKey, WorkKey, WorkKey]> = {
  'coburg-or': ['preSlope', 'curbless', 'rot', 'fernGlass'],
  'cottage-grove-or': ['flood', 'framing', 'valve', 'bench'],
  'creswell-or': ['preSlope', 'rot', 'pocketNiche', 'curbless'],
  'eugene-or': ['preSlope', 'hexFloor', 'zellige', 'riverGlass'],
  'junction-city-or': ['flood', 'rot', 'pocketNiche', 'fernGlass'],
  'lowell-or': ['preSlope', 'curbless', 'bench', 'riverGlass'],
  'springfield-or': ['hexFloor', 'rot', 'curbless', 'valve'],
  'veneta-or': ['valve', 'niche', 'curbless', 'riverGlass'],
}

/** Hero image per city: one generated 16:9 bathroom photo each, rendered as the page's first module. */
const CITY_HEROES: Record<CitySlug, SiteImage> = {
  'coburg-or': { src: '/images/site/cities/hero-04.webp', alt: 'Bathroom with a floating wood vanity, a round mirror and a glass-screened tile shower', priority: true },
  'cottage-grove-or': { src: '/images/site/cities/hero-cottage-grove-or.webp', alt: 'Tub-shower with a glass door beside a window over green pasture and conifers', priority: true },
  'creswell-or': { src: '/images/site/cities/hero-creswell-or.webp', alt: 'Curbless porcelain-tile shower with a linear drain in a bright bathroom with a window', priority: true },
  'eugene-or': { src: '/images/site/cities/hero-06.webp', alt: 'Tile shower with a half-height tiled wall and a glass screen beside a wood-framed window', priority: true },
  'junction-city-or': { src: '/images/site/cities/hero-junction-city-or.webp', alt: 'Walk-in tile shower with a linear drain beside a window over valley farmland', priority: true },
  'lowell-or': { src: '/images/site/services/pair-06-wide.webp', alt: 'Large-format tile shower with a half-height wall, a glass screen and two windows', priority: true },
  'springfield-or': { src: '/images/site/cities/hero-springfield-or.webp', alt: 'Warm stone-look tile shower with a small back-lit stained-glass panel beside a window', priority: true },
  'veneta-or': { src: '/images/site/cities/hero-veneta-or.webp', alt: 'Glass-walled shower beside a wood vanity and a window over trees and hills', priority: true },
}

const PREFOOTERS: readonly SiteImage[] = [
  { src: '/images/projects/white-oak-shower-glass-door-double.webp', alt: 'Walk-in shower with a glass door, two brass shower heads and white handmade wall tile' },
  { src: '/images/site/prefooter/w2.webp', alt: 'Wide view of a bathroom with a glass shower enclosure, a stone bench and a window with greenery outside' },
]

const cityEntries = CITY_SLUGS.map((slug, cityIndex): [string, Partial<Record<string, SiteImage>>] => {
  const slots: Partial<Record<string, SiteImage>> = {
    hero: CITY_HEROES[slug],
    prefooter: PREFOOTERS[cityIndex % PREFOOTERS.length],
  }
  WORK_PICKS[slug].forEach((key, index) => {
    slots[`work-${index + 1}`] = WORK[key]
  })
  return [slug, slots]
})

/** Hub cards: each town's own hero photo, so no two cards show the same bathroom. */
const hubSlots: Partial<Record<string, SiteImage>> = {
  hero: { src: '/images/site/cities/hero-02.webp', alt: 'Square white tile shower with a wood-framed window onto conifers' },
  prefooter: { src: '/images/projects/white-oak-shower-glass-door-double.webp', alt: 'Walk-in shower with a glass door, two brass shower heads and white handmade wall tile' },
}
CITY_SLUGS.forEach((slug) => {
  hubSlots[`card-${slug}`] = CITY_HEROES[slug]
})

export const cityImages: Partial<Record<string, Partial<Record<string, SiteImage>>>> = {
  ...Object.fromEntries(cityEntries),
  locations: hubSlots,
}
