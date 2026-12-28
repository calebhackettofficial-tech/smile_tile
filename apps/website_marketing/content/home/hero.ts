import type { HeroProps } from '@/components/site/Hero'
import { routes } from '@/lib/routes'

/** The video's exact first frame, so the switch from still to video does not jump. */
const heroStill = '/images/site/home/tile-hero-poster.jpg'

/** Homepage hero. The corner card shows the signature work (stained glass) instead of news. */
export const heroContent = {
  mediaLabel: 'Hero: finished kitchen and bathroom tile work, 16:9',
  mediaAspect: 16 / 9,
  headline: 'Tile showers, built layer by layer in Lane County',
  cta: { label: 'See the work', action: 'scroll-next' },
  image: {
    src: heroStill,
    alt: 'White kitchen with a tiled backsplash, wood island and three round-back stools',
    priority: true,
  },
  /** Caleb's edit of real finished jobs: 18 s silent loop, 1080p for computers and 720p for phones. */
  video: {
    src: '/videos/tile-hero-1080p.mp4',
    phoneSrc: '/videos/tile-hero-mobile-720p.mp4',
    poster: heroStill,
  },
  shade: true,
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
