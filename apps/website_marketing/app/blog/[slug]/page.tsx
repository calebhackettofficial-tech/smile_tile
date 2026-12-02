import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { ArticleHeader } from '@/components/site/ArticleHeader'
import { BlogRelatedPosts } from '@/components/site/BlogIndexShared'
import { Breadcrumbs } from '@/components/site/Breadcrumbs'
import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { JsonLd } from '@/components/site/JsonLd'
import { TextFormatted } from '@/components/site/TextFormatted'
import { TextModule } from '@/components/site/TextModule'
import { type ArticleContent, articleContentBySlug } from '@/content/pages/blog'
import { breadcrumbs } from '@/lib/breadcrumbs'
import { ARTICLE_SLUGS, routes } from '@/lib/routes'
import { articleSchema } from '@/lib/schema'
import { socialMetadata } from '@/lib/seo'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

const DESCRIPTION_MAX = 155

/** The summary heading, cut to at most 155 characters at a word boundary. */
function articleDescription(content: ArticleContent): string {
  const text = content.summary.heading ?? content.header.title
  if (text.length <= DESCRIPTION_MAX) return text
  const cut = text.slice(0, DESCRIPTION_MAX - 1)
  const space = cut.lastIndexOf(' ')
  return `${cut.slice(0, space > 0 ? space : cut.length).replace(/[,;:]$/, '')}…`
}

export function generateStaticParams() {
  return ARTICLE_SLUGS.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const content = articleContentBySlug.get(slug)
  if (!content) return {}
  const title = content.header.title
  const description = articleDescription(content)
  return {
    title,
    description,
    alternates: { canonical: routes.article(slug) },
    ...socialMetadata(title, description, routes.article(slug)),
  }
}

/*
 * Reference pages/articles_{slug}.html: case-study hero, textFormatted (large heading), module-text quote,
 * textFormatted with CTA, textFormatted note, related posts. ArticleHeader renders the page h1 and has no
 * isFirst prop, so no later module gets isFirst. The breadcrumb trail sits above the hero.
 */
export default async function ArticlePage({ params }: Props) {
  const { slug } = await params
  const content = articleContentBySlug.get(slug)
  if (!content) notFound()

  return (
    <>
      <Header />
      <main id="main-content">
        <Breadcrumbs crumbs={breadcrumbs.article(content.header.title, slug)} />
        <JsonLd
          data={articleSchema({
            headline: content.header.title,
            description: articleDescription(content),
            path: routes.article(slug),
            datePublished: content.header.date,
            imagePath: content.header.image?.src,
          })}
        />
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
