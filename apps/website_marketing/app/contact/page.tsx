import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { HeroModule } from '@/components/site/Hero'
import { QuoteModule } from '@/components/site/QuoteForm'
import { TextModule } from '@/components/site/TextModule'
import { contactHero, contactIntro, contactMetadata } from '@/content/pages/contact'

export const metadata = contactMetadata

export default function ContactPage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <HeroModule {...contactHero} />
        <TextModule {...contactIntro} />
        <QuoteModule />
      </main>
      <Footer />
    </>
  )
}
