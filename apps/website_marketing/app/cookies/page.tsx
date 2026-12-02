import type { Metadata } from 'next'

import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { TextFormatted } from '@/components/site/TextFormatted'
import { cookiesContent } from '@/content/pages/legal'

export const metadata: Metadata = {
  title: 'Cookies Policy',
  description: 'Placeholder description of the Cookies Policy page.',
}

export default function CookiesPage() {
  return (
    <>
      <Header />
      <main>
        <TextFormatted {...cookiesContent} />
      </main>
      <Footer />
    </>
  )
}
