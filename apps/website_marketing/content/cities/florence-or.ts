import type { CityCopy } from '@/content/copy-types'
import { site } from '@/lib/site'

export const city: CityCopy = {
  slug: 'florence-or',
  name: 'Florence',
  metaTitle: 'Bathroom Remodeling & Tile in Florence, OR',
  metaDescription:
    'Tile showers and bathroom remodels for Florence, Oregon homes, detailed for coastal salt air and heavy rain. Smile Tile, Oregon CCB #' + site.license.number + '.',
  headline: 'Tile showers and bathroom remodels in Florence',
  intro:
    'Highway 126 runs about 61 miles from Eugene to Florence, a coastal city of 9,396 people. Smile Tile serves Florence from Creswell, and our tile showers and bathroom remodels here are planned for coastal humidity and salt air.',
  localContext: {
    heading: 'Salt air, heavy rain and manufactured homes',
    paragraphs: [
      "Florence homes are mostly single-family, at 66.1 percent of units, and the median was built in 1989, by Point2Homes' count. Single-family homes make up 66.1 percent of units, and mobile homes about 19.8 percent. In a manufactured home the tub and floor sit on a framed deck that has to be checked before tile goes down, and a shower pan set to the old floor can soak the structure beneath it.",
      'The coast is wet. Station normals near Florence run 61.7 to 63.5 inches of rain a year. December is the wettest month at about 9.6 inches, and August the driest at about 0.3. The coastal salt zone that a corrosion study places several miles inland reaches Florence, so shower doors, grab bars and valve trim see salt spray and fog.',
    ],
    sources: [
      {
        label: 'Point2Homes, Florence demographics',
        href: 'https://www.point2homes.com/US/Neighborhood/OR/Florence-Demographics.html',
      },
      {
        label: 'CoCoRaHS Florence station climatology',
        href: 'https://dex.cocorahs.org/stations/OR-LA-76/climatology',
      },
      {
        label: 'WeatherSpark, Florence average weather',
        href: 'https://weatherspark.com/y/336/Average-Weather-in-Florence-Oregon-United-States-Year-Round',
      },
      {
        label: 'Corrosion study, coastal Oregon (OSTI)',
        href: 'https://www.osti.gov/biblio/897888',
      },
    ],
  },
  commonWork: [
    {
      title: 'Shower rebuilds on damp walls',
      text: 'Old showers are demolished to the framing. The new shower gets a continuous membrane, a sloped pan and a drain set to the subfloor.',
    },
    {
      title: 'Manufactured-home bathrooms',
      text: 'The tub and floor deck are checked before any tile goes in, and the new pan is set to the frame rather than the old floor.',
    },
    {
      title: 'Metal fixtures and grab bars',
      text: 'Shower doors, grab bars and valve trim are chosen for salt air, with fasteners matched to the finish so corrosion does not start at the joints.',
    },
    {
      title: 'Glass mosaic floors',
      text: 'Glass mosaic floors are set on a waterproof membrane, with the grout chosen for the job and the drain kept clear of the tile.',
    },
  ],
  permits: {
    office: 'City of Florence, building permits',
    text: "Lane County's jurisdiction list names the City of Florence as the building authority for addresses inside city limits. Lane County keeps a satellite office in Florence City Hall at 250 Highway 101, open every other Thursday from 9:30 to 12 by appointment. Planner on Duty takes questions at 541-682-3577.",
    href: 'https://www.lanecountyor.gov/government/county_departments/public_works/land_management_division/building_safety/common_building_topics/list_of_jurisdictional_boundaries',
  },
  faqs: [
    {
      q: 'Who issues a building permit in Florence?',
      a: "For addresses inside Florence city limits, the City of Florence is the building authority, according to Lane County's jurisdiction list. The county's satellite office in Florence City Hall, at 250 Highway 101, is open every other Thursday from 9:30 to 12 by appointment. Planner on Duty takes questions at 541-682-3577.",
    },
    {
      q: 'How does salt air affect a shower in Florence?',
      a: 'Salt spray and fog corrode metal fastest at joints and fasteners. Florence sits in the coastal zone where that corrosion reaches inland, so shower doors, grab bars and valve trim are chosen for the exposure and fastened to match. Wiping the metal after showers slows the buildup.',
    },
    {
      q: 'Is the water in Florence hard?',
      a: "Published hardness figures for Florence's water disagree widely. The reliable answer is a water test of your own supply. Hard water leaves a white film on glass and dries in grout, so ask for the number before you choose a glass finish or a light grout.",
    },
  ],
  nearby: ['dunes-city-or', 'veneta-or'],
}
