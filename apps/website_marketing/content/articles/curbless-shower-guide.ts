import type { ArticleContent } from '@/content/pages/blog'
import type { BlogPost } from '@/components/site/BlogIndexShared'
import { routes } from '@/lib/routes'
import { site } from '@/lib/site'

export const post: BlogPost = {
  slug: 'curbless-shower-guide',
  title: 'Curbless Shower Guide: Drains, Slope and Floors',
  date: '2026-08-18',
  author: { name: site.guideAuthor.name },
  tags: [{ label: 'Showers' }, { label: 'Planning' }],
  mediaLabel: 'Level shower floor with a linear drain at a glass entry and large-format tile',
}

export const content: Omit<ArticleContent, 'related'> = {
  primaryKeyword: 'curbless shower',
  updated: '2026-12-02',
  takeaways: [
    'A curbless shower sits level with the bathroom floor, so the sloped floor, the drain, and the membrane do the work a curb would do.',
    'Builders get the level floor by recessing the subfloor, or by building a thin sloped tray on the existing subfloor, 7/8 inch at its thinnest.',
    'Tile needs a slope of 1/4 inch per foot toward the drain, and the membrane should be flood tested before tile goes down.',
  ],
  faq: [
    {
      question: 'What is a curbless shower?',
      answer:
        'A curbless shower has no raised lip at the entry, so you walk straight in from the bathroom floor. Contractors also call it a zero entry shower. The floor must slope to a drain, the water must stay in the room, and the subfloor must carry the change in height.',
    },
    {
      question: 'How is a curbless shower built?',
      answer:
        'Builders use one of two methods. A recessed floor lowers the shower area so the sloped assembly sits below the finished bathroom floor. A built-up floor leaves the subfloor alone and adds a thin sloped tray on top. The joists, the drain, and the finished floor height decide which one works.',
    },
    {
      question: 'How much slope does a curbless shower need?',
      answer:
        'Tile needs a slope of 1/4 inch per foot toward the drain. Fine Homebuilding uses that single slope for its tray, which allows large-format tile. The sloped fill sits below the waterproofing membrane, and the slope should be checked with a level and a straightedge before tile.',
    },
    {
      question: 'Is a linear drain or a center drain better for a curbless shower?',
      answer:
        'A linear drain is the best fit for a curbless entry because it allows a single-plane slope and large tiles. It costs more, and its channel needs regular cleaning. A center drain costs less and suits small mosaic tile, but water control at a curbless entry is harder.',
    },
    {
      question: 'How does a curbless shower keep water in the bathroom?',
      answer:
        'The waterproofing layer does the job a curb used to do. Sheet or liquid-applied membranes lap onto the wall membrane and the drain flange, and a flood test confirms the pan holds water. A glass door with a sweep, or a wall return at the entry, keeps water on the tile.',
    },
    {
      question: 'Is a curbless shower good for accessibility?',
      answer:
        'Yes. A zero threshold removes the step, so a wheelchair can roll in and a walker or cane can move in without lifting a foot. Clearance matters too, since a wheelchair user needs a 60 inch circle of clear floor to turn. Add grab bar blocking in the framing before the wall board.',
    },
    {
      question: 'Does a curbless shower need a permit in Lane County?',
      answer:
        'Usually, because a curbless shower changes the drain, the floor, and often the framing. Plumbing work needs a permit and inspection in most Lane County cities, and the office depends on the address. Eugene runs plumbing trade permits through eBuild. The Oregon permit guide lists each city.',
    },
  ],
  header: {
    title: post.title,
    date: post.date,
    authorName: post.author.name,
    tags: post.tags,
    mediaLabel: 'Level shower floor with a linear drain at a glass entry and large-format tile',
  },
  summary: {
    heading:
      'A curbless shower sits level with the bathroom floor, so the floor, the drain and the membrane must do the work a curb would do.',
    largeHeading: true,
    blocks: [
      {
        type: 'paragraph',
        content:
          'A curbless shower has no raised lip at the entry. You walk straight in from the bathroom floor. Contractors also call it a zero entry shower. The name describes the entry. The construction is harder. The floor must slope to a drain, the water must stay inside the room, and the subfloor must be strong enough to carry the change in height.',
      },
      {
        type: 'paragraph',
        content:
          'Builders usually get the level floor in one of two ways: they recess the subfloor under the shower, or they build the shower floor up on the existing subfloor with a thin sloped tray. Both work. The right choice depends on the joists, the drain location and the finished floor height.',
      },
    ],
  },
  quote: {
    text: 'A curbless floor is only as good as the layer under the tile. Slope it, drain it and waterproof it before any tile goes down.',
    footer: '- Smile Tile',
  },
  body: {
    blocks: [
      {
        type: 'paragraph',
        content: [
          'This guide explains how a curbless shower is built, what a linear drain changes, how water is kept in the room, and what older Lane County houses mean for the work. Smile Tile builds curbless floors as part of its ',
          { text: 'custom tile showers', href: routes.service('custom-tile-showers') },
          ' work. Each job starts with the floor, not the tile.',
        ],
      },
      { type: 'heading', level: 2, text: 'What a curbless shower changes' },
      {
        type: 'paragraph',
        content:
          'A standard shower has a curb, a raised threshold along the front edge. The curb holds the water in the shower. Remove it and the floor has to do that job. The shower floor slopes toward the drain, the waterproofing sits below the tile, and the entry edge needs a plan for any water that runs toward the bathroom door.',
      },
      {
        type: 'paragraph',
        content:
          'Curbless is not a finish option. It is a different way to build the floor. The framing, the subfloor, the drain and the waterproofing all change, and the tile is the last layer of a longer sequence.',
      },
      { type: 'heading', level: 2, text: 'Recessed subfloor or built-up floor' },
      {
        type: 'paragraph',
        content:
          'There are two common methods. A recessed floor lowers the shower area so the sloped assembly sits below the finished bathroom floor. A built-up floor leaves the subfloor alone and adds a thin tray on top. The choice depends on the joists, the drain and the height of the finished floor.',
      },
      { type: 'heading', level: 3, text: 'Recessed subfloor' },
      {
        type: 'paragraph',
        content:
          'The framer lowers the shower area by reframing the floor, or by hanging the subfloor so the joists stay whole. Cutting joists to make room is the older approach, and a good crew avoids it when it can. Recessing takes more framing and more labor, and it affects the floor around the shower as well as the shower itself.',
      },
      { type: 'heading', level: 3, text: 'Built-up floor with a sloped tray' },
      {
        type: 'paragraph',
        content: [
          'The other method leaves the subfloor alone and builds up. ',
          {
            text: 'Fine Homebuilding',
            href: 'https://www.finehomebuilding.com/project-guides/tiling/curbless-shower-build-up-not-down',
            external: true,
          },
          ' describes a curbless shower built on the existing subfloor, with a half-inch underlayment and an uncoupling membrane. The tray is 7/8 inch at its thinnest, and the linear drain sits at the entrance. The article estimates framing savings of about $1,000 and about a day of labor for two workers, compared with cutting the joists.',
        ],
      },
      {
        type: 'paragraph',
        content:
          'Building up only works when the existing subfloor is stiff enough. That article sets a deflection limit of L/360 for the joists before tile goes down. Measure the finished floor height and the door clearance before choosing either method. A floor that is already high leaves little room for a tray.',
      },
      { type: 'heading', level: 2, text: 'Slope and the drain' },
      {
        type: 'paragraph',
        content: [
          'Tile needs a slope of 1/4 inch per foot toward the drain. Fine Homebuilding uses that single slope for its tray, which allows large-format tile. The ',
          {
            text: 'Ceramic Tile Foundation',
            href: 'https://www.ceramictilefoundation.org/blog/everything-must-slope-to-the-drain',
            external: true,
          },
          ' calls the sloped layer under the membrane “pre-slope” or sloped fill, and it sits below the waterproofing.',
        ],
      },
      {
        type: 'paragraph',
        content:
          'A linear drain sits along one edge, and the whole floor falls in one direction. A center drain needs the floor to fall toward a point from all four sides. That four-way fall usually means smaller tile to hold the slope. A single plane suits large-format tile and leaves fewer grout lines to clean.',
      },
      { type: 'heading', level: 2, text: 'Linear drain or center drain' },
      {
        type: 'list',
        items: [
          'Linear drain: single-plane slope, large tiles, and the best fit for a curbless entry. It costs more than a center drain, and the price depends on the model.',
          'Center drain: lower cost, fits many existing rough-ins, and suits small mosaic tile. Its opening is small, so it clogs more easily.',
          'Linear drain: placement depends on the waste line. Moving the line costs more than swapping the drain.',
          'Linear drain: the channel needs regular cleaning, and installation is less forgiving than a center drain.',
          'Center drain: water control is harder at a curbless entry, so it is rarely the first choice for a zero threshold.',
        ],
      },
      {
        type: 'paragraph',
        content:
          'A linear drain and a mosaic floor can share one layout. Decide the drain and the mosaic layout together, because the drain line sets where the grout joints and the slope lines fall.',
      },
      { type: 'heading', level: 2, text: 'Keeping water in the room' },
      {
        type: 'paragraph',
        content:
          'The waterproofing layer does the job a curb used to do. Two families are common. Sheet membranes are bonded to the walls and floor. Liquid-applied membranes are rolled or troweled on and cured. Both sit under the thinset and the mortar bed, and both must lap onto the wall membrane and the drain flange. Bonded membranes under thin-set tile are rated under ANSI A118.10.',
      },
      { type: 'heading', level: 3, text: 'Checks before tile' },
      {
        type: 'list',
        ordered: true,
        items: [
          'Slope: 1/4 inch per foot toward the drain across the whole floor, checked with a level and a straightedge.',
          'Laps: membrane overlaps the wall membrane and the drain flange, with the seams sealed.',
          'Corners: inside corners and the threshold edge get reinforcing tape or a preformed piece.',
          'Flood test: standing water at the drain for a set time, with the level marked and the result written down.',
          'Door: a glass door with a sweep, or a wall return at the entry, keeps water on the tile instead of the bathroom floor.',
        ],
      },
      {
        type: 'paragraph',
        content: [
          'Waterproofing is the most expensive mistake to fix later, because the tile has to come up to reach it. For how membranes differ, read ',
          {
            text: 'how shower waterproofing works',
            href: routes.article('shower-waterproofing-explained'),
          },
          '.',
        ],
      },
      { type: 'heading', level: 2, text: 'Accessibility and aging in place' },
      {
        type: 'paragraph',
        content:
          'A low threshold leaves a step at the entry. A zero threshold removes that step, which lets a wheelchair roll in and lets a walker or cane move in without lifting a foot.',
      },
      {
        type: 'paragraph',
        content: [
          'Clearance matters as much as the threshold. A wheelchair user needs a 60-inch circle of clear floor to turn, which is about 5 feet. The ADA sets that dimension for public buildings, and it is a useful planning figure for a home (',
          { text: 'ADA Standards', href: 'https://www.access-board.gov/ada/', external: true },
          ').',
        ],
      },
      {
        type: 'paragraph',
        content: [
          'Grab bars belong in the framing. Blocking added before the wall board costs little. Adding it later means opening finished tile. Benches, folding seats and handheld shower heads help, and none of them needs to look like a clinic. See ', { text: 'shower bench ideas', href: routes.article('shower-bench-ideas') }, ' for heights and framing.',
        ],
      },
      {
        type: 'paragraph',
        content:
          'Most owners want a curbless shower for daily use. A level entry serves a carrier of laundry, a parent with a stroller and a homeowner who expects to use a walker one day. It does not need a medical label to be useful.',
      },
      { type: 'heading', level: 2, text: 'Older Lane County houses' },
      {
        type: 'paragraph',
        content: [
          'The age of the house changes the work. Eugene’s median housing year is 1980, according to ',
          {
            text: 'Point2Homes',
            href: 'https://www.point2homes.com/US/Neighborhood/OR/Eugene-Demographics.html',
            external: true,
          },
          ', and Oakridge’s is 1959, according to ',
          {
            text: 'City-Stats',
            href: 'https://city-stats.com/oregon/oakridge/housing',
            external: true,
          },
          '. These are medians. Each house needs its own check.',
        ],
      },
      {
        type: 'paragraph',
        content:
          'A bathroom framed decades ago was not framed for a curbless entry. Expect less depth to work with, an older subfloor, and sometimes rot at the base of the wall where an old tub or curb sat.',
      },
      { type: 'paragraph', content: 'On the site visit, check these first:' },
      {
        type: 'list',
        items: [
          'Joist depth and condition, including any joists that were notched or cut for old plumbing.',
          'Subfloor stiffness. A floor that flexes under a step needs work before a tray.',
          'Wood at the base of the walls and under the tub, which should be probed for rot.',
          'Crawlspace moisture and ventilation under the bathroom. No city-level crawlspace data was found, so this is a site check.',
          'The drain location, and whether the waste line can move without opening the next room.',
        ],
      },
      {
        type: 'paragraph',
        content: [
          'The wet season adds risk. The National Weather Service puts Eugene’s 1991 to 2020 normal annual precipitation at 40.83 inches, with December the wettest month at 7.21 inches (',
          {
            text: 'National Weather Service Eugene normals',
            href: 'https://www.weather.gov/media/pqr/climate/ClimateBookEugene/pg61.pdf',
            external: true,
          },
          ').',
        ],
      },
      { type: 'heading', level: 2, text: 'Permits and the contractor check' },
      {
        type: 'paragraph',
        content: [
          'A curbless shower changes the drain, the floor and often the framing. Plumbing work needs a permit and inspection in most Lane County cities, and the office depends on the address. Eugene runs its plumbing trade permits through eBuild (',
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
          'Oregon’s plumbing code sets a minimum size for a shower compartment. The 2017 Oregon Plumbing Specialty Code amendments require 1,024 square inches of finished interior that also fits a 30-inch circle, regardless of shape. A curbless design still has to meet it. Confirm the edition in force with the building official.',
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
          '). Check any license on the CCB website before signing.',
        ],
      },
      {
        type: 'paragraph',
        content: [
          'Ask for a site visit before a price. The joists, the drain line and the floor height decide the method, and the method decides the cost. To start that visit, contact ',
          { text: 'Smile Tile', href: routes.contact },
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
          'Lane County bathrooms often sit in houses from the 1950s to the 1980s. Older floors were framed before curbless entries were common, and the wet valley winter puts water into every seam that is not sealed. Smile Tile works from Creswell and across Lane County. Call ' + site.phone.display + ' to ask about a curbless floor in your house. For a tub being replaced, see ', { text: 'tub to shower conversion cost', href: routes.article('tub-to-shower-conversion-cost') }, '.',
        ],
      },
    ],
  },
}
