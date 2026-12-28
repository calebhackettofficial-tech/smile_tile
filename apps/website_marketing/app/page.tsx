import type { Metadata } from 'next'

import { Carousel } from '@/components/site/Carousel'
import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { HeroModule } from '@/components/site/Hero'
import { MaterialsAccordion } from '@/components/site/MaterialsAccordion'
import { MediaCards } from '@/components/site/MediaCards'
import { News } from '@/components/site/News'
import { Stats } from '@/components/site/Stats'
import { TextModule } from '@/components/site/TextModule'
import { heroContent } from '@/content/home/hero'
import { homeDescription, homeTitle } from '@/content/home/meta'
import { missionTextContent, supplyChainTextContent } from '@/content/home/text'
import { getHomePage, headline, image, text } from '@/lib/cms'
import { routes } from '@/lib/routes'
import { socialMetadata } from '@/lib/seo'

/* absolute: the home title already carries the brand, so the layout template must not add it again. */
export async function generateMetadata(): Promise<Metadata> {
  const cms = await getHomePage()
  const title = text(cms?.seo?.title, homeTitle)
  const description = text(cms?.seo?.description, homeDescription)
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: routes.home },
    ...socialMetadata(title, description, routes.home),
  }
}

export default async function Home() {
  const cms = await getHomePage()
  return (
    <>
      <Header />
      <main id="main-content">
        <HeroModule
          {...heroContent}
          headline={headline(cms?.heroHeadline, heroContent.headline)}
          image={image(cms?.heroImage, heroContent.image)}
          // The video opens on the code still; a top photo set in the Studio replaces both.
          video={cms?.heroImage ? undefined : heroContent.video}
        />
        <TextModule
          {...missionTextContent}
          heading={text(cms?.introHeading, missionTextContent.heading)}
          text={text(cms?.introText, missionTextContent.text)}
        />
        <MediaCards />
        <Carousel />
        <TextModule
          {...supplyChainTextContent}
          heading={text(cms?.materialsHeading, supplyChainTextContent.heading)}
          text={text(cms?.materialsText, supplyChainTextContent.text)}
        />
        <MaterialsAccordion />
        <Stats />
        <News />
      </main>
      <Footer />
    </>
  )
}
