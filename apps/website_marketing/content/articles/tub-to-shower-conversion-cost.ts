import type { ArticleContent } from '@/content/pages/blog'
import type { BlogPost } from '@/components/site/BlogIndexShared'
import { routes } from '@/lib/routes'
import { site } from '@/lib/site'

export const post: BlogPost = {
  slug: 'tub-to-shower-conversion-cost',
  title: 'Tub to Shower Conversion Cost and Price Drivers',
  date: '2026-10-06',
  author: { name: site.guideAuthor.name },
  tags: [{ label: 'Costs and permits' }, { label: 'Showers' }],
  mediaLabel: 'Tiled shower with a glass door, a window and a wall-mounted shower head',
}

export const content: Omit<ArticleContent, 'related'> = {
  primaryKeyword: 'tub to shower conversion cost',
  updated: '2026-12-02',
  takeaways: [
    'A tub to shower conversion averages about $4,000, with most projects between $1,200 and $10,000, according to Fixr.',
    'Moving the drain is the biggest swing in cost, because it opens the floor and adds a permit.',
    'A prefab unit in the same footprint costs the least. A custom tiled shower with a glass enclosure costs the most.',
  ],
  faq: [
    {
      question: 'How much does a tub to shower conversion cost?',
      answer:
        'One published guide puts the average at $4,000, with most projects between $1,200 and $10,000, per Fixr. The spread comes from whether the drain and water lines move, whether the shower is prefab or tiled, and whether the walls and floor are opened to bare framing. These are estimates, not quotes.',
    },
    {
      question: 'What drives the cost of a tub to shower conversion?',
      answer:
        'The drain drives most of it. If the new drain sits where the old one is, the job stays simple. If the waste line must move, the floor is opened and the line rerouted, which adds a separate bid line and a permit. Tile, the enclosure, and wood repair add more.',
    },
    {
      question: 'Is a prefab or tiled shower cheaper for a tub conversion?',
      answer:
        'A prefab acrylic or fiberglass unit in the same footprint is the lowest-cost route. For walk-in showers, This Old House gives prefabricated units at $4,000 to $7,000, midrange tiled showers at $8,000 to $13,000, and high-end custom showers at $20,000 or more. Those are national averages.',
    },
    {
      question: 'Does a tub to shower conversion need a permit?',
      answer:
        'Moving a drain, a supply line, or a vent usually needs a plumbing permit and inspection. Permit offices differ by city in Lane County, and Eugene runs plumbing trade permits through eBuild. The Oregon permit guide lists the office for each Lane County city.',
    },
    {
      question: 'Is a curb or a curbless shower cheaper for a tub conversion?',
      answer:
        'A curb is the cheaper and more familiar choice, and it fits the existing tub opening. A curbless shower sits level with the floor but needs a sloped floor, a drain set at the right height, and a waterproof floor below the tile, which adds framing and labor.',
    },
    {
      question: 'How long does a tub to shower conversion take?',
      answer:
        'A simple prefab swap in the same footprint takes days of crew time. Plumbing moves take longer, and a tiled or custom shower takes longer again, because the tile and the membrane each need a cure period. Ask the contractor for the schedule and inspection dates before the job starts.',
    },
    {
      question: 'Why do published tub to shower costs differ?',
      answer:
        'The sources do not measure the same job. Some price a basic prefab swap, some a tiled walk-in, and some a full bathroom remodel. A figure near $4,000 averages across those scopes, and one near $10,000 usually means tile, a new valve, a glass enclosure, and some framing work.',
    },
  ],
  header: {
    title: post.title,
    date: post.date,
    authorName: post.author.name,
    tags: post.tags,
    mediaLabel: 'Tiled shower with a glass door, a window and a wall-mounted shower head',
  },
  summary: {
    heading:
      'A tub to shower conversion averages about $4,000, and a tiled shower with new plumbing and glass costs more than a prefab stall.',
    largeHeading: true,
    blocks: [
      {
        type: 'paragraph',
        content: [
          'One published guide puts the average tub to shower conversion at $4,000, with most projects between $1,200 and $10,000 (',
          {
            text: 'Fixr',
            href: 'https://www.fixr.com/articles/bathtub-to-shower-conversion',
            external: true,
          },
          '). The spread comes from three things: whether the drain and water lines move, whether the new shower is a prefab unit or a tiled build, and whether the walls and floor are opened to bare framing.',
        ],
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
          'Tier one: a prefab acrylic or fiberglass unit set into the existing framing, with the same drain and water location. This is the lowest-cost route, and it still needs a permit if the drain or water lines move.',
          'Tier two: a prefab base with tiled walls on cement board, a new valve or trim, and a glass or curtain enclosure. Most middle-range quotes fall here.',
          'Tier three: a custom tiled shower with a site-built or sheet-membrane pan, a niche, a linear drain, and a framed glass wall. High-end materials with custom installation can reach $20,000 or more.',
          'Tier four: a curbless or walk-in shower, which needs a different floor build.',
        ],
      },
      {
        type: 'paragraph',
        content: [
          'For walk-in showers, This Old House gives installed ranges by build type: prefabricated units at $4,000 to $7,000, midrange tiled showers at $8,000 to $13,000, and high-end custom showers at $20,000 or more (',
          {
            text: 'This Old House walk-in shower cost',
            href: 'https://www.thisoldhouse.com/bathrooms/walk-in-shower-cost',
            external: true,
          },
          '). Those figures map onto tiers one through four. They are national averages, so a Lane County bid will differ.',
        ],
      },
      { type: 'heading', level: 2, text: 'Tub removal and disposal' },
      {
        type: 'paragraph',
        content:
          'Removing a standard tub is usually a small line item. Some contractors fold it into the base price, so ask whether removal and disposal are separate lines.',
      },
      {
        type: 'paragraph',
        content:
          'Cast iron and steel tubs weigh far more than acrylic. Old tubs are often set in mortar or sit on a deteriorated floor, so the removal can expose rot. Ask how the quote handles wood repair. Water damage found behind the tub is a common add-on.',
      },
      { type: 'heading', level: 2, text: 'Plumbing moves' },
      {
        type: 'paragraph',
        content:
          'The biggest swing in cost is the drain. A tub drain sits in a different place from a shower drain. If the new drain can sit where the old one is, the job stays simple. If the waste line must move, the floor is opened and the line rerouted. That is a separate line on the bid, and it adds a permit.',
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
          'Glass and small tile often arrive together in a custom shower. A wide niche or a glass wall adds framing and cutting, so ask for the enclosure as its own line in the quote.',
      },
      { type: 'heading', level: 2, text: 'Tile and waterproofing' },
      {
        type: 'paragraph',
        content: [
          'Tile material cost ranges widely, from simple ceramic to natural stone or custom tile art. This Old House puts ceramic or porcelain tile at $12 to $30 per square foot, and natural stone at $20 to $50 (',
          {
            text: 'This Old House',
            href: 'https://www.thisoldhouse.com/bathrooms/walk-in-shower-cost',
            external: true,
          },
          '). On a small shower, labor is a large part of the bill because the work is cut-heavy and slow. Waterproofing is a required layer under any tiled walls and floor, and it is the part a homeowner cannot see later. For how membranes differ, read ',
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
          'A simple prefab swap in the same footprint takes days of crew time. A job with plumbing moves takes longer, and a tiled or custom shower takes longer again, because the tile and the membrane each need a cure period before the next step. Ask the contractor for the schedule and the inspection dates before the job starts.',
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
          'The sources do not measure the same job. Some price a basic prefab swap, some price a tiled walk-in, and some price a full bathroom remodel with new fixtures. A figure near $4,000 is an average across those scopes. A figure near $10,000 usually means tile, a new valve, a glass enclosure and some framing work. Neither figure is wrong for its own scope.',
      },
      {
        type: 'paragraph',
        content:
          'Dates matter too. Cost guides are updated on their own schedules, and labor and material prices change from year to year. Treat any published figure as a starting point, then compare it with a written quote for the same scope.',
      },
      { type: 'heading', level: 2, text: 'Permit and contractor check' },
      {
        type: 'paragraph',
        content: [
          'Moving a drain, a supply line or a vent usually needs a plumbing permit and inspection. Permit offices differ by city in Lane County. Eugene runs plumbing trade permits through eBuild (',
          {
            text: 'Eugene eBuild FAQ',
            href: 'https://pdd.eugene-or.gov/EBuild/Help/FAQ',
            external: true,
          },
          '). The ',
          { text: 'Oregon permit guide', href: routes.article('bathroom-remodel-permit-oregon') },
          ' lists the office for each Lane County city.',
        ],
      },
      {
        type: 'paragraph',
        content:
          'Oregon’s plumbing code sets a minimum size for a shower compartment. The 2017 Oregon Plumbing Specialty Code amendments require 1,024 square inches of finished interior that also fits a 30-inch circle. A small prefab stall can meet it, and a custom layout should be checked against it before the framing is closed. Confirm the edition in force with the building official.',
      },
      {
        type: 'paragraph',
        content: [
          'Hire a contractor with a current Oregon CCB license. The CCB requires the license number on bids, business cards and contracts, and it requires a written contract once a residential job exceeds $2,000 (',
          {
            text: 'Oregon CCB',
            href: 'https://www.oregon.gov/ccb/Pages/contractor-tools.aspx',
            external: true,
          },
          '). Check the license on the CCB website before any deposit.',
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
          'Start with a site visit, then a written scope. The scope sets the price, so ',
          { text: 'send your project details', href: routes.contact },
          ' and ask for the scope in writing.',
        ],
      },
    ],
    cta: { label: 'Start your project', href: routes.contact },
  },
  note: {
    blocks: [
      {
        type: 'paragraph',
        content: [
          "Lane County bathrooms often date from decades before the current code. Eugene's median housing year is 1980 and Oakridge's is 1959, according to ",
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
          '. An older tub bed often hides rot, so a conversion here starts with an open-up check. Call Smile Tile at ' + site.phone.display + '.',
        ],
      },
    ],
  },
}
