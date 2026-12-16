import type { ArticleContent } from '@/content/pages/blog'
import type { BlogPost } from '@/components/site/BlogIndexShared'
import { routes } from '@/lib/routes'
import { site } from '@/lib/site'

const slug = 'shower-niche-guide'

export const post: BlogPost = {
  slug,
  title: 'Shower Niche Guide: Sizes and Placement',
  date: '2026-08-19',
  author: { name: site.guideAuthor.name },
  tags: [{ label: 'Showers' }],
  mediaLabel: 'Recessed shower niche with a shelf in large-format grey tile beside a window',
}

export const content: Omit<ArticleContent, 'related'> = {
  primaryKeyword: 'shower niche',
  updated: '2026-12-02',
  takeaways: [
    'A common shower niche is 12 inches by 12 inches, framed between the studs, with a sloped sill and a continuous waterproof membrane behind the tile.',
    'The sill is the weak point, so pitch the niche floor so water runs out, and waterproof the niche as part of the shower.',
    'Place the niche on the wall that gets the least direct spray, clear of the shower valve and the drain.',
  ],
  faq: [
    {
      question: 'What is the recommended size for a shower niche?',
      answer:
        'A common starting size is 12 inches by 12 inches, and a niche about 14 inches tall holds oversize shampoo bottles a little better, per Fine Homebuilding. Width is set by the stud bays. On 16-inch centers, a 12-inch niche fits between 2x4 studs with room for blocking.',
    },
    {
      question: 'How do you put a niche in a shower?',
      answer:
        'Frame the opening with horizontal 2x blocking between the studs, at least 3/4 inch to 1 inch larger than the final niche. Waterproof it with a membrane that laps into the shower membrane, pitch the sill toward the shower, then set the bottom tiles, the back course, and the sides last.',
    },
    {
      question: 'Do niches in showers leak?',
      answer:
        'A niche leaks when it is treated as a separate box. Cement board is not waterproof, so the niche needs a membrane or liquid waterproofing layer that laps into the shower membrane, giving water one path out. A flat sill that lets water pool adds to the problem.',
    },
    {
      question: 'Where should a shower niche go?',
      answer:
        'Put it on a wall that gets the least direct spray, such as a shower wall that is not the plumbing wall. Stay out of the valve and drain wall so no pipe is notched or moved. Set the height on a story pole, with the sill near a comfortable reach height.',
    },
    {
      question: 'What are common shower niche mistakes?',
      answer:
        'Four mistakes cause most failures: sizing the niche to the tile instead of the framing, leaving the sill flat, ending the membrane at the niche edge, and skipping the stud-depth check. All four are cheap to fix before the wall closes and expensive to fix after.',
    },
    {
      question: 'How much slope does a niche sill need?',
      answer:
        'Fine Homebuilding gives the pitch as 1/8 inch over 3 inches, about 1/2 inch per foot, toward the shower and not toward the wall. The bottom is trowelled as a sloped mortar layer so soap and shampoo drain out. A level sill holds water.',
    },
    {
      question: 'Can a shower niche hold art or a light?',
      answer:
        'Yes. Smile Tile builds niche art as part of its shower work, next to custom mosaic tile and light-up stained glass art. Plan it before framing, because the size, the sill, the wiring path for any light, and the mosaic or glass module all decide where the blocking goes.',
    },
  ],
  header: {
    title: post.title,
    date: post.date,
    authorName: post.author.name,
    tags: post.tags,
    mediaLabel: 'Recessed shower niche with a shelf in large-format grey tile beside a window',
  },
  summary: {
    heading:
      'A common shower niche is 12 by 12 inches, framed between the studs, with a sloped sill and a continuous waterproof membrane behind the tile.',
    largeHeading: true,
    blocks: [
      {
        type: 'paragraph',
        content:
          'Place the niche on a wall that gets the least direct spray, and keep it clear of the shower valve and the drain. Frame it before the walls are closed, so the blocking sits between the studs and the niche has room for the membrane, mortar, backer, and tile.',
      },
      {
        type: 'paragraph',
        content:
          'The sill is the weak point. Pitch the niche floor so water runs out of the niche and does not pool, and waterproof the niche as part of the shower, not as a separate step.',
      },
    ],
  },
  quote: {
    text: 'Frame the niche before the tile is laid out, and waterproof it before the wall is closed.',
    footer: '- Smile Tile',
  },
  body: {
    blocks: [
      {
        type: 'heading',
        level: 2,
        text: 'What size should a shower niche be?',
      },
      {
        type: 'paragraph',
        content: [
          'A common starting size is 12 inches by 12 inches. ',
          {
            text: 'Fine Homebuilding’s shower niche guide',
            href: 'https://www.finehomebuilding.com/project-guides/tiling/installing-a-shower-niche',
            external: true,
          },
          ' builds that size often and notes that a niche about 14 inches tall holds oversize shampoo bottles a little better. Size the niche to the bottles and products that will actually sit in it, not to the tile count.',
        ],
      },
      {
        type: 'paragraph',
        content:
          'Width is set by the stud bays. On 16-inch centers, the clear space between 2x4 studs is about 14½ inches, so a 12-inch niche fits between them with room for blocking. A niche wider than one bay cuts through a stud, so check that framing with the framer before layout.',
      },
      {
        type: 'list',
        items: [
          'Typical: 12 inches wide by 12 inches tall',
          'Tall: about 14 inches for oversized bottles',
          'Wide: one stud bay, about 14½ inches clear on 16-inch centers',
        ],
      },
      {
        type: 'heading',
        level: 2,
        text: 'Placement on walls without plumbing',
      },
      {
        type: 'paragraph',
        content: [
          'The best wall is one that gets the least direct water. Locate the niche on a wall that receives a minimal amount of direct water from the shower. On a shower wall that is not the plumbing wall, keep these rules:',
        ],
      },
      {
        type: 'list',
        items: [
          'Stay out of the shower valve and the drain wall, so no pipe has to be notched or moved for the niche.',
          'Keep the niche clear of the direct spray path from the head.',
          'Set the niche height on a story pole, not by eye, so the opening lines up with the tile.',
          'Set the sill near a comfortable reach height. In one Fine Homebuilding project the niche sat slightly above the nearby vanity.',
        ],
      },
      {
        type: 'heading',
        level: 2,
        text: 'How do you frame a shower niche?',
      },
      {
        type: 'paragraph',
        content:
          'Frame the niche with horizontal 2x blocking nailed between the existing studs. Frame the opening at least ¾ inch to 1 inch larger than the final niche. The extra room covers the membrane, about ⅛ inch, the mortar, about ½ inch, the backer board, and the tile.',
      },
      {
        type: 'paragraph',
        content:
          'Stud depth decides how the niche is built. Where the wall is shallower than the usual 3½ inches, use ¼-inch backer board for the niche back instead of ½-inch, to gain space. In a 2x6 wall, either build a deep recess or pad the back out with plywood or backer board.',
      },
      {
        type: 'list',
        items: [
          'Mark the niche on the studs with the story pole before the blocking goes in.',
          'Nail horizontal blocking on all four sides of the opening.',
          'Check the stud depth before you cut the back panel.',
          'Frame the opening ¾ inch to 1 inch larger than the final size.',
        ],
      },
      {
        type: 'heading',
        level: 2,
        text: 'Waterproofing the niche',
      },
      {
        type: 'paragraph',
        content: [
          'A niche is a box cut into the shower wall, so it needs the same waterproofing as the wall. Cement board is not waterproof. It needs a membrane or a liquid waterproofing layer over it, and the membrane has to lap into the shower membrane so water has one path out. The ', { text: 'shower waterproofing guide', href: routes.article('shower-waterproofing-explained') }, ' covers membranes and flood tests.',
        ],
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'Line the niche sides, top, and back with cement backer board, and tape the joints.',
          'Apply self-adhesive flexible flashing in the niche. Lap each strip at least 1 inch over the strip below.',
          'Add a vapor retarder behind the niche. Double-layer the corners, and lap the bottom flashing over it.',
          'Seal the membrane edges with silicone before stapling.',
          'Bed the membrane in thinset, and keep it continuous across the corners and into the shower.',
        ],
      },
      {
        type: 'paragraph',
        content: [
          'Manufacturer niche instructions bond the membrane with the mortar the membrane maker specifies, embed it fully in the mortar, and remove air pockets. ',
          {
            text: 'Schluter niche installation instructions',
            href: 'https://www.schluter.com/design-niche-installation-instructions',
            external: true,
          },
          ' cover the product steps.',
        ],
      },
      {
        type: 'heading',
        level: 2,
        text: 'The sloped sill',
      },
      {
        type: 'paragraph',
        content: [
          'The niche floor needs a pitch so water drains back into the shower and does not sit in the niche. The Fine Homebuilding article gives the pitch as ⅛ inch over 3 inches, which is about ½ inch per foot. The bottom is trowelled as a mortar layer and sloped, so soap and shampoo drain out. ',
          {
            text: 'Read the niche article',
            href: 'https://www.finehomebuilding.com/project-guides/tiling/installing-a-shower-niche',
            external: true,
          },
          ' for the full sequence.',
        ],
      },
      {
        type: 'paragraph',
        content:
          'Pitch the niche floor toward the shower, not toward the wall. A level sill holds water, which is the reason the pitch is built in before the tile goes down.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Tile layout for the niche',
      },
      {
        type: 'paragraph',
        content:
          'Start with the grout lines, not the niche. Use a story pole marked for ¼-inch grout joints, then place the niche opening so its edges sit on the grout lines. An opening that cuts a tile in an awkward width leaves thin cuts at the sill and the sides, which are harder to set cleanly.',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'Mark both the top and bottom of each tile course on each side of the niche.',
          'Connect the marks with a 4-foot level, then finish the lines inside the niche with a small level.',
          'Set the bottom niche tiles first, then the back course flush to them.',
          'Set the side tiles and edge trim last.',
          'Support the top tiles with scrap pieces wedged under a flat board while the thinset cures.',
        ],
      },
      {
        type: 'paragraph',
        content:
          'Check the niche before the tile goes on. Hold a level along the sill, look for a pitch toward the shower, and confirm the opening is square on all four sides. A mistake caught at the framing stage costs a few minutes. The same mistake found after the tile is set means cutting out finished work.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Mistakes that show up after the first use',
      },
      {
        type: 'paragraph',
        content:
          'Most niche failures trace to four decisions made early. None of them is hard to get right, and all of them are cheap to fix before the wall closes and expensive to fix after.',
      },
      {
        type: 'list',
        items: [
          'Sizing the niche to the tile instead of the framing. A niche that is cut to fit a tile pattern leaves no room for the membrane and the mortar, so the edges end up thin.',
          'Leaving the sill flat. A flat niche floor lets water pool, and the grout around the sill takes the wet cycle every day.',
          'Ending the membrane at the niche edge. The membrane has to lap into the shower membrane, or the niche becomes a separate box with its own seam to fail.',
          'Skipping the stud-depth check. A niche framed deeper than the wall allows either thins the back panel or pushes the niche out into the room.',
        ],
      },
      {
        type: 'paragraph',
        content:
          'Porous tile in a niche needs one more step. It has to be sealed properly before the shower is used. Add the sealing to the schedule, and to the bid, so it does not get skipped at the end of the job.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Niche art and light-up glass',
      },
      {
        type: 'paragraph',
        content: [
          'Smile Tile builds niche art as part of its shower work, next to custom mosaic tile and light-up stained glass art. A niche that holds art is planned before framing. The size, the sill, the wiring path for any light, and the mosaic or glass module all decide where the blocking goes. Start with the ',
          {
            text: 'mosaic and glass tile art service',
            href: routes.service('mosaic-and-glass-tile-art'),
          },
          ', and see the ',
          { text: 'custom tile showers service', href: routes.service('custom-tile-showers') },
          ' for how the niche fits the rest of the shower.',
        ],
      },
      {
        type: 'paragraph',
        content: [
          'For a niche in a bathroom remodel, read the ',
          {
            text: 'bathroom remodel cost guide',
            href: routes.article('bathroom-remodel-cost-lane-county'),
          },
          ' for how framing and waterproofing lines show up on a bid. To pair a niche with a seat, see ', { text: 'shower bench ideas', href: routes.article('shower-bench-ideas') }, '.',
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
          'Lane County housing is old enough that wall depth varies from house to house. Eugene’s median year built is 1980, per the ',
          {
            text: 'Point2Homes Eugene profile',
            href: 'https://www.point2homes.com/US/Neighborhood/OR/Eugene-Demographics.html',
            external: true,
          },
          '. Measure the stud depth before the niche is sized. For a niche in a home in any Lane County town, call Smile Tile at ' + site.phone.display + '.',
        ],
      },
    ],
  },
}
