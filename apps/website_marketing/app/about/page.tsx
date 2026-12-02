import type { Metadata } from 'next'

import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { Headline } from '@/components/site/Headline'
import { HeroModule } from '@/components/site/Hero'
import { MediaCard } from '@/components/site/MediaCard'
import { MediaGroup } from '@/components/site/MediaGroup'
import { Prefooter } from '@/components/site/Prefooter'
import { Team } from '@/components/site/Team'
import { TextModule } from '@/components/site/TextModule'
import {
  aboutBoard,
  aboutGroup,
  aboutHeadline,
  aboutHero,
  aboutLeadership,
  aboutPrefooter,
  aboutQuote,
  aboutTeamText,
} from '@/content/pages/about'

export const metadata: Metadata = {
  title: 'About',
  description: 'Placeholder description of the company, its team and its board.',
}

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
        <Headline {...aboutHeadline} />
        <MediaGroup layout={aboutGroup.layout}>
          {aboutGroup.cards.map((card, i) => (
            <MediaCard key={i} {...card} />
          ))}
        </MediaGroup>
        <TextModule {...aboutTeamText} />
        <HeroModule {...aboutHero} />
        <TextModule {...aboutQuote} />
        <Team {...aboutLeadership} />
        <Team {...aboutBoard} />
        <Prefooter {...aboutPrefooter} />
      </main>
      <Footer />
    </>
  )
}
