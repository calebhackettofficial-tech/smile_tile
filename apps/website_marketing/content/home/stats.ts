import type { StatsProps } from '@/components/site/Stats'
import { routes } from '@/lib/routes'

/**
 * Homepage "stats" (owner 2026-12-02): not credentials or numbers but what the finished room feels like
 * to the person who lives with it. Every line rests on brand/company_info.txt (tear-out, framing and
 * water-damage repair through tile; benches, niches, curbless entries; custom tile art and stained glass).
 */
export const statsContent = {
  heading: 'Smile Tile',
  text: 'Showers, bathrooms and tile art built around how you live.\nFrom tear-out to the last grout line, across Lane County.',
  cta: { label: 'About us', href: routes.about },
  stats: [
    { number: 'Easy', caption: 'One team from tear-out to the last grout line' },
    { number: 'Calm', caption: 'A shower you look forward to, morning and night' },
    { number: 'Yours', caption: 'Stained glass and tile art made for your wall, never from a catalog' },
  ],
  mediaLabel: 'Tile setter tools on site 1:1',
  image: {
    src: '/images/site/home/stats-tools-1200.webp',
    alt: 'Tile setter tools on a bathroom floor mid-job: a notched trowel, a level, spacers, a float and a bag of grout',
  },
} satisfies StatsProps
