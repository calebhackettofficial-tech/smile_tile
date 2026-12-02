import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { Breadcrumbs } from '@/components/site/Breadcrumbs'
import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { HeroModule } from '@/components/site/Hero'
import { JsonLd } from '@/components/site/JsonLd'
import { MediaCard } from '@/components/site/MediaCard'
import { MediaGroup } from '@/components/site/MediaGroup'
import { Prefooter } from '@/components/site/Prefooter'
import { TextFormatted } from '@/components/site/TextFormatted'
import {
  DESIGN_STUDY_LABEL,
  getMosaicDesignStudy,
  mosaicDesignStudies,
} from '@/content/mosaic/mosaic'
import { quoteActions } from '@/content/pages/cta'
import { breadcrumbs } from '@/lib/breadcrumbs'
import { routes } from '@/lib/routes'
import { absoluteUrl, socialMetadata } from '@/lib/seo'
import type { JsonLdNode } from '@/lib/schema'

type Params = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return mosaicDesignStudies.map((study) => ({ slug: study.slug }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const study = getMosaicDesignStudy((await params).slug)
  if (!study) return {}
  const path = routes.mosaicDesign(study.slug)
  return {
    title: study.metaTitle,
    description: study.metaDescription,
    alternates: { canonical: path },
    ...socialMetadata(study.metaTitle, study.metaDescription, path, study.hero.src),
  }
}

export default async function MosaicDesignPage({ params }: Params) {
  const study = getMosaicDesignStudy((await params).slug)
  if (!study) notFound()

  const path = routes.mosaicDesign(study.slug)
  const index = mosaicDesignStudies.findIndex((item) => item.slug === study.slug)
  const total = mosaicDesignStudies.length
  const prevStudy = mosaicDesignStudies[(index - 1 + total) % total]!
  const nextStudy = mosaicDesignStudies[(index + 1) % total]!

  /* A design study is a CreativeWork about glass mosaic. It names no client, place or installation. */
  const creativeWork: JsonLdNode = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: study.title,
    description: study.metaDescription,
    url: absoluteUrl(path),
    mainEntityOfPage: absoluteUrl(path),
    image: absoluteUrl(study.hero.src),
    genre: DESIGN_STUDY_LABEL,
    about: { '@type': 'Thing', name: 'Custom glass mosaic' },
    isPartOf: { '@type': 'WebPage', url: absoluteUrl(routes.mosaic) },
  }

  return (
    <>
      <JsonLd data={creativeWork} />
      <Header />
      <main id="main-content">
        <Breadcrumbs crumbs={breadcrumbs.mosaicDesign(study.shortName, study.slug)} />
        <HeroModule
          isFirst
          headline={study.title}
          mediaLabel={study.hero.alt}
          image={{ ...study.hero, priority: true }}
        />
        <TextFormatted
          heading={DESIGN_STUDY_LABEL}
          align="right"
          blocks={[
            { type: 'heading', level: 2, text: 'The idea' },
            { type: 'paragraph', content: study.idea },
            { type: 'heading', level: 2, text: 'Materials' },
            {
              type: 'list',
              items: study.materials.map((spec) => [{ text: `${spec.label}: `, bold: true }, spec.value]),
            },
            { type: 'heading', level: 2, text: 'Where it works' },
            { type: 'list', items: [...study.whereItWorks] },
          ]}
        />
        <MediaGroup>
          {study.details.map((detail) => (
            <MediaCard
              key={detail.src}
              asset={detail.alt}
              image={detail}
              caption={DESIGN_STUDY_LABEL}
            />
          ))}
        </MediaGroup>
        <TextFormatted
          blocks={[
            {
              type: 'paragraph',
              content: 'This is a design study. Installed Smile Tile work is on the projects page. A mosaic like this one is made in the steps on the process page.',
            },
          ]}
          cta={{ label: 'How a mosaic is made', href: routes.mosaicProcess }}
        />
        <TextFormatted
          blocks={[
            { type: 'heading', level: 2, text: 'More design studies' },
            {
              type: 'list',
              items: [
                [{ text: 'Previous: ', bold: true }, { text: prevStudy.title, href: routes.mosaicDesign(prevStudy.slug) }],
                [{ text: 'Next: ', bold: true }, { text: nextStudy.title, href: routes.mosaicDesign(nextStudy.slug) }],
              ],
            },
          ]}
        />

        <Prefooter
          heading="Tell us about the wall you have in mind."
          mediaLabel={study.hero.alt}
          image={study.hero}
          {...quoteActions}
        />
      </main>
      <Footer />
    </>
  )
}
