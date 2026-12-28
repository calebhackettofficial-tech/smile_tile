/**
 * Crawl and URL policy shared by robots.ts, sitemap.ts, llms.txt and the JSON-LD builders.
 * The site is not live yet: nothing is indexable until the owner sets SITE_INDEXABLE=true in the
 * deployment environment. That one variable opens robots.txt, the sitemap and llms.txt.
 */

import type { Metadata } from 'next'

import { site } from '@/lib/site'

/** Single switch for crawling. Any value other than the string true keeps the site closed. */
export const SITE_INDEXABLE: boolean = process.env['SITE_INDEXABLE'] === 'true'

/**
 * Google Search Console's HTML-tag verification token (the content value of its meta tag). Leave it
 * unset when the domain is verified by DNS record, which needs no tag.
 */
export const GOOGLE_SITE_VERIFICATION: string = process.env['GOOGLE_SITE_VERIFICATION'] ?? ''

/** The canonical origin with no trailing slash, e.g. https://smiletile541.com. */
export const ORIGIN: string = site.url.replace(/\/$/, '')

/**
 * Absolute canonical URL for a route from lib/routes.ts. The home route is the bare origin.
 * A full URL (a photo from the CMS) is returned as it is.
 */
export function absoluteUrl(path: string): string {
  if (path.startsWith('https://')) return path
  return path === '/' ? ORIGIN : `${ORIGIN}${path}`
}

/**
 * Open Graph and Twitter fields for one page. Pass the full page title (without the site suffix)
 * and the route path. Pages spread the result into their `metadata` or `generateMetadata` return.
 */
/** Default share image (1200x630), built by scripts/assets/og.mjs. */
export const DEFAULT_SHARE_IMAGE = '/og/default.png'

export function socialMetadata(
  title: string,
  description: string,
  path: string,
  /** A page-specific share image: a path under /public or a full URL; defaults to the site image. */
  image: string = DEFAULT_SHARE_IMAGE
): Pick<Metadata, 'openGraph' | 'twitter'> {
  const images = [{ url: absoluteUrl(image), alt: title }]
  return {
    openGraph: {
      type: 'website',
      siteName: site.name,
      locale: 'en_US',
      title,
      description,
      url: absoluteUrl(path),
      images,
    },
    twitter: { card: 'summary_large_image', title, description, images },
  }
}
