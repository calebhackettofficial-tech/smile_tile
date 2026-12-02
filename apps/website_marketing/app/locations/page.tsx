import type { Metadata } from 'next'

import { FactoryAsset } from '@/components/site/FactoryAsset'
import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { Headline } from '@/components/site/Headline'
import { TextModule } from '@/components/site/TextModule'
import { locationsCards, locationsHeadline, locationsText } from '@/content/pages/locations'

export const metadata: Metadata = {
  title: 'Locations',
  description: 'Placeholder overview of every site and the work done at each one.',
}

export default function LocationsPage() {
  return (
    <>
      <Header />
      <main>
        <Headline {...locationsHeadline} />
        <TextModule {...locationsText} />
        {locationsCards.map((card) => (
          <FactoryAsset key={card.href} {...card} />
        ))}
      </main>
      <Footer />
    </>
  )
}
