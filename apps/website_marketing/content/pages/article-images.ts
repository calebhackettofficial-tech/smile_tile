/**
 * Article covers that exist as public/images/site/articles/<slug>.webp. A slug is listed as `true` once its
 * file is in public/; content/pages/blog.ts then sets `image` on the post and on the article header, with
 * src `/images/site/articles/<slug>.webp` and the header's mediaLabel as alt. Unlisted slugs keep the
 * placeholder cover.
 */
export const ARTICLE_IMAGE_READY: Readonly<Partial<Record<string, true>>> = {
  'bathroom-remodel-cost-lane-county': true,
  'bathroom-remodel-permit-oregon': true,
  'curbless-shower-guide': true,
  'epoxy-vs-cement-grout': true,
  'glass-mosaic-tile-showers': true,
  'how-long-does-a-bathroom-remodel-take': true,
  'shower-bench-ideas': true,
  'shower-niche-guide': true,
  'shower-waterproofing-explained': true,
  'tub-to-shower-conversion-cost': true,
}
