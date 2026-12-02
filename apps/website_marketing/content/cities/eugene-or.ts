import type { CityCopy } from '@/content/copy-types'
import { site } from '@/lib/site'

export const city: CityCopy = {
  slug: 'eugene-or',
  name: 'Eugene',
  metaTitle: 'Bathroom Remodeling & Tile in Eugene, OR',
  metaDescription:
    'Custom tile showers, glass mosaic and bathroom remodels in Eugene, Oregon. Smile Tile works from Creswell, 13 miles south. Oregon CCB #' + site.license.number + '.',
  headline: 'Tile showers and bathroom remodels in Eugene',
  intro:
    'Eugene is the largest city in our service area, with 176,654 residents in the 2020 census. Smile Tile is 13 miles south in Creswell, and we build tile showers, curbless entries, glass mosaic and kitchen remodels across the city.',
  localContext: {
    heading: 'Older Eugene houses and McKenzie River water',
    paragraphs: [
      "Eugene's median home was built in 1980, by Census-based estimates. About one home in twenty dates from before 1940, and roughly a quarter from 1940 to 1969. Bathrooms in houses from those decades can sit in walls framed for an earlier layout, so the first step is checking what the wall behind the bath is holding.",
      "Eugene's drinking water comes from the McKenzie River through EWEB, its sole source. The 2024 testing summary gives a hardness of 16 mg/L as calcium carbonate, with a range of 13 to 19. At that level, most visible spotting on glass comes from soap residue and water left to dry, rather than from heavy mineral film.",
    ],
    sources: [
      {
        label: 'Point2Homes, Eugene demographics',
        href: 'https://www.point2homes.com/US/Neighborhood/OR/Eugene-Demographics.html',
      },
      {
        label: 'NeighborhoodScout, Eugene housing age',
        href: 'https://www.neighborhoodscout.com/or/eugene/rates/',
      },
      {
        label: 'EWEB 2024 testing summary',
        href: 'https://www.eweb.org/documents/Reports%20and%20Publications/testing-summary%202024.pdf',
      },
    ],
  },
  commonWork: [
    {
      title: 'Tub-to-shower conversions',
      text: 'The tub comes out and a tiled shower goes in on a sloped pan. The framing is checked first, and the drain moves only where the existing plumbing allows.',
    },
    {
      title: 'Glass mosaic walls and floors',
      text: 'Glass and mosaic tile go on the walls and floor over a waterproof membrane. Mosaic is the signature finish of Smile Tile showers.',
    },
    {
      title: 'Kitchen remodels and backsplashes',
      text: 'Full kitchen remodels and backsplash installation, with the tile set after the cabinets are in place.',
    },
    {
      title: 'Niches and light-up glass',
      text: 'Niches, backlit stained-glass panels and glow-in-the-dark grout are framed in before the wall is closed, so the light sits flush with the tile.',
    },
  ],
  permits: {
    office: 'City of Eugene, Building Permit Services',
    text: "Building Permit Services is at 99 W. 10th Ave., Suite 100, phone 541-682-5086. Plumbing is a trade permit with no plan review, applied for through eBuild. Fees follow the city's current fee calculator, so check the figure before you apply.",
    href: 'https://pdd.eugene-or.gov/EBuild/Help/FAQ',
  },
  faqs: [
    {
      q: 'Does a Eugene bathroom remodel need a plumbing permit?',
      a: 'It depends on whether the piping changes. Under Oregon rules, relocating plumbing or altering piping hidden in a wall needs a plumbing permit. Replacing a fixture, regrouting or resurfacing shower walls does not. In Eugene, plumbing is a trade permit with no plan review, applied for through eBuild.',
    },
    {
      q: 'Is Eugene water hard on glass?',
      a: "Eugene's supply, from the McKenzie River, tested at 16 mg/L hardness in the 2024 summary, with a range of 13 to 19. That is a low level, so most spotting on glass comes from soap and dried water. A squeegee after each shower keeps a glass door clear between cleanings.",
    },
    {
      q: 'Why does a Eugene bathroom stay damp in winter?',
      a: 'Eugene averages about 41 inches of rain a year, and December alone averages 7.21 inches. Long wet months keep bathroom walls damp for longer than a summer dries them. A continuous waterproof membrane behind the tile and a fan that vents outside protect the framing.',
    },
  ],
  nearby: ['springfield-or', 'coburg-or', 'veneta-or'],
}
