import type { Metadata } from 'next'

import type { HeroProps } from '@/components/site/Hero'
import type { TextModuleProps } from '@/components/site/TextModule'
import { routes } from '@/lib/routes'
import { socialMetadata } from '@/lib/seo'
import { site } from '@/lib/site'

/** Contact page (/contact): metadata, first headline, intro text. Business facts come from lib/site.ts. */

const contactTitle = 'Start a Tile or Bathroom Project'
const contactDescription = `Start a tile or bathroom project with Smile Tile in Creswell, Oregon. Tell us about the room and the work, or call ${site.phone.display}.`

export const contactMetadata: Metadata = {
  title: contactTitle,
  description: contactDescription,
  alternates: { canonical: routes.contact },
  ...socialMetadata(contactTitle, contactDescription, routes.contact),
}

/** Contact hero (owner 2026-12-02: every page opens on a hero). Generated scene, a bathroom being planned. */
export const contactHero = {
  mediaLabel: 'Contact hero image',
  image: {
    src: '/images/site/articles/tub-to-shower-conversion-cost.webp',
    alt: 'Large-format tile shower with a frameless glass screen beside a window',
    position: '50% 50%',
    priority: true,
  },
  mediaAspect: 16 / 9,
  headline: ['Start your project ', { strong: 'with Smile Tile' }],
  isFirst: true,
} satisfies HeroProps

export const contactIntro = {
  text: `Tell us the room and the work you have in mind. Send the form, or call ${site.phone.display}.`,
} satisfies TextModuleProps

/** Direct-contact block under the form. */
export const contactDetails = {
  phoneLabel: 'Phone',
  emailLabel: 'Email',
  addressLabel: 'Address',
  licenseLabel: site.license.label,
  licenseText: `#${site.license.number}`,
  areaLabel: 'Service area',
  areaText: `${site.county}, Oregon`,
  areaLinkLabel: 'See the cities we serve',
} as const
