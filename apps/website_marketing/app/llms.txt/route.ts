import { routes } from '@/lib/routes'
import { absoluteUrl, ORIGIN, SITE_INDEXABLE } from '@/lib/seo'
import { CITIES, SERVICES, site } from '@/lib/site'

/** Plain-text summary for answer engines. Every fact comes from lib/site.ts. */
function buildLlmsTxt(): string {
  const lines: string[] = [
    `# ${site.name}`,
    '',
    `> ${site.legalName} is a tile and bathroom remodeling contractor in ${site.address.city}, ${site.address.region}. It is licensed by the Oregon Construction Contractors Board (${site.license.label} #${site.license.number}) and serves ${site.county}.`,
    '',
    'Smile Tile builds custom tile showers, bathrooms, kitchens and backsplashes, and makes custom stained glass and tile art. Its signature work is custom tile art and stained glass in showers.',
    '',
    'Work includes demolition of old showers and backsplashes, framing, repair of old water damage to wood, pony walls, curbs, benches, shelves, curbless (zero-entry) floors, heated tile floors, pocket shelves, niche art, glow-in-the-dark grout, skylights, backsplash art, grab bars, shower fixtures, shower doors and separators, custom tile art tile, and light-up stained-glass art.',
    '',
    '## Business facts',
    '',
    `- Legal name: ${site.legalName}`,
    site.publicStreetAddress
      ? `- Address: ${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}`
      : `- Based in: ${site.address.city}, ${site.address.region} (service-area business)`,
    `- Hours: ${site.hours.display}`,
    `- Phone: ${site.phone.display}`,
    `- Email: ${site.email}`,
    `- Licence: ${site.license.label} #${site.license.number}`,
    `- Service area: ${site.county}, Oregon: ${CITIES.map((c) => c.name).join(', ')}`,
    '',
    '## Services',
    '',
    ...SERVICES.map(
      (service) => `- [${service.name}](${absoluteUrl(routes.service(service.slug))})`
    ),
    '',
    '## Key pages',
    '',
    `- [Home](${absoluteUrl(routes.home)}): what ${site.name} does and how to start a project`,
    `- [Services](${absoluteUrl(routes.services)}): every service offered`,
    `- [Service areas](${absoluteUrl(routes.locations)}): the Lane County cities served`,
    `- [Projects](${absoluteUrl(routes.projects)}): photographs of finished work`,
    `- [About](${absoluteUrl(routes.about)}): the company`,
    `- [Contact](${absoluteUrl(routes.contact)}): phone, email and the project form`,
    `- [Guides](${absoluteUrl(routes.blog)}): articles on bathroom and shower work`,
    '',
    '## Optional',
    '',
    `- [Sitemap](${absoluteUrl(routes.sitemapPage)}): every page on the site, as an HTML index`,
    `- [Privacy](${absoluteUrl(routes.privacy)})`,
    `- [Terms](${absoluteUrl(routes.terms)})`,
    '',
    '## Machine-readable',
    '',
    `- [sitemap.xml](${ORIGIN}/sitemap.xml): full list of canonical URLs`,
    `- [robots.txt](${ORIGIN}/robots.txt): crawler policy`,
    '',
  ]
  return lines.join('\n')
}

/**
 * Before launch the file says nothing about the business and is served with noindex. A pre-launch
 * site must not publish a summary that could be cited as if it were live.
 */
export function GET(): Response {
  if (!SITE_INDEXABLE) {
    return new Response('This site is not yet published.\n', {
      status: 200,
      headers: { 'Content-Type': 'text/plain; charset=utf-8', 'X-Robots-Tag': 'noindex' },
    })
  }
  return new Response(buildLlmsTxt(), {
    status: 200,
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
