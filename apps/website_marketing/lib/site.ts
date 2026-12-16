/**
 * Business facts for Smile Tile, from brand/company_info.txt (owner-supplied, 2026-12-02).
 * The ONE place NAP, licence and service-area values live: header, footer, contact page,
 * JSON-LD and llms.txt all read this file. Never hard-code these values elsewhere.
 */

export const site = {
  name: 'Smile Tile',
  legalName: 'Smile Tile Inc.',
  url: process.env['NEXT_PUBLIC_SITE_URL'] ?? 'https://smiletile541.com',
  phone: { display: '541-914-1249', e164: '+15419141249' },
  email: 'smiletile541@gmail.com',
  license: { label: 'Oregon CCB', number: '250535' },
  address: {
    street: '945 Evergreen Dr.',
    city: 'Creswell',
    region: 'OR',
    postalCode: '97426',
    country: 'US',
  },
  /**
   * The Google Business Profile is a service-area business with no public address (checked
   * 2026-12-16), so JSON-LD and llms.txt name the town only, never the street or ZIP.
   */
  publicStreetAddress: false,
  /** Google Business Profile hours (checked 2026-12-16): Monday to Friday 8 AM to 6 PM, closed weekends. */
  hours: {
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '08:00',
    closes: '18:00',
    display: 'Monday to Friday, 8 AM to 6 PM',
  },
  /** Named author of the guides (owner 2026-12-16). */
  guideAuthor: { name: 'Jared Cumberland' },
  county: 'Lane County',
  /** Oregon only. The owner's expansion order after Lane County: Portland, Bend, the coast. */
  expansion: ['Portland', 'Bend', 'Oregon Coast'],
  /**
   * Public profile URLs for the JSON-LD sameAs list: the Google Business Profile first, then
   * Facebook, Yelp, BBB and the like. Owner-supplied only; empty until the owner sends them.
   */
  profiles: ['https://share.google/Kze3iGBdWizey6TdU'] as readonly string[],
} as const

export type City = { slug: string; name: string }

/** Lane County service area, in the owner's order. Slugs carry the state code (url-architecture.md). */
export const CITIES: readonly City[] = [
  { slug: 'coburg-or', name: 'Coburg' },
  { slug: 'cottage-grove-or', name: 'Cottage Grove' },
  { slug: 'creswell-or', name: 'Creswell' },
  { slug: 'dunes-city-or', name: 'Dunes City' },
  { slug: 'eugene-or', name: 'Eugene' },
  { slug: 'florence-or', name: 'Florence' },
  { slug: 'junction-city-or', name: 'Junction City' },
  { slug: 'lowell-or', name: 'Lowell' },
  { slug: 'oakridge-or', name: 'Oakridge' },
  { slug: 'springfield-or', name: 'Springfield' },
  { slug: 'veneta-or', name: 'Veneta' },
  { slug: 'westfir-or', name: 'Westfir' },
]

export type Service = { slug: string; name: string; short: string }

/**
 * What Smile Tile does (company_info.txt). Slugs are provisional until the DataForSEO keyword
 * study (docs/seo/keyword-research.md) confirms the demand terms; rename here only.
 */
export const SERVICES: readonly Service[] = [
  { slug: 'custom-tile-showers', name: 'Custom tile showers', short: 'Showers' },
  { slug: 'bathroom-remodeling', name: 'Bathroom remodeling', short: 'Bathrooms' },
  { slug: 'mosaic-and-glass-tile-art', name: 'Mosaic and glass tile art', short: 'Mosaic art' },
  { slug: 'backsplash-installation', name: 'Backsplash installation', short: 'Backsplashes' },
  { slug: 'kitchen-remodeling', name: 'Kitchen remodeling', short: 'Kitchens' },
]

/**
 * The address shown on pages: the town only while the street is private (publicStreetAddress),
 * matching the Google Business Profile. Footer, contact panel, About and legal pages read this.
 */
export const publicAddress: string = site.publicStreetAddress
  ? `${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}`
  : `${site.address.city}, ${site.address.region}`

export const telHref = `tel:${site.phone.e164}`
export const mailHref = `mailto:${site.email}`
