import type { CityCopy } from '@/content/copy-types'
import { site } from '@/lib/site'

export const city: CityCopy = {
  slug: 'cottage-grove-or',
  name: 'Cottage Grove',
  metaTitle: 'Bathroom Remodeling & Tile in Cottage Grove, OR',
  metaDescription:
    'Custom tile showers, tub-to-shower conversions and bathroom remodels in Cottage Grove, Oregon. Built by Smile Tile from Creswell, CCB #' + site.license.number + '.',
  headline: 'Tile showers and bathroom remodels in Cottage Grove',
  intro:
    'With 10,574 residents in the 2020 census, Cottage Grove is the third-largest town we serve, after Eugene and Springfield. Smile Tile works here from Creswell on tub-to-shower conversions, curbless entries and full bathroom remodels.',
  localContext: {
    heading: 'Houses from 1977 in a river town',
    paragraphs: [
      'Cottage Grove had 4,408 housing units in the 2023 American Community Survey estimates, and the median home was built in 1977. Bathrooms of that era predate current waterproofing details. Water that reaches the framing behind a tub surround is a common reason a wall has to be opened.',
      "The city runs its own water system, and hardness varies from year to year. The city's annual Consumer Confidence Report gives the current figure, so ask for it before you choose a glass door or grout color. Spotting on glass usually comes from soap and water left to dry, and a squeegee after each shower does the most to prevent it.",
    ],
    sources: [
      {
        label: 'City Stats, Cottage Grove housing',
        href: 'https://city-stats.com/oregon/cottage-grove/housing',
      },
      {
        label: 'City of Cottage Grove',
        href: 'https://www.cottagegroveor.gov/',
      },
    ],
  },
  commonWork: [
    {
      title: 'Tub-to-shower conversions',
      text: 'The tub comes out and a tiled shower goes in on a sloped mortar bed with a waterproof membrane. Framing and subfloor are checked before the pan is set.',
    },
    {
      title: 'Old water damage in wood',
      text: 'Studs, sills and subfloors that stayed wet are cut back to sound wood and reframed before any tile goes on.',
    },
    {
      title: 'Grab bars and comfort-height fixtures',
      text: 'Grab bars are set into blocking placed during the rough-in. Valves and handles are set at heights that suit the people who use the room.',
    },
    {
      title: 'Curbs, benches and pocket shelves',
      text: 'Tiled curbs and benches are framed and waterproofed like the shower floor. Pocket shelves and niches are set before tile, so their edges line up with the grout joints.',
    },
  ],
  permits: {
    office: 'City of Cottage Grove, Community Development',
    text: 'Building permits for Cottage Grove go through the Community Development office at 400 E. Main St., and applications are filed through ePermitting. For building permit questions, call 541-942-5501 before you start a plumbing or wall change.',
    href: 'https://www.cottagegroveor.gov/',
  },
  faqs: [
    {
      q: 'Who handles a building permit in Cottage Grove?',
      a: 'The City of Cottage Grove handles building permits through ePermitting, with Community Development at 400 East Main Street. Call 541-942-5501 for permit questions. Have the address and a short description of the work ready when you call.',
    },
    {
      q: 'How do I know if the wall behind my tub has water damage?',
      a: 'Soft drywall beside the tub, bubbling paint, a musty smell or a tub surround that moves when pressed point to water in the wall. Tile repair alone does not fix that. The wall has to be opened and any wet wood replaced before a new shower goes in.',
    },
    {
      q: 'Is Cottage Grove water hard enough to spot glass?',
      a: "The city's annual Consumer Confidence Report gives the hardness for the water it delivers, and that figure is the one to plan around. Spotting usually comes from soap and water left to dry, and a squeegee after each use does the most to keep glass clear.",
    },
  ],
  nearby: ['creswell-or', 'lowell-or'],
}
