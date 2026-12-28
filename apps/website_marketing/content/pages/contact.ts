import type { HeroProps } from '@/components/site/Hero'
import type { TextModuleProps } from '@/components/site/TextModule'
import { site } from '@/lib/site'

/** Contact page (/contact): metadata, first headline, intro text. Business facts come from lib/site.ts. */

export const contactTitle = 'Start a Tile or Bathroom Project'
export const contactDescription = `Start a tile or bathroom project with Smile Tile in Creswell, Oregon. Tell us about the room and the work, or call ${site.phone.display}.`

/** Contact hero (owner 2026-12-02: every page opens on a hero). Real job photo (white-oak, Dec 2026). */
export const contactHero = {
  mediaLabel: 'Contact hero image',
  image: {
    src: '/images/projects/white-oak-bath-black-wall-shower.webp',
    alt: 'Bathroom with a glass walk-in shower in white handmade tile, a black wall, a wood vanity and a marble basketweave floor',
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
  addressLabel: 'Based in',
  licenseLabel: site.license.label,
  licenseText: `#${site.license.number}`,
  areaLabel: 'Service area',
  areaText: `${site.county}, Oregon`,
  areaLinkLabel: 'See the cities we serve',
} as const
