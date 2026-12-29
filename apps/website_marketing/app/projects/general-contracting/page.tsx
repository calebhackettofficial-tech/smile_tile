import type { Metadata } from 'next'

import { Breadcrumbs } from '@/components/site/Breadcrumbs'
import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { HeroModule } from '@/components/site/Hero'
import { MediaCard } from '@/components/site/MediaCard'
import { MediaGroup } from '@/components/site/MediaGroup'
import { Prefooter } from '@/components/site/Prefooter'
import { TextModule } from '@/components/site/TextModule'
import {
  contractingDescription,
  contractingGroup,
  contractingHero,
  contractingIntro,
  contractingPrefooter,
  contractingScope,
  contractingTitle,
} from '@/content/pages/general-contracting'
import { breadcrumbs } from '@/lib/breadcrumbs'
import { routes } from '@/lib/routes'
import { socialMetadata } from '@/lib/seo'

export const metadata: Metadata = {
  title: contractingTitle,
  description: contractingDescription,
  alternates: { canonical: routes.generalContracting },
  ...socialMetadata(contractingTitle, contractingDescription, routes.generalContracting),
}

export default function GeneralContractingPage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Breadcrumbs crumbs={breadcrumbs.generalContracting()} />
        <HeroModule {...contractingHero} />
        <TextModule {...contractingIntro} />
        {contractingGroup.cards.length > 0 && (
          <MediaGroup layout={contractingGroup.layout}>
            {contractingGroup.cards.map((card) => (
              <MediaCard key={card.asset} {...card} />
            ))}
          </MediaGroup>
        )}
        <TextModule {...contractingScope} />
        <Prefooter {...contractingPrefooter} />
      </main>
      <Footer />
    </>
  )
}
