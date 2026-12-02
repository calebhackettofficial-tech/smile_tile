'use client'

/**
 * Blog hub (reference: articles page, case-studies-index). Big centred title, search with type-ahead and a
 * results dropdown, the most-used tags, sort + view-mode controls, then the posts as a grid or a list.
 *
 * Reference page: pages/articles.html only. Variants it shows, all supported:
 * - view mode "Grid 3 col" (default), "Grid 5 col" (4-col/5-col cards drop the title to --size-heading-sm) and
 *   "List"; on mobile the view select offers Grid / List only. The choice is kept in sessionStorage.
 * - sort "Most recent" (date desc, default) and "Most popular" (views desc, then date). Kept in sessionStorage.
 * - popular tags: the `popularTagCount` (4) tags used most across posts.
 * Card links use routes.article(slug).
 *
 * Behaviour reproduced from the bundles:
 * - js/25ef91c.js: controls, sorting, sessionStorage keys, grid <-> list swap through Vue's
 *   <transition name="fade" mode="out-in"> (opacity 0.4 s ease-in-out out, then in).
 * - js/aaa03ed.js: search. Query debounced 160 ms; 2+ characters open the dropdown (up to 12 matches on
 *   title, tag or author, ranked by views, then title-prefix match, then date); ghost text completes the best
 *   title/tag/author prefix; the field turns dark while focused; clear button refocuses; a click outside
 *   closes. Dropdown fades with "fade-short" (0.25 s).
 * There is no reveal animation on this page in the reference.
 *
 * Library components: SearchInput (search + results dropdown), Select (sort and view mode), Motion crossfade
 * (grid <-> list swap), Tag via BlogTags, Card via BlogGrid/BlogList.
 */

import {
  Motion,
  SearchInput,
  type SearchInputClassNames,
  type SearchInputItem,
  Select,
  type SelectClassNames,
} from '@otesse/design-system'
import { useRouter } from 'next/navigation'
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react'

import { AssetPlaceholder } from '@/components/site/AssetPlaceholder'
import { routes } from '@/lib/routes'

import {
  type BlogPost,
  type BlogTag,
  BlogGrid,
  BlogList,
  BlogTags,
  hasPostMedia,
} from './BlogIndexShared'
import styles from './BlogIndex.module.css'

const c = (name: string): string => styles[name] ?? ''

export type BlogSortOption = 'recent' | 'popular'
export type BlogViewMode = 'grid-3' | 'grid-5' | 'list'

export type BlogIndexProps = {
  /** Page title, "Articles" in the reference. */
  title: string
  posts: BlogPost[]
  searchPlaceholder?: string
  /** How many of the most-used tags show under the search. Default 4. */
  popularTagCount?: number
  defaultSort?: BlogSortOption
  defaultView?: BlogViewMode
  /** Control labels. Defaults match the reference wording. */
  labels?: {
    sortBy?: string
    viewMode?: string
    mostRecent?: string
    mostPopular?: string
    grid3?: string
    grid5?: string
    grid?: string
    list?: string
    noResults?: (query: string) => string
  }
}

const SORT_KEY = 'blog-sort-option'
const VIEW_KEY = 'blog-view-mode'
const SORTS: BlogSortOption[] = ['recent', 'popular']
const VIEWS: BlogViewMode[] = ['grid-3', 'grid-5', 'list']

const isSort = (v: string | null): v is BlogSortOption =>
  v !== null && (SORTS as string[]).includes(v)
const isView = (v: string | null): v is BlogViewMode =>
  v !== null && (VIEWS as string[]).includes(v)

/*
 * The reference keeps sort and view mode in sessionStorage. Read through useSyncExternalStore so the server
 * render (no storage) and the first client render agree, then the stored choice applies.
 */
const storageListeners = new Set<() => void>()
const subscribeStorage = (cb: () => void) => {
  storageListeners.add(cb)
  return () => {
    storageListeners.delete(cb)
  }
}

function writeSessionChoice(key: string, value: string) {
  window.sessionStorage.setItem(key, value)
  storageListeners.forEach((cb) => cb())
}

function useSessionChoice<T extends string>(
  key: string,
  isValid: (v: string | null) => v is T,
  fallback: T
): T {
  const stored = useSyncExternalStore(
    subscribeStorage,
    () => window.sessionStorage.getItem(key),
    () => null
  )
  return isValid(stored) ? stored : fallback
}

const time = (iso: string): number => {
  const t = new Date(iso).getTime()
  return Number.isNaN(t) ? 0 : t
}

const normalize = (text: string): string =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()

function popularTags(posts: BlogPost[], amount: number): BlogTag[] {
  const counts = new Map<string, { tag: BlogTag; count: number }>()
  posts.forEach((post) =>
    post.tags.forEach((tag) => {
      const entry = counts.get(tag.label)
      if (entry) entry.count += 1
      else counts.set(tag.label, { tag, count: 1 })
    })
  )
  return [...counts.values()]
    .sort((a, b) => b.count - a.count)
    .slice(0, amount)
    .map((e) => e.tag)
}

