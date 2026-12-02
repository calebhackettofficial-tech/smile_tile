import { Carousel } from '@/components/site/Carousel'
import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { Hero } from '@/components/site/Hero'
import { MaterialsAccordion } from '@/components/site/MaterialsAccordion'
import { MediaCards } from '@/components/site/MediaCards'
import { News } from '@/components/site/News'
import { Stats } from '@/components/site/Stats'
import { MissionText, SupplyChainText } from '@/components/site/TextModule'

export default function Home() {
  return (
    <>
      <Header />
      <main>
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
