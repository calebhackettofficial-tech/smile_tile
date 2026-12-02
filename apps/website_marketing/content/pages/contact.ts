import type { Metadata } from 'next'

import type { HeadlineProps } from '@/components/site/Headline'
import type { TextModuleProps } from '@/components/site/TextModule'
import { site } from '@/lib/site'

/** Contact page (/contact): metadata, first headline, intro text. Business facts come from lib/site.ts. */

export const contactMetadata: Metadata = {
  title: 'Contact',
  description: `Request a quote from Smile Tile in Creswell, Oregon, or call ${site.phone.display}. Tile and bathroom remodeling across Lane County. ${site.license.label} #${site.license.number}.`,
}

export const contactHeadline = {
  headline: ['Get a quote ', { strong: 'for tile work in Lane County' }],
  isFirst: true,
} satisfies HeadlineProps

export const contactIntro = {
  text: `Tell us the room and the work you have in mind. Send the form, or call or text ${site.phone.display}.`,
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
