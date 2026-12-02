import type { CityCopy } from '@/content/copy-types'
import { site } from '@/lib/site'

export const city: CityCopy = {
  slug: 'springfield-or',
  name: 'Springfield',
  metaTitle: 'Bathroom Remodeling & Tile in Springfield, OR',
  metaDescription:
    'Bathroom remodels, tile showers and mosaic glass work in Springfield, Oregon, from Smile Tile in Creswell. Oregon CCB #' + site.license.number + '.',
  headline: 'Bathroom remodels and tile showers in Springfield',
  intro:
    'Springfield is the ninth-largest city in Oregon, with 61,851 residents in the 2020 census, and it sits directly east of Eugene. Smile Tile takes full bathroom remodels, tile showers, curbless floors and custom mosaic and glass tile here.',
  localContext: {
    heading: 'Houses from the 1970s',
    paragraphs: [
      "In Springfield the median home was built in 1976, and 55 percent of its units are owner-occupied (2023 ACS). A house from the 1970s can need its wall framing checked and repaired before any new tile goes on, so the first visit looks at what is behind the old finish.",
      'The Booth-Kelly Lumber Company bought and dismantled the Springfield sawmill in 1901, and by 1910 the mill employed about 1,000 workers. Dorris Ranch, a 268-acre living history farm, sits where the Coast and Middle Forks of the Willamette meet. The valley\'s NWS normals show a December average of 7.21 inches of rain, so a bathroom fan that vents outside matters here.',
    ],
    sources: [
      {
        label: 'Population, 2020 Census (QuickFacts)',
        href: 'https://census.gov/quickfacts/fact/table/springfieldcityoregon/PST045223',
      },
      {
        label: 'Median year built, 2023 ACS (City-Stats)',
        href: 'https://city-stats.com/oregon/springfield/housing',
      },
      {
        label: 'Eugene normals, NWS 1991-2020',
        href: 'https://www.weather.gov/media/pqr/climate/2020Normals/Eugene.pdf',
      },
      {
        label: 'City timeline (Springfield)',
        href: 'https://springfield-or.gov/wp-content/uploads/2016/12/City_WEB.pdf',
      },
      {
        label: 'Dorris Ranch Living History Farm',
        href: 'https://en.wikipedia.org/wiki/Dorris_Ranch_Living_History_Farm',
      },
    ],
  },
  commonWork: [
    {
      title: 'Full bathroom remodels',
      text: 'Demolition through the finished shower.',
    },
    {
      title: 'Framing and water damage',
      text: 'Demolition of old showers and backsplashes, then framing where the wall or layout changes.',
    },
    {
      title: 'Curbless floors and pocket shelves',
      text: 'Zero-entry shower floors and pocket shelves set into the wall during the framing stage.',
    },
    {
      title: 'Doors, fixtures and grab bars',
      text: 'Shower doors and separators, shower fixtures, and grab bars installed with the tile.',
    },
  ],
  permits: {
    office: 'City of Springfield, Development Center',
    text: "Springfield's Development Center at 225 Fifth Street issues the city's permits, and the city's permit page lists a plumbing permit with its forms. Counter hours are Tuesday to Friday, 8 to 12 and 1 to 4. Call 541-726-3753. Lane County's list shows Springfield as its own authority, including the urban growth boundary area.",
    href: 'https://springfield-or.gov/city/development-public-works/applications-licenses-and-permits/building-permits-and-applications/',
  },
  faqs: [
    {
      q: 'Where is the Springfield permit office?',
      a: "The City of Springfield's Development Center is at 225 Fifth Street, 541-726-3753. It issues the plumbing permit, so a shower that moves a drain goes through it. Lane County's list shows the city as its own authority for permits, including the urban growth boundary area.",
    },
    {
      q: 'Do you work on Springfield homes built in the 1970s?',
      a: 'Yes. The median Springfield home dates to 1976. Older bathrooms often need framing and water-damage repair before tile, so we check the wall first and then build the shower and finish on sound structure. The permit office is at 225 Fifth Street.',
    },
    {
      q: 'Is Springfield in the Smile Tile service area?',
      a: 'Yes. Springfield is one of the twelve Lane County towns we serve. It sits directly east of Eugene and had 61,851 residents at the 2020 Census, making it the ninth largest city in Oregon. Our office is in Creswell, about 13.5 road miles from Eugene.',
    },
    {
      q: 'Can you build a mosaic shower in a Springfield bathroom?',
      a: 'Yes. Custom mosaic and glass tile is a signature part of our work. A mosaic shower floor, a backsplash of mosaic, or a light-up stained-glass panel set into a niche can all be planned into a remodel. Tell us the look and the size of the room, and we will talk through the options.',
    },
  ],
  nearby: ['eugene-or', 'coburg-or', 'junction-city-or'],
}
