import type { Metadata } from 'next'

import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { HeroModule } from '@/components/site/Hero'
import { TextFormatted } from '@/components/site/TextFormatted'
import { termsContent, termsHero } from '@/content/pages/legal'
import { routes } from '@/lib/routes'
import { socialMetadata } from '@/lib/seo'

const termsTitle = 'Terms of Use for Smile Tile Estimates and Website'
const termsDescription =
  'Terms of Use for the Smile Tile website, including estimates, licence information and Oregon law.'

export const metadata: Metadata = {
  title: termsTitle,
  description: termsDescription,
  alternates: { canonical: routes.terms },
  ...socialMetadata(termsTitle, termsDescription, routes.terms),
}

export default function TermsPage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <HeroModule {...termsHero} />
        <TextFormatted {...termsContent} />
      </main>
      <Footer />
    </>
  )
}
