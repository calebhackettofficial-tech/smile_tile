import type { HeroProps } from '@/components/site/Hero'
import { routes } from '@/lib/routes'

/**
 * Flip to true only once public/videos/home-hero.mp4 exists. While false, no video is passed and the
 * hero renders the still alone, so a missing file can never render a broken video.
 */
export const HOME_HERO_VIDEO_READY = false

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
  ...(HOME_HERO_VIDEO_READY
    ? {
        video: { src: '/videos/home-hero.mp4', poster: heroStill, type: 'video/mp4' },
      }
    : {}),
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
