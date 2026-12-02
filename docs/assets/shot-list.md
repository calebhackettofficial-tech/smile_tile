# Smile Tile website: shot list

Source: every `AssetPlaceholder` call site in `apps/website_marketing/components/site/` and every
content label that feeds one (`content/home`, `content/pages`, `content/articles`). Widths are estimates
at a 1440 px viewport: container max 1440 px, gutter 8 px (`--margin-sm`), `MediaGroup` equal 2-up
= 716 px, 3-up = 474 px, 66/33 split = 950 / 474 px, `Carousel` slide 50% = 720 px. Aspect is the CSS
`aspect-ratio` when the module sets one (FactoryAsset 1.83, Prefooter 2528:1228 or 1440:700, Hero by
prop), otherwise the label.

"Still" means the reference used a video here; the slot becomes a graded still (no video anywhere).

Subject rule for every slot: tile and bathroom work only (tile, grout, membrane, thinset, niche,
bench, curb, drain, glass, hands and tools allowed). No people in frame unless only hands or tools
show. Never stage a "real job". A generated image never poses as a specific Smile Tile job. Real job
photos from `brand/` (the Oakridge and Stan bathroom remodel folders, and others when supplied) are used
first and labelled as real work. Do not publish customer names from those folders.

Pool numbers below are the unique images to make or source. Reused slots take the pool image and a crop,
not a new photo.

## Home `/`

| Module | Slot label | Aspect | Max width at 1440 | Reference | Suggested subject | Unique |
|---|---|---|---|---|---|---|
| Hero (`content/home/hero.ts`) | Hero: finished tile shower with glass mosaic niche | 16:9 | 1440 px (full bleed) | none | Finished shower, glass mosaic niche lit from the side | 1 |
| Hero corner card | Glass mosaic detail | 1:1 | about 360 px (est.) | none | Close glass mosaic tile, grout joints visible | 1 |
| Carousel (`content/home/carousel.ts`) | 4 slides | 4:5 | about 720 px wide | none | Tiled shower niche with mosaic back; built-in tile bench; curbless entry; glow-in-the-dark grout at dusk | 4 |
| Materials accordion (`content/home/materials.ts`) | 8 items | 1:1 | 360 px cap | none | Framing with blocking; subfloor rot repair; mortar pre-slope at drain; membrane in shower; flood test; thinset trowel lines; tile layout on wall; grout joint close-up | 8 |
| Media group, 2 cards (`content/home/media.ts`) | Factory photo 1:1 (x2) | 1:1 | 716 px each | none | Reuse two carousel crops. The word "factory" is a leftover label | 0 new |
| Stats (`content/home/stats.ts`) | Tile setter tools on site | 1:1 | about 430 px (est.) | none | Tile tools on a bench, no hands | 1 |
| News cards (`content/home/news.ts`) | Article covers (4) | 1:1 | about 480 px (est.) | none | Reuse article cover crops (see Blog and articles) | 0 new |

Home subtotal: 15 new.

## About `/about` (`content/pages/about.ts`)

| Module | Slot label | Aspect | Max width | Reference | Suggested subject | Unique |
|---|---|---|---|---|---|---|
| Media group card 1 | Team photo 1:1 | 1:1 | 716 px | people | Owner decision. Default: tools and hands only (trowel, level, tile samples on a bench), no faces | 1 |
| Media group card 2 | Office photo 2:3 | 2:3 | 716 px wide, 1074 px tall | none | Tile sample board or workshop bench | 1 |
| Media (`Team video 16:9`) | Team video 16:9, becomes a still | 16:9 | 1440 px | VIDEO | Shop bench with tile in progress, no people | 1 (still) |
| Prefooter (`Prefooter photo 2528:1228`) | wide | 2528:1228 | 1440 px | none | Pool W1 (see Shared pools) | 0 new |

About subtotal: 2 new, plus 1 team decision.

## Services hub `/services` (`content/pages/services.ts`)

