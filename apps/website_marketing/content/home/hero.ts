import type { HeroProps } from '@/components/site/Hero'
import { routes } from '@/lib/routes'

const heroStill = '/images/site/services/pair-01-wide.webp'

/** Homepage hero. The corner card shows the signature work (stained glass) instead of news. */
export const heroContent = {
  mediaLabel: 'Hero: tile shower with a stained-glass fern panel, 16:9',
  mediaAspect: 16 / 9,
  headline: 'Tile showers, built layer by layer in Lane County',
  cta: { label: 'See the work', action: 'scroll-next' },
  image: {
    src: heroStill,
    alt: 'Walk-in shower in large grey tile with a stained-glass fern panel set into the back wall',
    priority: true,
  },
  /**
   * 13 s silent loop: opens and ends on the still above, with four real job shots between (from the
   * client's "The Reveal" reel). Rebuild with scripts/assets/hero-video.sh.
   */
  video: {
    src: '/videos/home-hero.mp4',
    phoneSrc: '/videos/home-hero-phone.mp4',
    poster: heroStill,
  },
  corner: {
    heading: 'Signature work',
    text: 'Light-up stained glass and tile art, set into the shower wall',
    link: { label: 'Stained glass and tile art', href: routes.service('stained-glass-and-tile-art') },
    mediaLabel: 'Back-lit stained glass detail 1:1',
    image: {
      src: '/images/site/services/detail-06-1200.webp',
      alt: 'Back-lit stained glass river panel with blue and grey ribbons of glass',
    },
  },
} satisfies HeroProps
