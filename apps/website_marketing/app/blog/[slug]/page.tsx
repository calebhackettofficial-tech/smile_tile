import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { ArticleHeader } from '@/components/site/ArticleHeader'
import { BlogRelatedPosts } from '@/components/site/BlogIndexShared'
import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { TextFormatted } from '@/components/site/TextFormatted'
import { TextModule } from '@/components/site/TextModule'
import { articleContentBySlug } from '@/content/pages/blog'
import { ARTICLE_SLUGS } from '@/lib/routes'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return ARTICLE_SLUGS.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const content = articleContentBySlug.get(slug)
  if (!content) return {}
  return {
    title: content.header.title,
    description: 'Placeholder description of this article and its announcement.',
  }
}

/*
 * Reference pages/articles_{slug}.html: case-study hero, textFormatted (large heading), module-text quote,
 * textFormatted with CTA, textFormatted note, related posts. ArticleHeader renders the page h1 and has no
 * isFirst prop, so no later module gets isFirst.
 */
export default async function ArticlePage({ params }: Props) {
  const { slug } = await params
  const content = articleContentBySlug.get(slug)
  if (!content) notFound()

  return (
    <>
      <Header />
      <main>
        <ArticleHeader {...content.header} />
        <TextFormatted {...content.summary} firstSpacing />
        <TextModule {...content.quote} />
        <TextFormatted {...content.body} />
        <TextFormatted {...content.note} />
        <BlogRelatedPosts {...content.related} />
      </main>
      <Footer />
    </>
  )
}
