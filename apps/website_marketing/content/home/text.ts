import type { TextModuleProps } from '@/components/site/TextModule'
import { quoteCta } from '@/content/pages/cta'
import { routes } from '@/lib/routes'

/** Homepage intro: who Smile Tile is and what sets the work apart. */
export const missionTextContent = {
  heading: 'Smile Tile',
  text:
    'We are a tile and bathroom contractor in Creswell, building showers, bathrooms and backsplashes across Lane County.\n\n' +
    'Most of a good shower is hidden behind the tile: framing, rot repair, waterproofing and slope. We take as much care with that part as with the tile you see.',
  // A call to action, not a link to About (owner 2026-12-28).
  cta: quoteCta,
  ctaPrimary: true,
} satisfies TextModuleProps

/** Homepage materials intro, ahead of the shower layers. */
export const supplyChainTextContent = {
  heading: 'Materials',
  text: 'Porcelain, natural stone, handmade tile and hand-cut stained glass, set on a waterproof system built for daily showers in Oregon’s damp climate.',
  cta: { label: 'Custom tile showers', href: routes.service('custom-tile-showers') },
} satisfies TextModuleProps
