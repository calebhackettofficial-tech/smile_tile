import type { HeroProps } from '@/components/site/Hero'
import type { HeadlineProps } from '@/components/site/Headline'
import type { MediaCardProps } from '@/components/site/MediaCard'
import type { MediaGroupLayout } from '@/components/site/MediaGroup'
import type { PrefooterProps } from '@/components/site/Prefooter'
import type { TeamProps } from '@/components/site/Team'
import {
  TEAM_BOARD_PLACEHOLDER,
  TEAM_LEADERSHIP_PLACEHOLDER,
} from '@/components/site/TeamPlaceholder'
import type { TextModuleProps } from '@/components/site/TextModule'

/**
 * About page (reference company.html): headline (first), group of two image-only mediaCards
 * (left-leading), team text, media-only hero (not first), quote text, two team modules
 * (ids "team" and "board", as in the reference), prefooter.
 */

export const aboutHeadline = {
  headline: ['Advancing the placeholder shift ', { strong: 'from our home city' }],
  isFirst: true,
} satisfies HeadlineProps

export const aboutGroup: { layout: MediaGroupLayout; cards: MediaCardProps[] } = {
  layout: 'left-leading',
  cards: [{ asset: 'Team photo 1:1' }, { asset: 'Office photo 2:3' }],
}

export const aboutTeamText = {
  heading: 'Team',
  text: 'From our office on the east side of town to our first site south of the city, we have a crew of 0,000 in the region. And growing.',
} satisfies TextModuleProps

export const aboutHero = {
  mediaLabel: 'Team video 16:9',
  mediaAspect: 16 / 9,
  isFirst: false,
} satisfies HeroProps

export const aboutQuote = {
  text: '“The most significant placeholder shift is happening right in front of us, and the company is set to be the driving force at the front of that change.”',
  footer: '— Person Name One, CEO',
} satisfies TextModuleProps

export const aboutLeadership = {
  heading: 'Leadership',
  members: TEAM_LEADERSHIP_PLACEHOLDER,
  id: 'team',
} satisfies TeamProps

export const aboutBoard = {
  heading: 'Board',
  members: TEAM_BOARD_PLACEHOLDER,
  id: 'board',
} satisfies TeamProps

export const aboutPrefooter = {
  heading: 'Join the list',
  mediaLabel: 'Prefooter photo 2528:1228',
  newsletter: { placeholder: 'Enter your email address', submitLabel: 'Subscribe' },
} satisfies PrefooterProps
