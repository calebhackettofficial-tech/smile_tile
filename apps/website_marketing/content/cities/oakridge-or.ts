import type { CityCopy } from '@/content/copy-types'
import { routes } from '@/lib/routes'

export const city: CityCopy = {
  slug: 'oakridge-or',
  name: 'Oakridge',
  metaTitle: 'Bathroom Remodeling & Tile in Oakridge, OR',
  metaDescription:
    'Tile showers and bathroom remodels in Oakridge, Oregon, from Smile Tile in Creswell. A completed onyx-look porcelain shower in town. Oregon CCB #250535.',
  headline: 'Tile showers and bathroom remodels in Oakridge',
  intro:
    'Oakridge has 3,208 residents (2020 Census) and sits 41.9 road miles from Eugene on Highway 58. Smile Tile has completed an onyx-look porcelain shower in Oakridge, with a window, a hex mosaic floor and a tiled curb, and we take tile shower and bathroom remodel work in town.',
  localContext: {
    heading: 'Mountain houses from the 1950s',
    paragraphs: [
      "Oakridge's median home was built in 1959, and 57.8 percent of its units are owner-occupied (2023 ACS). Work on a house of that age often means repairing water damage to wood behind the old tile before anything new goes up.",
      'Snow is part of winter here. The record for a single year is 69.8 inches, set in 1964. Winter moisture is the main concern for a wet room on an outside wall, so insulation and ventilation are discussed before tile is chosen.',
      'The city calls itself the Mountain Biking Capital of the Northwest, and its trail network draws riders through the year. Oakridge is served by a city groundwater system that supplies about 3,310 people through roughly 1,549 connections.',
    ],
    sources: [
      {
        label: 'Population, 2020 Census (citypopulation.de)',
        href: 'https://citypopulation.de/en/usa/places/oregon/lane/4154100__oakridge/',
      },
      {
        label: 'Median year built, 2023 ACS (City-Stats)',
        href: 'https://city-stats.com/oregon/oakridge/housing',
      },
      {
        label: 'Distance to Eugene (US Trip Planner)',
        href: 'https://www.ustripplanner.com/trip/oakridge-or-to-eugene-or',
      },
      {
        label: 'Record annual snowfall (Extreme Weather Watch)',
        href: 'https://www.extremeweatherwatch.com/cities/oakridge-or/most-yearly-snow',
      },
      {
        label: 'Water system (RecallCheck)',
        href: 'https://recallcheck.net/water-safety/system/316098',
      },
      {
        label: 'Mountain biking in Oakridge',
        href: 'https://www.eugenecascadescoast.org/blog/post/mountain-biking-oakridge/',
      },
      { label: 'Smile Tile completed work and real job photos', href: routes.projects },
    ],
  },
  commonWork: [
    {
      title: 'Walk-in tile showers',
      text: 'Tear-out of the old tub or shower, then a walk-in tile shower with a built-in niche.',
    },
    {
      title: 'Curbs and curbless floors',
      text: 'Tiled curbs at the shower front, or a curbless floor where the framing supports one.',
    },
    {
      title: 'Water damage to wood',
      text: 'Repair of wood framing that has taken water, completed before waterproofing and tile.',
    },
    {
      title: 'Onyx-look and hex mosaic finishes',
      text: 'Large-format porcelain walls and hex mosaic floors, the finish on our completed Oakridge shower.',
    },
  ],
  permits: {
    office: 'City of Oakridge',
    text: "Lane County's list names the City of Oakridge as the building authority inside city limits. Relocating plumbing, altering concealed piping and replacing a water heater need a plumbing permit. Resurfacing shower walls and regrouting do not. Moving or removing a wall needs a building permit under state rules.",
  },
  faqs: [
    {
      q: 'Where has Smile Tile completed work in Oakridge?',
      a: 'We completed a walk-in shower in Oakridge with onyx-look large-format porcelain walls, a window in the back wall, a hex mosaic floor and a tiled curb with matching trim. The photos are real job photos and appear on our projects page, labelled as completed work.',
    },
    {
      q: 'How far is Oakridge from Eugene?',
      a: 'Oakridge is 41.9 road miles from Eugene, about an hour on Highway 58. Creswell is about 13.5 road miles from Eugene, so the trip from our Creswell office follows the Eugene route and then Highway 58 to the town. Oakridge had 3,208 residents at the 2020 Census.',
    },
    {
      q: 'Do you work on houses from the 1950s?',
      a: 'Yes. Most houses in Oakridge date from around 1959, and the bathroom is often where age shows first. We open the wall, repair wood that has taken water, and rebuild the shower on sound framing before the finish tile goes in.',
    },
    {
      q: 'Is a permit needed for a shower in Oakridge?',
      a: 'Replacing tile on a shower wall and regrouting do not need a plumbing permit under Oregon rules. Moving or adding plumbing does, and so does replacing a water heater. Lane County lists the City of Oakridge as the issuing authority for addresses inside city limits.',
    },
  ],
  nearby: ['westfir-or', 'lowell-or', 'eugene-or'],
}
