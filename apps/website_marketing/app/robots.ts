import type { MetadataRoute } from 'next'

import { ORIGIN, SITE_INDEXABLE } from '@/lib/seo'

type Rule = {
  userAgent: string | string[]
  allow?: string | string[]
  disallow?: string | string[]
}

/**
 * AI training crawlers. Blocked by default. Search and user-requested fetch agents are governed
 * by the general rule above, not by this list. Change only by owner ruling.
 */
const ALLOW_AI_TRAINING = false
const TRAINING_CRAWLERS = [
  'GPTBot',
  'Google-Extended',
  'CCBot',
  'Applebot-Extended',
  'Amazonbot',
  'Meta-ExternalAgent',
  'ClaudeBot',
]

/**
 * Before launch (SITE_INDEXABLE is not 'true') every crawler is disallowed and no sitemap is named.
 * Once the owner sets SITE_INDEXABLE=true, everything is allowed except /api/, the training crawlers
 * (unless ALLOW_AI_TRAINING) and Bytespider.
 */
export default function robots(): MetadataRoute.Robots {
  if (!SITE_INDEXABLE) return { rules: [{ userAgent: '*', disallow: '/' }] }

  const rules: Rule[] = [
    { userAgent: '*', allow: '/', disallow: ['/api/'] },
    { userAgent: 'Bytespider', disallow: '/' },
  ]
  if (!ALLOW_AI_TRAINING) rules.push({ userAgent: TRAINING_CRAWLERS, disallow: '/' })

  return {
    rules,
    sitemap: `${ORIGIN}/sitemap.xml`,
    host: ORIGIN,
  }
}
