import type { NewsProps } from '@/components/site/News'
import { routes } from '@/lib/routes'

/** Homepage guides: four articles from the /blog hub. */
export const newsContent = {
  heading: 'Guides',
  text: 'Straight answers on cost, waterproofing and design,\nfrom the people who build the showers.',
  cta: { label: 'All guides', href: routes.blog },
  items: [
    {
      date: 'Cost',
      title: 'What a bathroom remodel costs in Lane County',
      mediaLabel: 'Bathroom remodel in progress 1:1',
      link: { href: routes.article('bathroom-remodel-cost-lane-county') },
      image: {
        src: '/images/site/articles/bathroom-remodel-cost-lane-county-1200.webp',
        alt: 'Empty bathroom with a tiled bench under a window, the tile floor running to the walls',
      },
    },
    {
      date: 'Design',
      title: 'Curbless showers: what it takes to go zero-entry',
      mediaLabel: 'Curbless shower 1:1',
      link: { href: routes.article('curbless-shower-guide') },
      image: {
        src: '/images/site/articles/curbless-shower-guide-1200.webp',
        alt: 'Curbless shower entry with a porcelain floor and a linear drain',
      },
    },
    {
      date: 'Build',
      title: 'Shower waterproofing, explained layer by layer',
      mediaLabel: 'Shower membrane 1:1',
      link: { href: routes.article('shower-waterproofing-explained') },
      image: {
        src: '/images/site/articles/shower-waterproofing-explained-1200.webp',
        alt: 'Grey liquid waterproofing rolled onto the walls and floor at an inside corner of a shower',
      },
    },
    {
      date: 'Design',
      title: 'Stained glass in showers',
      mediaLabel: 'Stained-glass shower window 1:1',
      link: { href: routes.article('stained-glass-in-showers') },
      image: {
        src: '/images/site/articles/stained-glass-in-showers-1200.webp',
        alt: 'Design study: a stained-glass window in amber, blue and clear glass in a tiled shower wall',
      },
    },
  ],
} satisfies NewsProps
