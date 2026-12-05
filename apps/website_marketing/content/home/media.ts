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
        src: '/images/site/services/hero-custom-tile-showers-1200.webp',
        alt: 'Walk-in tile shower with large porcelain walls and a recessed niche',
      },
      cta: { label: 'Custom tile showers', href: routes.service('custom-tile-showers') },
    },
    {
      asset: 'Stained glass and tile art 1:1',
      image: {
        src: '/images/site/services/hero-glass-tile-art-1200.webp',
        alt: 'Stained glass panel of amber and green leaves, lit from behind, set in a tiled shower wall',
      },
      cta: { label: 'Stained glass and tile art', href: routes.service('stained-glass-and-tile-art') },
    },
  ],
}
