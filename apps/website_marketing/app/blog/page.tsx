import type { Metadata } from 'next'

import { BlogIndex } from '@/components/site/BlogIndex'
import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { blogIndexContent } from '@/content/pages/blog'

export const metadata: Metadata = {
  title: 'Articles',
  description: 'Placeholder description of the company articles, announcements and events.',
}

/* BlogIndex always renders its title as the page h1; it has no isFirst prop. */
export default function BlogPage() {
  return (
    <>
      <Header />
      <main>
        <BlogIndex {...blogIndexContent} />
      </main>
      <Footer />
    </>
  )
}
