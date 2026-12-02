import type { Metadata } from 'next'

import { BlogIndex } from '@/components/site/BlogIndex'
import { Breadcrumbs } from '@/components/site/Breadcrumbs'
import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { blogIndexContent } from '@/content/pages/blog'
import { breadcrumbs } from '@/lib/breadcrumbs'
import { routes } from '@/lib/routes'
import { socialMetadata } from '@/lib/seo'

const blogTitle = 'Tile and bathroom guides'
const blogDescription =
  'Guides to tile showers, niches, waterproofing, grout, and bathroom remodel costs and permits in Lane County, Oregon.'

export const metadata: Metadata = {
  title: blogTitle,
  description: blogDescription,
  alternates: { canonical: routes.blog },
  ...socialMetadata(blogTitle, blogDescription, routes.blog),
}

/* BlogIndex always renders its title as the page h1; it has no isFirst prop. */
export default function BlogPage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Breadcrumbs crumbs={breadcrumbs.guides()} />
        <BlogIndex {...blogIndexContent} />
      </main>
      <Footer />
    </>
  )
}
