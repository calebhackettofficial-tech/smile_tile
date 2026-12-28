import type { HeroProps } from '@/components/site/Hero'
import type { MediaCardProps } from '@/components/site/MediaCard'
import type { PrefooterProps } from '@/components/site/Prefooter'
import type { TextModuleProps } from '@/components/site/TextModule'
import { quoteActions } from '@/content/pages/cta'
import { serviceImages } from '@/content/pages/service-images'
import { serviceCopy, withImage } from '@/content/pages/service-detail'
import { routes } from '@/lib/routes'
import { CITIES, SERVICES, site } from '@/lib/site'

/*
 * Services hub (/services): headline, short intro, one card per service, the service area line and
 * a quote prefooter. Images come from serviceImages.services (keys: `hero`, `card-{slug}`, `prefooter`).
 */

/** Services hub hero (owner 2026-12-02: every page opens on a hero). */
export const servicesHero = {
  mediaLabel: 'Services hero image',
  ...withImage(serviceImages['services']?.['hero']),
  headline: 'Tile showers, bathrooms and kitchens',
  isFirst: true,
} satisfies HeroProps

export const servicesIntro = {
  text: 'Smile Tile is a tile contractor in Creswell, Oregon. We build custom tile showers, remodel bathrooms and kitchens, and make stained glass and tile art. Every job is planned before demolition and checked at the final walkthrough.',
  cta: { label: 'Start your project', href: routes.contact },
} satisfies TextModuleProps

export const servicesCards: MediaCardProps[] = SERVICES.map((service) => {
  const copy = serviceCopy(service)
  return {
    asset: `Service photo: ${copy.headline.toLowerCase()}`,
    ...withImage(serviceImages['services']?.[`card-${service.slug}`]),
    cta: { label: service.name, href: routes.service(service.slug) },
  }
})

export const servicesArea = {
  text: `We work across ${CITIES.length} towns in ${site.county}, Oregon, from Creswell to Eugene and Springfield.`,
  cta: { label: 'Service areas', href: routes.locations },
} satisfies TextModuleProps

export const servicesPrefooter = {
  heading: 'Start your project',
  mediaLabel: 'Finished tile shower, wide photo',
  ...withImage(serviceImages['services']?.['prefooter']),
  ...quoteActions,
} satisfies PrefooterProps
