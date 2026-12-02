/**
 * Plain copy shapes for city and service pages. Writers fill these; the page files map them onto
 * the site modules. Lead-owned: change only with the lead.
 */

export type Source = { label: string; href: string }
export type Faq = { q: string; a: string }

/** /locations/{city-or}. Every fact about the town carries a source. */
export type CityCopy = {
  slug: string
  name: string
  /** Page title tag (<= 60 chars) and meta description (<= 155). */
  metaTitle: string
  metaDescription: string
  /** H1, one line, e.g. "Tile showers and bathroom remodels in Cottage Grove". */
  headline: string
  /** 2-3 sentences: who we are to this town, distance from Creswell, what we build there. */
  intro: string
  /** Local context: housing stock, climate and water as they affect wet rooms. 2-3 paragraphs. */
  localContext: { heading: string; paragraphs: string[]; sources: Source[] }
  /** What we most often build or fix in homes here, 3-4 items. */
  commonWork: { title: string; text: string }[]
  /** Who issues remodel permits for addresses in this town. */
  permits: { office: string; text: string; href?: string }
  faqs: Faq[]
  /** Neighbouring city slugs from lib/site.ts CITIES, 2-3. */
  nearby: string[]
}

/** /services/{service}. */
export type ServiceCopy = {
  slug: string
  metaTitle: string
  metaDescription: string
  headline: string
  intro: string
  /** The parts of this job Smile Tile builds, 4-8 items (from company_info.txt). */
  features: { title: string; text: string }[]
  /** How the job runs, 4-6 steps from first visit to final walkthrough. */
  process: { title: string; text: string }[]
  /** Materials and choices, 3-5 items. */
  materials: { title: string; text: string }[]
  faqs: Faq[]
  /** Article slugs from lib/routes.ts ARTICLE_SLUGS, 2-3. */
  relatedArticles: string[]
}
