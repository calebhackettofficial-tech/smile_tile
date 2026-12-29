import type { Metadata } from 'next'

import { Breadcrumbs } from '@/components/site/Breadcrumbs'
import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { HeroModule } from '@/components/site/Hero'
import { MediaGroup } from '@/components/site/MediaGroup'
import { MediaCard } from '@/components/site/MediaCard'
import { Prefooter } from '@/components/site/Prefooter'
import { Headline } from '@/components/site/Headline'
import { TextModule } from '@/components/site/TextModule'
import {
  blackBathGroup,
  blackBathText,
  caseStudiesGroup,
  caseStudiesHeadline,
  galleryGroup,
  galleryText,
  oakridgeGroup,
  oakridgeText,
  projectsHero,
  projectsIntro,
  projectsDescription,
  projectsPrefooter,
  projectsTitle,
} from '@/content/pages/projects'
import { contractingTeaser } from '@/content/pages/general-contracting'
import { getProjectEntries, projectCard } from '@/content/projects/cms-projects'
import { breadcrumbs } from '@/lib/breadcrumbs'
import { getProjectsPage, headline, image, text } from '@/lib/cms'
import { routes } from '@/lib/routes'
import { socialMetadata } from '@/lib/seo'

export async function generateMetadata(): Promise<Metadata> {
  const cms = await getProjectsPage()
  const title = text(cms?.seo?.title, projectsTitle)
  const description = text(cms?.seo?.description, projectsDescription)
  return {
    title,
    description,
    alternates: { canonical: routes.projects },
    ...socialMetadata(title, description, routes.projects),
  }
}

/** A section heading and text from Sanity, over the code copy. */
function section(
  cms: { title?: string | null; text?: string | null } | null | undefined,
  fallback: { heading: string; text: string }
) {
  return { heading: text(cms?.title, fallback.heading), text: text(cms?.text, fallback.text) }
}

export default async function ProjectsPage() {
  const [cms, added] = await Promise.all([getProjectsPage(), getProjectEntries()])
  // Projects added in the Studio come first, newest first, then the written case studies.
  const cards = [...added.map(projectCard), ...caseStudiesGroup.cards]
  return (
    <>
      <Header />
      <main id="main-content">
        <Breadcrumbs crumbs={breadcrumbs.page('Projects', routes.projects)} />
        <HeroModule
          {...projectsHero}
          headline={headline(cms?.headline, projectsHero.headline)}
          image={image(cms?.heroImage, projectsHero.image)}
        />
        <TextModule {...projectsIntro} text={text(cms?.intro, projectsIntro.text)} />
        <Headline {...caseStudiesHeadline} />
        <MediaGroup layout={caseStudiesGroup.layout}>
          {cards.map((card) => (
            <MediaCard key={card.cta && 'href' in card.cta ? card.cta.href : card.asset} {...card} />
          ))}
        </MediaGroup>
        <TextModule {...contractingTeaser} />
        <TextModule {...section(cms?.oakridge, oakridgeText)} />
        <MediaGroup layout={oakridgeGroup.layout}>
          {oakridgeGroup.cards.map((card) => (
            <MediaCard key={card.asset} {...card} />
          ))}
        </MediaGroup>
        <TextModule {...section(cms?.blackBath, blackBathText)} />
        <MediaGroup layout={blackBathGroup.layout}>
          {blackBathGroup.cards.map((card) => (
            <MediaCard key={card.asset} {...card} />
          ))}
        </MediaGroup>
        <TextModule {...section(cms?.gallery, galleryText)} />
        <MediaGroup layout={galleryGroup.layout}>
          {galleryGroup.cards.map((card) => (
            <MediaCard key={card.asset} {...card} />
          ))}
        </MediaGroup>
        <Prefooter {...projectsPrefooter} />
      </main>
      <Footer />
    </>
  )
}
