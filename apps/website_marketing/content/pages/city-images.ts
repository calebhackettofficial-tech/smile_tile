import type { SiteImage } from '@/components/site/AssetPlaceholder'

/**
 * Real images for the location pages and the service-area hub, keyed by slug, then by slot.
 * - City pages: the key is the city slug (lib/site.ts CITIES). Slots: `work-{n}` (the n-th
 *   commonWork item of content/cities/{slug}.ts, counting from 1) and `prefooter`.
 * - Service areas hub: the key is `locations`. Slots: `card-{slug}` and `prefooter`.
 * A slot with no entry renders its labelled placeholder until the image is graded and stored.
 *
 * Pools are reused across cities by design. Neighbouring work cards on one city page always differ.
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

/** 1200px card images used for the commonWork cards (16 distinct, 1:1). */
const WORK_POOL: readonly SiteImage[] = [
  { src: '/images/site/services/detail-01-1200.webp', alt: 'Matte grey hex mosaic floor tile with fine grout lines' },
  { src: '/images/site/services/detail-02-1200.webp', alt: 'White and grey penny round mosaic floor around a brass drain cover' },
  { src: '/images/site/services/detail-03-1200.webp', alt: 'Zellige tile in sage glaze with uneven handmade edges and pale grout' },
  { src: '/images/site/services/detail-04-1200.webp', alt: 'Honed limestone niche ledge with a glass mosaic back, close' },
  { src: '/images/site/services/detail-05-1200.webp', alt: 'Back-lit stained glass fern panel in amber and green with light through the glass' },
  { src: '/images/site/services/detail-06-1200.webp', alt: 'Back-lit stained glass river panel with blue and grey ribbons of glass' },
  { src: '/images/site/services/detail-07-1200.webp', alt: 'Linear drain with a brushed brass grate in a curbless porcelain floor' },
  { src: '/images/site/services/detail-08-1200.webp', alt: 'Matte black shower valve trim on a porcelain wall' },
  { src: '/images/site/services/detail-09-1200.webp', alt: 'Dark porcelain tile with pale grout joints in calm side light' },
  { src: '/images/site/services/detail-10-1200.webp', alt: 'Tiled shower bench edge with a bullnose porcelain tile' },
  { src: '/images/site/services/detail-11-1200.webp', alt: 'Tiled pocket shelf in a shower wall with a small mosaic border' },
  { src: '/images/site/services/detail-12-1200.webp', alt: 'Tiled shower curb with a mitred porcelain edge in soft light' },
  { src: '/images/site/process/framing-1200.webp', alt: 'Bathroom wall framing with fir studs, grab-bar blocking and a shower valve rough-in, square and plumb' },
  { src: '/images/site/process/rot-repair-1200.webp', alt: 'Bathroom subfloor opened where an old shower came out, a new fir joist beside the drain, a moisture meter on the floor' },
  { src: '/images/site/process/pre-slope-1200.webp', alt: 'Grey mortar bed sloping to a square drain in a shower floor, with a level on the edge' },
  { src: '/images/site/process/membrane-1200.webp', alt: 'Sheet waterproofing membrane seamed and sealed at an inside corner of a shower' },
  { src: '/images/site/process/flood-test-1200.webp', alt: 'Shallow water standing on a shower pan over a drain plug, with a water line marked on the wall' },
  { src: '/images/site/process/tile-layout-1200.webp', alt: 'Dry-laid porcelain tiles held with spacers under a chalk line on a wall' },
]

/** Hub card images: the five city hero photos, cycled so neighbouring cards differ. */
const HUB_POOL: readonly SiteImage[] = [
  { src: '/images/site/cities/hero-02-1200.webp', alt: 'Tile shower with a recessed niche and a window in a Lane County style home' },
  { src: '/images/site/cities/hero-03-1200.webp', alt: 'Bathroom with a freestanding tub and tile floor beside a window' },
  { src: '/images/site/cities/hero-04-1200.webp', alt: 'Tile shower with a glass mosaic niche and a stone ledge' },
  { src: '/images/site/cities/hero-05-1200.webp', alt: 'Bathroom with tile walls and a view of conifer trees through the window' },
  { src: '/images/site/cities/hero-06-1200.webp', alt: 'Curbless shower with a porcelain floor and a glass screen' },
]

