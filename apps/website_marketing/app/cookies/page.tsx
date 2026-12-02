import type { Metadata } from 'next'

import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { HeroModule } from '@/components/site/Hero'
import { TextFormatted } from '@/components/site/TextFormatted'
import { cookiesContent, cookiesHero } from '@/content/pages/legal'
import { routes } from '@/lib/routes'
import { socialMetadata } from '@/lib/seo'

const cookiesTitle = 'Cookies Policy for the Smile Tile Website'
const cookiesDescription =
  'The cookies and browser storage the Smile Tile website uses, and how to manage them.'

export const metadata: Metadata = {
  title: cookiesTitle,
  description: cookiesDescription,
  alternates: { canonical: routes.cookies },
  ...socialMetadata(cookiesTitle, cookiesDescription, routes.cookies),
}

export default function CookiesPage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <HeroModule {...cookiesHero} />
        <TextFormatted {...cookiesContent} />
      </main>
      <Footer />
    </>
  )
}
