import type { SiteImage } from '@/components/site/AssetPlaceholder'
import { artPhotos, doveHero } from '@/content/stained-glass/stained-glass'

/**
 * Real images for the services hub and the service pages, keyed by slug, then by slot.
 * - Service pages: the key is the service slug (lib/site.ts SERVICES). Slots: `hero`, `feature-{n}`,
 *   `step-{n}`, `material-{n}`, `prefooter`. `n` counts from 1 in the order the copy lists the items
 *   (content/services/{slug}.ts).
 * - Services hub: the key is `services`. Slots: `card-{slug}`, `prefooter`.
 * A slot with no entry renders its labelled placeholder until the image is graded and stored.
 */

/** Full-size file (2400px) for full-bleed hero and prefooter slots. `path` has no extension. */
const full = (path: string, alt: string): SiteImage => ({ src: `/images/site/${path}.webp`, alt })
/** 1200px file for card slots (features, steps, materials, hub cards). `path` has no extension. */
const card = (path: string, alt: string): SiteImage => ({ src: `/images/site/${path}-1200.webp`, alt })

/** Real job photo at card size. Stained glass is only ever shown with real photos (Caleb, 2026-12-29). */
const job = (path: string, alt: string): SiteImage => ({ src: `/images/${path}-1200.webp`, alt })

