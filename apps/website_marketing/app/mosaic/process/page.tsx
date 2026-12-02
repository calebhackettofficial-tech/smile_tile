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
import { mosaicProcess, mosaicProcessMeta } from '@/content/mosaic/mosaic'
import { quoteActions } from '@/content/pages/cta'
import { breadcrumbs } from '@/lib/breadcrumbs'
import { routes } from '@/lib/routes'
import { faqPageSchema } from '@/lib/schema'
import { socialMetadata } from '@/lib/seo'

export const metadata: Metadata = {
  title: mosaicProcessMeta.title,
  description: mosaicProcessMeta.description,
  alternates: { canonical: routes.mosaicProcess },
  ...socialMetadata(
    mosaicProcessMeta.title,
    mosaicProcessMeta.description,
    routes.mosaicProcess,
    mosaicProcess.heroImage.src
  ),
}

export default function MosaicProcessPage() {
  return (
    <>
      <JsonLd data={faqPageSchema(mosaicProcess.faqs.map((faq) => ({ question: faq.q, answer: faq.a })))} />
      <Header />
      <main id="main-content">
        <Breadcrumbs crumbs={breadcrumbs.mosaicProcess()} />
        <HeroModule
          isFirst
          headline={mosaicProcess.headline}
          mediaLabel={mosaicProcess.heroImage.alt}
          image={{ ...mosaicProcess.heroImage, priority: true }}
        />
        <TextModule text={mosaicProcess.intro} />
        <MediaAccordion
          items={mosaicProcess.steps.map((step, index) => ({
            title: `${index + 1}. ${step.title}`,
            description: step.text,
            mediaLabel: step.image.alt,
            image: step.image,
          }))}
        />

        <Headline headline={mosaicProcess.careHeading} />
        <TextFormatted blocks={mosaicProcess.careBlocks} />

        <Headline headline={mosaicProcess.faqHeading} />
        <TextFormatted
          blocks={mosaicProcess.faqs.flatMap((faq) => [
            { type: 'heading' as const, level: 2 as const, text: faq.q },
            { type: 'paragraph' as const, content: faq.a },
          ])}
        />

        <Prefooter
          heading={mosaicProcess.prefooterHeading}
          mediaLabel={mosaicProcess.heroImage.alt}
          image={mosaicProcess.heroImage}
          {...quoteActions}
        />
      </main>
      <Footer />
    </>
  )
}
