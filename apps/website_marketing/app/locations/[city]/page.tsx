import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { Breadcrumbs } from '@/components/site/Breadcrumbs'
import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { Headline } from '@/components/site/Headline'
import { HeroModule } from '@/components/site/Hero'
import { JsonLd } from '@/components/site/JsonLd'
import { MediaCard } from '@/components/site/MediaCard'
import { MediaGroup } from '@/components/site/MediaGroup'
import { Prefooter } from '@/components/site/Prefooter'
import { TextFormatted } from '@/components/site/TextFormatted'
import { TextModule } from '@/components/site/TextModule'
import { getLocationContent } from '@/content/pages/location-detail'
import { CITIES } from '@/lib/site'
import { CITY_SLUGS, routes } from '@/lib/routes'
import { faqPageSchema } from '@/lib/schema'
import { ORIGIN, socialMetadata } from '@/lib/seo'

type Params = { city: string }

/** Service node for one town: the business provides tile showers and bathroom remodels here. */
function cityServiceSchema(slug: string) {
  const name = CITIES.find((c) => c.slug === slug)?.name
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `Tile showers and bathroom remodeling in ${name}`,
    serviceType: 'Tile shower and bathroom remodeling',
    url: `${ORIGIN}${routes.location(slug)}`,
    provider: { '@id': `${ORIGIN}/#business` },
    areaServed: { '@type': 'City', name: `${name}, Oregon` },
  }
}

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
    ...socialMetadata(content.title, content.description, content.canonical),
  }
}

export default async function LocationPage({ params }: { params: Promise<Params> }) {
  const content = getLocationContent((await params).city)
  if (!content) notFound()

  return (
    <>
      <Header />
      <main id="main-content">
        <Breadcrumbs crumbs={content.crumbs} />
        {content.hero ? (
          <HeroModule
            mediaLabel={content.hero.alt}
            image={content.hero}
            headline={content.headline.headline}
          />
        ) : (
          <Headline {...content.headline} />
        )}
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
        <JsonLd data={cityServiceSchema((await params).city)} />
        <TextFormatted {...content.nearby} />
        <TextFormatted {...content.services} />
        <Prefooter {...content.prefooter} />
      </main>
      <Footer />
    </>
  )
}
