import type { Metadata } from 'next'

import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { TextFormatted } from '@/components/site/TextFormatted'
import { termsContent } from '@/content/pages/legal'

export const metadata: Metadata = {
  title: 'Terms of Use',
  description: 'Terms of Use for the Smile Tile website, including estimates, licence information and Oregon law.',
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
