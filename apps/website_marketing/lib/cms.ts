/**
 * Sanity CMS reader. Editors change page copy in the Studio (apps/studio); the site reads it here.
 *
 * Every field in Sanity is an optional override of the copy in content/. An empty field, a missing
 * document, an empty SANITY_PROJECT_ID or a failed request all fall back to the code copy, so the
 * site always renders and builds without the CMS.
 *
 * Reads go through the plain HTTP query API (no client package). Pages are regenerated at most
 * every CMS_REVALIDATE_SECONDS, so a published edit shows on the live site within about a minute.
 */

import type { SiteImage } from '@/components/site/AssetPlaceholder'
import type { RichText } from '@/components/site/HeroShared'

const API_VERSION = '2025-02-19'
export const CMS_REVALIDATE_SECONDS = 60

/** Not a secret: the dataset is public. Set SANITY_PROJECT_ID to an empty string to turn the CMS off. */
const projectId = process.env['SANITY_PROJECT_ID'] ?? 'jnj7nnn4'
const dataset = process.env['SANITY_DATASET'] ?? 'production'
/** Only needed when the dataset is private. Server-side only. */
const readToken = process.env['SANITY_API_READ_TOKEN']

export const cmsEnabled = Boolean(projectId)

/** Runs a GROQ query. Returns null when the CMS is off or the request fails. */
async function cmsQuery<T>(query: string, params: Record<string, string> = {}): Promise<T | null> {
  if (!projectId) return null
  const host = readToken ? 'api.sanity.io' : 'apicdn.sanity.io'
  const url = new URL(`https://${projectId}.${host}/v${API_VERSION}/data/query/${dataset}`)
  url.searchParams.set('query', query)
  for (const [key, value] of Object.entries(params))
    url.searchParams.set(`$${key}`, JSON.stringify(value))
  try {
    const response = await fetch(url, {
      headers: readToken ? { Authorization: `Bearer ${readToken}` } : {},
      next: { revalidate: CMS_REVALIDATE_SECONDS, tags: ['sanity'] },
    })
    if (!response.ok) {
      console.warn(`[cms] ${response.status} from Sanity; using code copy`)
      return null
    }
    const body = (await response.json()) as { result?: T | null }
    return body.result ?? null
  } catch (error) {
    console.warn('[cms] Sanity request failed; using code copy', error)
    return null
  }
}

/* ------------------------------------------------------------------ shapes */

/** A Sanity image field, projected by IMAGE_PROJECTION. */
export type CmsImage = {
  url?: string | null
  alt?: string | null
  hotspot?: { x: number; y: number } | null
} | null

export type CmsSeo = { title?: string | null; description?: string | null } | null
export type CmsTitledText = { title?: string | null; text?: string | null }
export type CmsFaq = { q?: string | null; a?: string | null }

const IMAGE_PROJECTION = '{ "url": asset->url, alt, hotspot }'

export type CmsHomePage = {
  seo?: CmsSeo
  heroHeadline?: string | null
  heroImage?: CmsImage
  introHeading?: string | null
  introText?: string | null
  materialsHeading?: string | null
  materialsText?: string | null
}

export type CmsServicePage = {
  seo?: CmsSeo
  headline?: string | null
  heroImage?: CmsImage
  intro?: string | null
  features?: CmsTitledText[] | null
  process?: CmsTitledText[] | null
  materials?: CmsTitledText[] | null
  faqs?: CmsFaq[] | null
}

export type CmsStainedGlassPage = {
  seo?: CmsSeo
  headline?: string | null
  heroImage?: CmsImage
  intro?: string | null
  whatWeMake?: CmsTitledText[] | null
  studiesNote?: string | null
  howItIsMade?: string[] | null
  projectsText?: string | null
  faqs?: CmsFaq[] | null
}

export type CmsProjectsPage = {
  seo?: CmsSeo
  headline?: string | null
  heroImage?: CmsImage
  intro?: string | null
  oakridge?: CmsTitledText | null
  blackBath?: CmsTitledText | null
  gallery?: CmsTitledText | null
}

export type CmsContactPage = {
  seo?: CmsSeo
  headline?: string | null
  heroImage?: CmsImage
  intro?: string | null
}

