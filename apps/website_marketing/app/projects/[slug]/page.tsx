import type { Metadata } from 'next'
import { notFound, redirect } from 'next/navigation'

import { AssetPlaceholder } from '@/components/site/AssetPlaceholder'
import { Breadcrumbs } from '@/components/site/Breadcrumbs'
import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { HeroModule } from '@/components/site/Hero'
import { JsonLd } from '@/components/site/JsonLd'
import { type NewsItem, NewsModule } from '@/components/site/News'
import { PhotoCarousel } from '@/components/site/PhotoCarousel'
import { Prefooter } from '@/components/site/Prefooter'
import { SiteLink } from '@/components/site/SiteLink'
import { type RichBlock, TextFormatted } from '@/components/site/TextFormatted'
import { blogIndexContent } from '@/content/pages/blog'
import { projectsPrefooter } from '@/content/pages/projects'
import { CASE_STUDY_SLUGS, getCaseStudy } from '@/content/projects/case-studies'
import {
  getProjectEntries,
  getProjectEntry,
  type ProjectEntry,
} from '@/content/projects/cms-projects'
import { breadcrumbs } from '@/lib/breadcrumbs'
import { cmsShareImage } from '@/lib/cms'
import { routes } from '@/lib/routes'
import { caseStudySchema } from '@/lib/schema'
import { socialMetadata } from '@/lib/seo'
import { SERVICES } from '@/lib/site'

import styles from './CaseStudy.module.css'

const c = (name: string): string => styles[name] ?? ''

type Params = { params: Promise<{ slug: string }> }

/** Case studies are built up front; a project added in the Studio is rendered on its first visit. */
export const dynamicParams = true

/** Closing call to action: the shared projects prefooter (photo and quote links) with this page's question. */
const PREFOOTER_HEADING = 'Planning something like this? Tell us about the room.'

export async function generateStaticParams() {
  const added = await getProjectEntries()
  return [...CASE_STUDY_SLUGS, ...added.map((entry) => entry.slug)].map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params
  const study = getCaseStudy(slug)
  if (!study) {
    const entry = await getProjectEntry(slug)
    if (!entry) return {}
    const path = routes.project(entry.slug)
    return {
      title: entry.metaTitle,
      description: entry.metaDescription,
      alternates: { canonical: path },
      ...socialMetadata(
        entry.metaTitle,
        entry.metaDescription,
        path,
        cmsShareImage(entry.photos[0])
      ),
    }
  }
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

/** A project added in the Studio: the photos, the place and job, and what the crew wrote. */
function AddedProject({ entry }: { entry: ProjectEntry }) {
  const [main] = entry.photos
  return (
    <>
      <JsonLd
        data={caseStudySchema({
          name: entry.title,
          description: entry.metaDescription,
          path: routes.project(entry.slug),
          imagePath: main.src,
          place: entry.place,
        })}
      />
      <Header />
      <main id="main-content">
        <Breadcrumbs crumbs={breadcrumbs.project(entry.title, entry.slug)} />
        <HeroModule
          mediaLabel={main.alt}
          image={{ ...main, priority: true }}
          headline={entry.title}
        />
        <section className={c('facts')} aria-label="Job details">
          <dl className={c('factList')}>
            <div className={c('fact')}>
              <dt className={c('factTerm')}>Place</dt>
              <dd className={c('factValue')}>
                {entry.city ? (
                  <SiteLink href={routes.location(entry.city.slug)} color="inherit" underline="hover">
                    {entry.place}
                  </SiteLink>
                ) : (
                  entry.place
                )}
              </dd>
            </div>
            {entry.service && (
              <div className={c('fact')}>
                <dt className={c('factTerm')}>Service</dt>
                <dd className={c('factValue')}>
                  <SiteLink href={routes.service(entry.service.slug)} color="inherit" underline="hover">
                    {entry.service.name}
                  </SiteLink>
                </dd>
              </div>
            )}
          </dl>
        </section>
        <TextFormatted heading="The job" blocks={paragraphBlocks(entry.paragraphs)} />
        <PhotoCarousel photos={entry.photos} label={`${entry.title}: photos`} />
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

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params
  const study = getCaseStudy(slug)
  if (!study) {
    const entry = await getProjectEntry(slug)
    if (!entry) notFound()
    // The title was edited since this link was made. Temporary, so it can be edited back.
    if (entry.slug !== slug) redirect(routes.project(entry.slug))
    return <AddedProject entry={entry} />
  }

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

        <HeroModule mediaLabel={study.hero.alt} image={study.hero} headline={study.title} />
        <div className={c('summaryStandalone')}>
          <p className={c('summary')}>{study.summary}</p>
        </div>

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
        <PhotoCarousel photos={study.outcome.gallery} label={`${study.title}: photos`} />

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
