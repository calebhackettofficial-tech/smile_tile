import type { Metadata } from 'next'

import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { HeroModule } from '@/components/site/Hero'
import { MediaCard } from '@/components/site/MediaCard'
import { MediaGroup } from '@/components/site/MediaGroup'
import { NewsModule } from '@/components/site/News'
import { TextModule } from '@/components/site/TextModule'
import { partnersGroups, partnersHero, partnersNews, partnersText } from '@/content/pages/partners'

export const metadata: Metadata = {
  title: 'Partners',
  description: 'Placeholder description of the partner series and its stories.',
}

export default function PartnersPage() {
  return (
    <>
      <Header />
      <main>
        <HeroModule {...partnersHero} />
        <TextModule {...partnersText} />
        {partnersGroups.map(({ cards, ...group }, g) => (
          <MediaGroup key={g} {...group}>
            {cards.map((card, i) => (
              <MediaCard key={i} {...card} />
            ))}
          </MediaGroup>
        ))}
        <NewsModule {...partnersNews} />
      </main>
      <Footer />
    </>
  )
}
