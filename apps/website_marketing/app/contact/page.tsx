import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { Headline } from '@/components/site/Headline'
import { QuoteModule } from '@/components/site/QuoteForm'
import { TextModule } from '@/components/site/TextModule'
import { contactHeadline, contactIntro, contactMetadata } from '@/content/pages/contact'

export const metadata = contactMetadata

export default function ContactPage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Headline {...contactHeadline} />
        <TextModule {...contactIntro} />
        <QuoteModule />
      </main>
      <Footer />
    </>
  )
}
