import type { StatsProps } from '@/components/site/Stats'
import { routes } from '@/lib/routes'

/** Homepage "Company" stats module (reference index.html): text, CTA, three stats, 1:1 photo. */
export const statsContent = {
  heading: 'Section',
  text: 'A short company statement goes here in about ten words.',
  cta: { label: 'Learn More', href: routes.about },
  stats: [
    { prefix: '($', number: '00.0', suffix: 'M)', caption: 'Q0 0000 Stat caption' },
    { number: '0,000', suffix: 'MW', caption: 'Q0 0000 Stat caption' },
    { prefix: '$', number: '000.0', suffix: 'M', caption: 'Q0 0000 Stat caption' },
  ],
  mediaLabel: 'Company photo 1:1',
} satisfies StatsProps
