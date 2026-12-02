import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { AssetPlaceholder } from '@/components/site/AssetPlaceholder'
import { Breadcrumbs } from '@/components/site/Breadcrumbs'
import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { HeroModule } from '@/components/site/Hero'
import { JsonLd } from '@/components/site/JsonLd'
import { MediaCard } from '@/components/site/MediaCard'
import { MediaGroup } from '@/components/site/MediaGroup'
import { type NewsItem, NewsModule } from '@/components/site/News'
import { Prefooter } from '@/components/site/Prefooter'
import { SiteLink } from '@/components/site/SiteLink'
import { type RichBlock, TextFormatted } from '@/components/site/TextFormatted'
import { blogIndexContent } from '@/content/pages/blog'
import { projectsPrefooter } from '@/content/pages/projects'
import { CASE_STUDY_SLUGS, getCaseStudy } from '@/content/projects/case-studies'
import { breadcrumbs } from '@/lib/breadcrumbs'
import { routes } from '@/lib/routes'
import { caseStudySchema } from '@/lib/schema'
import { socialMetadata } from '@/lib/seo'
import { SERVICES } from '@/lib/site'

import styles from './CaseStudy.module.css'

const c = (name: string): string => styles[name] ?? ''

type Params = { params: Promise<{ slug: string }> }

export const dynamicParams = false

/** Closing call to action: the shared projects prefooter (photo and quote links) with this page's question. */
const PREFOOTER_HEADING = "Planning something like this? Send a few photos and we'll take it from there."

export function generateStaticParams() {
  return CASE_STUDY_SLUGS.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const study = getCaseStudy((await params).slug)
  if (!study) return {}
  const path = routes.project(study.slug)
  return {
    title: study.metaTitle,
    description: study.metaDescription,
    alternates: { canonical: path },
    ...socialMetadata(study.metaTitle, study.metaDescription, path, study.hero.src),
  }
}

function paragraphBlocks(paragraphs: readonly string[]): RichBlock[] {
  return paragraphs.map((content) => ({ type: 'paragraph', content }))
}

export default async function ProjectPage({ params }: Params) {
  const study = getCaseStudy((await params).slug)
  if (!study) notFound()

  const path = routes.project(study.slug)
  const services = study.services.flatMap((slug) => {
    const service = SERVICES.find((entry) => entry.slug === slug)
    return service ? [service] : []
  })
  const guides: NewsItem[] = study.guides.flatMap((slug) => {
    const post = blogIndexContent.posts.find((entry) => entry.slug === slug)
    if (!post) return []
    return [
      {
        date: post.tags[0]?.label ?? 'Guide',
        title: post.title,
        mediaLabel: `Cover photo: ${post.title}`,
        ...(post.image ? { image: post.image } : {}),
        link: { href: routes.article(post.slug) },
      },
    ]
  })

  return (
    <>
      <JsonLd
        data={caseStudySchema({
          name: study.title,
          description: study.metaDescription,
          path,
          imagePath: study.hero.src,
          place: study.place,
        })}
      />
      <Header />
      <main id="main-content">
        <Breadcrumbs crumbs={breadcrumbs.project(study.title, study.slug)} />

        {study.hero.orientation === 'portrait' ? (
          <section className={c('split')} data-hero="true">
            <div className={c('splitMedia')}>
              <AssetPlaceholder
                label={study.hero.alt}
                image={{ ...study.hero, priority: true }}
                sizes="(min-width: 1081px) 40vw, 100vw"
                className={c('splitAsset')}
                style={{ aspectRatio: '4 / 5' }}
              />
            </div>
            <div className={c('splitText')}>
              <h1 className={c('title')}>{study.title}</h1>
              <p className={c('summary')}>{study.summary}</p>
            </div>
          </section>
        ) : (
          <>
            <HeroModule mediaLabel={study.hero.alt} image={study.hero} headline={study.title} />
            <div className={c('summaryStandalone')}>
              <p className={c('summary')}>{study.summary}</p>
            </div>
          </>
        )}

        <section className={c('facts')} aria-label="Job details">
          <dl className={c('factList')}>
            <div className={c('fact')}>
              <dt className={c('factTerm')}>Place</dt>
              <dd className={c('factValue')}>
                {study.citySlug ? (
                  <SiteLink href={routes.location(study.citySlug)} color="inherit" underline="hover">
                    {study.place}
                  </SiteLink>
                ) : (
                  study.place
                )}
              </dd>
            </div>
            <div className={c('fact')}>
              <dt className={c('factTerm')}>Services</dt>
              <dd className={c('factValue')}>
                <ul className={c('factLinks')}>
                  {services.map((service) => (
                    <li key={service.slug}>
                      <SiteLink href={routes.service(service.slug)} color="inherit" underline="hover">
                        {service.name}
                      </SiteLink>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
            {study.spec.map((spec) => (
              <div key={spec.label} className={c('fact')}>
                <dt className={c('factTerm')}>{spec.label}</dt>
                <dd className={c('factValue')}>{spec.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <TextFormatted
          heading={study.brief.heading}
          blocks={paragraphBlocks(study.brief.paragraphs)}
        />

        <TextFormatted
          heading={study.process.heading}
          blocks={[{ type: 'paragraph', content: study.process.intro }]}
        />
        <ol className={c('steps')}>
          {study.process.steps.map((step) => (
            <li key={step.title} className={c('step')}>
              <p className={c('stepText')}>
                <strong>{step.title}.</strong> {step.text}
              </p>
              {step.image && (
                <figure className={c('stepFigure')}>
                  <AssetPlaceholder
                    label={step.image.alt}
                    image={step.image}
                    sizes="(min-width: 1081px) 40vw, 100vw"
                    className={c('stepAsset')}
                    style={{ aspectRatio: '4 / 3' }}
                  />
                  <figcaption className={c('caption')}>How this step is built (illustration)</figcaption>
                </figure>
              )}
            </li>
          ))}
        </ol>

        {study.look && (
          <>
            <TextFormatted
              heading={study.look.heading}
              blocks={[{ type: 'paragraph', content: study.look.text }]}
            />
            <figure className={c('lookFigure')}>
              <AssetPlaceholder
                label={study.look.palette.alt}
                image={study.look.palette}
                sizes="(min-width: 1081px) 80vw, 100vw"
                className={c('lookAsset')}
                style={{ aspectRatio: '3 / 2' }}
              />
              <figcaption className={c('caption')}>Material palette (illustration)</figcaption>
            </figure>
          </>
        )}

        <TextFormatted
          heading={study.outcome.heading}
          blocks={paragraphBlocks(study.outcome.paragraphs)}
        />
        <MediaGroup layout="equal">
          {study.outcome.gallery.map((photo) => (
            <MediaCard key={photo.src} asset={photo.alt} image={photo} shape="portrait" />
          ))}
        </MediaGroup>

        {guides.length > 0 && (
          <NewsModule
            heading="Related guides"
            cta={{ label: 'All guides', href: routes.blog }}
            items={guides}
          />
        )}

        <Prefooter {...projectsPrefooter} heading={PREFOOTER_HEADING} />

        <nav className={c('back')} aria-label="Projects">
          <SiteLink href={routes.projects} color="inherit" underline="hover">
            Back to all projects
          </SiteLink>
        </nav>
      </main>
      <Footer />
    </>
  )
}
