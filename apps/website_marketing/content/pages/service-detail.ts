import { blogIndexContent } from '@/content/pages/blog'
import type { BlogPost } from '@/components/site/BlogIndexShared'
import type { HeadlineProps } from '@/components/site/Headline'
import type { HeroProps } from '@/components/site/Hero'
import type { MaterialsAccordionProps } from '@/components/site/MaterialsAccordion'
import type { MediaAccordionProps } from '@/components/site/MediaAccordion'
import type { MediaCardProps } from '@/components/site/MediaCard'
import type { MediaGroupLayout } from '@/components/site/MediaGroup'
import type { NewsProps } from '@/components/site/News'
import type { PrefooterProps } from '@/components/site/Prefooter'
import type { ProductOverlayItem } from '@/components/site/ProductOverlay'
import type { RichBlock, RichInline, TextFormattedProps } from '@/components/site/TextFormatted'
import type { TextModuleProps } from '@/components/site/TextModule'
import type { ServiceCopy } from '@/content/copy-types'
import { quoteActions } from '@/content/pages/cta'
import { post as bathroomRemodelCostPost } from '@/content/articles/bathroom-remodel-cost-lane-county'
import { post as bathroomRemodelPermitPost } from '@/content/articles/bathroom-remodel-permit-oregon'
import { post as curblessShowerGuidePost } from '@/content/articles/curbless-shower-guide'
import { post as epoxyVsCementGroutPost } from '@/content/articles/epoxy-vs-cement-grout'
import { post as stainedGlassInShowersPost } from '@/content/articles/stained-glass-in-showers'
import { post as howLongBathroomRemodelPost } from '@/content/articles/how-long-does-a-bathroom-remodel-take'
import { post as showerBenchIdeasPost } from '@/content/articles/shower-bench-ideas'
import { post as showerNicheGuidePost } from '@/content/articles/shower-niche-guide'
import { post as showerWaterproofingPost } from '@/content/articles/shower-waterproofing-explained'
import { post as tubToShowerCostPost } from '@/content/articles/tub-to-shower-conversion-cost'
import { doveHero } from '@/content/stained-glass/stained-glass'
import { serviceImages } from '@/content/pages/service-images'
import { service as backsplashInstallationCopy } from '@/content/services/backsplash-installation'
import { service as bathroomRemodelingCopy } from '@/content/services/bathroom-remodeling'
import { service as customTileShowersCopy } from '@/content/services/custom-tile-showers'
import { service as kitchenRemodelingCopy } from '@/content/services/kitchen-remodeling'
import { service as stainedGlassAndTileArtCopy } from '@/content/services/stained-glass-and-tile-art'
import {
  getServicePage,
  hasQuestionAndAnswer,
  hasTitleAndText,
  image,
  list,
  text,
  type CmsServicePage,
  type CmsTitledText,
} from '@/lib/cms'
import { ARTICLE_SLUGS, routes } from '@/lib/routes'
import { SERVICES, type Service } from '@/lib/site'

/*
 * Service detail pages. Copy lives in content/services/{slug}.ts (ServiceCopy); this file maps it
 * onto the site modules in one fixed order:
 * hero (h1) -> intro -> feature cards (each opens an overlay with its text) -> how the job runs ->
 * materials statement -> materials accordion -> questions -> related guides -> prefooter.
 * Images come from content/pages/service-images.ts; a missing slot keeps its labelled placeholder.
 */

type ArticleSlug = (typeof ARTICLE_SLUGS)[number]

const ARTICLE_POSTS = {
  'bathroom-remodel-cost-lane-county': bathroomRemodelCostPost,
  'shower-niche-guide': showerNicheGuidePost,
  'curbless-shower-guide': curblessShowerGuidePost,
  'tub-to-shower-conversion-cost': tubToShowerCostPost,
  'shower-waterproofing-explained': showerWaterproofingPost,
  'how-long-does-a-bathroom-remodel-take': howLongBathroomRemodelPost,
  'shower-bench-ideas': showerBenchIdeasPost,
  'bathroom-remodel-permit-oregon': bathroomRemodelPermitPost,
  'epoxy-vs-cement-grout': epoxyVsCementGroutPost,
  'stained-glass-in-showers': stainedGlassInShowersPost,
} satisfies Record<ArticleSlug, BlogPost>

