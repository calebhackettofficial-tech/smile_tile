import type { Metadata } from 'next'

import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { TextFormatted } from '@/components/site/TextFormatted'
import { routes } from '@/lib/routes'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Page not found',
  description: 'This page does not exist or has moved.',
}

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main-content">
        <TextFormatted
          heading="This page has moved or never existed"
          align="center"
          isFirst
          blocks={[
            {
              type: 'paragraph',
              content: [
                'Try the ',
                { text: 'homepage', href: routes.home },
                ', our ',
                { text: 'services', href: routes.services },
                ' or the ',
                { text: 'guides', href: routes.blog },
                `. For a quote, call or text ${site.phone.display}.`,
              ],
            },
          ]}
          cta={{ label: 'Get a quote', href: routes.contact }}
        />
      </main>
      <Footer />
    </>
  )
}
