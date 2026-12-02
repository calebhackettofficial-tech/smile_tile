import type { ArticleContent } from '@/content/pages/blog'
import type { BlogPost, BlogTag } from '@/components/site/BlogIndexShared'
import type { RichBlock, RichInline, RichSpan } from '@/components/site/TextFormatted'
import { routes } from '@/lib/routes'

const SLUG = 'bathroom-remodel-permit-oregon'
const TITLE = 'Do You Need a Permit to Remodel a Bathroom in Oregon?'
const DATE = '2026-10-06'
const TAGS: BlogTag[] = [{ label: 'Permits' }, { label: 'Oregon' }]

const P = (content: RichInline): RichBlock => ({ type: 'paragraph', content })
const H2 = (text: string): RichBlock => ({ type: 'heading', level: 2, text })
const H3 = (text: string): RichBlock => ({ type: 'heading', level: 3, text })
const UL = (...items: RichInline[]): RichBlock => ({ type: 'list', items })
const EXT = (text: string, href: string): RichSpan => ({ text, href, external: true })
const BOLD = (text: string): RichSpan => ({ text, bold: true })

const BCD_URL = 'https://www.oregon.gov/bcd/lbdd/Pages/oregon-permits.aspx'
const ORS701_URL = 'https://www.oregonlegislature.gov/bills_laws/ors/ors701.html'
const CCB_URL = 'https://www.oregon.gov/ccb/Pages/contractor-tools.aspx'
const LANE_LIST_URL =
  'https://www.lanecountyor.gov/government/county_departments/public_works/land_management_division/building_safety/common_building_topics/list_of_jurisdictional_boundaries'

