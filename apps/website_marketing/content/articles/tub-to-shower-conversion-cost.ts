import type { ArticleContent } from '@/content/pages/blog'
import type { BlogPost } from '@/components/site/BlogIndexShared'
import { routes } from '@/lib/routes'

export const post: BlogPost = {
  slug: 'tub-to-shower-conversion-cost',
  title: 'Tub to Shower Conversion Cost: Ranges and What Drives Them',
  date: '2026-10-06',
  author: { name: 'Smile Tile' },
  tags: [{ label: 'Showers' }, { label: 'Costs' }],
  mediaLabel: 'Article cover 16:9',
}

export const content: Omit<ArticleContent, 'related'> = {
  header: {
    title: post.title,
    date: post.date,
    authorName: post.author.name,
    tags: post.tags,
    mediaLabel: 'Former bathtub space opened into a tiled shower with glass door',
  },
  summary: {
    heading:
      'A tub to shower conversion usually costs a few thousand dollars for a prefab stall and more for a tiled shower with new plumbing and glass.',
    largeHeading: true,
    blocks: [
      {
        type: 'paragraph',
        content:
          'Most published estimates put a conversion between about $1,500 and $8,000. The spread comes from three things: whether the drain and water lines move, whether the new shower is a prefab unit or a tiled build, and whether the walls and floor are opened to bare framing.',
      },
      {
        type: 'paragraph',
        content:
          'The bill rises with the scope. A prefab acrylic unit in the same footprint is the lowest cost. A custom tiled shower with a waterproofed pan, a niche, a linear drain and a glass enclosure costs the most. Ask for line-item quotes so each part can be compared.',
      },
    ],
  },
  quote: {
    text: 'Price the scope, not the word shower. The drain, the waterproofing and the plumbing decide most of the bill.',
    footer: '- Smile Tile',
  },
  body: {
    blocks: [
      {
        type: 'paragraph',
        content: [
          'This guide explains what a tub to shower conversion includes, how the scope changes the price, and what to ask before signing. Smile Tile builds tiled showers as part of its ',
          { text: 'custom tile showers', href: routes.service('custom-tile-showers') },
          ' work. The figures below come from published cost guides, which are estimates, not quotes.',
        ],
      },
      { type: 'heading', level: 2, text: 'What a conversion includes' },
      {
        type: 'paragraph',
        content:
          'A conversion has more parts than the shower itself. The old tub comes out and is hauled away. The walls and floor are opened where needed. The drain, the supply lines and the valve are checked and, if needed, moved. The new base or pan is set, the walls are finished, and a door or enclosure is hung. Each part can be priced separately.',
      },
      { type: 'heading', level: 2, text: 'Scope tiers' },
      {
        type: 'list',
        items: [
          'Tier one: a prefab acrylic or fiberglass unit set into the existing framing, with the same drain and water location. Angi lists a small stall replacement at $1,000 to $2,800 on average.',
          'Tier two: a prefab base with tiled walls on cement board, a new valve or trim, and a glass or curtain enclosure. Most of the middle-range quotes fall here.',
          'Tier three: a custom tiled shower with a site-built or sheet-membrane pan, a niche, a linear drain, and a framed glass wall. Angi says a large custom shower can cost over $4,000 before any plumbing move.',
          'Tier four: a curbless or walk-in shower, which needs a different floor build. Angi gives a walk-in shower average of about $9,000, usually between $6,000 and $12,000.',
        ],
      },
      {
        type: 'paragraph',
        content: [
          'The four tiers explain why the published ranges are so wide. Fixr reports an average near $4,000, with most projects between $1,200 and $10,000. Best Company reports most homeowners spend $3,000 to $10,000. HomeAdvisor lists $1,200 to $15,000 across all scopes (',
          {
            text: 'Angi',
            href: 'https://angi.com/articles/convert-tub-to-shower-cost.htm',
            external: true,
          },
          '; ',
          {
            text: 'Fixr',
            href: 'https://www.fixr.com/articles/bathtub-to-shower-conversion',
            external: true,
          },
          '; ',
          {
            text: 'HomeAdvisor',
            href: 'https://www.homeadvisor.com/cost/plumbing/convert-tub-shower',
            external: true,
          },
          ').',
        ],
      },
      { type: 'heading', level: 2, text: 'Tub removal and disposal' },
      {
        type: 'paragraph',
        content: [
          'Removing a standard tub is a small line item. Angi lists tub removal at $150 to $300. Some contractors fold it into the base price, so ask whether removal and disposal are separate lines (',
          {
            text: 'Angi',
            href: 'https://angi.com/articles/convert-tub-to-shower-cost.htm',
            external: true,
          },
          ').',
        ],
      },
      {
        type: 'paragraph',
        content:
          'Cast iron and steel tubs weigh far more than acrylic. Old tubs are often set in mortar or sit on a deteriorated floor, so the removal can expose rot. Ask how the quote handles wood repair. Water damage found behind the tub is a common add-on.',
      },
      { type: 'heading', level: 2, text: 'Plumbing moves' },
      {
        type: 'paragraph',
        content: [
          'The biggest swing in cost is the drain. A tub drain sits in a different place from a shower drain. If the new drain can sit where the old one is, the job stays simple. If the waste line must move, the floor is opened and the line rerouted. HomeAdvisor lists a plumbing addition at $300 to $2,400 (',
          {
            text: 'HomeAdvisor',
            href: 'https://www.homeadvisor.com/cost/plumbing/convert-tub-shower',
            external: true,
          },
          ').',
        ],
      },
      {
        type: 'list',
        items: [
          'Drain: same location, or a new location that needs a new waste line.',
          'Supply: the hot and cold lines move only if the valve or the shower head moves.',
          'Valve: a pressure-balancing or thermostatic valve is the usual upgrade for a shower. It sits inside the wall, so the wall must be open.',
          'Vent: a moved drain can need a new vent path, which is one reason a permit is needed.',
        ],
      },
      { type: 'heading', level: 2, text: 'Curb or curbless' },
      {
        type: 'paragraph',
        content:
          'A curb is the cheaper and more familiar choice. A shower with a curb keeps the water in the shower with a raised edge, and it fits the existing tub opening. A curbless shower sits level with the bathroom floor, which helps anyone who has trouble stepping over a lip, but it needs a sloped floor, a linear drain or a point drain set at the right height, and a waterproof floor below the tile.',
      },
      {
        type: 'paragraph',
        content: [
          'The curbless build adds framing and labor, and it may need the floor recessed or built up. For the method, the slope, and the checks, read the ',
          { text: 'curbless shower guide', href: routes.article('curbless-shower-guide') },
          '. A curb can be a good choice when the bathroom is small and the entry is already tight.',
        ],
      },
      { type: 'heading', level: 2, text: 'Glass and doors' },
      {
        type: 'paragraph',
        content:
          'The enclosure is a separate choice from the shower base. A curtain costs the least. A fixed glass panel with a towel bar is next. A swing or sliding glass door costs more, and it needs hardware that matches the glass thickness and the wall framing. A door also needs a seal and a sweep, so water stays on the tile.',
      },
      {
        type: 'paragraph',
        content:
          'Glass and mosaic tile often arrive together in a custom shower. A wide niche or a glass wall adds framing and cutting, so ask for the enclosure as its own line in the quote.',
      },
      { type: 'heading', level: 2, text: 'Tile and waterproofing' },
      {
        type: 'paragraph',
        content: [
          'Tile material cost ranges widely, from simple ceramic to natural stone or custom mosaic. On a small shower, labor is a large part of the bill because the work is cut-heavy and slow. Waterproofing is a required layer under any tiled walls and floor, and it is the part a homeowner cannot see later. For how membranes differ, read ',
          {
            text: 'how shower waterproofing works',
            href: routes.article('shower-waterproofing-explained'),
          },
          '.',
        ],
      },
      { type: 'heading', level: 2, text: 'Timeline' },
      {
        type: 'paragraph',
        content:
          'A simple prefab conversion takes about one to three days, according to HomeAdvisor. A standard job with plumbing work runs about three to seven days of continuous crew time. A tiled or custom shower takes longer. Block Renovation estimates at least two weeks for a custom build, and tile can add days of cure time.',
      },
      {
        type: 'paragraph',
        content:
          'Inspections set the pace. If a plumbing inspection is required, the schedule must allow for the inspector. Ask the contractor for the inspection dates before the job starts.',
      },
      { type: 'heading', level: 2, text: 'Why the published ranges differ' },
      {
        type: 'paragraph',
        content:
          'The sources do not measure the same job. Some price a basic prefab swap, some price a tiled walk-in, and some price a full bathroom remodel with new fixtures. A figure near $3,000 usually means a prefab stall in the existing space. A figure near $10,000 usually means tile, a new valve, a glass enclosure and some framing work. Neither figure is wrong for its own scope.',
      },
      {
        type: 'paragraph',
        content:
          'Dates matter too. Several guides were updated in 2024 or 2025, and labor and material prices change from year to year. Treat any published figure as a starting point, then compare it with a written quote for the same scope.',
      },
      { type: 'heading', level: 2, text: 'Permit and contractor check' },
      {
        type: 'paragraph',
        content: [
          'Moving a drain, a supply line or a vent usually needs a plumbing permit and inspection. Permit offices differ by address in Lane County. Creswell handles permits inside its city limits through ePermitting (',
          {
            text: 'City of Creswell building',
            href: 'https://creswellcityor.sites.thrillshare.com/page/building',
            external: true,
          },
          '). Eugene runs plumbing trade permits through eBuild (',
          {
            text: 'Eugene eBuild FAQ',
            href: 'https://pdd.eugene-or.gov/EBuild/Help/FAQ',
            external: true,
          },
          ').',
        ],
      },
      {
        type: 'paragraph',
        content: [
          "Oregon's plumbing code sets a minimum size for a shower compartment: 1,024 square inches of finished interior that also fits a 30-inch circle (",
          {
            text: 'Oregon Plumbing Specialty Code amendments, section 408.6',
            href: 'https://www.oregon.gov:443/bcd/codes-stand/Documents/17opsc-20201001-amendments.pdf',
            external: true,
          },
          '). A small prefab stall can meet it, and a custom layout should be checked against it before the framing is closed.',
        ],
      },
      {
        type: 'paragraph',
        content: [
          'Hire a contractor with a current Oregon CCB license. The CCB says work valued at $1,000 or more needs a license (',
          {
            text: 'CCB realtor guide',
            href: 'https://www.Oregon.Gov/ccb/Documents/Realtors%20guide%20to%20working%20with%20contractors.pdf',
            external: true,
          },
          '). Check the license at the CCB online search (',
          {
            text: 'CCB License Search',
            href: 'http://search.ccb.state.or.us/search',
            external: true,
          },
          ').',
        ],
      },
      { type: 'heading', level: 2, text: 'Ways to plan the budget' },
      {
        type: 'list',
        ordered: true,
        items: [
          'Keep the drain where it is unless the layout forces a move.',
          'Choose a standard footprint that matches the tub opening.',
          'Decide the enclosure and the tile before the walls are opened.',
          'Ask for removal, plumbing, base, tile and enclosure as separate lines.',
          'Confirm the contractor holds a current Oregon CCB license before any deposit.',
        ],
      },
      {
        type: 'paragraph',
        content: [
          'Get a site visit, then a written scope. The scope sets the price, so start with a ',
          { text: 'quote', href: routes.contact },
          '.',
        ],
      },
    ],
    cta: { label: 'Get a quote', href: routes.contact },
  },
  note: {
    blocks: [
      {
        type: 'paragraph',
        content: [
          "Lane County bathrooms often date from decades before the current code. Eugene's median housing year is 1980, Springfield's is 1976, and Oakridge's is 1959, according to ",
          {
            text: 'Point2Homes',
            href: 'https://www.point2homes.com/US/Neighborhood/OR/Eugene-Demographics.html',
            external: true,
          },
          ' and ',
          {
            text: 'City-Stats',
            href: 'https://city-stats.com/oregon/oakridge/housing',
            external: true,
          },
          ". An older tub bed often hides rot, so a conversion here starts with an open-up check. Creswell's building department handles permits inside city limits (",
          {
            text: 'City of Creswell',
            href: 'https://creswellcityor.sites.thrillshare.com/page/building',
            external: true,
          },
          '). Call Smile Tile at 541-914-1249.',
        ],
      },
    ],
  },
}