| Module | Slot label | Aspect | Max width | Reference | Suggested subject | Unique |
|---|---|---|---|---|---|---|
| Hero | Services hero image 1.745:1 | 1.745:1 | 1440 px | none | Full bathroom in tile, wide view | 1 |
| Media group 2-up | Services photo one 1:1, Services photo two 1:1 | 1:1 | 716 px each | none | Mosaic and glass tile detail; backsplash run | 2 |
| Process (5 steps) | Process step 1-5 visual 1:1 | 1:1 | about 360 px (est.) | none | Demolition and framing; membrane; mortar and pre-slope; setting tile; grout and seal. Pool P5, reused by city accordions | 5 |
| Prefooter | Prefooter photo 1440:700 | 1440:700 | 1440 px | none | Pool W2 | 0 new |

Services hub subtotal: 8 new (including P5).

## Blog and articles `/blog`, `/blog/[slug]` (`content/pages/blog.ts`, `content/articles/*.ts`)

| Module | Slot label | Aspect | Max width | Reference | Suggested subject | Unique |
|---|---|---|---|---|---|---|
| Blog index card (`blog.ts`) | Article cover 16:9 | 16:9 | about 470 px (est.) | none | Reuse the cover of the first article | 0 new |
| Article header cover (10 articles) | Article cover 16:9 | 16:9 | up to 1440 px (est.; check the `ArticleHeader` cap) | none | One cover per article, see list below | 10 |
| Article body image (10 articles) | one per article, see list below | 16:9 | up to 716 px (est.) | none | Specific tile subject per article | 10 |

Per article (cover: generic bathroom tile; body image subject):
- bathroom-remodel-cost-lane-county: "Tiled shower in a Lane County home, wet tile and glass door".
- bathroom-remodel-permit-oregon: "Permit card and tape measure on a tiled floor" (objects only).
- curbless-shower-guide: "Shower floor at bathroom level, linear drain at the entry".
- epoxy-vs-cement-grout: "Tile shower with pale grout, close-up of joints".
- glass-mosaic-tile-showers: "Glass mosaic shower wall lit from behind, layout detail".
- how-long-does-a-bathroom-remodel-take: "Bathroom mid-remodel with exposed studs and new tile boxes stacked".
- shower-bench-ideas: "Built-in shower bench with mosaic tile in a sunlit Oregon bathroom".
- shower-niche-guide: "Tiled shower niche with a small mosaic accent".
- shower-waterproofing-explained: "Tile shower floor with membrane being brushed on, morning light".
- tub-to-shower-conversion-cost: "Former bathtub space opened into a tiled shower with glass door".

Articles subtotal: 20 new (10 covers, 10 body images). Covers must differ from each other.

## Locations hub `/locations` (`content/pages/locations.ts`)

| Module | Slot label | Aspect | Max width | Reference | Suggested subject | Unique |
|---|---|---|---|---|---|---|
| FactoryAsset card 1 | Site one photo 1.83:1 | 1.83:1 (CSS) | 1440 x 787 px | none | Real job photo preferred | 1 |
| FactoryAsset card 2 | Site two photo 16:9 (label) | 1.83:1 (CSS; the label says 16:9, fix it) | 1440 x 787 px | none | Second real job or a shower wall | 1 |
| Map tiles (2) | Site one map, Site two map | square | about 360 px (est.) | none | Not a photo: one graded stylised Lane County map crop, reused by both tiles | 1 map graphic |
| Stats tile | (text only) | n/a | n/a | n/a | none | 0 |

Hub subtotal: 2 photos plus 1 map graphic.

## City pages `/locations/[city]` (12 cities, 2 templates)

`lib/site.ts` lists 12 Lane County cities. The placeholder content alternates two templates in
`locationDetails` (even index = template A, odd = template B), so 6 cities use each.

Template A (Coburg, Creswell, Eugene, Junction City, Oakridge, Veneta)
- Media hero, 16:9, label "Site one video 16:9" (VIDEO, becomes a still), 1440 x 810 px. Pool C1.
- Accordion, 5 steps, 1:1, labels "Step one-five video 1:1" (VIDEO, become stills). Reuses pool P5. 0 new.
- FactoryAsset cross-link card reuses the hub photos. Map tile reuses the map graphic.

