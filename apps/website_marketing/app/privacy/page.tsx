import type { Metadata } from 'next'

import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { TextFormatted } from '@/components/site/TextFormatted'
import { privacyContent } from '@/content/pages/legal'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How Smile Tile collects, uses and keeps the information you send through this site, including quote requests and Oregon privacy rights.',
}

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main>
        <TextFormatted {...privacyContent} />
      </main>
      <Footer />
    </>
  )
}
