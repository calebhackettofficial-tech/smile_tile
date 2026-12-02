import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { Breadcrumbs } from '@/components/site/Breadcrumbs'
import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { Headline } from '@/components/site/Headline'
import { JsonLd } from '@/components/site/JsonLd'
import { MediaCard } from '@/components/site/MediaCard'
import { MediaGroup } from '@/components/site/MediaGroup'
import { Prefooter } from '@/components/site/Prefooter'
import { TextFormatted } from '@/components/site/TextFormatted'
import { TextModule } from '@/components/site/TextModule'
import { getLocationContent } from '@/content/pages/location-detail'
import { CITY_SLUGS } from '@/lib/routes'
import { faqPageSchema } from '@/lib/schema'

type Params = { city: string }

export const dynamicParams = false

export function generateStaticParams(): Params[] {
  return Object.values(CITY_SLUGS).map((city) => ({ city }))
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const content = getLocationContent((await params).city)
  if (!content) return {}
  return {
    title: content.title,
    description: content.description,
    alternates: { canonical: content.canonical },
  }
}

export default async function LocationPage({ params }: { params: Promise<Params> }) {
  const content = getLocationContent((await params).city)
  if (!content) notFound()

  return (
    <>
      <Header />
      <main>
        <Breadcrumbs crumbs={content.crumbs} />
        <Headline {...content.headline} />
        <TextModule {...content.intro} />
        <TextFormatted {...content.localContext} />
        <TextFormatted {...content.work.text} />
        <MediaGroup layout="equal">
          {content.work.cards.map((card) => (
            <MediaCard key={card.asset} {...card} />
          ))}
        </MediaGroup>
        <TextFormatted {...content.permits} />
        <TextFormatted {...content.faq.text} />
        <JsonLd data={faqPageSchema(content.faq.schema)} />
        <TextFormatted {...content.nearby} />
        <TextFormatted {...content.services} />
        <Prefooter {...content.prefooter} />
      </main>
      <Footer />
    </>
  )
}
