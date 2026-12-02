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
    },
    {
      date: 'Design',
      title: 'Curbless showers: what it takes to go zero-entry',
      mediaLabel: 'Curbless shower 1:1',
      link: { href: routes.article('curbless-shower-guide') },
    },
    {
      date: 'Build',
      title: 'Shower waterproofing, explained layer by layer',
      mediaLabel: 'Shower membrane 1:1',
      link: { href: routes.article('shower-waterproofing-explained') },
    },
    {
      date: 'Design',
      title: 'Glass mosaic tile showers',
      mediaLabel: 'Glass mosaic shower wall 1:1',
      link: { href: routes.article('glass-mosaic-tile-showers') },
    },
  ],
} satisfies NewsProps
