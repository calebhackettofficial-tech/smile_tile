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
  getStainedGlassDesignStudy,
  stainedGlassDesignStudies,
} from '@/content/stained-glass/stained-glass'
import { quoteActions } from '@/content/pages/cta'
import { breadcrumbs } from '@/lib/breadcrumbs'
import { routes } from '@/lib/routes'
import { absoluteUrl, socialMetadata } from '@/lib/seo'
import type { JsonLdNode } from '@/lib/schema'

type Params = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return stainedGlassDesignStudies.map((study) => ({ slug: study.slug }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const study = getStainedGlassDesignStudy((await params).slug)
  if (!study) return {}
  const path = routes.stainedGlassDesign(study.slug)
  return {
    title: study.metaTitle,
    description: study.metaDescription,
    alternates: { canonical: path },
    ...socialMetadata(study.metaTitle, study.metaDescription, path, study.hero.src),
  }
}

export default async function StainedGlassDesignPage({ params }: Params) {
  const study = getStainedGlassDesignStudy((await params).slug)
  if (!study) notFound()

  const path = routes.stainedGlassDesign(study.slug)
  const index = stainedGlassDesignStudies.findIndex((item) => item.slug === study.slug)
  const total = stainedGlassDesignStudies.length
  const prevStudy = stainedGlassDesignStudies[(index - 1 + total) % total]!
  const nextStudy = stainedGlassDesignStudies[(index + 1) % total]!
  const hasSiblings = total > 1

  /* A design study is a CreativeWork about stained glass. It names no client, place or installation. */
  const creativeWork: JsonLdNode = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: study.title,
    description: study.metaDescription,
    url: absoluteUrl(path),
    mainEntityOfPage: absoluteUrl(path),
    image: absoluteUrl(study.hero.src),
    genre: DESIGN_STUDY_LABEL,
    about: { '@type': 'Thing', name: 'Stained glass' },
    isPartOf: { '@type': 'WebPage', url: absoluteUrl(routes.stainedGlass) },
  }

  return (
    <>
      <JsonLd data={creativeWork} />
      <Header />
      <main id="main-content">
        <Breadcrumbs crumbs={breadcrumbs.stainedGlassDesign(study.shortName, study.slug)} />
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
              content: 'This is a design study. Installed Smile Tile work is on the projects page. A panel like this one is made in the steps on the process page.',
            },
          ]}
          cta={{ label: 'How a panel is made', href: routes.stainedGlassProcess }}
        />
        {hasSiblings && (
          <TextFormatted
            blocks={[
              { type: 'heading', level: 2, text: 'More design studies' },
              {
                type: 'list',
                items: [
                  [{ text: 'Previous: ', bold: true }, { text: prevStudy.title, href: routes.stainedGlassDesign(prevStudy.slug) }],
                  [{ text: 'Next: ', bold: true }, { text: nextStudy.title, href: routes.stainedGlassDesign(nextStudy.slug) }],
                ],
              },
            ]}
          />
        )}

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
