/**
 * Writes apps/studio/seed/pages.ndjson: the copy the site shows today, as Sanity documents, so the
 * Studio opens with the live words filled in rather than empty fields. Photos are not exported; an
 * empty photo field keeps the current photo.
 *
 *   pnpm --filter @smile_tile/website_marketing cms:seed-export
 *   cd apps/studio && pnpm seed        # imports only documents that do not exist yet
 *
 * Re-running the import never overwrites edits made in the Studio (--missing).
 */
import { writeFileSync } from 'node:fs'
import path from 'node:path'

import { heroContent } from '@/content/home/hero'
import { homeDescription, homeTitle } from '@/content/home/meta'
import { missionTextContent, supplyChainTextContent } from '@/content/home/text'
import { stainedGlassHub, stainedGlassHubMeta } from '@/content/stained-glass/stained-glass'
import {
  contactDescription,
  contactHero,
  contactIntro,
  contactTitle,
} from '@/content/pages/contact'
import {
  blackBathText,
  galleryText,
  oakridgeText,
  projectsDescription,
  projectsHero,
  projectsIntro,
  projectsTitle,
} from '@/content/pages/projects'
import { serviceCopy } from '@/content/pages/service-detail'
import { headlineToCms } from '@/lib/cms'
import { SERVICES } from '@/lib/site'

let key = 0
const keyed = <T extends object>(items: readonly T[]) =>
  items.map((item) => ({ _key: `k${++key}`, ...item }))
const titled = (items: readonly { title: string; text: string }[]) =>
  keyed(items.map((item) => ({ _type: 'titledText', title: item.title, text: item.text })))
const faqs = (items: readonly { q: string; a: string }[]) =>
  keyed(items.map((item) => ({ _type: 'faq', q: item.q, a: item.a })))
const seo = (title: string, description: string) => ({ _type: 'seo', title, description })

const docs: object[] = [
  {
    _id: 'homePage',
    _type: 'homePage',
    heroHeadline: headlineToCms(heroContent.headline),
    introHeading: missionTextContent.heading,
    introText: missionTextContent.text,
    materialsHeading: supplyChainTextContent.heading,
    materialsText: supplyChainTextContent.text,
    seo: seo(homeTitle, homeDescription),
  },
  ...SERVICES.map((service) => {
    const copy = serviceCopy(service)
    return {
      _id: `servicePage-${service.slug}`,
      _type: 'servicePage',
      title: service.name,
      slug: { _type: 'slug', current: service.slug },
      headline: copy.headline,
      intro: copy.intro,
      features: titled(copy.features),
      process: titled(copy.process),
      materials: titled(copy.materials),
      faqs: faqs(copy.faqs),
      seo: seo(copy.metaTitle, copy.metaDescription),
    }
  }),
  {
    _id: 'stainedGlassPage',
    _type: 'stainedGlassPage',
    headline: headlineToCms(stainedGlassHub.headline),
    intro: stainedGlassHub.intro,
    whatWeMake: titled(
      stainedGlassHub.whatWeMake.items.map((item) => ({ title: item.title, text: item.description }))
    ),
    studiesNote: stainedGlassHub.studiesNote,
    howItIsMade: [...stainedGlassHub.howItIsMade.steps],
    projectsText: stainedGlassHub.projectsText,
    faqs: faqs(stainedGlassHub.faqs),
    seo: seo(stainedGlassHubMeta.title, stainedGlassHubMeta.description),
  },
  {
    _id: 'projectsPage',
    _type: 'projectsPage',
    headline: headlineToCms(projectsHero.headline),
    intro: projectsIntro.text,
    oakridge: { title: oakridgeText.heading, text: oakridgeText.text },
    blackBath: { title: blackBathText.heading, text: blackBathText.text },
    gallery: { title: galleryText.heading, text: galleryText.text },
    seo: seo(projectsTitle, projectsDescription),
  },
  {
    _id: 'contactPage',
    _type: 'contactPage',
    headline: headlineToCms(contactHero.headline),
    intro: contactIntro.text,
    seo: seo(contactTitle, contactDescription),
  },
]

const out = path.resolve(import.meta.dirname, '../../../studio/seed/pages.ndjson')
writeFileSync(out, docs.map((doc) => JSON.stringify(doc)).join('\n') + '\n')
console.log(`Wrote ${docs.length} documents to ${path.relative(process.cwd(), out)}`)
