import type { HeroProps } from '@/components/site/Hero'
import type { MediaCardProps } from '@/components/site/MediaCard'
import type { MediaGroupProps } from '@/components/site/MediaGroup'
import type { NewsProps } from '@/components/site/News'
import type { TextModuleProps } from '@/components/site/TextModule'

/**
 * Partners page (reference p4tf.html): media hero with headline only (first), text, three groups
 * of external video-link mediaCards (4 / 3 / 4, equal) with the reference spacing
 * (pt-small pb-small, pt-none pb-small, pt-none), news.
 */

export const partnersHero = {
  mediaLabel: 'Partners video 16:9',
  mediaAspect: 16 / 9,
  headline: 'Placeholder for the Series',
  isFirst: true,
} satisfies HeroProps

export const partnersText = {
  heading: 'About',
  text:
    'Placeholder for the Series is a portrait series about the people who keep our towns moving forward. The mechanics, artists, farmers, builders, and makers whose work shapes the places we live.\n\n' +
    'These stories are not about the product. They are about the drive behind human ambition. The quiet pride of work well done. And the future being built, one person at a time.',
} satisfies TextModuleProps

const card = (label: string, n: number): MediaCardProps => ({
  asset: `Video still ${n} 1:1`,
  cta: { label, href: '#', external: true },
})

export type PartnersGroup = Pick<MediaGroupProps, 'layout' | 'paddingTop' | 'paddingBottom'> & {
  cards: MediaCardProps[]
}

export const partnersGroups: PartnersGroup[] = [
  {
    layout: 'equal',
    paddingTop: 'small',
    paddingBottom: 'small',
    cards: [
      card('Placeholder Series: Anthem', 1),
      card('The Rider', 2),
      card('The Builder', 3),
      card('The Veteran', 4),
    ],
  },
  {
    layout: 'equal',
    paddingTop: 'none',
    paddingBottom: 'small',
    cards: [card('The Maker', 5), card('The Ropers', 6), card('The Mechanic', 7)],
  },
  {
    layout: 'equal',
    paddingTop: 'none',
    cards: [
      card('The Artist', 8),
      card('The Chef', 9),
      card('The Comedian', 10),
      card('The Musicians', 11),
    ],
  },
]

export const partnersNews = {
  heading: 'News',
  text: 'Get the latest placeholder updates on press releases and other announcements',
  items: [
    {
      date: '00.00.0000',
      title: 'Placeholder news title for the first card',
      mediaLabel: 'News photo 1',
      link: { href: '#', external: true },
    },
    {
      date: '00.00.0000',
      title: 'Placeholder news title for the second card about a recent update',
      mediaLabel: 'News photo 2',
      link: { href: '#', external: true },
    },
    {
      date: '00.00.0000',
      title: 'Placeholder news title for the third card',
      mediaLabel: 'News photo 3',
      link: { href: '#', external: true },
    },
    {
      date: '00.00.0000',
      title: 'Placeholder news title for the fourth card',
      mediaLabel: 'News photo 4',
      link: { href: '#', external: true },
    },
  ],
} satisfies NewsProps