export const serviceImages: Partial<Record<string, Partial<Record<string, SiteImage>>>> = {
  'custom-tile-showers': {
    hero: { src: '/images/projects/white-oak-shower-double-brass-heads.webp', alt: 'Walk-in shower with two brass rain heads, white handmade wall tile, a recessed niche and a basketweave marble floor', position: '47% 25%' },
    'feature-1': card('process/framing', 'Bathroom wall framing with fir studs, grab-bar blocking and a shower valve rough-in, square and plumb'),
    'feature-2': card('process/rot-repair', 'Bathroom subfloor opened where an old shower came out, a new fir joist beside the drain, a moisture meter on the floor'),
    'feature-3': card('services/detail-07', 'Linear drain with a brushed brass grate in a curbless porcelain floor'),
    'feature-4': card('services/detail-12', 'Tiled shower curb with a mitered porcelain edge in soft light'),
    'feature-5': card('articles/shower-niche-guide', 'Recessed shower niche with a shelf in large-format grey tile'),
    'feature-6': card('services/detail-08', 'Matte black shower valve trim on a porcelain wall'),
    'feature-7': { src: '/images/projects/white-oak-shower-glass-door-double-1200.webp', alt: 'A sliding glass shower door with black hardware on a walk-in shower with white handmade tile and a basketweave marble floor', position: '50% 50%' },
    'step-1': card('services/bathroom-measure', 'First visit: a tape measure across an old tiled shower wall beside the valve, a level on the tub edge'),
    'step-2': card('services/detail-03', 'Zellige tile in sage glaze with uneven handmade edges and pale grout'),
    'step-3': card('process/step-1', 'Old shower stripped to studs with cut framing, a demolition bar and a debris bucket'),
    'step-4': card('process/flood-test', 'Shallow water standing on a shower pan over a drain plug, with a water line marked on the wall'),
    'step-5': card('process/step-4', 'Porcelain tiles set in thinset on a shower wall with spacers and a level across a course'),
    'step-6': card('process/grout-joint', 'Freshly grouted porcelain on a shower wall beside the valve trim, a rubber float resting on the tile'),
    'material-1': card('services/material-clay', 'Unglazed clay terracotta tile samples on a pale wood board'),
    'material-2': card('services/material-membrane', 'Sheet waterproofing membrane rolled out on a board'),
    'material-3': card('process/trowel-lines', 'Thinset combed in even ridges on the cement board of a shower wall, a notched trowel resting below the valve'),
    'material-4': card('services/material-grout', 'Grout color swatches on a tile sample board in pale, grey and charcoal'),
    prefooter: full('prefooter/w2', 'Wide view of a bathroom with a glass shower enclosure, a stone bench and a window with greenery outside'),
  },
  'bathroom-remodeling': {
    hero: { src: '/images/projects/white-oak-primary-bath-freestanding-tub.webp', alt: 'Bathroom with a freestanding tub under a window, a wood double vanity and a marble hex tile floor', position: '66% 55%' },
    'feature-1': card('process/step-1', 'Old shower stripped to studs with cut framing, a demolition bar and a debris bucket'),
    'feature-2': card('process/framing', 'Bathroom wall framing with fir studs, grab-bar blocking and a shower valve rough-in, square and plumb'),
    'feature-3': card('process/rot-repair', 'Bathroom subfloor opened where an old shower came out, a new fir joist beside the drain, a moisture meter on the floor'),
    'feature-4': card('services/detail-07', 'Linear drain with a brushed brass grate in a curbless porcelain floor'),
    'feature-5': card('process/pre-slope', 'Grey mortar bed sloping to a square drain in a shower floor, with a level on the edge'),
    'feature-6': card('services/shower-skylight', 'A walk-in tile shower lit from above by a square skylight in a tiled ceiling'),
    'feature-7': job('projects/heated-floor-cable', 'Bathroom floor with yellow heating cable laid in a blue mat, the first floor tiles going on top'),
    'step-1': card('services/bathroom-measure', 'First visit: a tape measure across an old tiled shower wall beside the valve, a level on the tub edge'),
    'step-2': card('services/detail-03', 'Zellige tile in sage glaze with uneven handmade edges and pale grout'),
    'step-3': card('process/step-1', 'Old shower stripped to studs with cut framing, a demolition bar and a debris bucket'),
    'step-4': card('process/flood-test', 'Shallow water standing on a shower pan over a drain plug, with a water line marked on the wall'),
    'step-5': card('process/step-4', 'Porcelain tiles set in thinset on a shower wall with spacers and a level across a course'),
    'step-6': card('process/grout-joint', 'Freshly grouted porcelain on a shower wall beside the valve trim, a rubber float resting on the tile'),
    'material-1': card('services/material-clay', 'Unglazed clay terracotta tile samples on a pale wood board'),
    'material-2': card('services/material-membrane', 'Sheet waterproofing membrane rolled out on a board'),
    'material-3': card('process/trowel-lines', 'Thinset combed in even ridges on the cement board of a shower wall, a notched trowel resting below the valve'),
    'material-4': card('services/material-steel', 'Brushed nickel and matte black shower trim pieces on a plain board'),
    prefooter: full('prefooter/w2', 'Wide view of a bathroom with a glass shower enclosure, a stone bench and a window with greenery outside'),
  },
  'stained-glass-and-tile-art': {
    hero: doveHero.image,
    'feature-1': artPhotos.peacock,
    'feature-2': artPhotos.hebrewPanel,
    'feature-3': artPhotos.latticeNiche,
    'feature-4': artPhotos.letterFloor,
    'feature-5': artPhotos.doveClose,
    'step-1': artPhotos.vineTile,
    'step-2': artPhotos.doveClose,
    'step-3': job('guides/open-wall-plumbing', 'Shower wall opened to the studs with new plumbing lines'),
    'step-4': job('guides/red-membrane-shower', 'Shower walls and pan coated in red waterproofing membrane before tile'),
    'step-5': job('guides/tile-setting-corner', 'Marble-look wall tile being set in a shower corner with spacers'),
    'step-6': artPhotos.doveNiche,
    'material-1': artPhotos.peacock,
    'material-2': artPhotos.letterFloor,
    'material-3': artPhotos.doveClose,
    prefooter: { src: '/images/projects/shower-niche-vine-tile.webp', alt: artPhotos.vineTile.alt },
  },
  'backsplash-installation': {
    hero: { src: '/images/projects/white-oak-kitchen-sink-window-view.webp', alt: 'Kitchen sink under a window with a white handmade tile backsplash and quartz counters', position: '40% 50%' },
    'feature-1': card('services/kitchen-backsplash-demo', 'Old ceramic backsplash pried off above a covered countertop, a pry bar and a bucket of broken tile'),
    'feature-2': card('services/kitchen-sink-wall-repair', 'Water-stained drywall cut out behind a kitchen sink and replaced with cement backer board'),
    'feature-3': card('services/detail-03', 'Zellige tile in sage glaze with uneven handmade edges and pale grout'),
    'feature-4': artPhotos.lanternBacksplash,
    'feature-5': card('services/kitchen-backsplash-outlet', 'An outlet cut cleanly into a tiled kitchen backsplash, tile tight to the cover plate'),
    'feature-6': card('services/kitchen-backsplash-shelf', 'A tiled pocket shelf in a kitchen backsplash beside the range, holding oil and salt'),
    'step-1': card('services/kitchen-measure', 'A tape measure across a bare kitchen backsplash wall, a level on the counter'),
    'step-2': { src: '/images/projects/white-oak-kitchen-island-wide-shelves-1200.webp', alt: 'White handmade tile on a kitchen wall with open wood shelves above a quartz counter', position: '85% 50%' },
    'step-3': card('services/kitchen-backsplash-demo', 'Old ceramic backsplash pried off above a covered countertop, a pry bar and a bucket of broken tile'),
    'step-4': card('services/kitchen-backsplash-setting', 'Subway tile set in thinset with spacers on a kitchen backsplash, the counter under a drop cloth'),
    'step-5': { src: '/images/projects/white-oak-kitchen-sink-zellige-window-1200.webp', alt: 'A finished white handmade tile backsplash meeting a quartz counter beside a kitchen sink and window', position: '60% 50%' },
    'material-1': card('services/material-clay', 'Unglazed clay terracotta tile samples on a pale wood board'),
    'material-2': artPhotos.doveClose,
    'material-3': card('services/material-stone', 'Honed travertine and limestone samples stacked on a board'),
    'material-4': card('services/material-grout', 'Grout color swatches on a tile sample board in pale, grey and charcoal'),
    prefooter: { src: '/images/projects/white-oak-kitchen-long-view.webp', alt: 'Long view of a white kitchen with a wood island, a white handmade tile wall, open shelves and pendant lights', position: '50% 50%' },
  },
  'kitchen-remodeling': {
    hero: { src: '/images/projects/white-oak-kitchen-island-stools.webp', alt: 'Kitchen with a wood island, three upholstered stools, a white tile backsplash and open shelves', position: '50% 50%' },
    'feature-1': card('services/kitchen-floor', 'Large-format porcelain floor tile running under a wood kitchen island'),
    'feature-2': card('services/detail-03', 'Zellige tile in sage glaze with uneven handmade edges and pale grout'),
    'feature-3': artPhotos.lanternBacksplash,
    'feature-4': card('services/kitchen-demo', 'A kitchen taken out to the subfloor, cabinets removed and the sink plumbing capped'),
    'feature-5': card('services/kitchen-sink-wall-repair', 'Water-stained drywall cut out behind a kitchen sink and replaced with cement backer board'),
    'feature-6': card('services/kitchen-framing', 'Framed interior wall with a window, a new header over a doorway, and blue electrical boxes set in the studs'),
    'step-1': card('services/kitchen-measure', 'A tape measure across a bare kitchen backsplash wall, a level on the counter'),
    'step-2': { src: '/images/projects/white-oak-kitchen-island-wide-shelves-1200.webp', alt: 'White handmade tile on a kitchen wall with open wood shelves above a quartz counter', position: '85% 50%' },
    'step-3': card('services/kitchen-demo', 'A kitchen taken out to the subfloor, cabinets removed and the sink plumbing capped'),
    'step-4': card('services/kitchen-floor-setting', 'Large porcelain floor tile set in thinset with leveling clips around the kitchen island base'),
    'step-5': { src: '/images/projects/white-oak-kitchen-sink-zellige-window-1200.webp', alt: 'A finished white handmade tile backsplash meeting a quartz counter beside a kitchen sink and window', position: '60% 50%' },
    'material-1': card('services/material-clay', 'Unglazed clay terracotta tile samples on a pale wood board'),
    'material-2': artPhotos.doveClose,
    'material-3': card('services/material-stone', 'Honed travertine and limestone samples stacked on a board'),
    'material-4': card('services/material-grout', 'Grout color swatches on a tile sample board in pale, grey and charcoal'),
    prefooter: { src: '/images/projects/white-oak-kitchen-long-view.webp', alt: 'Long view of a white kitchen with a wood island, a white handmade tile wall, open shelves and pendant lights', position: '50% 50%' },
  },
  services: {
    hero: full('articles/bathroom-remodel-cost-lane-county', 'Tiled bathtub alcove under a window onto fir trees'),
    'card-custom-tile-showers': { src: '/images/projects/white-oak-shower-double-brass-heads-1200.webp', alt: 'Walk-in shower with two brass rain heads, white handmade wall tile, a recessed niche and a basketweave marble floor', position: '50% 50%' },
    'card-bathroom-remodeling': { src: '/images/projects/white-oak-primary-bath-freestanding-tub-1200.webp', alt: 'Bathroom with a freestanding tub under a window, a wood double vanity and a marble hex tile floor', position: '40% 50%' },
    'card-stained-glass-and-tile-art': { src: '/images/guides/dove-shower-niche-1200.webp', alt: 'Lit stained-glass dove carrying an olive branch, set in a tiled shower niche', position: '50% 100%' },
    'card-backsplash-installation': { src: '/images/projects/white-oak-kitchen-sink-window-view-1200.webp', alt: 'Kitchen sink under a window with a white handmade tile backsplash and quartz counters', position: '35% 50%' },
    'card-kitchen-remodeling': { src: '/images/projects/white-oak-kitchen-island-stools-1200.webp', alt: 'Kitchen with a wood island, three upholstered stools, a white tile backsplash and open shelves', position: '50% 50%' },
    prefooter: { src: '/images/projects/white-oak-shower-glass-door-double.webp', alt: 'Walk-in shower with a glass door, two brass shower heads and white handmade wall tile' },
  },
}