function isArticleSlug(value: string): value is ArticleSlug {
  return (ARTICLE_SLUGS as readonly string[]).includes(value)
}

function articlePost(slug: string): BlogPost {
  if (!isArticleSlug(slug)) throw new Error(`Related article slug is not in ARTICLE_SLUGS: ${slug}`)
  // The hub list carries the cover image once article-images.ts lists it.
  return blogIndexContent.posts.find((post) => post.slug === slug) ?? ARTICLE_POSTS[slug]
}

const SERVICE_COPY: readonly ServiceCopy[] = [
  customTileShowersCopy,
  bathroomRemodelingCopy,
  stainedGlassAndTileArtCopy,
  backsplashInstallationCopy,
  kitchenRemodelingCopy,
]

/** The ServiceCopy for a service from lib/site.ts. Throws when a service has no copy file. */
export function serviceCopy(service: Service): ServiceCopy {
  const copy = SERVICE_COPY.find((entry) => entry.slug === service.slug)
  if (!copy) throw new Error(`No copy file for service: ${service.slug}`)
  return copy
}

/** Spreads an optional image into a prop object without passing `undefined`. */
export function withImage<T>(image: T | undefined): { image?: T } {
  return image === undefined ? {} : { image }
}

const QUOTE_CTA = { label: 'Start your project', href: routes.contact }

/**
 * Service intros that carry one inline link. The phrase must appear once in the copy's intro text;
 * the intro then renders as a formatted paragraph with that phrase linked (RichBlock spans).
 */
const INTRO_LINKS: Partial<Record<string, { phrase: string; href: string }>> = {
  'stained-glass-and-tile-art': { phrase: 'stained glass pages', href: routes.stainedGlass },
}

function appearsOnce(text: string, phrase: string): boolean {
  const at = text.indexOf(phrase)
  return at >= 0 && text.indexOf(phrase, at + 1) < 0
}

/** Splits an intro into plain text and one linked phrase. Throws when the phrase is missing. */
function linkedIntro(text: string, link: { phrase: string; href: string }): RichInline {
  const at = text.indexOf(link.phrase)
  if (at < 0 || text.indexOf(link.phrase, at + 1) >= 0) {
    throw new Error(`Intro link phrase must appear exactly once: ${link.phrase}`)
  }
  return [
    text.slice(0, at),
    { text: link.phrase, href: link.href },
    text.slice(at + link.phrase.length),
  ]
}

export type ServiceDetailContent = {
  service: Service
  /** Page title and description, from ServiceCopy. The title template adds the brand. */
  meta: { title: string; description: string }
  faqs: ServiceCopy['faqs']
  hero: HeroProps
  intro: TextModuleProps
  /** Set when the intro carries an inline link (INTRO_LINKS); the page renders this instead of `intro`. */
  introLinked?: TextFormattedProps
  featureGroup: { layout: MediaGroupLayout; cards: MediaCardProps[] }
  overlays: ProductOverlayItem[]
  process: MaterialsAccordionProps
  materialsHeadline: HeadlineProps
  materials: MediaAccordionProps
  faqText: TextFormattedProps
  news: NewsProps
  prefooter: PrefooterProps
}

/** A CMS list of title + text items, or the code list when the CMS has none complete. */
function titledText(
  items: CmsTitledText[] | null | undefined,
  fallback: ServiceCopy['features']
): ServiceCopy['features'] {
  const edited = list(items, hasTitleAndText, []).map((item) => ({
    title: item.title ?? '',
    text: item.text ?? '',
  }))
  return edited.length > 0 ? edited : fallback
}

/** The code copy with any fields edited in Sanity laid over it (lib/cms.ts). */
export function mergeServiceCopy(copy: ServiceCopy, cms: CmsServicePage | null): ServiceCopy {
  if (!cms) return copy
  const faqs = list(cms.faqs, hasQuestionAndAnswer, []).map((faq) => ({
    q: faq.q ?? '',
    a: faq.a ?? '',
  }))
  return {
    ...copy,
    metaTitle: text(cms.seo?.title, copy.metaTitle),
    metaDescription: text(cms.seo?.description, copy.metaDescription),
    headline: text(cms.headline, copy.headline),
    intro: text(cms.intro, copy.intro),
    features: titledText(cms.features, copy.features),
    process: titledText(cms.process, copy.process),
    materials: titledText(cms.materials, copy.materials),
    faqs: faqs.length > 0 ? faqs : copy.faqs,
  }
}

