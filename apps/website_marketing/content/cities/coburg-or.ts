import type { CityCopy } from '@/content/copy-types'
import { site } from '@/lib/site'

export const city: CityCopy = {
  slug: 'coburg-or',
  name: 'Coburg',
  metaTitle: 'Bathroom Remodeling & Tile in Coburg, OR',
  metaDescription:
    'Tile showers, curbless entries and bathroom remodels for Coburg homes, from Smile Tile in Creswell. Historic houses and city well water. CCB #' + site.license.number + '.',
  headline: 'Tile showers and bathroom remodels in Coburg',
  intro:
    'On the north side of Eugene, Coburg is a town of about 1,300 people with a National Register historic core. Smile Tile drives in from Creswell to build tile showers, curbless entries and bathroom remodels, and to repair the framing that older bathrooms hide.',
  localContext: {
    heading: 'A National Register core and city wells',
    paragraphs: [
      "Coburg's core is a National Register historic district, listed in 1986, with 99 contributing buildings and a period of significance back to 1875. The houses include Carpenter Gothic, Bungalow and Craftsman, and Late Victorian styles. A bathroom added to a house that old often sits inside a wall framed for something else, so the first step is opening that wall and checking the studs and subfloor under the tub.",
      "The town's water comes from two city wells, drawing from the Older and Younger Alluvium, with chlorine added at the wellhead. Ask the city for its current water report before you choose a grout or glass finish. For climate, Eugene's 1991 to 2020 normal of about 41 inches of rain a year is the nearest official record.",
    ],
    sources: [
      {
        label: 'Coburg Historic District (Wikipedia)',
        href: 'https://en.wikipedia.org/wiki/Coburg_Historic_District',
      },
      {
        label: 'NRIS record 86000036',
        href: 'https://historypointer.com/nris/resource/86000036',
      },
      {
        label: 'City of Coburg Public Works, water',
        href: 'https://coburgoregon.gov/publicworks/page/water',
      },
      {
        label: 'NWS Eugene 1991-2020 normals',
        href: 'https://www.weather.gov/media/pqr/climate/2020Normals/Eugene.pdf',
      },
    ],
  },
  commonWork: [
    {
      title: 'Shower rebuilds in the original footprint',
      text: 'Old tub surrounds and narrow stalls come out to the studs. The new shower keeps its footprint, with a sloped pan, a waterproof membrane and a tiled wall.',
    },
    {
      title: 'Curbless entries for older floors',
      text: 'A zero-entry floor needs the subfloor lowered or built up, so the shower pan sits flush with the bathroom floor. The drain and slope are set before any tile is laid.',
    },
    {
      title: 'Water-damaged wood',
      text: 'Where a leak has rotted a stud, sill or subfloor, the wood is cut out and reframed to match. Tile is set only after the framing is sound and dry.',
    },
    {
      title: 'Niches and light-up glass',
      text: 'Recessed niches and backlit stained-glass panels are framed into the wall during the rough-in, so the finished tile sits flush around them.',
    },
  ],
  permits: {
    office: 'City of Coburg, building permits',
    text: "Coburg issues building permits for addresses inside city limits, as Lane County's jurisdiction list confirms. Call city hall before work starts to learn which permit your shower or bath job needs. Moving or altering piping hidden in a wall needs a plumbing permit under state rules. Replacing tile and regrouting usually does not.",
    href: 'https://www.lanecountyor.gov/government/county_departments/public_works/land_management_division/building_safety/common_building_topics/list_of_jurisdictional_boundaries',
  },
  faqs: [
    {
      q: 'Do I need a permit to replace a shower in Coburg?',
      a: 'It depends on the work. Replacing tile, regrouting and resurfacing shower walls usually need no plumbing permit. Moving drain or supply lines, or altering piping hidden in a wall, does. The city can confirm the permit type before work starts.',
    },
    {
      q: 'Does Coburg water affect a glass shower door?',
      a: "Coburg's supply comes from city wells and is chlorinated at the wellhead. Mineral film depends on your own water's hardness, which the city can report. A squeegee after each shower does the most to keep glass clear.",
    },
    {
      q: 'What if the wall behind my tub is rotted?',
      a: 'Soft drywall beside the tub, bubbling paint, a musty smell or a tub surround that flexes all point to water inside the wall. Tile alone cannot fix that. The wall must be opened, the wood checked, and wet framing replaced before a new shower goes in.',
    },
  ],
  nearby: ['eugene-or', 'springfield-or'],
}
