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
          mediaLabel="Curbless tile shower, 16:9"
          mediaAspect={16 / 9}
          image={{
            src: '/images/projects/white-oak-shower-glass-door-double.webp',
            alt: 'Walk-in shower with a glass door, two brass shower heads and white handmade wall tile',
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
