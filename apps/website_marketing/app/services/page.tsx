import type { Metadata } from 'next'

import { Breadcrumbs } from '@/components/site/Breadcrumbs'
import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { Headline } from '@/components/site/Headline'
import { MediaCard } from '@/components/site/MediaCard'
import { MediaGroup } from '@/components/site/MediaGroup'
import { Prefooter } from '@/components/site/Prefooter'
import { TextModule } from '@/components/site/TextModule'
import {
  servicesArea,
  servicesCards,
  servicesHeadline,
  servicesIntro,
  servicesPrefooter,
} from '@/content/pages/services'
import { breadcrumbs } from '@/lib/breadcrumbs'
import { routes } from '@/lib/routes'
import { socialMetadata } from '@/lib/seo'
import { site } from '@/lib/site'

const servicesTitle = 'Tile Showers, Bathrooms and Kitchens'
const servicesDescription =
  'Custom tile showers, bathroom and kitchen remodeling, and mosaic and glass tile art from Smile Tile in Lane County, Oregon. Oregon CCB #' + site.license.number + '.'

export const metadata: Metadata = {
  title: servicesTitle,
  description: servicesDescription,
  alternates: { canonical: routes.services },
  ...socialMetadata(servicesTitle, servicesDescription, routes.services),
}

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Breadcrumbs crumbs={breadcrumbs.services()} />
        <Headline {...servicesHeadline} />
        <TextModule {...servicesIntro} />
        <MediaGroup layout="equal">
          {servicesCards.map((card) => (
            <MediaCard key={card.asset} {...card} />
          ))}
        </MediaGroup>
        <TextModule {...servicesArea} />
        <Prefooter {...servicesPrefooter} />
      </main>
      <Footer />
    </>
  )
}
