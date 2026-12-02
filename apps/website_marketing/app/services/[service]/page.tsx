import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { FactoryAsset } from '@/components/site/FactoryAsset'
import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { HeroModule } from '@/components/site/Hero'
import { Headline } from '@/components/site/Headline'
import { MaterialsAccordionModule } from '@/components/site/MaterialsAccordion'
import { MediaCard, type MediaCardProps } from '@/components/site/MediaCard'
import { MediaFormFactor } from '@/components/site/MediaFormFactor'
import { MediaGroup, type MediaGroupLayout } from '@/components/site/MediaGroup'
import { Prefooter } from '@/components/site/Prefooter'
import { ProductOverlay } from '@/components/site/ProductOverlay'
import { StatsModule } from '@/components/site/Stats'
import { TextModule } from '@/components/site/TextModule'
import {
  getServiceContent,
  type ServiceOneContent,
  type ServiceTwoContent,
} from '@/content/pages/service-detail'
import { SERVICE_SLUGS } from '@/lib/routes'

type Params = { params: Promise<{ service: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return Object.values(SERVICE_SLUGS).map((service) => ({ service }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const content = getServiceContent((await params).service)
  if (!content) return {}
  return content.meta
}

function CardGroup({ layout, cards }: { layout: MediaGroupLayout; cards: MediaCardProps[] }) {
  return (
    <MediaGroup layout={layout}>
      {cards.map((card) => (
        <MediaCard key={card.asset} {...card} />
      ))}
    </MediaGroup>
  )
}

/* Reference technology.html. */
function ServiceOneModules({ content }: { content: ServiceOneContent }) {
  return (
    <>
      <HeroModule {...content.hero} />
      <CardGroup {...content.introGroup} />
      <Headline {...content.formFactorHeadline} />
      <MediaGroup layout="equal">
        {content.formFactors.map((formFactor) => (
          <MediaFormFactor key={formFactor.heading} {...formFactor} />
        ))}
      </MediaGroup>
      <StatsModule {...content.stats} />
      <TextModule {...content.text} />
      <CardGroup {...content.detailGroup} />
      <MaterialsAccordionModule {...content.materials} />
      <FactoryAsset {...content.factory} />
      <Prefooter {...content.prefooter} />
    </>
  )
}

/* Reference storage.html. */
function ServiceTwoModules({ content }: { content: ServiceTwoContent }) {
  return (
    <>
      <HeroModule {...content.hero} />
      <TextModule {...content.introText} />
      <CardGroup {...content.detailGroup} />
      <Headline {...content.headline} />
      <CardGroup {...content.imageGroup} />
      <TextModule {...content.text} />
      <StatsModule {...content.stats} />
      <Prefooter {...content.prefooter} />
    </>
  )
}

export default async function ServicePage({ params }: Params) {
  const content = getServiceContent((await params).service)
  if (!content) notFound()

  return (
    <>
      <Header />
      <main>
        {content.layout === 'serviceOne' ? (
          <ServiceOneModules content={content} />
        ) : (
          <ServiceTwoModules content={content} />
        )}
      </main>
      <ProductOverlay items={content.overlays} />
      <Footer />
    </>
  )
}
