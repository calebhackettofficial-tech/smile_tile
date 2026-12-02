import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { ArticleHeader } from '@/components/site/ArticleHeader'
import { ArticleLayout } from '@/components/site/article/ArticleLayout'
import {
  ArticleDetails,
  ArticleFaq,
  ArticlePullQuote,
  ArticleTakeaways,
} from '@/components/site/article/ArticleBlocks'
import { BlogRelatedPosts } from '@/components/site/BlogIndexShared'
import { Breadcrumbs } from '@/components/site/Breadcrumbs'
import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { JsonLd } from '@/components/site/JsonLd'
import { Prefooter } from '@/components/site/Prefooter'
import { TextFormatted } from '@/components/site/TextFormatted'
import { articleContentBySlug, type ArticleContent } from '@/content/pages/blog'
import { quoteActions } from '@/content/pages/cta'
import {
  articleHeadings,
  articleWordCount,
  formatArticleDate,
  readingMinutes,
} from '@/lib/article'
import { breadcrumbs } from '@/lib/breadcrumbs'
import { ARTICLE_SLUGS, routes } from '@/lib/routes'
import { articleSchema, faqPageSchema } from '@/lib/schema'
import { socialMetadata } from '@/lib/seo'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

const DESCRIPTION_MAX = 155

/** The summary heading, cut to at most 155 characters at a word boundary. */
function articleDescription(content: ArticleContent): string {
  if (content.description) return content.description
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
 * Reference pages/articles_{slug}.html: case-study hero, then the guide column: key takeaways, summary, pull
 * quote, body, note, questions; "On this page" sits beside it from 1180 px. Related guides and the prefooter
 * follow. ArticleHeader renders the page h1; no later module is the page heading.
 */
export default async function ArticlePage({ params }: Props) {
  const { slug } = await params
  const content = articleContentBySlug.get(slug)
  if (!content) notFound()

  const takeaways = content.takeaways ?? []
  const faq = content.faq ?? []
  const updated = content.updated ?? content.header.date
  const minutes = readingMinutes(articleWordCount(content))
  const speakable = [
    ...(takeaways.length > 0 ? ['#key-takeaways'] : []),
    ...(faq.length > 0 ? ['.faq-answer'] : []),
  ]
  const toc = [
    ...(takeaways.length > 0 ? [{ id: 'key-takeaways', text: 'Key takeaways' }] : []),
    ...articleHeadings(content.body.blocks),
    ...(faq.length > 0 ? [{ id: 'questions', text: 'Questions' }] : []),
  ]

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
            dateModified: updated,
            imagePath: content.header.image?.src,
            keywords: content.primaryKeyword,
            speakable,
          })}
        />
        {faq.length > 0 ? <JsonLd data={faqPageSchema(faq)} /> : null}
        <ArticleHeader
          {...content.header}
          details={
            <ArticleDetails
              updated={formatArticleDate(updated)}
              minutes={minutes}
              author={content.header.authorName}
            />
          }
        />
        <ArticleLayout toc={toc}>
          {takeaways.length > 0 ? <ArticleTakeaways items={takeaways} /> : null}
          <TextFormatted {...content.summary} align="left" inColumn />
          <ArticlePullQuote text={content.quote.text ?? ''} footer={content.quote.footer} />
          <TextFormatted {...content.body} align="left" inColumn headingIds />
          <TextFormatted {...content.note} align="left" inColumn />
          {faq.length > 0 ? <ArticleFaq items={faq} /> : null}
        </ArticleLayout>
        <BlogRelatedPosts {...content.related} />
        <Prefooter
          heading="Tell us about the room you want to change."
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
