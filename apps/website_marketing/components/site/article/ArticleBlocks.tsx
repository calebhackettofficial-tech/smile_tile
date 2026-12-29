/**
 * The guide's own blocks, rendered in the reading column: the Key takeaways panel (speakable), the editorial
 * pull quote, the FAQ ("Questions", plain visible answers for crawlers and AI engines), and the header
 * details line. Server components; no interaction.
 */

import { titleCase } from '@/lib/title-case'
import styles from './ArticleBlocks.module.css'

const c = (name: string): string => styles[name] ?? ''

export function ArticleTakeaways({ items }: { items: readonly string[] }) {
  return (
    <section id="key-takeaways" className={`${c('takeaways')} key-takeaways`}>
      <p className={c('eyebrow')}>Key takeaways</p>
      {items.map((text) => (
        <p key={text} className={c('takeawayText')}>
          {text}
        </p>
      ))}
    </section>
  )
}

export function ArticlePullQuote({ text, footer }: { text: string; footer?: string | undefined }) {
  return (
    <figure className={c('quote')}>
      <blockquote className={c('quoteText')}>
        <p>{text}</p>
      </blockquote>
      {footer ? <figcaption className={c('quoteFooter')}>{footer}</figcaption> : null}
    </figure>
  )
}

export function ArticleFaq({ items }: { items: readonly { question: string; answer: string }[] }) {
  return (
    <section id="questions" className={c('faq')}>
      <h2 className={c('faqHeading')}>Questions</h2>
      <div className={c('faqList')}>
        {items.map((item) => (
          <div key={item.question} className={c('faqItem')}>
            <h3 className={c('faqQuestion')}>{titleCase(item.question)}</h3>
            <p className={`${c('faqAnswer')} faq-answer`}>{item.answer}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export function ArticleDetails({
  updated,
  minutes,
  author,
}: {
  /** Formatted date, e.g. "December 2, 2026". */
  updated: string
  minutes: number
  author: string
}) {
  return (
    <p className={c('details')}>
      Updated {updated} · {minutes} min read · By {author}
    </p>
  )
}
