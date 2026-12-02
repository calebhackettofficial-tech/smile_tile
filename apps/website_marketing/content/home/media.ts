import type { MediaCardProps } from '@/components/site/MediaCard'
import type { MediaGroupLayout } from '@/components/site/MediaGroup'
import { CITY_SLUGS, routes } from '@/lib/routes'

/** Homepage module-group: two mediaCards linking to the two location pages. */
export const homeMediaGroup: { layout: MediaGroupLayout; cards: MediaCardProps[] } = {
  layout: 'equal',
  cards: [
    {
      asset: 'Factory photo 1:1',
      cta: { label: 'Site_01', href: routes.location(CITY_SLUGS.cityOne) },
    },
    {
      asset: 'Factory photo 1:1',
      cta: { label: 'Site_02', href: routes.location(CITY_SLUGS.cityTwo) },
    },
  ],
}
