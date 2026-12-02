import type { StatsProps } from '@/components/site/Stats'
import { routes } from '@/lib/routes'

/** Homepage stats: verifiable facts only (licence, service area, the slope rule every floor gets). */
export const statsContent = {
  heading: 'Smile Tile',
  text: 'A licensed Oregon contractor, based in Creswell.\nSmall crew, one job at a time.',
  cta: { label: 'About us', href: routes.about },
  stats: [
    { number: '12', caption: 'Towns served across Lane County' },
    { prefix: 'CCB ', number: '250535', caption: 'Oregon Construction Contractors Board' },
    { number: '1/4', suffix: ' in', caption: 'Floor slope per foot, toward the drain' },
  ],
  mediaLabel: 'Tile setter tools on site 1:1',
} satisfies StatsProps
