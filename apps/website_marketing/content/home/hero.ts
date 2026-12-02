import type { HeroProps } from '@/components/site/Hero'
import { routes } from '@/lib/routes'

/** Homepage hero. The corner card shows the signature work (glass mosaic) instead of news. */
export const heroContent = {
  mediaLabel: 'Hero: finished tile shower with glass mosaic niche, 16:9',
  mediaAspect: 16 / 9,
  headline: 'Tile showers, built layer by layer in Lane County',
  cta: { label: 'See the work', action: 'scroll-next' },
  corner: {
    heading: 'Signature work',
    text: 'Glass mosaic and light-up stained-glass art, set into the shower wall',
    link: { label: 'Mosaic and glass tile art', href: routes.service('mosaic-and-glass-tile-art') },
    mediaLabel: 'Glass mosaic detail 1:1',
  },
} satisfies HeroProps