export function buildServiceDetail(
  service: Service,
  cms: CmsServicePage | null = null
): ServiceDetailContent {
  const copy = mergeServiceCopy(serviceCopy(service), cms)
  const images = serviceImages[service.slug]
  const heroImage = image(cms?.heroImage, images?.['hero'])
  const introLink = INTRO_LINKS[service.slug]

  const overlays: ProductOverlayItem[] = copy.features.map((feature, index) => ({
    slug: `${service.slug}-feature-${index + 1}`,
    title: feature.title,
    text: feature.text,
    mediaLabel: `Detail photo: ${feature.title.toLowerCase()}`,
    ...withImage(images?.[`feature-${index + 1}`]),
  }))

  const news: NewsProps = {
    heading: 'Related guides',
    cta: { label: 'All guides', href: routes.blog },
    items: copy.relatedArticles.map((slug) => {
      const post = articlePost(slug)
      return {
        date: post.tags[0]?.label ?? 'Guide',
        title: post.title,
        mediaLabel: `Cover photo: ${post.title}`,
        ...withImage(post.image),
        link: { href: routes.article(post.slug) },
      }
    }),
  }

  const faqBlocks: RichBlock[] = copy.faqs.flatMap((faq): RichBlock[] => [
    { type: 'heading', level: 3, text: faq.q },
    { type: 'paragraph', content: faq.a },
  ])

  return {
    service,
    meta: { title: copy.metaTitle, description: copy.metaDescription },
    faqs: copy.faqs,
    hero: {
      mediaLabel: `Hero photo: ${copy.headline.toLowerCase()}`,
      mediaAspect: 1.6,
      headline: copy.headline,
      cta: QUOTE_CTA,
      isFirst: true,
      ...withImage(heroImage),
      // The dove video opens on the code still; a top photo set in the Studio replaces both.
      ...(service.slug === 'stained-glass-and-tile-art' && !cms?.heroImage?.url ? { video: doveHero.video } : {}),
    },
    intro: { text: copy.intro, cta: QUOTE_CTA },
    // An intro edited in Sanity may drop the linked phrase; it then renders as plain text.
    ...(introLink &&
      appearsOnce(copy.intro, introLink.phrase) && {
        introLinked: {
          align: 'left',
          blocks: [{ type: 'paragraph', content: linkedIntro(copy.intro, introLink) }],
          cta: QUOTE_CTA,
        },
      }),
    featureGroup: {
      layout: 'equal',
      cards: overlays.map((item) => ({
        asset: item.mediaLabel ?? item.title,
        ...withImage(item.image),
        cta: { label: item.title, overlay: item.slug },
      })),
    },
    overlays,
    process: {
      heading: 'How the job runs',
      /* Phones skip the photo box (its first photo is the tape measure; owner 2026-12-04). */
      hideMediaOnPhone: true,
      items: copy.process.map((step, index) => ({
        title: step.title,
        description: step.text,
        mediaLabel: `Photo: ${step.title.toLowerCase()}`,
        ...withImage(images?.[`step-${index + 1}`]),
      })),
    },
    materialsHeadline: {
      headline: ['Materials are chosen for ', { strong: 'how the room gets used.' }],
    },
    materials: {
      scheme: 'light',
      items: copy.materials.map((material, index) => ({
        title: material.title,
        description: material.text,
        mediaLabel: `Photo: ${material.title.toLowerCase()}`,
        ...withImage(images?.[`material-${index + 1}`]),
      })),
    },
    faqText: {
      heading: `Questions about ${service.short.toLowerCase()}`,
      largeHeading: true,
      align: 'left',
      blocks: faqBlocks,
    },
    news,
    prefooter: {
      heading: 'Start your project',
      mediaLabel: `Finished ${service.short.toLowerCase()}, wide photo`,
      ...withImage(images?.['prefooter']),
      ...quoteActions,
    },
  }
}

/** Content for a service slug (with Sanity edits applied), or undefined when the slug is not a service. */
export async function getServiceDetail(slug: string): Promise<ServiceDetailContent | undefined> {
  const service = SERVICES.find((entry) => entry.slug === slug)
  return service ? buildServiceDetail(service, await getServicePage(slug)) : undefined
}
