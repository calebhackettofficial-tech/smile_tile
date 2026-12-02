import type { Metadata } from 'next'

import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { TextFormatted } from '@/components/site/TextFormatted'
import { termsContent } from '@/content/pages/legal'

export const metadata: Metadata = {
  title: 'Terms of Use',
  description: 'Placeholder description of the Terms of Use page.',
}

export default function TermsPage() {
  return (
    <>
      <Header />
      <main>
        <TextFormatted {...termsContent} />
      </main>
      <Footer />
    </>
  )
}
