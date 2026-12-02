import type { ArticleContent } from '@/content/pages/blog'
import type { BlogPost, BlogTag } from '@/components/site/BlogIndexShared'
import type { RichBlock, RichInline } from '@/components/site/TextFormatted'
import { routes } from '@/lib/routes'

const SLUG = 'shower-bench-ideas'
const TITLE = 'Shower Bench Ideas: Built-In, Floating, and Corner Benches'
const DATE = '2026-09-14'
const TAGS: BlogTag[] = [{ label: 'Showers' }, { label: 'Planning' }]

const P = (content: RichInline): RichBlock => ({ type: 'paragraph', content })
const H2 = (text: string): RichBlock => ({ type: 'heading', level: 2, text })
const H3 = (text: string): RichBlock => ({ type: 'heading', level: 3, text })
const UL = (...items: RichInline[]): RichBlock => ({ type: 'list', items })

const blocks: RichBlock[] = [
  P(
    'A shower bench is a seat built into the shower wall. Three styles cover most projects: built-in, floating, and corner. Each needs different framing, and each changes how the membrane and tile go on. This guide covers the choices, the slope, the heights, and the materials that decide whether a bench lasts.'
  ),
  H2('Built-in, floating, and corner benches compared'),
  P(
    'Each style asks for different work inside the wall. Pick the style first, then plan the framing around it.'
  ),
  UL(
    [
      { text: 'Built-in bench:', bold: true },
      ' a framed or mortar seat that is part of the wall. It is the strongest option and holds full body weight on its own structure. It also needs the most framing and waterproofing.',
    ],
    [
      { text: 'Floating bench:', bold: true },
      ' a seat supported only from the wall. It keeps the floor clear, which makes cleaning easier. It needs solid blocking between studs, sized for the seat and fastened into that blocking.',
    ],
    [
      { text: 'Corner bench:', bold: true },
      ' a triangular or quarter-round seat that fills a shower corner. It uses a corner that would otherwise go unused. Check that the shower head and the door swing still clear it.',
    ]
  ),
  P(
    'A built-in bench suits a large shower, a seat used for bathing, or a wall that is already open for remodel. A floating bench suits a small compartment where the floor should stay clear. A corner bench suits a square or neo-angle shower with room for a seat and a standing area.'
  ),
  P([
    'Smile Tile builds benches inside its ',
    { text: 'custom tile showers', href: routes.service('custom-tile-showers') },
    ' work. Every bench is planned with the shower layout, not added after the tile is set.',
  ]),
  H2('Framing and blocking for a bench'),
  P(
    'Framing sets how a bench feels under weight. Tile and membrane add thickness, so the framing must be planned to the finished dimensions. A bench framed to the rough dimension will end up short of its planned depth.'
  ),
  H3('Built-in seat framing'),
  P(
    'Frame the seat front and top with dimensional lumber, then cover the framing with cement backer board. Keep the seat inside the shower’s existing structure, so no joist is cut to make room for it. A mortar bench is formed over metal lath on framing and built up in layers, which takes longer and needs a crew that works with mortar beds.'
  ),
  H3('Blocking for a floating bench'),
  P(
    'A floating bench needs solid blocking between studs at the seat height. Size the blocking for the seat and fasten the seat to it with corrosion-resistant hardware. Set the blocking before the wall closes, and mark the seat front and top on the framing plan so the tile setter knows where they land.'
  ),
  H2('Slope for drainage'),
  P([
    'Water must reach the drain, including water that lands on the bench. The shower floor should fall 1/4 inch per foot toward the drain. The ',
    {
      text: 'Ceramic Tile Education Foundation',
      href: 'https://www.ceramictilefoundation.org/blog/everything-must-slope-to-the-drain',
      external: true,
    },
    ' describes this as sloped fill, or pre-slope, under the pan membrane, and cites the TCNA Handbook for it.',
  ]),
  P(
    'The same rule covers the seat. The ANSI A108.01 standard, as quoted by the same source, reads: “All horizontal ledges/rims (e.g., thresholds, seats, niches, shelves, and windowsills) on tubs and showers shall be sloped.” In practice, a bench top falls 1/4 inch per foot toward the shower interior, so water runs back onto the pan.'
  ),
  UL(
    'Pre-slope the floor and the seat base before the membrane goes on.',
    'Give the seat top a 1/4 inch per foot fall toward the shower.',
    'Carry the membrane up the seat front and over the top edge, and tie it into the pan membrane.'
  ),
  P(
    'A flat seat top holds water against the grout joints. Grout joints are the first place a bench shows wear, so the slope matters as much as the tile.'
  ),
  H2('Heights and depth'),
  P([
    'Bench heights and depths usually follow the accessibility guidelines in ICC A117.1. The ',
    {
      text: 'US Access Board’s guide to bathing rooms',
      href: 'https://www.access-board.gov/aba/guides/chapter-6-bathing-rooms/',
      external: true,
    },
    ' summarizes those numbers, and many remodelers use them even when no one in the house needs the seat.',
  ]),
  UL(
    'Seat height: 17 to 19 inches above the finished floor.',
    'Depth: the front edge of a rectangular seat sits 15 to 16 inches from the wall. The rear edge sits no more than 2 1/2 inches from the wall.',
    'Length: the seat reaches to within 3 inches of the compartment entry.',
    'Load: the seat and its mounting withstand a 250 pound force at any point.',
    'Grab bars: 33 to 36 inches above the floor, measured to the top of the gripping surface.'
  ),
  P(
    'A common build is a 16 inch deep seat set at 18 inches. Check the height from the finished floor, not the subfloor. Tile and the mortar bed add height, so a seat framed to 17 inches on the rough floor can finish too low.'
  ),
  H2('Materials'),
  P(
    'A bench is only as good as the layers under the tile. Choose the waterproof system first, then the seat finish.'
  ),
  UL(
    [
      { text: 'Membrane:', bold: true },
      ' a sheet or liquid-applied membrane covers the seat top, front, and back. It ties into the shower pan membrane with no gap at the joint.',
    ],
    [
      { text: 'Backer board:', bold: true },
      ' cement backer board or an equivalent moisture-resistant board for the seat framing. Standard drywall and exposed plywood do not belong in a wet compartment.',
    ],
    [
      { text: 'Thinset:', bold: true },
      ' a polymer-modified thinset holds the tile, and grout joints are sized for the tile size.',
    ],
    [
      { text: 'Seat cap:', bold: true },
      ' tile, stone, or a solid-surface slab. A solid cap needs its own waterproofed edge where it meets the wall.',
    ]
  ),
  P(
    'Mosaic and glass tile suit a bench well. Small pieces follow curves and make the seat edge look deliberate. A large-format tile needs a flatter base and a tighter layout to avoid lippage at the edge. Smile Tile works in custom mosaic and glass tile, so a bench can carry the wall pattern across the seat.'
  ),
  P(
    'Cost follows the work. A built-in bench adds the most framing and waterproofing. A floating bench adds blocking. Plumbing or wiring moves add more. A site visit gives the real number for a shower.'
  ),
  H2('Pairing benches with niches and grab bars'),
  P(
    'A bench works best as part of a set. A niche for bottles sits within reach of the seat, and grab bars sit where a hand lands when standing up from it.'
  ),
  UL(
    [
      { text: 'Niche:', bold: true },
      ' set the niche sill above the seat, within arm’s reach. The sill needs the same 1/4 inch per foot slope, so bottles do not stand in water. See our guide to ',
      { text: 'shower niches', href: routes.article('shower-niche-guide') },
      '.',
    ],
    [
      { text: 'Grab bar:', bold: true },
      ' mount it at 33 to 36 inches above the floor, into blocking and not into backer board alone. Keep it clear of the seat front.',
    ],
    [
      { text: 'Shower head:', bold: true },
      ' place the head so a person seated on the bench can reach the controls and adjust the spray.',
    ]
  ),
  P([
    'Plan the bench, the niche, and the grab bar on one framing drawing. Adding a bar after the tile is set means cutting into finished work. To plan a bench for your shower, ',
    { text: 'contact Smile Tile', href: routes.contact },
    '.',
  ]),
]

