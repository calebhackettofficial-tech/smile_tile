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
        src: '/images/guides/red-membrane-shower-1200.webp',
        alt: 'Smile Tile crew member kneeling in a shower coated in red waterproofing membrane',
      },
    },
    {
      date: 'Design',
      title: 'Stained glass in showers',
      mediaLabel: 'Stained-glass shower panel 1:1',
      link: { href: routes.article('stained-glass-in-showers') },
      image: {
        src: '/images/guides/dove-shower-niche-1200.webp',
        alt: 'Lit stained-glass dove panel set in a recessed niche of a marble-look tile shower',
      },
    },
  ],
} satisfies NewsProps