const PREFOOTER: SiteImage = {
  src: '/images/site/prefooter/w2.webp',
  alt: 'Wide view of a shower with a back-lit stained glass panel in the niche',
}

/** Hero image per city: one generated 16:9 photo each, rendered as the page's first module. */
const CITY_HEROES: Partial<Record<(typeof CITY_SLUGS)[number], SiteImage>> = {
  'coburg-or': { src: '/images/site/cities/hero-coburg-or.webp', alt: 'Tiled walk-in shower with white hex tile, a black and white border and a glass mosaic niche beside a tall painted window', priority: true },
  'cottage-grove-or': { src: '/images/site/cities/hero-cottage-grove-or.webp', alt: 'Tiled tub-shower with a glass door beside a window over green pasture and conifers', priority: true },
  'creswell-or': { src: '/images/site/cities/hero-creswell-or.webp', alt: 'Curbless porcelain-tile shower with a linear drain in a bright bathroom with a window', priority: true },
  'dunes-city-or': { src: '/images/site/cities/hero-dunes-city-or.webp', alt: 'Walk-in shower with sea-glass green tile and a glass screen, with a window onto shore pine and grey sea light', priority: true },
  'eugene-or': { src: '/images/site/cities/hero-eugene-or.webp', alt: 'Bathroom with sage and white checkered tile, a glass mosaic niche and a window over wooded hills', priority: true },
  'florence-or': { src: '/images/site/cities/hero-florence-or.webp', alt: 'Curbless grey porcelain shower with a wood bench and a window over shore pine and the ocean', priority: true },
  'junction-city-or': { src: '/images/site/cities/hero-junction-city-or.webp', alt: 'Walk-in shower with a tiled pony wall and glass screen, beside a window onto valley farmland and an oak tree', priority: true },
  'lowell-or': { src: '/images/site/cities/hero-lowell-or.webp', alt: 'Tub-shower with a mosaic accent strip beside a window over a still lake and conifers', priority: true },
  'oakridge-or': { src: '/images/site/cities/hero-oakridge-or.webp', alt: 'Corner shower with a green glass mosaic band and a wood ceiling, with a window onto Douglas fir forest', priority: true },
  'springfield-or': { src: '/images/site/cities/hero-springfield-or.webp', alt: 'Tiled shower with a low curb and a back-lit amber glass niche beside a window with a tree outside', priority: true },
  'veneta-or': { src: '/images/site/cities/hero-veneta-or.webp', alt: 'Walk-in tiled shower with a linear drain and a window over valley farmland and distant hills', priority: true },
  'westfir-or': { src: '/images/site/cities/hero-westfir-or.webp', alt: 'Tiled shower with a wood-look porcelain wall and a window over a misty forested ridge', priority: true },
}

const cityEntries = CITY_SLUGS.map((slug, cityIndex): [string, Partial<Record<string, SiteImage>>] => {
  const slots: Partial<Record<string, SiteImage>> = { prefooter: PREFOOTER }
  const hero = CITY_HEROES[slug]
  if (hero) slots['hero'] = hero
  for (let n = 1; n <= 4; n += 1) {
    const pick = WORK_POOL[(cityIndex * 4 + (n - 1)) % WORK_POOL.length]
    if (pick) slots[`work-${n}`] = pick
  }
  return [slug, slots]
})

const hubSlots: Partial<Record<string, SiteImage>> = {
  prefooter: { src: '/images/site/prefooter/w1.webp', alt: 'Wide view of a tiled shower with a glass mosaic wall under overcast light' },
}
CITY_SLUGS.forEach((slug, index) => {
  const pick = HUB_POOL[index % HUB_POOL.length]
  if (pick) hubSlots[`card-${slug}`] = pick
})

export const cityImages: Partial<Record<string, Partial<Record<string, SiteImage>>>> = {
  ...Object.fromEntries(cityEntries),
  locations: hubSlots,
}
