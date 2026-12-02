import type { Metadata } from 'next'

import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { TextFormatted } from '@/components/site/TextFormatted'
import { routes } from '@/lib/routes'

export const metadata: Metadata = {
  title: 'Page not found',
  description: 'Placeholder message for a page that does not exist.',
}

export default function NotFound() {
  return (
    <>
      <Header />
      <main>
        <TextFormatted
          heading="Page not found"
          align="center"
          isFirst
          blocks={[
            {
              type: 'paragraph',
              content: [
                'Placeholder message: this page does not exist or has moved. ',
                { text: 'Back to the homepage', href: routes.home },
              ],
            },
          ]}
        />
      </main>
      <Footer />
    </>
  )
}
