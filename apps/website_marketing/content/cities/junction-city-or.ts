import type { CityCopy } from '@/content/copy-types'
import { site } from '@/lib/site'

export const city: CityCopy = {
  slug: 'junction-city-or',
  name: 'Junction City',
  metaTitle: 'Bathroom Remodeling & Tile in Junction City, OR',
  metaDescription:
    'Tile showers, curbless floors and bathroom remodels in Junction City, Oregon, from Smile Tile in Creswell. Oregon CCB #' + site.license.number + '.',
  headline: 'Tile showers and bathroom remodels in Junction City',
  intro:
    'Past Eugene on the way from our Creswell office, Junction City has 6,787 residents (2020 Census). Smile Tile builds tile showers, curbless floors and bathroom remodels here, along with custom mosaic and glass work.',
  localContext: {
    heading: 'Homes from 1980 in the valley',
    paragraphs: [
      'The median Junction City home was built in 1980, and about two in three of its 2,987 units are single-family houses. Bathrooms of that age can hide water damage to wood behind the tile, and that wood gets repaired before any new tile goes up.',
      'Eugene, the valley reference station, has a 1991 to 2020 normal of 40.83 inches of rain a year. December is the wettest month at 7.21 inches and July the driest at 0.32. The normal relative humidity at 4 a.m. is 91 percent, so a closed bathroom stays damp long after the shower is off.',
      'Junction City holds the Scandinavian Festival, a four-day event started in 1961 that received the Oregon Heritage Tradition designation in 2014.',
    ],
    sources: [
      {
        label: 'Population, 2020 Census (QuickFacts)',
        href: 'https://census.gov/quickfacts/fact/table/junctioncitycityoregon/HCN010222',
      },
      {
        label: 'Median year built, 2023 ACS (City-Stats)',
        href: 'https://city-stats.com/oregon/junction-city/housing',
      },
      {
        label: 'Housing units, NeighborhoodScout',
        href: 'https://www.neighborhoodscout.com/or/junction-city/rates/',
      },
      {
        label: 'Eugene normals, NWS 1991-2020',
        href: 'https://www.weather.gov/media/pqr/climate/2020Normals/Eugene.pdf',
      },
      {
        label: 'Eugene humidity, NWS Climate Book',
        href: 'https://www.weather.gov/pqr/ClimateBookEugene',
      },
      {
        label: 'Eugene to Junction City distance',
        href: 'https://www.mapsof.net/distance/eugene-to-junction-city-or',
      },
      {
        label: 'Scandinavian Festival',
        href: 'https://en.wikipedia.org/wiki/Scandinavian_Festival',
      },
    ],
  },
  commonWork: [
    {
      title: 'Tub-to-shower conversions',
      text: 'Tub removal and a new tile shower built on repaired framing.',
    },
    {
      title: 'Water damage repair',
      text: 'Demolition of the failed shower wall, then repair of rotted wood framing before waterproofing and tile go back in.',
    },
    {
      title: 'Pony walls, niches and shelves',
      text: 'Pony walls, curbs, benches, pocket shelves and niche art built into the new shower.',
    },
    {
      title: 'Mosaic and glass tile',
      text: 'Custom mosaic floors and backsplashes, and light-up stained-glass panels set into the wall.',
    },
  ],
  permits: {
    office: 'City of Junction City, Planning & Building Office',
    text: "The Planning & Building Office is at 1171 Elm Street. Lane County's jurisdiction list names the city as the permit authority for addresses inside city limits. Under state rules, relocating plumbing, altering concealed piping or replacing a water heater needs a plumbing permit. Regrouting a shower and resurfacing its walls do not. Moving a wall needs a building permit.",
    href: 'https://www.lanecountyor.gov/government/county_departments/public_works/land_management_division/building_safety/common_building_topics/list_of_jurisdictional_boundaries',
  },
  faqs: [
    {
      q: 'Who issues a permit for a bathroom remodel in Junction City?',
      a: "For addresses inside city limits, the City of Junction City issues the permit, according to Lane County's jurisdiction list. The Planning & Building Office is at 1171 Elm Street. Moving or adding plumbing needs a plumbing permit, and moving a wall needs a building permit. Send us the address and the planned changes, and we will tell you which permit your job falls under.",
    },
    {
      q: 'Do you work on older homes in Junction City?',
      a: 'Yes. The median home here dates to 1980. When a shower leaks, the damage can sit in the framing behind the tile rather than in the tile itself. We open the wall, repair any wood that has taken water, and rebuild the shower on sound framing.',
    },
    {
      q: 'Can you build a mosaic or glass shower in Junction City?',
      a: 'Yes. Custom mosaic and glass tile is a signature part of our work. A mosaic floor, a glass art panel in a niche, or a full mosaic shower wall can be planned as part of a remodel. Tell us the look you want.',
    },
    {
      q: 'Is Junction City inside the Smile Tile service area?',
      a: 'Yes. Junction City is one of the twelve Lane County towns we serve, with the office in Creswell. The drive is about 13.5 road miles from Creswell to Eugene, then about 15 road miles on from Eugene to Junction City.',
    },
  ],
  nearby: ['coburg-or', 'eugene-or', 'springfield-or'],
}
