import type { Metadata } from 'next'

import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { HeroModule } from '@/components/site/Hero'
import { Headline } from '@/components/site/Headline'
import { MediaAccordion } from '@/components/site/MediaAccordion'
import { MediaCard } from '@/components/site/MediaCard'
import { MediaGroup } from '@/components/site/MediaGroup'
import { Prefooter } from '@/components/site/Prefooter'
import { TextModule } from '@/components/site/TextModule'
import {
  servicesAccordion,
  servicesGroup,
  servicesHeadline,
  servicesHero,
  servicesPrefooter,
  servicesText,
} from '@/content/pages/services'

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Placeholder overview of every service and how each job is planned, done and checked.',
}

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main>
        <HeroModule {...servicesHero} />
        <Headline {...servicesHeadline} />
        <TextModule {...servicesText} />
        <MediaGroup layout={servicesGroup.layout}>
          {servicesGroup.cards.map((card) => (
            <MediaCard key={card.asset} {...card} />
          ))}
        </MediaGroup>
        <MediaAccordion {...servicesAccordion} />
        <Prefooter {...servicesPrefooter} />
      </main>
      <Footer />
    </>
  )
}
