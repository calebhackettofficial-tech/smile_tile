import { ARTICLE_SLUGS } from '@/lib/routes'

import type { BlogPost, BlogTag } from './BlogIndexShared'

/**
 * Ten placeholder posts, matching the reference hub (10 cards, 4 tags, 3 authors). Only the first slug is in
 * lib/routes.ts ARTICLE_SLUGS today; the others need adding there once real articles exist.
 */

const tag = (label: string): BlogTag => ({ label, href: '#' })
const ANNOUNCEMENT = tag('Announcement')
const EVENTS = tag('Events')
const INDUSTRY = tag('Industry')
const EDITORIAL = tag('Editorial')

const AUTHOR_A = { name: 'Author Name A' }
const AUTHOR_B = { name: 'Author Name B' }
const AUTHOR_C = { name: 'Author Name C' }

const post = (
  n: number,
  title: string,
  date: string,
  author: BlogPost['author'],
  tags: BlogTag[],
  views: number
): BlogPost => ({
  slug: ARTICLE_SLUGS[n - 1] ?? `placeholder-article-${n}`,
  title,
  date,
  author,
  tags,
  mediaLabel: 'Article cover 1:1',
  views,
})

export const BLOG_POSTS_PLACEHOLDER: BlogPost[] = [
  post(
    1,
    'Placeholder article title about a new agreement',
    '2026-10-30',
    AUTHOR_B,
    [ANNOUNCEMENT],
    820
  ),
  post(
    2,
    'Introducing the placeholder talk series | Event 2026',
    '2026-11-16',
    AUTHOR_A,
    [EVENTS],
    410
  ),
  post(
    3,
    'Placeholder Present: The Builder Fund Winners',
    '2026-09-04',
    AUTHOR_B,
    [ANNOUNCEMENT],
    640
  ),
  post(
    4,
    'Speaker name at a placeholder summit: a longer title about the industry',
    '2026-08-31',
    AUTHOR_B,
    [INDUSTRY],
    300
  ),
  post(
    5,
    'Placeholder facility has been approved for a new kind of development',
    '2026-08-27',
    AUTHOR_B,
    [ANNOUNCEMENT],
    950
  ),
  post(
    6,
    'Placeholder company and partner sign a strategic deal',
    '2026-08-03',
    AUTHOR_B,
    [ANNOUNCEMENT],
    520
  ),
  post(
    7,
    'Placeholder company acquires advanced technology from a partner',
    '2026-07-28',
    AUTHOR_B,
    [ANNOUNCEMENT],
    470
  ),
  post(
    8,
    'The past and future of a placeholder industry',
    '2026-07-13',
    AUTHOR_C,
    [EDITORIAL],
    700
  ),
  post(9, 'Placeholder Present: The Builder Fund', '2026-06-26', AUTHOR_B, [ANNOUNCEMENT], 380),
  post(
    10,
    'Placeholder article title number ten for the archive',
    '2026-06-10',
    AUTHOR_A,
    [EVENTS],
    150
  ),
]
