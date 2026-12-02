import type { NewsProps } from '@/components/site/News'

/** Homepage news module (reference index.html): heading, intro, four external news cards. */
export const newsContent = {
  heading: 'News',
  text: 'Short intro line about the latest updates and other announcements',
  items: [
    {
      date: '00.00.0000',
      title: 'Card title placeholder for news item one',
      mediaLabel: 'News photo 1',
      link: { href: '#', external: true },
    },
    {
      date: '00.00.0000',
      title: 'Card title placeholder for item two',
      mediaLabel: 'News photo 2',
      link: { href: '#', external: true },
    },
    {
      date: '00.00.0000',
      title: 'Card title placeholder for the third news item',
      mediaLabel: 'News photo 3',
      link: { href: '#', external: true },
    },
    {
      date: '00.00.0000',
      title: 'Card title placeholder for the fourth news item',
      mediaLabel: 'News photo 4',
      link: { href: '#', external: true },
    },
  ],
} satisfies NewsProps