/* ------------------------------------------------------------------ queries */

const SEO = 'seo{ title, description }'
const HERO_IMAGE = `heroImage${IMAGE_PROJECTION}`
const TITLED = '{ title, text }'
const FAQ = '{ q, a }'

export function getHomePage() {
  return cmsQuery<CmsHomePage>(
    `*[_id == "homePage"][0]{ ${SEO}, heroHeadline, ${HERO_IMAGE}, introHeading, introText, materialsHeading, materialsText }`
  )
}

export function getServicePage(slug: string) {
  return cmsQuery<CmsServicePage>(
    `*[_type == "servicePage" && slug.current == $slug][0]{ ${SEO}, headline, ${HERO_IMAGE}, intro, features[]${TITLED}, process[]${TITLED}, materials[]${TITLED}, faqs[]${FAQ} }`,
    { slug }
  )
}

export function getStainedGlassPage() {
  return cmsQuery<CmsStainedGlassPage>(
    `*[_id == "stainedGlassPage"][0]{ ${SEO}, headline, ${HERO_IMAGE}, intro, whatWeMake[]${TITLED}, studiesNote, howItIsMade, projectsText, faqs[]${FAQ} }`
  )
}

export function getProjectsPage() {
  return cmsQuery<CmsProjectsPage>(
    `*[_id == "projectsPage"][0]{ ${SEO}, headline, ${HERO_IMAGE}, intro, oakridge${TITLED}, blackBath${TITLED}, gallery${TITLED} }`
  )
}

export function getContactPage() {
  return cmsQuery<CmsContactPage>(
    `*[_id == "contactPage"][0]{ ${SEO}, headline, ${HERO_IMAGE}, intro }`
  )
}

/* ------------------------------------------------------------------ merge helpers */

/** The CMS text when it has any non-space content, else the code fallback. */
export function text(value: string | null | undefined, fallback: string): string {
  return typeof value === 'string' && value.trim() !== '' ? value : fallback
}

/** Like text(), for an optional fallback. */
export function optionalText(
  value: string | null | undefined,
  fallback?: string
): string | undefined {
  return typeof value === 'string' && value.trim() !== '' ? value : fallback
}

/**
 * A headline typed in the Studio, where words between asterisks render in the grey second colour:
 * "Start your project *with Smile Tile*". Falls back to the code headline when empty.
 */
export function headline(value: string | null | undefined, fallback: RichText): RichText {
  if (typeof value !== 'string' || value.trim() === '') return fallback
  if (!value.includes('*')) return value
  const parts: (string | { strong: string })[] = []
  value.split('*').forEach((part, index) => {
    if (part === '') return
    parts.push(index % 2 === 1 ? { strong: part } : part)
  })
  return parts
}

/** Turns a code RichText headline into the Studio's asterisk form (used by the seed export). */
export function headlineToCms(value: RichText): string {
  if (typeof value === 'string') return value
  return value.map((part) => (typeof part === 'string' ? part : `*${part.strong}*`)).join('')
}

/** The CMS image when one is uploaded, else the code image. Hotspot becomes object-position. */
export function image<T extends SiteImage | undefined>(
  value: CmsImage | undefined,
  fallback: T
): SiteImage | T {
  if (!value?.url) return fallback
  return {
    src: value.url,
    alt: text(value.alt, fallback?.alt ?? ''),
    ...(value.hotspot
      ? { position: `${Math.round(value.hotspot.x * 100)}% ${Math.round(value.hotspot.y * 100)}%` }
      : fallback?.position
        ? { position: fallback.position }
        : {}),
    ...(fallback?.priority ? { priority: true } : {}),
  }
}

/** A CMS list when it has at least one complete item, else the code list. */
export function list<T>(
  value: readonly (T | null | undefined)[] | null | undefined,
  isComplete: (item: T) => boolean,
  fallback: readonly T[]
): T[] {
  const items = (value ?? []).filter((item): item is T => item != null && isComplete(item))
  return items.length > 0 ? items : [...fallback]
}

export const hasTitleAndText = (item: CmsTitledText) =>
  Boolean(item.title?.trim() && item.text?.trim())
export const hasQuestionAndAnswer = (item: CmsFaq) => Boolean(item.q?.trim() && item.a?.trim())
