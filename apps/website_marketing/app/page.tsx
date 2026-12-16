import type { Metadata } from 'next'

import { Carousel } from '@/components/site/Carousel'
import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { Hero } from '@/components/site/Hero'
import { MaterialsAccordion } from '@/components/site/MaterialsAccordion'
import { MediaCards } from '@/components/site/MediaCards'
import { News } from '@/components/site/News'
import { Stats } from '@/components/site/Stats'
import { MissionText, SupplyChainText } from '@/components/site/TextModule'
import { routes } from '@/lib/routes'
import { socialMetadata } from '@/lib/seo'
import { site } from '@/lib/site'

const homeTitle = 'Tile Showers & Bathroom Remodels in Eugene, OR | Smile Tile'
const homeDescription =
  'Custom tile showers, bathroom and kitchen remodels, and mosaic and glass tile art from Smile Tile. Licensed Oregon contractor, CCB #' + site.license.number + ', in Creswell.'

/* absolute: the home title already carries the brand, so the layout template must not add it again. */
export const metadata: Metadata = {
  title: { absolute: homeTitle },
  description: homeDescription,
  alternates: { canonical: routes.home },
  ...socialMetadata(homeTitle, homeDescription, routes.home),
}

export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Hero />
        <MissionText />
        <MediaCards />
        <Carousel />
        <SupplyChainText />
        <MaterialsAccordion />
        <Stats />
        <News />
      </main>
      <Footer />
    </>
  )
}
