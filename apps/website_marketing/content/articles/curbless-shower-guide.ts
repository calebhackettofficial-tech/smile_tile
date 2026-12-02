import type { ArticleContent } from '@/content/pages/blog'
import type { BlogPost } from '@/components/site/BlogIndexShared'
import { routes } from '@/lib/routes'

export const post: BlogPost = {
  slug: 'curbless-shower-guide',
  title: 'Curbless Shower Guide: Zero Entry Floors, Drains and Slope',
  date: '2026-08-18',
  author: { name: 'Smile Tile' },
  tags: [{ label: 'Showers' }, { label: 'Accessibility' }],
  mediaLabel: 'Article cover 16:9',
}

export const content: Omit<ArticleContent, 'related'> = {
  header: {
    title: post.title,
    date: post.date,
    authorName: post.author.name,
    tags: post.tags,
    mediaLabel: 'Level curbless shower floor, linear drain at the entry, mosaic tile',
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
          '. Each job starts with the floor, not the tile.',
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
        content: [
          'Schluter describes recessing the subfloor inside the shower area, so the sloped shower assembly fits below the finished bathroom floor and the bathroom keeps its normal height (',
          {
            text: 'Schluter',
            href: 'https://www.schluter.com/recessing-the-shower-floor',
            external: true,
          },
          ').',
        ],
      },
      { type: 'heading', level: 3, text: 'Recessed subfloor' },
      {
        type: 'paragraph',
        content:
          'The framer lowers the shower area by reframing the floor, or by hanging the subfloor on brackets so the joists stay whole. The older method cuts the tops off the joists to make room, sometimes up to 3 inches, and then reinforces them. A good crew avoids cutting the joists when it can. Recessing takes more framing and more labor, and it affects the floor around the shower as well as the shower itself.',
      },
      { type: 'heading', level: 3, text: 'Built-up floor with a sloped tray' },
      {
        type: 'paragraph',
        content: [
          'The other method leaves the subfloor alone and builds up. Fine Homebuilding describes a curbless shower built on the existing subfloor with a half-inch underlayment and an uncoupling membrane. The tray is 7/8 inch at its thinnest, the linear drain sits at the entrance, and the floor slopes away from the door. The article reports a cost reduction of roughly $1,000 from framing materials and about a day of labor for two workers, compared with cutting the joists (',
          {
            text: 'Fine Homebuilding',
            href: 'https://www.finehomebuilding.com/project-guides/tiling/curbless-shower-build-up-not-down',
            external: true,
          },
          ').',
        ],
      },
      {
        type: 'paragraph',
        content:
          'Building up only works when the existing subfloor is stiff enough. The method in that article depends on a deflection check of L/360 on the floor before tile goes down. Measure the finished floor height and the door clearance before choosing either method. A floor that is already high leaves little room for a tray.',
      },
      { type: 'heading', level: 2, text: 'Slope and the drain' },
      {
        type: 'paragraph',
        content: [
          'Tile needs a slope of 1/4 inch per foot toward the drain. Fine Homebuilding uses that slope for its single-plane tray. The Ceramic Tile Foundation calls the sloped layer under the membrane "pre-slope" or sloped fill, and it is set before the waterproofing (',
          {
            text: 'Ceramic Tile Foundation',
            href: 'https://www.ceramictilefoundation.org/blog/everything-must-slope-to-the-drain',
            external: true,
          },
          ').',
        ],
      },
      {
        type: 'paragraph',
        content:
          'A linear drain sits along one edge, and the whole floor falls in one direction. A center drain needs the floor to fall toward a point from all four sides. That four-way fall usually means smaller tile, about 4 by 4 inches or less to hold the slope, according to Angi. A single plane suits large-format tile and leaves fewer grout lines to clean.',
      },
      { type: 'heading', level: 2, text: 'Linear drain or center drain' },
      {
        type: 'list',
        items: [
          'Linear drain: single-plane slope, large tiles, and the best fit for a curbless entry. It costs more. One comparison puts a good linear drain at $200 to $700 and a center drain assembly at $30 to $80 (DG Floors).',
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
          'The waterproofing layer does the job a curb used to do. Two families are common. Sheet membranes are bonded to the walls and floor. Liquid-applied membranes are rolled or troweled on and cured. Both sit under the thinset and the mortar bed, and both must lap onto the wall membrane and the drain flange. The standard for bonded membranes under thin-set tile is ANSI A118.10.',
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
        content: [
          'A low threshold leaves a step of about 1 to 2 inches. A zero threshold removes the step, which lets a wheelchair roll in and lets a walker or cane move in without lifting a foot. Angi describes roll-in shower entries on its guide to roll-in showers (',
          {
            text: 'Angi',
            href: 'https://angi.com/articles/what-is-a-roll-in-shower.htm',
            external: true,
          },
          ').',
        ],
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
        content:
          'Grab bars belong in the framing. Blocking added before the wall board costs little. Adding it later means opening finished tile. Benches, folding seats and handheld shower heads help, and none of them needs to look like a clinic.',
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
          "The age of the house changes the work. Eugene's median housing year is 1980, according to Point2Homes. Springfield's is 1976 and Oakridge's is 1959, according to City-Stats. These are medians. The pre-1980 share varies by neighborhood, and each house needs its own check (",
          {
            text: 'Point2Homes',
            href: 'https://www.point2homes.com/US/Neighborhood/OR/Eugene-Demographics.html',
            external: true,
          },
          '; ',
          {
            text: 'City-Stats',
            href: 'https://city-stats.com/oregon/oakridge/housing',
            external: true,
          },
          ').',
        ],
      },
      {
        type: 'paragraph',
        content:
          "A bathroom framed in the 1950s or 1970s was not framed for a curbless entry. Expect less depth to work with, an older subfloor, and sometimes rot at the base of the wall where an old tub or curb sat. Coburg's historic district dates to 1875 and includes Craftsman and Victorian houses, where floor framing varies from one house to the next.",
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
          "The wet season adds risk. Eugene's 1991 to 2020 normal annual precipitation is 40.83 inches, and December is the wettest month at 7.21 inches (",
          {
            text: 'National Weather Service Eugene normals',
            href: 'https://www.weather.gov/media/pqr/climate/2020Normals/Eugene.pdf',
            external: true,
          },
          ').',
        ],
      },
      { type: 'heading', level: 2, text: 'Permits and the contractor check' },
      {
        type: 'paragraph',
        content: [
          "A curbless shower changes the drain, the floor and often the framing. Plumbing work needs a permit and inspection in most Lane County cities. Permit offices differ by address. Creswell's building department enforces the state codes inside city limits and uses ePermitting (",
          {
            text: 'City of Creswell building',
            href: 'https://creswellcityor.sites.thrillshare.com/page/building',
            external: true,
          },
          '). Eugene runs its plumbing trade permits through eBuild (',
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
          "Oregon's plumbing code sets a minimum size for a shower compartment: 1,024 square inches of finished interior that also fits a 30-inch circle, regardless of shape. A curbless design still has to meet it (",
          {
            text: 'Oregon Plumbing Specialty Code amendments, section 408.6',
            href: 'https://www.oregon.gov:443/bcd/codes-stand/Documents/17opsc-20201001-amendments.pdf',
            external: true,
          },
          ').',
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
          '). Check any license at the CCB online search (',
          {
            text: 'CCB License Search',
            href: 'http://search.ccb.state.or.us/search',
            external: true,
          },
          ').',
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
    cta: { label: 'Get a quote', href: routes.contact },
  },
  note: {
    blocks: [
      {
        type: 'paragraph',
        content: [
          'Lane County bathrooms often sit in houses from the 1950s to the 1980s. Older floors were framed before curbless entries were common, and the wet valley winter puts water into every seam that is not sealed. Smile Tile works from Creswell and across Lane County. Call 541-914-1249 to ask about a curbless floor in your house.',
        ],
      },
    ],
  },
}
