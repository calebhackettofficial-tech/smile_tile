/**
 * Guide body layout: the "On this page" column on the left (sticky from 1180 px) and the reading column on the
 * right (max ~68ch). Below 1180 px the two stack: the disclosure sits above the body. Server component; the
 * panel is the client ArticleToc.
 */

import type { ReactNode } from 'react'

import { ARTICLE_COLUMN_ID } from '@/lib/article'

import { ArticleToc, type ArticleTocItem } from './ArticleToc'
import styles from './ArticleLayout.module.css'

const c = (name: string): string => styles[name] ?? ''

export type ArticleLayoutProps = {
  /** Anchor targets for "On this page". Empty hides the panel and the layout drops to one column. */
  toc: readonly ArticleTocItem[]
  children: ReactNode
}

export function ArticleLayout({ toc, children }: ArticleLayoutProps) {
  const hasToc = toc.length > 0
  return (
    <div className={`${c('layout')} ${hasToc ? c('withToc') : ''}`}>
      {hasToc ? (
        <div className={c('aside')}>
          <ArticleToc items={toc} columnId={ARTICLE_COLUMN_ID} />
        </div>
      ) : null}
      <div id={ARTICLE_COLUMN_ID} className={c('column')}>
        {children}
      </div>
    </div>
  )
}
