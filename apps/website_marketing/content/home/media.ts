import type { MediaCardProps } from '@/components/site/MediaCard'
import type { MediaGroupLayout } from '@/components/site/MediaGroup'
import { routes } from '@/lib/routes'

/** Homepage module-group: two mediaCards linking to the two signature service pages. */
export const homeMediaGroup: { layout: MediaGroupLayout; cards: MediaCardProps[] } = {
  layout: 'equal',
  cards: [
    {
      asset: 'Custom tile shower 1:1',
      image: {
        src: '/images/projects/white-oak-shower-double-brass-heads-1200.webp',
        alt: 'Walk-in shower with two brass rain heads, white handmade wall tile, a recessed niche and a basketweave marble floor',
      },
      cta: { label: 'Custom tile showers', href: routes.service('custom-tile-showers') },
    },
    {
      asset: 'Stained glass and tile art 1:1',
      image: {
        src: '/images/guides/dove-niche-square-1200.webp',
        alt: 'Lit stained-glass dove carrying an olive branch, set in a tiled shower niche',
      },
      cta: { label: 'Stained glass and tile art', href: routes.service('stained-glass-and-tile-art') },
    },
  ],
}
