import type { Metadata } from 'next'
import { Fragment } from 'react'

import { Breadcrumbs } from '@/components/site/Breadcrumbs'
import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { Headline } from '@/components/site/Headline'
import { MediaCard } from '@/components/site/MediaCard'
import { MediaGroup } from '@/components/site/MediaGroup'
import { Prefooter } from '@/components/site/Prefooter'
import { TextFormatted } from '@/components/site/TextFormatted'
import { TextModule } from '@/components/site/TextModule'
import {
  locationGroups,
  locationsHeadline,
  locationsIntro,
  locationsMeta,
  locationsPrefooter,
} from '@/content/pages/locations'
import { breadcrumbs } from '@/lib/breadcrumbs'
import { socialMetadata } from '@/lib/seo'

export const metadata: Metadata = {
  title: locationsMeta.title,
  description: locationsMeta.description,
  alternates: { canonical: locationsMeta.canonical },
  ...socialMetadata(locationsMeta.title, locationsMeta.description, locationsMeta.canonical),
}

export default function LocationsPage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Breadcrumbs crumbs={breadcrumbs.locations()} />
        <Headline {...locationsHeadline} />
        <TextModule {...locationsIntro} />
        {locationGroups.map((group) => (
          <Fragment key={group.title}>
            <TextFormatted
              align="left"
              blocks={[{ type: 'heading', level: 2, text: group.title }]}
            />
            <MediaGroup layout="equal">
              {group.cards.map((card) => (
                <MediaCard key={card.asset} {...card} />
              ))}
            </MediaGroup>
          </Fragment>
        ))}
        <Prefooter {...locationsPrefooter} />
      </main>
      <Footer />
    </>
  )
}
