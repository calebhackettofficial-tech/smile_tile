import { Breadcrumbs } from '@/components/site/Breadcrumbs'
import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { HeroModule } from '@/components/site/Hero'
import { QuoteModule } from '@/components/site/QuoteForm'
import { TextModule } from '@/components/site/TextModule'
import { contactHero, contactIntro, contactMetadata } from '@/content/pages/contact'
import { breadcrumbs } from '@/lib/breadcrumbs'
import { routes } from '@/lib/routes'

export const metadata = contactMetadata

export default function ContactPage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Breadcrumbs crumbs={breadcrumbs.page('Contact', routes.contact)} />
        <HeroModule {...contactHero} />
        <TextModule {...contactIntro} />
        <QuoteModule />
      </main>
      <Footer />
    </>
  )
}
