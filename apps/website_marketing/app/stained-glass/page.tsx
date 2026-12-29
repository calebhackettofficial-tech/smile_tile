import type { Metadata } from 'next'

import { Breadcrumbs } from '@/components/site/Breadcrumbs'
import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { HeroModule } from '@/components/site/Hero'
import { Headline } from '@/components/site/Headline'
import { JsonLd } from '@/components/site/JsonLd'
import { MaterialsAccordionModule } from '@/components/site/MaterialsAccordion'
import { Prefooter } from '@/components/site/Prefooter'
import { TextFormatted } from '@/components/site/TextFormatted'
import { TextModule } from '@/components/site/TextModule'
import {
  artPhotos,
  doveHero,
  stainedGlassHub,
  stainedGlassHubMeta,
} from '@/content/stained-glass/stained-glass'
import { quoteActions } from '@/content/pages/cta'
import { breadcrumbs } from '@/lib/breadcrumbs'
import {
  getStainedGlassPage,
  hasQuestionAndAnswer,
  hasTitleAndText,
  headline,
  image,
  list,
  text,
} from '@/lib/cms'
import { routes } from '@/lib/routes'
import { faqPageSchema, type JsonLdNode } from '@/lib/schema'
import { absoluteUrl, socialMetadata } from '@/lib/seo'

export async function generateMetadata(): Promise<Metadata> {
  const cms = await getStainedGlassPage()
  const title = text(cms?.seo?.title, stainedGlassHubMeta.title)
  const description = text(cms?.seo?.description, stainedGlassHubMeta.description)
  return {
    title,
    description,
    alternates: { canonical: routes.stainedGlass },
    // Share images must be local files; a Sanity hero does not replace the share image.
    ...socialMetadata(title, description, routes.stainedGlass, '/images/guides/dove-niche-wide.webp'),
  }
}

const webPage: JsonLdNode = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: stainedGlassHubMeta.title,
  description: stainedGlassHubMeta.description,
  url: absoluteUrl(routes.stainedGlass),
  about: { '@type': 'Thing', name: 'Stained glass and tile art' },
}

export default async function StainedGlassHubPage() {
  const cms = await getStainedGlassPage()
  const heroImage = image(cms?.heroImage, doveHero.image)
  const faqs = list(cms?.faqs, hasQuestionAndAnswer, stainedGlassHub.faqs).map((faq) => ({
    q: faq.q ?? '',
    a: faq.a ?? '',
  }))
  const whatWeMake = list(cms?.whatWeMake, hasTitleAndText, []).map((item) => ({
    title: item.title ?? '',
    description: item.text ?? '',
  }))
  const steps = list(
    cms?.howItIsMade,
    (step) => step.trim() !== '',
    stainedGlassHub.howItIsMade.steps
  )
  return (
    <>
      <JsonLd data={webPage} />
      <JsonLd data={faqPageSchema(faqs.map((faq) => ({ question: faq.q, answer: faq.a })))} />
      <Header />
      <main id="main-content">
        <Breadcrumbs crumbs={breadcrumbs.stainedGlass()} />
        <HeroModule
          isFirst
          headline={headline(cms?.headline, stainedGlassHub.headline)}
          // The button also keeps the headline clear of the video's pause button on phones.
          cta={{ label: 'See what we make', action: 'scroll-next' }}
          mediaLabel={heroImage.alt}
          image={{ ...heroImage, priority: true }}
          // The video opens on the code still; a top photo set in the Studio replaces both.
          video={cms?.heroImage?.url ? undefined : doveHero.video}
        />
        <TextModule text={text(cms?.intro, stainedGlassHub.intro)} />

        <Headline headline={stainedGlassHub.whatWeMake.heading} />
        <MaterialsAccordionModule
          items={
            whatWeMake.length > 0
              ? // Photos are matched by title, so items can be added or reordered in the Studio.
                whatWeMake.map((item) => ({
                  ...item,
                  image:
                    stainedGlassHub.whatWeMake.items.find(({ title }) => title === item.title)?.image ??
                    artPhotos.doveNiche,
                }))
              : stainedGlassHub.whatWeMake.items.map((item) => ({
                  title: item.title,
                  description: item.description,
                  image: item.image,
                }))
          }
        />

        <Headline headline={stainedGlassHub.howItIsMade.heading} />
        <TextFormatted
          blocks={[{ type: 'list', ordered: true, items: steps }]}
          cta={stainedGlassHub.howItIsMade.cta}
        />

        <Headline headline={stainedGlassHub.projectsHeading} />
        <TextModule text={text(cms?.projectsText, stainedGlassHub.projectsText)} cta={stainedGlassHub.projectsCta} />

        <Headline headline={stainedGlassHub.faqHeading} />
        <TextFormatted
          blocks={faqs.flatMap((faq) => [
            { type: 'heading' as const, level: 2 as const, text: faq.q },
            { type: 'paragraph' as const, content: faq.a },
          ])}
        />

        <Prefooter
          heading="Start with a sketch of the wall."
          mediaLabel={artPhotos.vineTile.alt}
          image={{ src: '/images/projects/shower-niche-vine-tile.webp', alt: artPhotos.vineTile.alt }}
          {...quoteActions}
        />
      </main>
      <Footer />
    </>
  )
}
