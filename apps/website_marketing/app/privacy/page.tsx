import type { Metadata } from 'next'

import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { HeroModule } from '@/components/site/Hero'
import { TextFormatted } from '@/components/site/TextFormatted'
import { privacyContent, privacyHero } from '@/content/pages/legal'
import { routes } from '@/lib/routes'
import { socialMetadata } from '@/lib/seo'

const privacyTitle = 'Privacy Policy for Project Requests and Site Visits'
const privacyDescription =
  'How Smile Tile collects, uses and keeps the information you send through this site, including project requests and Oregon privacy rights.'

export const metadata: Metadata = {
  title: privacyTitle,
  description: privacyDescription,
  alternates: { canonical: routes.privacy },
  ...socialMetadata(privacyTitle, privacyDescription, routes.privacy),
}

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <HeroModule {...privacyHero} />
        <TextFormatted {...privacyContent} />
      </main>
      <Footer />
    </>
  )
}
