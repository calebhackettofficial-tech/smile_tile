import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { Breadcrumbs } from '@/components/site/Breadcrumbs'
import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { HeroModule } from '@/components/site/Hero'
import { Headline } from '@/components/site/Headline'
import { JsonLd } from '@/components/site/JsonLd'
import { MaterialsAccordionModule } from '@/components/site/MaterialsAccordion'
import { MediaAccordion } from '@/components/site/MediaAccordion'
import { MediaCard } from '@/components/site/MediaCard'
import { MediaGroup } from '@/components/site/MediaGroup'
import { NewsModule } from '@/components/site/News'
import { Prefooter } from '@/components/site/Prefooter'
import { ProductOverlay } from '@/components/site/ProductOverlay'
import { TextFormatted } from '@/components/site/TextFormatted'
import { TextModule } from '@/components/site/TextModule'
import { getServiceDetail } from '@/content/pages/service-detail'
import { breadcrumbs } from '@/lib/breadcrumbs'
import { faqPageSchema, serviceSchema } from '@/lib/schema'
import { SERVICE_SLUGS, routes } from '@/lib/routes'
import { socialMetadata } from '@/lib/seo'

type Params = { params: Promise<{ service: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return Object.values(SERVICE_SLUGS).map((service) => ({ service }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const content = await getServiceDetail((await params).service)
  if (!content) return {}
  const path = routes.service(content.service.slug)
  return {
    title: content.meta.title,
    description: content.meta.description,
    alternates: { canonical: path },
    ...socialMetadata(content.meta.title, content.meta.description, path),
  }
}

export default async function ServicePage({ params }: Params) {
  const content = await getServiceDetail((await params).service)
  if (!content) notFound()

  return (
    <>
      <JsonLd data={serviceSchema(content.service, content.meta.description)} />
      <JsonLd
        data={faqPageSchema(content.faqs.map((faq) => ({ question: faq.q, answer: faq.a })))}
      />
      <Header />
      <main id="main-content">
        <Breadcrumbs crumbs={breadcrumbs.service(content.service)} />
        <HeroModule {...content.hero} />
        {content.introLinked ? (
          <TextFormatted {...content.introLinked} />
        ) : (
          <TextModule {...content.intro} />
        )}
        <MediaGroup layout={content.featureGroup.layout}>
          {content.featureGroup.cards.map((card) => (
            <MediaCard key={card.asset} {...card} />
          ))}
        </MediaGroup>
        <MaterialsAccordionModule {...content.process} />
        <Headline {...content.materialsHeadline} />
        <MediaAccordion {...content.materials} />
        <TextFormatted {...content.faqText} />
        <NewsModule {...content.news} />
        <Prefooter {...content.prefooter} />
      </main>
      <ProductOverlay items={content.overlays} />
      <Footer />
    </>
  )
}
