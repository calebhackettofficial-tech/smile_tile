import type { Metadata } from 'next'

import { BlogIndex } from '@/components/site/BlogIndex'
import { Breadcrumbs } from '@/components/site/Breadcrumbs'
import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { HeroModule } from '@/components/site/Hero'
import { JsonLd } from '@/components/site/JsonLd'
import { Prefooter } from '@/components/site/Prefooter'
import { blogIndexContent } from '@/content/pages/blog'
import { quoteActions } from '@/content/pages/cta'
import { breadcrumbs } from '@/lib/breadcrumbs'
import { routes } from '@/lib/routes'
import { itemListSchema } from '@/lib/schema'
import { absoluteUrl, DEFAULT_SHARE_IMAGE, socialMetadata } from '@/lib/seo'

const blogTitle = 'Tile and Bathroom Guides for Lane County'
const blogDescription =
  'Plain answers on tile showers, waterproofing, grout and bathroom remodel costs and permits in Lane County, Oregon, from Smile Tile.'

const featuredCover =
  blogIndexContent.guides.find((guide) => guide.slug === blogIndexContent.featuredSlug)?.image?.src ??
  DEFAULT_SHARE_IMAGE

export const metadata: Metadata = {
  title: blogTitle,
  description: blogDescription,
  alternates: { canonical: routes.blog },
  ...socialMetadata(blogTitle, blogDescription, routes.blog, featuredCover),
}

/** Guides overview: the title and featured guide, the topic filter and every guide, then the quote prefooter. */
export default function BlogPage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Breadcrumbs crumbs={breadcrumbs.guides()} />
        <JsonLd
          data={{
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: blogTitle,
            description: blogDescription,
            url: absoluteUrl(routes.blog),
            mainEntity: itemListSchema(
              blogTitle,
              blogIndexContent.guides.map((guide) => ({
                name: guide.title,
                path: routes.article(guide.slug),
              }))
            ),
          }}
        />
        <HeroModule
          mediaLabel="Guides hero image"
          image={{
            src: '/images/site/blog/hero.webp',
            alt: 'Walk-in tile shower with a niche, a stone bench holding an open tile sample book, and a window',
            position: '50% 50%',
            priority: true,
          }}
          mediaAspect={16 / 9}
          headline={blogIndexContent.title}
          isFirst
        />
        <BlogIndex
          hasHero
          title={blogIndexContent.title}
          intro={blogIndexContent.intro}
          featuredSlug={blogIndexContent.featuredSlug}
          guides={blogIndexContent.guides}
        />
        <Prefooter
          heading="Start with the shower you want to change."
          mediaLabel="Tiled shower with a glass screen, a teal mosaic niche and a window onto fir trees"
          image={{
            src: '/images/site/prefooter/w1.webp',
            alt: 'Tiled shower with a glass screen, a teal mosaic niche and a window onto fir trees',
          }}
          {...quoteActions}
        />
      </main>
      <Footer />
    </>
  )
}
