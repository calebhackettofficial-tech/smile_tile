/**
 * Article covers, by slug; content/pages/blog.ts sets `image` on the post and on the article header, with the
 * header's mediaLabel as alt. Unlisted slugs keep the placeholder cover.
 * - A path is a real Smile Tile job photo (client texts, 2026-12-29), made by scripts/assets/prepare-guide-photos.mjs.
 * - `true` is the generated cover at public/images/site/articles/<slug>.webp.
 * The client is sending better photos for the permit, remodel time and waterproofing guides.
 */
export const ARTICLE_IMAGE_READY: Readonly<Partial<Record<string, true | string>>> = {
  'bathroom-remodel-cost-lane-county': true,
  'curbless-shower-guide': true,
  'epoxy-vs-cement-grout': '/images/guides/dark-grout-subway.webp',
  'stained-glass-in-showers': '/images/guides/dove-shower-niche.webp',
  'bathroom-remodel-permit-oregon': '/images/guides/open-wall-plumbing.webp',
  'shower-bench-ideas': '/images/guides/stone-shower-bench.webp',
  'shower-niche-guide': '/images/guides/niche-accent-band.webp',
  'shower-waterproofing-explained': '/images/guides/red-membrane-shower.webp',
  'tub-to-shower-conversion-cost': '/images/guides/corner-glass-shower.webp',
  'how-long-does-a-bathroom-remodel-take': '/images/guides/tile-setting-corner.webp',
}
