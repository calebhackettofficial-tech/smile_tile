import type { Metadata } from 'next'

import { CareersBody } from '@/components/site/CareersBody'
import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { careersContent } from '@/content/pages/careers'

export const metadata: Metadata = {
  title: 'Careers',
  description: 'Placeholder description of open roles and working at the company.',
}

/* CareersBody always renders its title as the page h1; it has no isFirst prop. */
export default function CareersPage() {
  return (
    <>
      <Header />
      <main>
        <CareersBody {...careersContent} />
      </main>
      <Footer />
    </>
  )
}