const blocks: RichBlock[] = [
  P(
    'Yes, in many cases. Oregon requires a local permit when a bathroom remodel moves or adds plumbing, adds or changes wiring, changes framing, or adds a bath fan. Replacing tile, a vanity, or a fixture in the same place usually needs no permit. This guide separates the two, explains who may do the work, and names the office that issues the permit in each Lane County city.'
  ),
  H2('When a bathroom remodel needs a permit'),
  P([
    'The Oregon Building Codes Division (BCD) lists the installations and alterations that need a local permit on homes. The person doing the work, homeowner or contractor, is responsible for getting it ',
    EXT('from the BCD permit guide', BCD_URL),
    '.',
  ]),
  UL(
    'Building: moving or removing walls, and any framing change. A new shower opening or a larger shower footprint usually falls here.',
    'Plumbing: relocating supply or drain lines, or altering piping inside walls, ceilings, or floors. A new drain position is a plumbing change.',
    'Electrical: installing or altering permanent wiring or devices, running new circuits, and adding outlets or light fixtures.',
    'Mechanical: heating, cooling, and ventilation work, including bath fans and their ducting.'
  ),
  P(
    'A remodel that adds a bathroom is a larger project. Adding a bathroom can need a building permit plus an electrical permit, and the local office sets the exact scope.'
  ),
  H2('Cosmetic work that usually needs no permit'),
  P([
    'BCD’s list of exempt work covers most finish work. Replacing a sink, faucet, or shower head in place is exempt. So is painting, tiling, carpeting, and cabinet work. Replacing doors and windows is exempt when the structure does not change. Like-for-like outlets, switches, and fixtures are exempt on the electrical side (',
    EXT('Oregon BCD', BCD_URL),
    ').',
  ]),
  P(
    'Exempt work has to meet every condition of its exemption, and exempt building work can still need a trade permit. A new tile floor over the same drain is exempt. A new drain position is not.'
  ),
  UL(
    'Usually no permit: new tile, paint, a new vanity in the same spot, a new faucet, a new shower head, a new toilet on the same drain.',
    'Usually a permit: a new shower in a new location, moved drains, a new circuit or GFCI run, a new or relocated bath fan, a wall removed or framed.'
  ),
  H2('Who may do the work: homeowners and contractors'),
  P([
    'Oregon asks two separate questions. The first is whether the work needs a permit. The second is whether the person doing the work needs a license. The Construction Contractors Board (CCB) answers the second under ORS chapter 701 (',
    EXT('ORS 701', ORS701_URL),
    ').',
  ]),
  H3('Contractor licensing'),
  P([
    'A contractor who performs residential remodel work must hold a CCB license. The CCB requires the license number on bids, business cards, and written contracts (',
    EXT('Oregon CCB', CCB_URL),
    '). The CCB also expects a written contract once a residential job exceeds $2,000 (same source). Smile Tile’s CCB number is 250535. Check any contractor’s license on the CCB site before you sign.',
  ]),
  H3('Homeowner exemptions'),
  P([
    'ORS 701.010 exempts several owners from the license requirement. Subsection (7) covers a person doing work on property that person owns, or on that person’s own residence. Subsection (5) covers an owner who hires licensed contractors. Subsection (6) limits that exemption to three existing residential structures a year, and it does not apply to permit work unless a residential general contractor performs or directs it (',
    EXT('ORS 701.010', ORS701_URL),
    ').',
  ]),
  P(
    'The homeowner exemption removes the license requirement. It does not remove the permit, the inspection, or the code. Electrical and plumbing work carries its own rules on who may perform it, so call the issuing office before you start a trade task yourself.'
  ),
  P(
    'ORS 701.010 also exempts casual, minor work under $1,000 in total price, unless the person advertises as a contractor. A bathroom remodel rarely fits under that limit.'
  ),
  H2('Which office issues the permit in Lane County'),
  P([
    'The office depends on the city. Lane County’s jurisdiction list shows which authority issues permits inside each city limit (',
    EXT('Lane County jurisdictions', LANE_LIST_URL),
    '). The offices below come from each city’s published information. Call first, because hours and online systems change.',
  ]),
  UL(
    [
      BOLD('Eugene: '),
      'City of Eugene Building Permit Services, 99 W. 10th Ave., Suite 100, 541-682-5086. Plumbing is a trade permit applied for through eBuild (',
      EXT('Eugene eBuild FAQ', 'https://pdd.eugene-or.gov/EBuild/Help/FAQ'),
      ').',
    ],
    [
      BOLD('Springfield: '),
      'City Development and Public Works, 225 Fifth Street, 541-726-3753. The city issues its own plumbing permits (',
      EXT(
        'Springfield permits',
        'https://springfield-or.gov/city/development-public-works/applications-licenses-and-permits/building-permits-and-applications/'
      ),
      ').',
    ],
    [
      BOLD('Creswell: '),
      'City of Creswell Building Department, which enforces state codes inside city limits and uses ePermitting (',
      EXT('City of Creswell', 'https://creswellcityor.sites.thrillshare.com/page/building'),
      ').',
    ],
    [
      BOLD('Cottage Grove: '),
      'City Building Department, 541-942-3340, using ePermitting (',
      EXT('Cottage Grove', 'https://www.cottagegroveor.gov/cd/page/building-department'),
      ').',
    ],
    [
      BOLD('Coburg: '),
      'City of Coburg, 541-682-7850, through ePermitting (',
      EXT('Coburg', 'https://coburgoregon.gov/planning/page/building-permits'),
      ').',
    ],
    [
      BOLD('Veneta: '),
      'City Building Department, 88184 8th Street, 541-935-2191. Building and electrical plan review is contracted to Cottage Grove (',
      EXT('Veneta', 'https://venetaoregon.gov/176/Building'),
      ').',
    ],
    [
      BOLD('Junction City, Lowell, and Oakridge: '),
      'the city issues permits inside city limits, per the Lane County list. Confirm the office and phone with the city before you apply.',
    ],
    [
      BOLD('Florence: '),
      'Lane County Building Safety runs a satellite office at Florence City Hall, 250 Highway 101, open every other Thursday by appointment (',
      EXT(
        'Lane County Florence office',
        'https://www.lanecountyor.gov/government/county_departments/public_works/land_management_division/florence_office'
      ),
      ').',
    ],
    [
      BOLD('Dunes City: '),
      'the city says it is “not a full-service city.” Permits are filed through Oregon ePermitting. City Hall is at 82877 Spruce St., Westlake, 541-997-3338 (',
      EXT('Dunes City permits', 'https://www.dunescity.gov/city-permits'),
      ').',
    ],
    [
      BOLD('Westfir: '),
      'Lane County Building Safety (',
      EXT(
        'Lane County building permits',
        'https://www.lanecountyor.gov/how_do_i/apply/building_permits'
      ),
      ').',
    ]
  ),
  P([
    'Smile Tile is based in Creswell and works across Lane County. For bathroom work in any of these towns, see our ',
    { text: 'bathroom remodeling', href: routes.service('bathroom-remodeling') },
    ' service or our ',
    { text: 'Eugene page', href: routes.location('eugene-or') },
    '.',
  ]),
  H2('Timing, inspections, and unpermitted work'),
  P([
    'A permit expires if work does not start within 180 days of issue. Once work starts, it expires if work stops for 180 days or more. An extension must come from the local building official before the permit lapses (',
    EXT('Oregon BCD', BCD_URL),
    '). Keep the permit and approved plans on site for the inspector.',
  ]),
  P([
    'Work done without a required permit can be fined, or the building official can require the unpermitted work to be removed. Some cities treat the permit as something to pull after the fact, but that is the office’s decision (',
    EXT('City of Gresham permit FAQ', 'https://www.greshamoregon.gov/building-permit-faqs'),
    '). Pulling the permit first avoids that conversation and the cost of opening finished walls.',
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
    mediaLabel: 'Permit card and tape measure resting on a tiled bathroom floor',
  },
  summary: {
    heading:
      'Yes, when a remodel moves plumbing, adds wiring, or changes framing; new tile and fixtures in place usually do not need one.',
    largeHeading: true,
    blocks: [
      P(
        'Oregon requires a local building, plumbing, electrical, or mechanical permit when a bathroom remodel changes the structure or the systems behind the walls. Replacing finish work in the same location, such as tile, paint, and fixtures, is generally exempt.'
      ),
      P(
        'Contractors doing this work need a Construction Contractors Board license. Homeowners doing their own work on their own residence are exempt from the license, but not from the permit or the inspection.'
      ),
    ],
  },
  quote: {
    text: '“Pull the permit when the work moves water, wire, or framing, and leave the tile to the tile setter.”',
    footer: '- Smile Tile',
  },
  body: {
    blocks,
    cta: { label: 'Get a quote', href: routes.contact },
  },
  note: {
    blocks: [
      P([
        'Lane County runs on a mix of city and county permit offices. The ',
        EXT('county jurisdiction list', LANE_LIST_URL),
        ' shows which one covers each city limit, and the list above is the state baseline. Call Smile Tile at 541-914-1249 and we will tell you which office handles your address before any drawings are made.',
      ]),
    ],
  },
}