Template B (Cottage Grove, Dunes City, Florence, Lowell, Springfield, Westfir)
- Media hero, 16:9, label "Site two video 16:9" (VIDEO, becomes a still), 1440 x 810 px. Pool C1.
- FactoryAsset cross-link card and map tile reuse the hub images. 0 new.
- Prefooter, 2528:1228, 1440 x 700 px. Pool W1.

City subtotal: pool C1 = 6 hero images, each reused by two cities. Until the owner names real jobs per
city, do not claim a job happened in a given city.

## Service pages `/services/[service]` (5 services, 2 templates)

`lib/site.ts` lists 5 services. The placeholder content alternates two templates (even index =
serviceOne: custom-tile-showers, mosaic-and-glass-tile-art, kitchen-remodeling; odd = serviceTwo:
bathroom-remodeling, backsplash-installation).

Template serviceOne (3 pages)
- Hero, 1.44:1, label "Service one hero video 1.44:1" (VIDEO, becomes a still), 1440 x 1000 px. One master per service, cropped from 16:9. 3 unique.
- Intro group, right-leading 66/33: 2:3 (474 px wide) and 4:3 (950 px wide). Pool S2: 6 pairs, 12 images, reused across services.
- Form factor 2-up (716 px): "Commercial option product 1:1" and "Residential option product 1558:1800". Pool F: 2 images.
- Detail group, 4 cards 1:1 (716 px in 2-up, about 360 px in 4-up). Pool S1: 12 images. Each overlay reuses its card photo, so overlays add 0.
- Materials accordion, 7 items 1:1 (360 px cap): stone, glass, clay, grout, membrane, steel, brass. Pool M7: 7 images. The placeholder copy describes regional material supply and must be rewritten for tile, grout, membrane, thinset, glass and stone.
- FactoryAsset cross-link reuses hub photos. Prefooter 2528:1228 uses pool W1.

Template serviceTwo (2 pages)
- Hero 1.6:1, label "Service two hero image 1.6:1", 1440 x 900 px. One per service. 2 unique.
- Detail group, 3 cards 1:1 (474 px each): pool S1, 0 new. Overlays reuse S1.
- Image group, right-leading 66/33: pool S2, 0 new.
- Prefooter 1440:700: pool W2.

Service subtotal: 5 heroes, pool S1 12, pool S2 12, pool F 2, pool M7 7 = 38 new.

## Shared pools

- W1, wide prefooter 2528:1228 (About, city template B, serviceOne): 1 image, cropped. Counted once here.
- W2, wide prefooter 1440:700 (Services hub, serviceTwo): 1 image. Counted once here.
- P5, process (services hub, city template A accordion): 5 images, counted in the services hub.
- C1, city hero (12 cities): 6 images, each reused by two cities.
- Map graphic: 1, not a photo.

## Totals

| Group | New unique images |
|---|---|
| Home | 15 |
| About | 2 (plus 1 team decision) |
| Pools W1 and W2 (wide prefooters) | 2 |
| Services hub, including P5 | 8 |
| Blog and articles | 20 |
| Locations hub | 2 |
| City heroes, pool C1 | 6 |
| Service pages: heroes 5, S1 12, S2 12, F 2, M7 7 | 38 |
| **Total photos** | **93** |
| Map graphic (non-photo) | 1 |

Video slots that become stills: Site one video and Site two video (city heroes, C1), Step one-five video
(P5), Team video (About), Service one hero video (serviceOne heroes).

Before generating: real job photos from `brand/` replace the first slots of the city heroes and the hub
cards. Every image, real or generated, goes through `scripts/assets/grade.mjs`.

## Label fixes found while listing

- `content/home/media.ts` and `content/pages/locations.ts`: the labels say "Factory photo" and
  "Site one/two". The site has no factories, so rename them.
- `content/pages/locations.ts`: "Site two photo 16:9" but FactoryAsset sets 1.83:1 in CSS. Fix the label.
- `content/pages/service-detail.ts`: the option labels ("Commercial", "Residential") and the materials
  (stone, clay, brass, steel) are placeholder content for a different company. Replace before shooting.
- `components/site/Footer.tsx`: "Smile Tile logo" is a real asset (`brand/logo`, site copy in `public/brand`),
  not a photo. Do not generate it.
