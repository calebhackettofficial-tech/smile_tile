/**
 * Crawl and URL policy shared by robots.ts, sitemap.ts, llms.txt and the JSON-LD builders.
 * The site is not live yet: nothing is indexable until the owner sets SITE_INDEXABLE=true in the
 * deployment environment. That one variable opens robots.txt, the sitemap and llms.txt.
 */

import { site } from '@/lib/site'

/** Single switch for crawling. Any value other than the string true keeps the site closed. */
export const SITE_INDEXABLE: boolean = process.env['SITE_INDEXABLE'] === 'true'

/** The canonical origin with no trailing slash, e.g. https://smiletile541.com. */
export const ORIGIN: string = site.url.replace(/\/$/, '')

/** Absolute canonical URL for a route from lib/routes.ts. The home route is the bare origin. */
export function absoluteUrl(path: string): string {
  return path === '/' ? ORIGIN : `${ORIGIN}${path}`
}
