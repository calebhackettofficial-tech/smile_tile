import type { CityCopy } from '@/content/copy-types'
import { site } from '@/lib/site'

export const city: CityCopy = {
  slug: 'creswell-or',
  name: 'Creswell',
  metaTitle: 'Bathroom Remodeling & Tile in Creswell, OR',
  metaDescription:
    'Smile Tile is based in Creswell at 945 Evergreen Dr. Custom tile showers, curbless floors and bathroom remodels for Creswell homes. CCB #' + site.license.number + '.',
  headline: 'Tile showers and bathroom remodels in Creswell',
  intro:
    "Our office is at 945 Evergreen Dr. in Creswell, so this is the shortest drive we make. We build custom tile showers, curbless floors and bathroom and kitchen remodels for Creswell homes, and the same crew works across the other Lane County towns.",
  localContext: {
    heading: "Creswell's surface water and older wood",
    paragraphs: [
      "The 2020 census counted 5,641 people in Creswell, and a post office has operated here since 1872. Water that has reached the framing behind a tub or shower stays hidden until the wall is opened, so a Creswell bathroom job starts with the wall, not the finish tile.",
      "Creswell's drinking water is surface water, treated at the city's own plant (system 4100246, WTP-B) rather than drawn from wells. The plant's hardness figure is in the city's water reports, so ask for the current number before you pick a grout or glass finish. The nearest official climate normal is Eugene's, 13 miles north, at about 41 inches of rain a year.",
    ],
    sources: [
      {
        label: 'Creswell, Oregon (Wikipedia)',
        href: 'https://en.wikipedia.org/wiki/Creswell,_Oregon',
      },
      {
        label: 'OHA monitoring form, Creswell WTP-B',
        href: 'https://yourwater.oregon.gov/docs/op-swtr/00246-B-202504.pdf',
      },
      {
        label: 'NWS Eugene 1991-2020 normals',
        href: 'https://www.weather.gov/media/pqr/climate/2020Normals/Eugene.pdf',
      },
    ],
  },
  commonWork: [
    {
      title: 'Shower rebuilds in older bathrooms',
      text: 'Tub surrounds and small stalls are removed to the studs. The new shower gets a sloped pan, a membrane and a tile wall, and the glass door is set to the new opening.',
    },
    {
      title: 'Water-damaged framing',
      text: 'Rotted studs, sills and subfloor are cut out and framed back in with new lumber. Tile is set only after the framing is dry and sound.',
    },
    {
      title: 'Niches, skylights and glass panels',
      text: 'Recessed niches, skylights and backlit glass panels are framed into the wall before the tile goes on, so the light sits flush with the finished surface.',
    },
    {
      title: 'Zero-entry floors',
      text: 'A curbless floor is built on a recessed pan and a sloped mortar bed, so water runs to the drain and not toward the bathroom floor.',
    },
  ],
  permits: {
    office: 'City of Creswell Building Department',
    text: 'The city enforces state building, plumbing, mechanical and electrical codes inside city limits, and takes applications through ePermitting. Inspections run on Monday, Wednesday and Friday. Call 541-895-2531, extension 304. Relocating plumbing or altering concealed piping needs a plumbing permit, while resurfacing shower walls and regrouting do not.',
    href: 'https://creswellcityor.sites.thrillshare.com/page/building',
  },
  faqs: [
    {
      q: 'Do I need a permit for a bathroom remodel in Creswell?',
      a: 'It depends on the work. Relocating plumbing or altering piping hidden in a wall needs a plumbing permit, and adding walls or changing openings needs a building permit. Replacing fixtures, resurfacing shower walls and regrouting usually do not. The city building department can confirm the rest.',
    },
    {
      q: 'Is Creswell water hard on glass showers?',
      a: "Creswell's supply is treated surface water, and the city can give the current hardness figure. Hard water leaves a white film that dries on glass and in grout. Until you have the number, a squeegee after each shower keeps glass clearest.",
    },
    {
      q: 'Where is Smile Tile located?',
      a: 'Our office is at 945 Evergreen Dr., Creswell, OR 97426, and Creswell is the home base for all of our work in Lane County. Our Oregon CCB license number is ' + site.license.number + '. Call ' + site.phone.display + ' to talk through a bathroom, shower or kitchen remodel.',
    },
  ],
  nearby: ['eugene-or', 'cottage-grove-or', 'junction-city-or'],
}
