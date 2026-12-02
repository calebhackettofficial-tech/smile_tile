import type { StatsProps } from '@/components/site/Stats'
import { routes } from '@/lib/routes'
import { site } from '@/lib/site'

/** Homepage stats: verifiable facts only (licence, service area, the slope rule every floor gets). */
export const statsContent = {
  heading: 'Smile Tile',
  text: 'A licensed Oregon contractor, based in Creswell.\nTile showers, bathrooms and mosaic across Lane County.',
  cta: { label: 'About us', href: routes.about },
  stats: [
    { number: '12', caption: 'Towns served across Lane County' },
    { prefix: 'CCB ', number: site.license.number, caption: 'Oregon Construction Contractors Board' },
    { number: '1/4', suffix: ' in', caption: 'Floor slope per foot, toward the drain' },
  ],
  mediaLabel: 'Tile setter tools on site 1:1',
  image: {
    src: '/images/site/home/stats-tools-1200.webp',
    alt: 'Tile setter tools on a bathroom floor mid-job: a notched trowel, a level, spacers, a float and a bag of grout',
  },
} satisfies StatsProps
