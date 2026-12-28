import type { MetadataRoute } from 'next'

import { articleContentBySlug } from '@/content/pages/blog'
import { getBlogGuides } from '@/content/pages/cms-posts'
import { getProjectEntries } from '@/content/projects/cms-projects'
import { routes, allRoutes } from '@/lib/routes'
import { absoluteUrl } from '@/lib/seo'

/**
 * The date a person last reviewed this page set. Move it when copy changes. Never `new Date()`:
 * a lastModified that moves on every build teaches a crawler to ignore the field.
 */
const LAST_REVIEWED = new Date('2026-12-02T00:00:00Z')

const LEGAL_ROUTES: readonly string[] = [
  routes.privacy,
  routes.terms,
  routes.cookies,
  routes.accessibility,
  routes.sitemapPage,
]

/**
 * A guide's lastmod is its last meaningful edit (updated), else its publish date. Other routes keep
 * LAST_REVIEWED.
 */
function lastModifiedFor(route: string): Date {
  const prefix = `${routes.blog}/`
  const slug = route.startsWith(prefix) ? route.slice(prefix.length) : undefined
  const content = slug ? articleContentBySlug.get(slug) : undefined
  if (!content) return LAST_REVIEWED
  return new Date(`${(content.updated ?? content.header.date).slice(0, 10)}T00:00:00Z`)
}

type Freshness = Pick<MetadataRoute.Sitemap[number], 'changeFrequency' | 'priority'>

/** Priority and change frequency by page family. Google ignores both; they document intent. */
function freshnessFor(route: string): Freshness {
  if (route === routes.home) return { changeFrequency: 'weekly', priority: 1 }
  if (route === routes.services || route.startsWith(`${routes.services}/`))
    return { changeFrequency: 'monthly', priority: 0.9 }
  if (route === routes.locations) return { changeFrequency: 'monthly', priority: 0.8 }
  if (route.startsWith(`${routes.locations}/`)) return { changeFrequency: 'monthly', priority: 0.8 }
  if (route === routes.blog) return { changeFrequency: 'weekly', priority: 0.7 }
  if (route.startsWith(`${routes.blog}/`)) return { changeFrequency: 'monthly', priority: 0.6 }
  if (LEGAL_ROUTES.includes(route)) return { changeFrequency: 'yearly', priority: 0.3 }
  return { changeFrequency: 'monthly', priority: 0.7 }
}

/** Every canonical route from lib/routes.ts, then the projects and posts added in the Studio. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [guides, projects] = await Promise.all([getBlogGuides(), getProjectEntries()])
  const added = [
    ...projects.map(({ slug, updated }) => ({ route: routes.project(slug), updated })),
    ...guides.map(({ slug, updated }) => ({ route: routes.article(slug), updated })),
  ].filter(({ route }) => !allRoutes.includes(route))
  return [
    ...allRoutes.map((route) => ({ route, lastModified: lastModifiedFor(route) })),
    ...added.map(({ route, updated }) => ({ route, lastModified: new Date(updated) })),
  ].map(({ route, lastModified }) => ({
    url: absoluteUrl(route),
    lastModified,
    ...freshnessFor(route),
  }))
}
