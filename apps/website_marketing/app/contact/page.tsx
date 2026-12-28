import type { Metadata } from 'next'

import { Breadcrumbs } from '@/components/site/Breadcrumbs'
import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { HeroModule } from '@/components/site/Hero'
import { QuoteModule } from '@/components/site/QuoteForm'
import { TextModule } from '@/components/site/TextModule'
import {
  contactDescription,
  contactHero,
  contactIntro,
  contactTitle,
} from '@/content/pages/contact'
import { breadcrumbs } from '@/lib/breadcrumbs'
import { getContactPage, headline, image, text } from '@/lib/cms'
import { routes } from '@/lib/routes'
import { socialMetadata } from '@/lib/seo'

export async function generateMetadata(): Promise<Metadata> {
  const cms = await getContactPage()
  const title = text(cms?.seo?.title, contactTitle)
  const description = text(cms?.seo?.description, contactDescription)
  return {
    title,
    description,
    alternates: { canonical: routes.contact },
    ...socialMetadata(title, description, routes.contact),
  }
}

export default async function ContactPage() {
  const cms = await getContactPage()
  return (
    <>
      <Header />
      <main id="main-content">
        <Breadcrumbs crumbs={breadcrumbs.page('Contact', routes.contact)} />
        <HeroModule
          {...contactHero}
          headline={headline(cms?.headline, contactHero.headline)}
          image={image(cms?.heroImage, contactHero.image)}
        />
        <TextModule {...contactIntro} text={text(cms?.intro, contactIntro.text)} />
        <QuoteModule />
      </main>
      <Footer />
    </>
  )
}
