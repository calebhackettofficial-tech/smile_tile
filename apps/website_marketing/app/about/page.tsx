import { Breadcrumbs } from '@/components/site/Breadcrumbs'
import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { HeroModule } from '@/components/site/Hero'
import { MaterialsAccordionModule } from '@/components/site/MaterialsAccordion'
import { TextFormatted } from '@/components/site/TextFormatted'
import { Prefooter } from '@/components/site/Prefooter'
import { TextModule } from '@/components/site/TextModule'
import {
  aboutCredentials,
  aboutHero,
  aboutHowWeWork,
  aboutMission,
  aboutMetadata,
  aboutPrefooter,
  aboutServiceArea,
} from '@/content/pages/about'
import { breadcrumbs } from '@/lib/breadcrumbs'
import { routes } from '@/lib/routes'

export const metadata = aboutMetadata

export default function AboutPage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Breadcrumbs crumbs={breadcrumbs.page('About', routes.about)} />
        <HeroModule {...aboutHero} />
        <TextModule {...aboutMission} />
        <MaterialsAccordionModule {...aboutHowWeWork} />
        <TextFormatted {...aboutServiceArea} />
        <TextFormatted {...aboutCredentials} />
        <Prefooter {...aboutPrefooter} />
      </main>
      <Footer />
    </>
  )
}
