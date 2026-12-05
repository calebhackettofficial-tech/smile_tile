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
  projectsMetadata,
  projectsPrefooter,
} from '@/content/pages/projects'
import { breadcrumbs } from '@/lib/breadcrumbs'
import { routes } from '@/lib/routes'

export const metadata = projectsMetadata

export default function ProjectsPage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Breadcrumbs crumbs={breadcrumbs.page('Projects', routes.projects)} />
        <HeroModule {...projectsHero} />
        <TextModule {...projectsIntro} />
        <Headline {...caseStudiesHeadline} />
        <MediaGroup layout={caseStudiesGroup.layout}>
          {caseStudiesGroup.cards.map((card) => (
            <MediaCard key={card.asset} {...card} />
          ))}
        </MediaGroup>
        <TextModule {...oakridgeText} />
        <MediaGroup layout={oakridgeGroup.layout}>
          {oakridgeGroup.cards.map((card) => (
            <MediaCard key={card.asset} {...card} />
          ))}
        </MediaGroup>
        <TextModule {...blackBathText} />
        <MediaGroup layout={blackBathGroup.layout}>
          {blackBathGroup.cards.map((card) => (
            <MediaCard key={card.asset} {...card} />
          ))}
        </MediaGroup>
        <TextModule {...galleryText} />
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
