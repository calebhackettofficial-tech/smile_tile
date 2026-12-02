import type { CityCopy } from '@/content/copy-types'

export const city: CityCopy = {
  slug: 'cottage-grove-or',
  name: 'Cottage Grove',
  metaTitle: 'Bathroom Remodeling & Tile in Cottage Grove, OR',
  metaDescription:
    'Custom tile showers, tub-to-shower conversions and bathroom remodels in Cottage Grove, Oregon. Built by Smile Tile from Creswell, CCB #250535.',
  headline: 'Tile showers and bathroom remodels in Cottage Grove',
  intro:
    'Cottage Grove is a Lane County town of about 10,574 people. Smile Tile serves it from Creswell with custom tile showers, curbless entries and bathroom remodels. The median home here was built in 1977, so many bathrooms still have their original tub and tile.',
  localContext: {
    heading: 'Houses from 1977 and Row River water',
    paragraphs: [
      "Cottage Grove had 4,408 housing units in the ACS 2023 estimates, with a median build year of 1977. Bathrooms of that era predate today's waterproofing details, and water that reaches the framing behind a tub surround is the usual reason a wall has to be opened.",
      'The town has no city wells. Its water is surface water treated at the Row River plant, averaging 9 mg/L hardness in the 2022 report, with a range of 4 to 20. At that level, most spotting on glass comes from soap and water left to dry.',
    ],
    sources: [
      {
        label: 'City Stats, Cottage Grove housing',
        href: 'https://city-stats.com/oregon/cottage-grove/housing',
      },
      {
        label: 'Cottage Grove 2022 Consumer Confidence Report',
        href: 'https://www.cottagegroveor.gov/sites/default/files/fileattachments/public_works/page/276/cottage_grove_2022_ccr_05-25-2023.pdf',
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
    office: 'City of Cottage Grove, Building Department',
    text: 'The Building Department is reached at 541-942-3340. Community Development is at 400 E. Main St., 541-942-5501, and applications go through ePermitting. Since January 2025 the office has closed on Thursday afternoons.',
    href: 'https://www.cottagegroveor.gov/cd/page/building-department',
  },
  faqs: [
    {
      q: 'Who handles a building permit in Cottage Grove?',
      a: 'The City of Cottage Grove Building Department handles permits through ePermitting. Call 541-942-3340, or visit Community Development at 400 East Main Street. The office closes on Thursday afternoons, so confirm the permit type by phone first. Have the address and a short description of the work ready when you call.',
    },
    {
      q: 'How do I know if the wall behind my tub has water damage?',
      a: 'Soft drywall beside the tub, bubbling paint, a musty smell or a tub surround that moves when pressed point to water in the wall. Tile repair alone does not fix that. The wall has to be opened and any wet wood replaced before a new shower goes in.',
    },
    {
      q: 'Is Cottage Grove water hard enough to spot glass?',
      a: 'The 2022 report averages 9 mg/L hardness, with a range of 4 to 20, which is on the soft side. Spotting here usually comes from soap and water left to dry, and a squeegee after each use does the most to keep glass clear.',
    },
  ],
  nearby: ['creswell-or', 'lowell-or'],
}