/* ---------- search ---------- */

type SearchProps = {
  posts: BlogPost[]
  placeholder: string
  noResults: (query: string) => string
}

const SEARCH_CLASSES: SearchInputClassNames = {
  root: c('searchRoot'),
  inputWrap: c('inputWrap'),
  // DS gap: SearchInput.leadingIcon (the library draws its own magnifier; the reference's glyph stays out).
  leadingIcon: c('icon'),
  input: c('input'),
  clearButton: c('clear'),
  dropdown: c('results'),
  list: c('resultsList'),
  item: c('result'),
  empty: c('empty'),
}

function BlogSearch({ posts, placeholder, noResults }: SearchProps) {
  const router = useRouter()
  const [value, setValue] = useState('')
  const query = value.trim()

  const bySlug = useMemo(() => new Map(posts.map((post) => [post.slug, post])), [posts])

  const results = useMemo((): SearchInputItem[] => {
    const n = normalize(query)
    if (n.length < 2) return []
    const seen = new Set<string>()
    return posts
      .filter((post) => {
        if (!post.title || seen.has(post.slug)) return false
        const hit =
          normalize(post.title).includes(n) ||
          post.tags.some((t) => normalize(t.label).includes(n)) ||
          normalize(post.author.name).includes(n)
        if (hit) seen.add(post.slug)
        return hit
      })
      .map((post) => ({ post, prefix: normalize(post.title).startsWith(n) }))
      .sort((a, b) => {
        const va = a.post.views ?? 0
        const vb = b.post.views ?? 0
        if (va !== vb) return vb - va
        if (a.prefix !== b.prefix) return a.prefix ? -1 : 1
        return time(b.post.date) - time(a.post.date)
      })
      .slice(0, 12)
      .map(({ post }) => ({ id: post.slug, label: post.title, value: post.slug }))
  }, [query, posts])

  const prediction = useMemo(() => {
    const n = normalize(query)
    if (n.length < 2) return ''
    const candidates: { text: string; score: number }[] = []
    const tagScores = new Map<string, number>()
    const authorScores = new Map<string, number>()
    posts.forEach((post) => {
      const views = post.views ?? 0
      if (post.title && normalize(post.title).startsWith(n))
        candidates.push({ text: post.title, score: views + 1 })
      post.tags.forEach((t) => {
        if (normalize(t.label).startsWith(n))
          tagScores.set(t.label, (tagScores.get(t.label) ?? 0) + views + 1)
      })
      const name = post.author.name
      if (name && normalize(name).startsWith(n))
        authorScores.set(name, (authorScores.get(name) ?? 0) + views + 1)
    })
    tagScores.forEach((score, text) => candidates.push({ text, score: score + 5 }))
    authorScores.forEach((score, text) => candidates.push({ text, score: score + 5 }))
    candidates.sort((a, b) => b.score - a.score)
    const best = candidates[0]?.text ?? ''
    return best.toLowerCase().startsWith(query.toLowerCase()) ? best.slice(query.length) : ''
  }, [query, posts])

  return (
    <div className={c('search')}>
      <SearchInput
        value={value}
        placeholder={placeholder}
        ariaLabel={placeholder}
        suggestions={results}
        filterMode="none"
        debounceMs={160}
        minQueryLength={2}
        maxVisibleItems={12}
        autoHighlight={false}
        closeOnSearch={false}
        showShortcut={false}
        width="100%"
        labels={{ clear: 'Clear search', noResults }}
        classNames={SEARCH_CLASSES}
        onChange={(next, payload) => {
          // A picked result reports its slug as the new value; the field keeps the typed query instead.
          if (payload?.phase !== 'select') setValue(next)
        }}
        onSuggestionSelect={(slug) => {
          setValue('')
          router.push(routes.article(slug))
        }}
        onSearch={(_, payload) => {
          // Enter completes the ghost text. The reference opens the tag/author archive here; those routes do not
          // exist yet.
          if (payload?.phase === 'search' && prediction) setValue(query + prediction)
        }}
        renderItem={({ item }) => (
          <>
            {(() => {
              const post = bySlug.get(item.value)
              return post && hasPostMedia(post) ? (
                <span className={c('resultMedia')}>
                  <AssetPlaceholder
                    label=""
                    image={post.image}
                    sizes="60px"
                    className={c('resultAsset')}
                  />
                </span>
              ) : null
            })()}
            <span className={c('resultTitle')}>{item.label}</span>
          </>
        )}
      />
      {/* DS gap: SearchInput.inlineCompletion (ghost text completing the best title/tag/author prefix). */}
      {prediction ? (
        <div className={c('ghost')} aria-hidden="true">
          <span className={c('ghostTyped')}>{query}</span>
          <span className={c('ghostSuggested')}>{prediction}</span>
        </div>
      ) : null}
    </div>
  )
}

/* ---------- controls ---------- */

const SELECT_CLASSES: SelectClassNames = {
  root: c('selectRoot'),
  label: c('controlLabel'),
  control: c('selectControl'),
  select: c('select'),
  indicator: c('selectIndicator'),
}

