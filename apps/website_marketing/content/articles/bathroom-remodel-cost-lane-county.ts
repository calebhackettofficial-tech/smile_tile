import type { ArticleContent } from '@/content/pages/blog'
import type { BlogPost } from '@/components/site/BlogIndexShared'
import { routes } from '@/lib/routes'
import { site } from '@/lib/site'

const slug = 'bathroom-remodel-cost-lane-county'

export const post: BlogPost = {
  slug,
  title: 'Bathroom Remodel Cost in Lane County, Oregon',
  date: '2026-10-14',
  author: { name: site.guideAuthor.name },
  tags: [{ label: 'Costs and permits' }],
  mediaLabel: 'Empty bathroom with a tiled tub surround under a window and a pale tile floor',
}

export const content: Omit<ArticleContent, 'related'> = {
  primaryKeyword: 'bathroom remodel cost',
  updated: '2026-12-02',
  takeaways: [
    'A midrange bathroom remodel in the Pacific region cost about $27,710 in 2025, and a custom tile shower or moved drain raises it.',
    'A walk-in tile shower alone runs $4,000 to $20,000 installed, with an average near $12,000, according to This Old House.',
    'Ask for a written scope that lists waterproofing, framing, and the permit as separate lines.',
  ],
  faq: [
    {
      question: 'How much does a bathroom remodel cost in Lane County?',
      answer:
        'The Pacific region midrange bathroom remodel cost $27,710 in the 2025 Cost vs. Value report, with $25,217 recouped at resale. That is an average for a standard project. A Lane County quote will differ, and a custom tile shower, curbless entry, or moved drain pushes a job above it.',
    },
    {
      question: 'How much does a walk-in shower cost?',
      answer:
        'A walk-in shower runs $4,000 to $20,000 installed, with an average near $12,000, per This Old House. Prefabricated units run $4,000 to $7,000, midrange tiled showers $8,000 to $13,000, and high-end custom showers $20,000 or more. These are national figures, so use them to check a bid.',
    },
    {
      question: 'What should a bathroom remodel quote include?',
      answer:
        'A quote should price demolition and disposal, framing and rot repair, the shower pan and drain, the waterproofing membrane, backer board, tile and grout, and the door, valve, and fixtures. Pricing the same lines from each bidder lets you compare totals. Waterproofing should be its own line.',
    },
    {
      question: 'Does a bathroom remodel need a permit in Lane County?',
      answer:
        'It can. Lane County Building Safety covers most small towns, while Eugene and Springfield issue their own permits. In Eugene, a plumbing permit is a trade permit through eBuild with no plan review. Check the current fee schedule with the issuing office, because fees differ between offices.',
    },
    {
      question: 'What makes a remodel cost more in an older Lane County house?',
      answer:
        'Age and moisture raise the risk. The median home in Eugene was built in 1980 and in Oakridge in 1959, so opened walls often reveal framing work the first estimate missed. Wet winters keep subfloors damp, and moving a drain or valve adds plumbing work, a permit line, and schedule time.',
    },
    {
      question: 'Is epoxy grout worth the extra cost in a shower?',
      answer:
        'Epoxy grout costs more than cement grout and resists staining and moisture better in a shower used every day. Ask the bidder which grout is in the price, and whether the same grout is used on the floor and the walls, so quotes can be compared fairly.',
    },
    {
      question: 'How do I compare bathroom remodel quotes?',
      answer:
        'Check four things: that each bidder prices the same scope, who pulls the permit and schedules inspections, which membrane and backer board the bid uses by product name, and what is excluded, such as water damage found after demolition. Verify the Oregon CCB license before signing.',
    },
  ],
  header: {
    title: post.title,
    date: post.date,
    authorName: post.author.name,
    tags: post.tags,
    mediaLabel: 'Empty bathroom with a tiled tub surround under a window and a pale tile floor',
  },
  summary: {
    heading:
      'The Pacific region’s midrange bathroom remodel cost about $27,700 in 2025, and a custom tile shower or a moved drain raises that number.',
    largeHeading: true,
    blocks: [
      {
        type: 'paragraph',
        content:
          'A walk-in tile shower alone runs from $4,000 to $20,000 installed, with an average near $12,000, according to This Old House’s cost guide. The price depends on the build type, the tile, and what the walls hide once they are open.',
      },
      {
        type: 'paragraph',
        content:
          'In Lane County, older housing stock and a wet winter climate add the most risk. Ask for a written scope that lists the waterproofing, the framing, and the permit as separate lines.',
      },
    ],
  },
  quote: {
    text: 'Budget the waterproofing and the framing before the tile. The tile hides both, and the bid should show them.',
    footer: '- Smile Tile',
  },
  body: {
    blocks: [
      {
        type: 'heading',
        level: 2,
        text: 'What does a bathroom remodel cost in the Pacific region?',
      },
      {
        type: 'paragraph',
        content: [
          'The 2025 Cost vs. Value report tracks midrange remodels by region. For the Pacific region, its midrange bathroom remodel shows a job cost of $27,710 and a resale value of $25,217, which is 91 percent of the cost recouped at sale. The figures come from the ',
          {
            text: 'Pacific region table in Cost vs. Value 2025',
            href: 'https://www.jlconline.com/cost-vs-value/2025/pacific/',
            external: true,
          },
          '.',
        ],
      },
      {
        type: 'paragraph',
        content:
          'A cost-vs-value figure is an average for a standard project. It does not price a custom tile shower, a curbless entry, or a moved drain. Those choices push a Lane County job above the average, and the next sections show where the money goes.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Walk-in shower cost by build type',
      },
      {
        type: 'paragraph',
        content: [
          'A walk-in shower is a costly line in any shower remodel. ',
          {
            text: 'This Old House’s walk-in shower cost guide',
            href: 'https://www.thisoldhouse.com/bathrooms/walk-in-shower-cost',
            external: true,
          },
          ', updated October 7, 2026, puts the installed cost between $4,000 and $20,000, with an average of about $12,000. By build type, it gives these ranges:',
        ],
      },
      {
        type: 'list',
        items: [
          'Prefabricated walk-in shower: $4,000 to $7,000 installed',
          'Midrange tiled shower: $8,000 to $13,000',
          'High-end custom shower: $20,000 or more',
        ],
      },
      {
        type: 'paragraph',
        content:
          'The same guide lists ceramic or porcelain tile at $12 to $30 per square foot and natural stone at $20 to $50 per square foot. It puts a backer board and waterproofing system at $800 to $1,500 installed. These are national figures. A Lane County quote will differ, so use them to check a bid, not to set a budget.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Tile shower cost by line item',
      },
      {
        type: 'paragraph',
        content:
          'A tile shower quote is a stack of trades. Ask each bidder to price the same lines so the totals can be compared:',
      },
      {
        type: 'list',
        items: [
          'Demolition and disposal of the old shower, tub surround, or backsplash',
          'Framing and blocking, including repair of rotted or water-damaged wood',
          'Shower pan or sloped mortar bed, with the drain',
          'Waterproofing membrane over the walls, the curb, and any niche',
          'Cement backer board, or a foam or bonded board system',
          'Tile, grout, and trim, including any tile art or glass accent',
          'Glass door or separator, shower valve, and fixtures',
        ],
      },
      {
        type: 'paragraph',
        content: [
          'Waterproofing is the line most often cut from a low bid, and it is the one that costs the most later. Tile is not a waterproof surface, and neither is the mortar bed under it. The membrane does the waterproofing, so it belongs on the bid as its own line. See ',
          {
            text: 'how shower waterproofing works',
            href: routes.article('shower-waterproofing-explained'),
          },
          ' for the methods and the flood test.',
        ],
      },
      {
        type: 'heading',
        level: 2,
        text: 'Three project scopes and what each one changes',
      },
      {
        type: 'paragraph',
        content:
          'Most bathroom bids fall into one of three scopes. The scope, more than the tile brand, sets the total. Name the scope in the first call, because a bid for one scope cannot be compared with a bid for another.',
      },
      {
        type: 'list',
        items: [
          'Refresh: new vanity, toilet, fixtures, and paint, with the shower and drain left as they are. The waterproofing is not reopened, so the risk is lowest, and the cost is the smallest of the three.',
          'Shower in the same footprint: the old tub or shower is removed, the wall framing is repaired where needed, and a new tile shower goes into the existing drain location. This is the most common tile shower scope in older homes.',
          'Layout change: walls move, the drain moves, a curbless entry is cut into the floor, or a window and skylight are added. This scope has the widest price range, because every move adds framing, plumbing, and waterproofing work.',
        ],
      },
      {
        type: 'paragraph',
        content:
          'The three scopes share one rule. Each added wall, pipe, or opening adds a trade and a permit line, and each trade adds a day to the schedule. A bid that lists those lines separately lets the owner decide which ones are worth the money before the work starts.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'What drives cost in Lane County homes',
      },
      {
        type: 'heading',
        level: 3,
        text: 'Age of the house and hidden framing',
      },
      {
        type: 'paragraph',
        content: [
          'The median year built varies by city. ',
          {
            text: 'Eugene’s median is 1980',
            href: 'https://www.point2homes.com/US/Neighborhood/OR/Eugene-Demographics.html',
            external: true,
          },
          ' according to Point2Homes, and Oakridge’s median is 1959 according to ',
          {
            text: 'City-Stats',
            href: 'https://city-stats.com/oregon/oakridge/housing',
            external: true,
          },
          '. Homes from those decades were framed and plumbed for older fixtures. Expect opened walls to reveal framing work that the first estimate did not include.',
        ],
      },
      {
        type: 'heading',
        level: 3,
        text: 'Moisture in a wet climate',
      },
      {
        type: 'paragraph',
        content: [
          'The ',
          {
            text: 'National Weather Service 1991 to 2020 normals for Eugene',
            href: 'https://www.weather.gov/media/pqr/climate/ClimateBookEugene/pg61.pdf',
            external: true,
          },
          ' show 40.83 inches of precipitation a year, with December the wettest month at 7.21 inches. Wet winters keep crawlspaces and subfloors damp. A bathroom floor over a damp subfloor needs that subfloor checked before tile goes down. No city publishes crawlspace moisture data for each house, so the check happens on site.',
        ],
      },
      {
        type: 'heading',
        level: 3,
        text: 'Moving the drain and the valve',
      },
      {
        type: 'paragraph',
        content:
          'Keeping the drain and the shower valve where they are is the lowest-cost route. Moving a drain means cutting the floor, rerouting the vent, and often replacing part of the subfloor. Moving the valve adds wall opening and a plumbing permit. Each move is a separate line on the bid, and each one changes the schedule.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Tile and material choices in a wet climate',
      },
      {
        type: 'paragraph',
        content:
          'Tile choice changes the labor more than the square footage suggests. Small tile pieces need more grout joints and more time per square foot than large-format porcelain. Porous natural stone also needs sealing before the shower is used, and that sealing is a line on the bid.',
      },
      {
        type: 'paragraph',
        content: [
          'Grout is a cost choice too. A cement grout is the standard for most joints. Epoxy grout costs more and resists staining and moisture better in a shower that is used every day. Ask the bidder which grout is in the price, and whether the same grout is used on the floor and the walls. The ',
          { text: 'epoxy and cement grout guide', href: routes.article('epoxy-vs-cement-grout') },
          ' compares the two.',
        ],
      },
      {
        type: 'paragraph',
        content:
          'A wet climate changes the ventilation question. A bathroom fan that vents to the outside, sized for the room and run on a timer or humidity switch, keeps the tile, the grout, and the framing dry between showers. The fan is a line on the bid, and it belongs there.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Permits and inspections in Lane County',
      },
      {
        type: 'paragraph',
        content: [
          'The permit office depends on the city. Lane County’s jurisdiction list places most small towns under Lane County Building Safety, while Eugene and Springfield issue their own permits. In Eugene, a plumbing permit is a trade permit that goes through eBuild with no plan review, according to the ',
          {
            text: 'city’s eBuild FAQ',
            href: 'https://pdd.eugene-or.gov/EBuild/Help/FAQ',
            external: true,
          },
          '. Check the current fee schedule before you budget the permit, because fees differ between offices. The ',
          { text: 'permit guide for Oregon bathrooms', href: routes.article('bathroom-remodel-permit-oregon') },
          ' covers each city.',
        ],
      },
      {
        type: 'heading',
        level: 2,
        text: 'Custom tile and art add cost',
      },
      {
        type: 'paragraph',
        content: [
          'Tile art, glow in the dark grout, and light-up stained glass art are labor-heavy. Each piece is cut and placed one at a time, and glass needs a cleaner grout joint than a standard field tile. Smile Tile builds custom tile art and stained glass in showers, along with niche art and light-up stained glass art. Settle the art before framing starts, so the blocking, the wiring path, and the niche size go where the art needs them. See the ',
          { text: 'custom tile showers service', href: routes.service('custom-tile-showers') },
          ' for how that work is scoped.',
        ],
      },
      {
        type: 'heading',
        level: 2,
        text: 'How to compare quotes',
      },
      {
        type: 'paragraph',
        content: 'Four questions separate a complete bid from a low one:',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'Does each bidder price the same scope: demolition, framing, waterproofing, tile, drain, fixtures, and permit?',
          'Who pulls the permit, and who schedules the inspection?',
          'Which membrane and backer board does the bid use, by product name?',
          'What is excluded, such as water damage found after demolition, tile supply, or glass?',
        ],
      },
      {
        type: 'paragraph',
        content: [
          'Verify the contractor’s Oregon CCB license on the state’s public search before signing. Smile Tile holds Oregon CCB license ' + site.license.number + ' and works from Creswell. See the ',
          { text: 'bathroom remodeling service', href: routes.service('bathroom-remodeling') },
          ' for how a full remodel is scoped. Send the bathroom’s size and current layout to get a written scope through the ',
          { text: 'contact page', href: routes.contact },
          '.',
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
          'Lane County cities differ on permits and water. Eugene runs its own plumbing trade permits through eBuild. Most other towns are listed under Lane County Building Safety on the ',
          {
            text: 'county jurisdiction list',
            href: 'https://www.lanecountyor.gov/government/county_departments/public_works/land_management_division/building_safety/common_building_topics/list_of_jurisdictional_boundaries',
            external: true,
          },
          '. For a bathroom in any Lane County town, call Smile Tile at ' + site.phone.display + ' before the first bid.',
        ],
      },
    ],
  },
}
