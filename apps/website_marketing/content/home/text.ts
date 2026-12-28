import type { TextModuleProps } from '@/components/site/TextModule'
import { quoteCta } from '@/content/pages/cta'
import { routes } from '@/lib/routes'

/** Homepage intro: who Smile Tile is and what sets the work apart. */
export const missionTextContent = {
  heading: 'Smile Tile',
  text:
    'We are a tile and bathroom contractor in Creswell, building showers, bathrooms and backsplashes across Lane County.\n\n' +
    'We give the parts you never see the same care as the parts you do: framing, rot repair, waterproofing and slope. Then the tile.',
  // A call to action, not a link to About (owner 2026-12-28).
  cta: quoteCta,
  ctaPrimary: true,
} satisfies TextModuleProps

/** Homepage materials intro, ahead of the shower layers. */
export const supplyChainTextContent = {
  heading: 'Materials',
  text: 'Porcelain, natural stone, handmade tile and hand-cut stained glass, set on a waterproof system rated for daily water in a damp Oregon house.',
  cta: { label: 'Custom tile showers', href: routes.service('custom-tile-showers') },
} satisfies TextModuleProps
