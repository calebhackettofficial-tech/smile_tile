import type { Metadata } from 'next'

import { Footer } from '@/components/site/Footer'
import { HeroModule } from '@/components/site/Hero'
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
        <HeroModule
          mediaLabel="404: tiled shower wall with mosaic 404 inlay, 16:9"
          mediaAspect={16 / 9}
          image={{
            src: '/images/site/not-found/hero.webp',
            alt: 'Tiled shower wall with darker mosaic tiles set into the pattern to spell 404',
            priority: true,
          }}
          headline="This page has moved or never existed"
          cta={{ label: 'Start your project', href: routes.contact }}
          isFirst
        />
        <TextFormatted
          align="center"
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
                `. To start a project, call ${site.phone.display}.`,
              ],
            },
          ]}
        />
      </main>
      <Footer />
    </>
  )
}
