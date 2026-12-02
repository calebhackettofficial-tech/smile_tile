import type { MetadataRoute } from 'next'

import { allRoutes } from '@/lib/routes'

/** Placeholder base URL until the production domain is set. */
const BASE_URL = (process.env['NEXT_PUBLIC_SITE_URL'] ?? 'http://localhost:3300').replace(/\/$/, '')

export default function sitemap(): MetadataRoute.Sitemap {
  return allRoutes.map((route) => ({
    url: route === '/' ? BASE_URL : `${BASE_URL}${route}`,
  }))
}
