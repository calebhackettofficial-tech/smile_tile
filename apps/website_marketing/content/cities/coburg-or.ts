import type { CityCopy } from '@/content/copy-types'

export const city: CityCopy = {
  slug: 'coburg-or',
  name: 'Coburg',
  metaTitle: 'Bathroom Remodeling & Tile in Coburg, OR',
  metaDescription:
    'Tile showers, curbless entries and bathroom remodels for Coburg homes, built from Smile Tile in Creswell. Historic houses, well water and city permits.',
  headline: 'Tile showers and bathroom remodels in Coburg',
  intro:
    'Smile Tile serves Coburg from Creswell as part of its Lane County area. Many older houses here sit inside the historic district, and their bathrooms often need framing and water-damage repair before tile goes in. We build custom tile showers, curbless entries and bathroom remodels.',
  localContext: {
    heading: 'Historic houses and well water in Coburg',
    paragraphs: [
      "Coburg's core is a National Register historic district, listed in 1986, with 99 contributing buildings and a period of significance back to 1875. Carpenter Gothic, Bungalow and Craftsman, and Late Victorian houses were often given bathrooms inside walls framed for something else. The first step is opening the wall and checking the studs and subfloor under the tub.",
      "The town runs two city wells, drawing from the older and younger alluvium, with chlorine added at the wellhead. Hard water leaves a white film on glass and dries in grout lines, so ask the city for your supply's hardness before choosing a grout color. For climate, Eugene's normal of about 41 inches of rain a year is the nearest record.",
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
        label: 'NWS Portland, Eugene climate book',
        href: 'https://www.weather.gov/media/pqr/climate/ClimateBookEugene/pg61.pdf',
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
    text: 'Coburg takes building permit applications through its ePermitting portal, and the planning page lists the city line at 541-682-7850. Plumbing permits are handled by the city. Under Oregon rules, regrouting and resurfacing shower walls need no plumbing permit, while moving or altering concealed piping does.',
    href: 'https://coburgoregon.gov/planning/page/building-permits',
  },
  faqs: [
    {
      q: 'Do I need a permit to replace a shower in Coburg?',
      a: 'It depends on the work. Replacing tile, regrouting and resurfacing shower walls need no plumbing permit under Oregon rules. Moving drain or supply lines, or altering piping hidden in a wall, does. The city can confirm the permit type through its ePermitting portal before work starts.',
    },
    {
      q: 'Does Coburg water affect a glass shower door?',
      a: "Coburg's supply comes from wells and is chlorinated at the wellhead. Mineral film depends on your own water's hardness, which the city can report. A squeegee after each shower does the most to keep glass clear, and a water test shows how much film to expect.",
    },
    {
      q: 'What if the wall behind my tub is rotted?',
      a: 'Soft drywall beside the tub, bubbling paint, a musty smell or a tub surround that flexes all point to water inside the wall. Tile alone cannot fix that. The wall must be opened, the wood checked, and wet framing replaced before a new shower goes in.',
    },
  ],
  nearby: ['eugene-or', 'springfield-or'],
}
