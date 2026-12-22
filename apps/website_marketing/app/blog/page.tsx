import type { Metadata } from 'next'

import { BlogIndex } from '@/components/site/BlogIndex'
import { Breadcrumbs } from '@/components/site/Breadcrumbs'
import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { HeroModule } from '@/components/site/Hero'
import { JsonLd } from '@/components/site/JsonLd'
import { Prefooter } from '@/components/site/Prefooter'
import { blogIndexContent } from '@/content/pages/blog'
import { getBlogGuides } from '@/content/pages/cms-posts'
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
export default async function BlogPage() {
  const guides = await getBlogGuides()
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
              guides.map((guide) => ({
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
          featuredSlug={guides[0]?.slug ?? ''}
          guides={guides}
        />
        <Prefooter
          heading="Start with the shower you want to change."
          mediaLabel="Curbless tile shower with a long niche, a linear drain and a glass door"
          image={{
            src: '/images/site/services/pair-05-wide.webp',
            alt: 'Curbless tile shower with a long niche, a linear drain and a glass door',
          }}
          {...quoteActions}
        />
      </main>
      <Footer />
    </>
  )
}
