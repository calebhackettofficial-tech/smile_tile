import type { CityCopy } from '@/content/copy-types'
import { site } from '@/lib/site'

export const city: CityCopy = {
  slug: 'dunes-city-or',
  name: 'Dunes City',
  metaTitle: 'Bathroom Remodeling & Tile in Dunes City, OR',
  metaDescription:
    'Tile showers, grab bars and bathroom repairs in Dunes City, Oregon, finished for coastal salt air. Smile Tile works from Creswell. Oregon CCB #' + site.license.number + '.',
  headline: 'Tile showers and bathroom remodels in Dunes City',
  intro:
    'Westlake is the main settlement in Dunes City, close to Siltcoos and Woahink lakes on the Oregon coast. Smile Tile drives out from Creswell for showers, grab bars and bathroom repairs, and we pick hardware and fasteners for salt air before the job starts.',
  localContext: {
    heading: 'Salt air and a small water supply',
    paragraphs: [
      'Dunes City is a small coastal town of about 1,400 people. A corrosion study of the Oregon coast places a corrosive zone several miles inland, shaped by salt spray and fog. Metal in a bathroom there, from grab bars to door hinges, corrodes faster than it would further east, and the damage usually starts at fasteners and joints.',
      'Dunes City has no city-wide water system. South Coast Water Co. serves about 200 people from Siltcoos Lake, so the supply and its hardness depend on the property. A water test is the reliable way to learn what a glass door or grout will face, because hard water leaves a film in grout lines and on glass.',
    ],
    sources: [
      {
        label: 'Corrosion study, coastal Oregon (OSTI)',
        href: 'https://www.osti.gov/biblio/897888',
      },
      {
        label: 'TapWaterData, Dunes City',
        href: 'https://www.tapwaterdata.com/or/dunes-city',
      },
      {
        label: 'Westlake history, City of Dunes City',
        href: 'https://www.dunescity.gov/westlake-history',
      },
    ],
  },
  commonWork: [
    {
      title: 'Corrosion-resistant hardware',
      text: 'Grab bars, shower doors and hinges are chosen for coastal air, and each fastener is matched to its metal so corrosion does not start at the joints.',
    },
    {
      title: 'Shower walls and curbs',
      text: 'Pony walls, curbs and benches are tiled over a membrane and sloped, with drains and weep paths that carry water away from the framing.',
    },
    {
      title: 'Wood that stayed wet',
      text: 'Framing that has been wet through a rainy season is cut back to sound wood, dried and reframed before any tile is set.',
    },
    {
      title: 'Niche art and light panels',
      text: 'Niche art and light panels are set into framed openings, with the seals chosen for the spray and humidity a coastal bathroom sees.',
    },
  ],
  permits: {
    office: 'Dunes City, permits',
    text: 'Dunes City says it is not a full-service city, so permits are filed through Oregon ePermitting. The city posts its permit forms, including a plumbing permit, on its permits page. Call or visit City Hall at 82877 Spruce St. in Westlake before you apply to confirm which permit your job needs.',
    href: 'https://www.dunescity.gov/city-permits',
  },
  faqs: [
    {
      q: 'Who issues building permits in Dunes City?',
      a: 'Dunes City says it is not a full-service city, and permits are filed through Oregon ePermitting. Visit or call City Hall at 82877 Spruce St. in Westlake before work starts, and confirm the permit type, since state rules differ by task.',
    },
    {
      q: 'Will salt air ruin the metal in my shower?',
      a: 'It can. Coastal salt spray and fog corrode fixtures, grab bars and door hardware faster than inland, and the damage often starts at fasteners and joints. Choosing finishes and fasteners for the exposure at installation is easier than replacing them later. Rinsing metal after each use slows the buildup.',
    },
    {
      q: 'Does Dunes City have hard water?',
      a: 'Dunes City has no city-wide water system. South Coast Water Co. serves about 200 people from Siltcoos Lake. A water test gives the number for your own property. Ask for one before you choose grout, because hard water leaves a white film in grout lines.',
    },
  ],
  nearby: ['florence-or', 'veneta-or'],
}
