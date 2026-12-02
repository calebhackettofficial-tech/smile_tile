import type { Metadata } from 'next'

import type { HeadlineProps } from '@/components/site/Headline'
import type { TextModuleProps } from '@/components/site/TextModule'
import { routes } from '@/lib/routes'
import { socialMetadata } from '@/lib/seo'
import { site } from '@/lib/site'

/** Contact page (/contact): metadata, first headline, intro text. Business facts come from lib/site.ts. */

const contactTitle = 'Start a Tile or Bathroom Project with Smile Tile'
const contactDescription = `Start your project with Smile Tile in Creswell, Oregon. Send the room, the idea and photos. Smile Tile follows up, or call ${site.phone.display}. Tile and bathroom remodeling across Lane County. ${site.license.label} #${site.license.number}.`

export const contactMetadata: Metadata = {
  title: contactTitle,
  description: contactDescription,
  alternates: { canonical: routes.contact },
  ...socialMetadata(contactTitle, contactDescription, routes.contact),
}

export const contactHeadline = {
  headline: ['Start your project ', { strong: 'with Smile Tile' }],
  isFirst: true,
} satisfies HeadlineProps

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
