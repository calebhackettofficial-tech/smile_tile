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
import {
  DESIGN_STUDY_LABEL,
  stainedGlassDesignStudies,
  stainedGlassHub,
  stainedGlassHubMeta,
} from '@/content/stained-glass/stained-glass'
import { quoteActions } from '@/content/pages/cta'
import { breadcrumbs } from '@/lib/breadcrumbs'
import { routes } from '@/lib/routes'
import { faqPageSchema, type JsonLdNode } from '@/lib/schema'
import { absoluteUrl, socialMetadata } from '@/lib/seo'

export const metadata: Metadata = {
  title: stainedGlassHubMeta.title,
  description: stainedGlassHubMeta.description,
  alternates: { canonical: routes.stainedGlass },
  ...socialMetadata(stainedGlassHubMeta.title, stainedGlassHubMeta.description, routes.stainedGlass, stainedGlassHub.heroImage.src),
}

/** Each design study is a CreativeWork; the hub's WebPage names the studies as its parts. */
const webPage: JsonLdNode = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: stainedGlassHubMeta.title,
  description: stainedGlassHubMeta.description,
  url: absoluteUrl(routes.stainedGlass),
  about: { '@type': 'Thing', name: 'Stained glass and tile art' },
  hasPart: stainedGlassDesignStudies.map((study) => ({
    '@type': 'CreativeWork',
    name: study.title,
    url: absoluteUrl(routes.stainedGlassDesign(study.slug)),
    genre: DESIGN_STUDY_LABEL,
  })),
}

export default function StainedGlassHubPage() {
  return (
    <>
      <JsonLd data={webPage} />
      <JsonLd data={faqPageSchema(stainedGlassHub.faqs.map((faq) => ({ question: faq.q, answer: faq.a })))} />
      <Header />
      <main id="main-content">
        <Breadcrumbs crumbs={breadcrumbs.stainedGlass()} />
        <HeroModule
          isFirst
          headline={stainedGlassHub.headline}
          mediaLabel={stainedGlassHub.heroImage.alt}
          image={{ ...stainedGlassHub.heroImage, priority: true }}
        />
        <TextModule text={stainedGlassHub.intro} />

        <Headline headline={stainedGlassHub.whatWeMake.heading} />
        <MaterialsAccordionModule
          items={stainedGlassHub.whatWeMake.items.map((item) => ({
            title: item.title,
            description: item.description,
          }))}
        />

        <Headline headline={stainedGlassHub.studiesHeading} />
        <TextModule text={stainedGlassHub.studiesNote} />
        <MediaGroup>
          {stainedGlassDesignStudies.map((study) => (
            <MediaCard
              key={study.slug}
              asset={`${DESIGN_STUDY_LABEL}: ${study.shortName}`}
              image={study.hero}
              cta={{ label: study.shortName, href: routes.stainedGlassDesign(study.slug) }}
              caption={DESIGN_STUDY_LABEL}
            />
          ))}
        </MediaGroup>

        <Headline headline={stainedGlassHub.howItIsMade.heading} />
        <TextFormatted
          blocks={[{ type: 'list', ordered: true, items: [...stainedGlassHub.howItIsMade.steps] }]}
          cta={stainedGlassHub.howItIsMade.cta}
        />

        <Headline headline={stainedGlassHub.projectsHeading} />
        <TextModule text={stainedGlassHub.projectsText} cta={stainedGlassHub.projectsCta} />

        <Headline headline={stainedGlassHub.faqHeading} />
        <TextFormatted
          blocks={stainedGlassHub.faqs.flatMap((faq) => [
            { type: 'heading' as const, level: 2 as const, text: faq.q },
            { type: 'paragraph' as const, content: faq.a },
          ])}
        />

        <Prefooter
          heading="Start with a sketch of the wall."
          mediaLabel={stainedGlassHub.heroImage.alt}
          image={stainedGlassHub.heroImage}
          {...quoteActions}
        />
      </main>
      <Footer />
    </>
  )
}