export const post: BlogPost = {
  slug: SLUG,
  title: TITLE,
  date: DATE,
  author: { name: 'Smile Tile' },
  tags: TAGS,
  mediaLabel: 'Article cover 16:9',
}

export const content: Omit<ArticleContent, 'related'> = {
  header: {
    title: TITLE,
    date: DATE,
    authorName: 'Smile Tile',
    tags: TAGS,
    mediaLabel: 'Built-in shower bench with mosaic tile in a sunlit Oregon bathroom',
  },
  summary: {
    heading:
      'A built-in bench is the sturdiest choice: framed, sloped, waterproofed, and set 17 to 19 inches high.',
    largeHeading: true,
    blocks: [
      P(
        'A shower bench is a seat built into the shower wall, framed and waterproofed like the rest of the compartment. Built-in benches are the most durable choice. Floating benches look lighter but depend on the blocking behind the tile. Corner benches use space that would otherwise sit empty.'
      ),
      P(
        'Whichever style you choose, the seat top needs a 1/4 inch per foot fall toward the shower, membrane over every surface, and a seat height of 17 to 19 inches for accessible use. Most benches are 15 to 16 inches deep. Those numbers decide whether the bench drains, lasts, and works.'
      ),
    ],
  },
  quote: {
    text: '“A bench should hold a person, drain its own water, and sit where a hand can reach the bar.”',
    footer: '- Smile Tile',
  },
  body: {
    blocks,
    cta: { label: 'Get a quote', href: routes.contact },
  },
  note: {
    blocks: [
      P([
        'Lane County is wet for much of the year. The NWS 1991 to 2020 normals put Eugene at 40.83 inches of precipitation a year, with December the wettest month at 7.21 inches (',
        {
          text: 'NWS Portland climate normals',
          href: 'https://www.weather.gov/media/pqr/climate/2020Normals/Eugene.pdf',
          external: true,
        },
        '). A bench in a damp room needs its membrane tied in before the first tile goes up. Call Smile Tile at 541-914-1249 to plan a bench in Creswell, Eugene, or anywhere in the county.',
      ]),
    ],
  },
}
