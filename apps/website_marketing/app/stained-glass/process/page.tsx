import type { Metadata } from 'next'

import { Breadcrumbs } from '@/components/site/Breadcrumbs'
import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { HeroModule } from '@/components/site/Hero'
import { Headline } from '@/components/site/Headline'
import { JsonLd } from '@/components/site/JsonLd'
import { MediaAccordion } from '@/components/site/MediaAccordion'
import { Prefooter } from '@/components/site/Prefooter'
import { TextFormatted } from '@/components/site/TextFormatted'
import { TextModule } from '@/components/site/TextModule'
import { artPhotos, stainedGlassProcess, stainedGlassProcessMeta } from '@/content/stained-glass/stained-glass'
import { quoteActions } from '@/content/pages/cta'
import { breadcrumbs } from '@/lib/breadcrumbs'
import { routes } from '@/lib/routes'
import { faqPageSchema } from '@/lib/schema'
import { socialMetadata } from '@/lib/seo'

export const metadata: Metadata = {
  title: stainedGlassProcessMeta.title,
  description: stainedGlassProcessMeta.description,
  alternates: { canonical: routes.stainedGlassProcess },
  ...socialMetadata(
    stainedGlassProcessMeta.title,
    stainedGlassProcessMeta.description,
    routes.stainedGlassProcess,
    stainedGlassProcess.heroImage.src
  ),
}

export default function StainedGlassProcessPage() {
  return (
    <>
      <JsonLd data={faqPageSchema(stainedGlassProcess.faqs.map((faq) => ({ question: faq.q, answer: faq.a })))} />
      <Header />
      <main id="main-content">
        <Breadcrumbs crumbs={breadcrumbs.stainedGlassProcess()} />
        <HeroModule
          isFirst
          headline={stainedGlassProcess.headline}
          mediaLabel={stainedGlassProcess.heroImage.alt}
          image={{ ...stainedGlassProcess.heroImage, priority: true }}
        />
        <TextModule text={stainedGlassProcess.intro} />
        <MediaAccordion
          items={stainedGlassProcess.steps.map((step, index) => ({
            title: `${index + 1}. ${step.title}`,
            description: step.text,
            mediaLabel: step.image.alt,
            image: step.image,
          }))}
        />

        <Headline headline={stainedGlassProcess.careHeading} />
        <TextFormatted blocks={stainedGlassProcess.careBlocks} />

        <Headline headline={stainedGlassProcess.faqHeading} />
        <TextFormatted
          blocks={stainedGlassProcess.faqs.flatMap((faq) => [
            { type: 'heading' as const, level: 2 as const, text: faq.q },
            { type: 'paragraph' as const, content: faq.a },
          ])}
        />

        <Prefooter
          heading={stainedGlassProcess.prefooterHeading}
          mediaLabel={artPhotos.doveNiche.alt}
          image={{ src: '/images/guides/dove-niche-wide.webp', alt: artPhotos.doveNiche.alt }}
          {...quoteActions}
        />
      </main>
      <Footer />
    </>
  )
}
