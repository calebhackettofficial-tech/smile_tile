import type { CityCopy } from '@/content/copy-types'
import { site } from '@/lib/site'

export const city: CityCopy = {
  slug: 'lowell-or',
  name: 'Lowell',
  metaTitle: 'Bathroom Remodeling & Tile in Lowell, OR',
  metaDescription:
    'Curbless showers, tile and bathroom remodels in Lowell, Oregon, from Smile Tile in Creswell, on Dexter Reservoir. CCB #' + site.license.number + '.',
  headline: 'Tile showers and bathroom remodels in Lowell',
  intro:
    'Lowell sits on the north shore of Dexter Reservoir, about 22 road miles from Eugene on OR 58. Smile Tile drives out from Creswell for curbless showers, tile work and bathroom remodels in town.',
  localContext: {
    heading: 'A 1990s housing stock by the reservoir',
    paragraphs: [
      "The median Lowell home dates to 1992 in the 2023 American Community Survey, and the town counts 521 housing units. Bathrooms in houses of that age often hide wood damage behind the tile, so the first question is what the wall is built to carry.",
      'Lowell incorporated in 1954, and its center sits within sight of the reservoir. The Lowell State Recreation Site, a day-use park on the north shore, is a common stop for rowing and boating. Ventilation is planned into every remodel.',
    ],
    sources: [
      {
        label: 'Population and incorporation (Wikipedia)',
        href: 'https://en.wikipedia.org/wiki/Lowell,_Oregon',
      },
      {
        label: 'Median year built, 2023 ACS (City-Stats)',
        href: 'https://city-stats.com/oregon/lowell/housing',
      },
      {
        label: 'City of Lowell',
        href: 'https://www.lowelloregon.gov/',
      },
      {
        label: 'Lowell State Recreation Site',
        href: 'https://www.eugenecascadescoast.org/lowell/',
      },
    ],
  },
  commonWork: [
    {
      title: 'Shower replacements',
      text: 'Tear-out of an old tub or shower surround, then a new tile shower built on a sound base.',
    },
    {
      title: 'Curbless entries',
      text: 'Zero-entry floors where the shower pan and framing are set for them during the remodel.',
    },
    {
      title: 'Pony walls and benches',
      text: 'Pony walls, curbs, benches and pocket shelves built into the shower walls.',
    },
    {
      title: 'Glass and mosaic accents',
      text: 'Custom mosaic tile and light-up stained-glass art in niches and backsplashes.',
    },
  ],
  permits: {
    office: 'City of Lowell, City Hall',
    text: 'Lane County lists the City of Lowell as the building authority for addresses inside city limits. Permit applications are taken at City Hall, 107 E. Third St., phone 541-937-2157. Relocating plumbing, altering concealed piping or replacing a water heater needs a plumbing permit under state rules. Moving a wall needs a building permit.',
    href: 'https://www.lowelloregon.gov/',
  },
  faqs: [
    {
      q: 'Do you work in Lowell, and how far is it from Creswell?',
      a: 'Lowell is one of the twelve Lane County towns in our service area. Our office is in Creswell. Lowell is about 22 road miles from Eugene on OR 58, and it sits on the north shore of Dexter Reservoir, where the state recreation site is a common stop for boaters.',
    },
    {
      q: 'Do you need a permit for a shower remodel in Lowell?',
      a: 'It depends on the work. Replacing tile and regrouting a shower do not need a plumbing permit. Relocating a drain, altering concealed pipe or replacing a water heater does. Moving a wall needs a building permit. Lane County names the City of Lowell as the issuing authority inside city limits.',
    },
    {
      q: 'Can you build a curbless shower in a Lowell home?',
      a: 'Yes. A curbless floor has to be planned into the shower pan and framing, so it is set during the remodel rather than added afterward. Ask us early, because the floor height and drain position depend on the framing that is already in place.',
    },
    {
      q: 'Where do I start with a permit in Lowell?',
      a: 'Start at Lowell City Hall, 107 E. Third St., which Lane County lists as the building authority for addresses inside city limits. Tell us the scope of work, such as a moved drain or a changed wall, and we will explain which permit it falls under so the schedule matches the inspections.',
    },
  ],
  nearby: ['creswell-or', 'eugene-or', 'oakridge-or'],
}
