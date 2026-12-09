import type { Metadata } from 'next'

import { Breadcrumbs } from '@/components/site/Breadcrumbs'
import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { HeroModule } from '@/components/site/Hero'
import { Headline } from '@/components/site/Headline'
import { JsonLd } from '@/components/site/JsonLd'
import { MaterialsAccordionModule } from '@/components/site/MaterialsAccordion'
import { MediaCard } from '@/components/site/MediaCard'
import { MediaGroup } from '@/components/site/MediaGroup'
import { Prefooter } from '@/components/site/Prefooter'
import { TextFormatted } from '@/components/site/TextFormatted'
import { TextModule } from '@/components/site/TextModule'
import { mosaicHub, mosaicHubMeta, mosaicDesignStudies, DESIGN_STUDY_LABEL } from '@/content/mosaic/mosaic'
import { quoteActions } from '@/content/pages/cta'
import { breadcrumbs } from '@/lib/breadcrumbs'
import { getMosaicPage, hasQuestionAndAnswer, hasTitleAndText, headline, image, list, text } from '@/lib/cms'
import { routes } from '@/lib/routes'
import { faqPageSchema, type JsonLdNode } from '@/lib/schema'
import { absoluteUrl, socialMetadata } from '@/lib/seo'

export async function generateMetadata(): Promise<Metadata> {
  const cms = await getMosaicPage()
  const title = text(cms?.seo?.title, mosaicHubMeta.title)
  const description = text(cms?.seo?.description, mosaicHubMeta.description)
  return {
    title,
    description,
    alternates: { canonical: routes.mosaic },
    // Share images must be local files; a Sanity hero does not replace the share image.
    ...socialMetadata(title, description, routes.mosaic, mosaicHub.heroImage.src),
  }
}

/** Each design study is a CreativeWork; the hub's WebPage names the studies as its parts. */
const webPage: JsonLdNode = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: mosaicHubMeta.title,
  description: mosaicHubMeta.description,
  url: absoluteUrl(routes.mosaic),
  about: { '@type': 'Thing', name: 'Custom glass mosaic and light-up stained-glass art' },
  hasPart: mosaicDesignStudies.map((study) => ({
    '@type': 'CreativeWork',
    name: study.title,
    url: absoluteUrl(routes.mosaicDesign(study.slug)),
    genre: DESIGN_STUDY_LABEL,
  })),
}

export default async function MosaicHubPage() {
  const cms = await getMosaicPage()
  const heroImage = image(cms?.heroImage, mosaicHub.heroImage)
  const faqs = list(cms?.faqs, hasQuestionAndAnswer, mosaicHub.faqs).map((faq) => ({ q: faq.q ?? '', a: faq.a ?? '' }))
  const whatWeMake = list(cms?.whatWeMake, hasTitleAndText, []).map((item) => ({
    title: item.title ?? '',
    description: item.text ?? '',
  }))
  const steps = list(cms?.howItIsMade, (step) => step.trim() !== '', mosaicHub.howItIsMade.steps)
  return (
    <>
      <JsonLd data={webPage} />
      <JsonLd data={faqPageSchema(faqs.map((faq) => ({ question: faq.q, answer: faq.a })))} />
      <Header />
      <main id="main-content">
        <Breadcrumbs crumbs={breadcrumbs.mosaic()} />
        <HeroModule
          isFirst
          headline={headline(cms?.headline, mosaicHub.headline)}
          mediaLabel={heroImage.alt}
          image={{ ...heroImage, priority: true }}
        />
        <TextModule text={text(cms?.intro, mosaicHub.intro)} />

        <Headline headline={mosaicHub.whatWeMake.heading} />
        <MaterialsAccordionModule
          items={
            whatWeMake.length > 0
              ? whatWeMake
              : mosaicHub.whatWeMake.items.map((item) => ({ title: item.title, description: item.description }))
          }
        />

        <Headline headline={mosaicHub.studiesHeading} />
        <TextModule text={text(cms?.studiesNote, mosaicHub.studiesNote)} />
        <MediaGroup>
          {mosaicDesignStudies.slice(0, 3).map((study) => (
            <MediaCard
              key={study.slug}
              asset={`${DESIGN_STUDY_LABEL}: ${study.shortName}`}
              image={study.hero}
              cta={{ label: study.shortName, href: routes.mosaicDesign(study.slug) }}
              caption={DESIGN_STUDY_LABEL}
            />
          ))}
        </MediaGroup>
        <MediaGroup>
          {mosaicDesignStudies.slice(3).map((study) => (
            <MediaCard
              key={study.slug}
              asset={`${DESIGN_STUDY_LABEL}: ${study.shortName}`}
              image={study.hero}
              cta={{ label: study.shortName, href: routes.mosaicDesign(study.slug) }}
              caption={DESIGN_STUDY_LABEL}
            />
          ))}
        </MediaGroup>

        <Headline headline={mosaicHub.howItIsMade.heading} />
        <TextFormatted
          blocks={[{ type: 'list', ordered: true, items: steps }]}
          cta={mosaicHub.howItIsMade.cta}
        />

        <Headline headline={mosaicHub.installedHeading} />
        <MediaGroup>
          {mosaicHub.installedPhotos.map((photo) => (
            <MediaCard key={photo.src} asset={photo.alt} image={photo} caption={photo.alt} />
          ))}
        </MediaGroup>
        <TextModule text={text(cms?.installedText, mosaicHub.installedText)} cta={mosaicHub.installedCta} />

        <Headline headline={mosaicHub.faqHeading} />
        <TextFormatted
          blocks={faqs.flatMap((faq) => [
            { type: 'heading' as const, level: 2 as const, text: faq.q },
            { type: 'paragraph' as const, content: faq.a },
          ])}
        />

        <Prefooter
          heading="Start with a sketch of the wall."
          mediaLabel={mosaicHub.heroImage.alt}
          image={mosaicHub.heroImage}
          {...quoteActions}
        />
      </main>
      <Footer />
    </>
  )
}
