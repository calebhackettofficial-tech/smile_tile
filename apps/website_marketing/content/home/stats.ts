import type { StatsProps } from '@/components/site/Stats'
import { routes } from '@/lib/routes'

/**
 * Homepage "stats" (owner 2026-12-02): three plain facts about how the work is done, no
 * mood words or slogans (owner 2026-12-29). Every line rests on brand/company_info.txt (tear-out, framing and
 * water-damage repair through tile; benches, niches, curbless entries; custom tile art and stained glass).
 */
export const statsContent = {
  heading: 'Smile Tile',
  text: 'Custom showers, bathrooms and tile art in Lane County.\nWe handle the whole job, from tear-out to the last grout line.',
  cta: { label: 'About us', href: routes.about },
  stats: [
    { number: 'One crew', caption: 'The same team does the demo, the framing and the tile.' },
    { number: 'Dry walls', caption: 'Waterproofed and flood-tested before any tile goes on.' },
    { number: 'Your art', caption: 'Stained glass and tile art made and cut for your wall.' },
  ],
  mediaLabel: 'Finished walk-in shower 1:1',
  image: {
    src: '/images/projects/white-oak-shower-black-door-toilet.webp',
    alt: 'Walk-in shower with white handmade wall tile, a black sliding glass door, a long niche and a marble basketweave floor',
    position: '50% 30%',
  },
} satisfies StatsProps
