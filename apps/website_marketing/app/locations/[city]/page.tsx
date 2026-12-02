import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { FactoryAsset } from '@/components/site/FactoryAsset'
import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { Headline } from '@/components/site/Headline'
import { Media } from '@/components/site/Media'
import { MediaAccordion } from '@/components/site/MediaAccordion'
import { Prefooter } from '@/components/site/Prefooter'
import { StatsModule } from '@/components/site/Stats'
import { TextModule } from '@/components/site/TextModule'
import { locationDetails, type LocationDetailContent } from '@/content/pages/location-detail'
import { CITY_SLUGS } from '@/lib/routes'

type Params = { city: string }

export const dynamicParams = false

export function generateStaticParams(): Params[] {
  return Object.values(CITY_SLUGS).map((city) => ({ city }))
}

function getContent(city: string): LocationDetailContent | undefined {
  return Object.hasOwn(locationDetails, city)
    ? locationDetails[city as keyof typeof locationDetails]
    : undefined
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const content = getContent((await params).city)
  if (!content) return {}
  return { title: content.title, description: content.description }
}

export default async function LocationPage({ params }: { params: Promise<Params> }) {
  const content = getContent((await params).city)
  if (!content) notFound()

  return (
    <>
      <Header />
      <main>
        <Headline {...content.headline} />
        <Media {...content.media} />
        <TextModule {...content.text} />
        {content.accordion && <MediaAccordion {...content.accordion} />}
        <StatsModule {...content.stats} />
        <FactoryAsset {...content.factoryAsset} />
        {content.prefooter && <Prefooter {...content.prefooter} />}
      </main>
      <Footer />
    </>
  )
}
