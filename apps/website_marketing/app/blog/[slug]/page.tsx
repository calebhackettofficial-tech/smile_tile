import type { Metadata } from 'next'
import { notFound, redirect } from 'next/navigation'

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
import type { ArticleContent } from '@/content/pages/blog'
import { getArticlePage, getBlogGuides } from '@/content/pages/cms-posts'
import { quoteActions } from '@/content/pages/cta'
import {
  articleHeadings,
  articleWordCount,
  formatArticleDate,
  readingMinutes,
} from '@/lib/article'
import { breadcrumbs } from '@/lib/breadcrumbs'
import { cmsShareImage } from '@/lib/cms'
import { routes } from '@/lib/routes'
import { articleSchema, faqPageSchema } from '@/lib/schema'
import { socialMetadata } from '@/lib/seo'

type Props = { params: Promise<{ slug: string }> }

/** Guides are built up front; a post added in the Studio is rendered on its first visit. */
export const dynamicParams = true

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

export async function generateStaticParams() {
  return (await getBlogGuides()).map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const article = await getArticlePage(slug)
  if (!article) return {}
  const { content, metaTitle: title } = article
  const description = articleDescription(content)
  const path = routes.article(article.slug)
  const cover = content.header.image
  // A Studio post shares its own photo; the written guides keep the site's share image.
  const share = cover?.src.startsWith('https://') ? cmsShareImage(cover) : undefined
  return {
    title,
    description,
    alternates: { canonical: path },
    ...socialMetadata(title, description, path, share),
  }
}

/*
 * Reference pages/articles_{slug}.html: case-study hero, then the guide column: key takeaways, summary, pull
 * quote, body, note, questions; "On this page" sits beside it from 1180 px. Related guides and the prefooter
 * follow. ArticleHeader renders the page h1; no later module is the page heading.
 */
export default async function ArticlePage({ params }: Props) {
  const { slug } = await params
  const article = await getArticlePage(slug)
  if (!article) notFound()
  // The title was edited since this link was made. Temporary, so it can be edited back.
  if (article.slug !== slug) redirect(routes.article(article.slug))
  const { content } = article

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
          {content.summary.heading || content.summary.blocks.length > 0 ? (
            <TextFormatted {...content.summary} align="left" inColumn />
          ) : null}
          {content.quote.text ? (
            <ArticlePullQuote text={content.quote.text} footer={content.quote.footer} />
          ) : null}
          <TextFormatted {...content.body} align="left" inColumn headingIds />
          {content.note.blocks.length > 0 ? (
            <TextFormatted {...content.note} align="left" inColumn />
          ) : null}
          {faq.length > 0 ? <ArticleFaq items={faq} /> : null}
        </ArticleLayout>
        <BlogRelatedPosts {...content.related} />
        <Prefooter
          heading="Tell us about the room you want to change."
          mediaLabel="Walk-in shower with a glass door, two brass shower heads and white handmade wall tile"
          image={{
            src: '/images/projects/white-oak-shower-glass-door-double.webp',
            alt: 'Walk-in shower with a glass door, two brass shower heads and white handmade wall tile',
          }}
          {...quoteActions}
        />
      </main>
      <Footer />
    </>
  )
}
