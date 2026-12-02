import type { HeroProps } from '@/components/site/Hero'
import { ARTICLE_SLUGS, routes } from '@/lib/routes'

/** Homepage hero (reference index.html module 0): 16:9 video, scroll-next CTA, corner news card. */
export const heroContent = {
  mediaLabel: 'Hero video 16:9',
  mediaAspect: 16 / 9,
  headline: 'Placeholder headline for hero section',
  cta: { label: 'Discover', action: 'scroll-next' },
  corner: {
    heading: 'Announcement',
    text: 'Placeholder news title for this card',
    link: { label: 'Placeholder news title for this card', href: routes.article(ARTICLE_SLUGS[0]) },
    mediaLabel: 'Photo 1:1',
  },
} satisfies HeroProps
