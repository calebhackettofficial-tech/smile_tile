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
  'dunes-city-or',
  'eugene-or',
  'florence-or',
  'junction-city-or',
  'lowell-or',
  'oakridge-or',
  'springfield-or',
  'veneta-or',
  'westfir-or',
] as const

type CitySlug = (typeof CITY_SLUGS)[number]

/** Work-card images, named by what they show. Every one is a bathroom detail or a bathroom build stage. */
const WORK = {
  hexFloor: { src: '/images/site/services/detail-01-1200.webp', alt: 'Bathroom with a grey hex tile floor, a wood vanity and a window' },
  pennyMosaic: { src: '/images/site/services/detail-02-1200.webp', alt: 'White and grey penny round mosaic floor around a brass drain cover' },
  zellige: { src: '/images/site/services/detail-03-1200.webp', alt: 'Sage-green handmade zellige tile with uneven edges and pale grout' },
  niche: { src: '/images/site/services/detail-04-1200.webp', alt: 'Recessed shower niche with a glass mosaic back and a stone ledge' },
  fernGlass: { src: '/images/site/services/detail-05-1200.webp', alt: 'Back-lit stained glass fern panel in amber and green' },
  riverGlass: { src: '/images/site/services/detail-06-1200.webp', alt: 'Back-lit stained glass panel with blue and grey ribbons of glass' },
  curbless: { src: '/images/site/services/detail-07-1200.webp', alt: 'Brushed brass linear drain set into a curbless porcelain shower floor' },
  valve: { src: '/images/site/services/detail-08-1200.webp', alt: 'Matte black shower valve trim on a porcelain wall' },
  bench: { src: '/images/site/services/detail-10-1200.webp', alt: 'Tiled shower bench edge with a bullnose porcelain edge beside a glass screen' },
  pocketNiche: { src: '/images/site/services/detail-11-1200.webp', alt: 'Tiled pocket niche in a shower wall with a small mosaic border' },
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
  'coburg-or': ['preSlope', 'curbless', 'rot', 'niche'],
  'cottage-grove-or': ['flood', 'framing', 'valve', 'bench'],
  'creswell-or': ['preSlope', 'rot', 'pocketNiche', 'curbless'],
  'dunes-city-or': ['valve', 'curb', 'framing', 'fernGlass'],
  'eugene-or': ['preSlope', 'pennyMosaic', 'zellige', 'riverGlass'],
  'florence-or': ['membrane', 'framing', 'valve', 'hexFloor'],
  'junction-city-or': ['flood', 'rot', 'pocketNiche', 'pennyMosaic'],
  'lowell-or': ['preSlope', 'curbless', 'bench', 'niche'],
  'oakridge-or': ['membrane', 'curb', 'rot', 'hexFloor'],
  'springfield-or': ['hexFloor', 'rot', 'curbless', 'valve'],
  'veneta-or': ['valve', 'niche', 'curbless', 'riverGlass'],
  'westfir-or': ['preSlope', 'rot', 'curb', 'pennyMosaic'],
}

/** Hero image per city: one generated 16:9 bathroom photo each, rendered as the page's first module. */
const CITY_HEROES: Record<CitySlug, SiteImage> = {
  'coburg-or': { src: '/images/site/cities/hero-coburg-or.webp', alt: 'Tiled shower with a checkered border, a glass mosaic niche and a tall window', priority: true },
  'cottage-grove-or': { src: '/images/site/cities/hero-cottage-grove-or.webp', alt: 'Tub-shower with a glass door beside a window over green pasture and conifers', priority: true },
  'creswell-or': { src: '/images/site/cities/hero-creswell-or.webp', alt: 'Curbless porcelain-tile shower with a linear drain in a bright bathroom with a window', priority: true },
  'dunes-city-or': { src: '/images/site/cities/hero-dunes-city-or.webp', alt: 'Tub-shower with green and white subway tile and a glass screen, beside a window onto conifers and water', priority: true },
  'eugene-or': { src: '/images/site/cities/hero-eugene-or.webp', alt: 'Bathroom with sage and white checkered tile, a glass mosaic niche and a window over wooded hills', priority: true },
  'florence-or': { src: '/images/site/cities/hero-florence-or.webp', alt: 'Tiled shower with a lit amber glass niche and a built-in ledge, beside a window over treetops', priority: true },
  'junction-city-or': { src: '/images/site/cities/hero-junction-city-or.webp', alt: 'Walk-in tile shower with a linear drain beside a window over valley farmland', priority: true },
  'lowell-or': { src: '/images/site/cities/hero-lowell-or.webp', alt: 'Tiled shower with a glass screen and a wood-look panel wall, beside a window over conifers and mist', priority: true },
  'oakridge-or': { src: '/images/site/cities/hero-oakridge-or.webp', alt: 'Corner shower with a green glass mosaic band and a wood ceiling, with a window onto fir forest', priority: true },
  'springfield-or': { src: '/images/site/cities/hero-springfield-or.webp', alt: 'Built-in tub with a tiled surround and a pebble-pattern floor, beside a tall window', priority: true },
  'veneta-or': { src: '/images/site/cities/hero-veneta-or.webp', alt: 'Glass-walled shower beside a wood vanity and a window over trees and hills', priority: true },
  'westfir-or': { src: '/images/site/cities/hero-westfir-or.webp', alt: 'Bathroom with a copper-toned glass mosaic wall, a recessed niche and a tub beside a window', priority: true },
}

const PREFOOTERS: readonly SiteImage[] = [
  { src: '/images/site/prefooter/w1.webp', alt: 'Wide view of a tiled shower with a glass mosaic wall under overcast light' },
  { src: '/images/site/prefooter/w2.webp', alt: 'Wide view of a shower with a back-lit stained glass panel in the niche' },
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
  hero: { src: '/images/site/cities/hero-02.webp', alt: 'Bathroom with a tiled built-in tub and a white pebble mosaic floor beside a tall window' },
  prefooter: { src: '/images/site/prefooter/w1.webp', alt: 'Wide view of a tiled shower with a glass mosaic wall under overcast light' },
}
CITY_SLUGS.forEach((slug) => {
  hubSlots[`card-${slug}`] = CITY_HEROES[slug]
})

export const cityImages: Partial<Record<string, Partial<Record<string, SiteImage>>>> = {
  ...Object.fromEntries(cityEntries),
  locations: hubSlots,
}