/* ---------- page ---------- */

export function BlogIndex({
  title,
  posts,
  searchPlaceholder = 'Search anything...',
  popularTagCount = 4,
  defaultSort = 'recent',
  defaultView = 'grid-3',
  labels = {},
}: BlogIndexProps) {
  const l = {
    sortBy: labels.sortBy ?? 'Sort by:',
    viewMode: labels.viewMode ?? 'View mode:',
    mostRecent: labels.mostRecent ?? 'Most recent',
    mostPopular: labels.mostPopular ?? 'Most popular',
    grid3: labels.grid3 ?? 'Grid 3 col',
    grid5: labels.grid5 ?? 'Grid 5 col',
    grid: labels.grid ?? 'Grid',
    list: labels.list ?? 'List',
    noResults: labels.noResults ?? ((q: string) => `No results for "${q}"`),
  }

  const sort = useSessionChoice(SORT_KEY, isSort, defaultSort)
  const view = useSessionChoice(VIEW_KEY, isView, defaultView)
  /** While the out-in fade runs, the view that is still on screen. */
  const [frozenView, setFrozenView] = useState<BlogViewMode | null>(null)
  const [hidden, setHidden] = useState(false)
  const fadeTimer = useRef<number | undefined>(undefined)
  const shownView = frozenView ?? view

  useEffect(() => () => window.clearTimeout(fadeTimer.current), [])

  const setSort = (next: BlogSortOption) => writeSessionChoice(SORT_KEY, next)
  const setView = (next: BlogViewMode) => {
    if (next === view) return
    // mode="out-in": fade the current view out (0.4 s), swap, fade the new one in.
    window.clearTimeout(fadeTimer.current)
    setFrozenView(shownView)
    setHidden(true)
    writeSessionChoice(VIEW_KEY, next)
    fadeTimer.current = window.setTimeout(() => {
      setFrozenView(null)
      window.requestAnimationFrame(() => setHidden(false))
    }, 400)
  }

  const sorted = useMemo(
    () =>
      [...posts].sort((a, b) => {
        if (sort === 'popular') {
          const diff = (b.views ?? 0) - (a.views ?? 0)
          if (diff !== 0) return diff
        }
        return time(b.date) - time(a.date)
      }),
    [posts, sort]
  )

  const tags = useMemo(() => popularTags(sorted, popularTagCount), [sorted, popularTagCount])

  const sortLabel = sort === 'popular' ? l.mostPopular : l.mostRecent
  const viewLabel = view === 'grid-5' ? l.grid5 : view === 'list' ? l.list : l.grid3

  return (
    <section className={c('page')}>
      <div className={c('index')}>
        <section className={c('hero')}>
          <h1 className={c('title')}>{title}</h1>
          <BlogSearch posts={posts} placeholder={searchPlaceholder} noResults={l.noResults} />
          {tags.length > 0 && (
            <div className={c('popularTags')}>
              <BlogTags tags={tags} />
            </div>
          )}
        </section>

        {sorted.length > 0 && (
          <div className={c('controls')}>
            <div className={c('control')}>
              <Select
                size="xs"
                label={l.sortBy}
                value={sort}
                options={[
                  { value: 'recent', label: l.mostRecent },
                  { value: 'popular', label: l.mostPopular },
                ]}
                onValueChange={(v) => {
                  if (isSort(v)) setSort(v)
                }}
                classNames={SELECT_CLASSES}
                styles={{ select: { width: `${sortLabel.length + 4}ch` } }}
              />
            </div>
            <div className={`${c('control')} ${c('controlDesktop')}`}>
              <Select
                size="xs"
                label={l.viewMode}
                value={view}
                options={[
                  { value: 'grid-3', label: l.grid3 },
                  { value: 'grid-5', label: l.grid5 },
                  { value: 'list', label: l.list },
                ]}
                onValueChange={(v) => {
                  if (isView(v)) setView(v)
                }}
                classNames={SELECT_CLASSES}
                styles={{ select: { width: `${viewLabel.length + 3}ch` } }}
              />
            </div>
            <div className={`${c('control')} ${c('controlMobile')}`}>
              <Select
                size="xs"
                label={l.viewMode}
                value={view === 'list' ? 'list' : 'grid'}
                options={[
                  { value: 'grid', label: l.grid },
                  { value: 'list', label: l.list },
                ]}
                onValueChange={(v) => setView(v === 'list' ? 'list' : 'grid-3')}
                classNames={SELECT_CLASSES}
              />
            </div>
          </div>
        )}

        {sorted.length > 0 && (
          <Motion
            preset="crossfade"
            show={!hidden}
            motionKeepMounted
            motionDuration={400}
            motionEasing="in-out"
            className={c('view')}
          >
            {shownView === 'list' ? (
              <BlogList posts={sorted} headingLevel={2} />
            ) : (
              <BlogGrid posts={sorted} columns={shownView === 'grid-5' ? 5 : 3} headingLevel={2} />
            )}
          </Motion>
        )}
      </div>
    </section>
  )
}
