import type { ArticleContent } from '@/content/pages/blog'
import type { BlogPost, BlogTag } from '@/components/site/BlogIndexShared'
import type { RichBlock, RichInline, RichSpan } from '@/components/site/TextFormatted'
import { routes } from '@/lib/routes'
import { site } from '@/lib/site'

const SLUG = 'bathroom-remodel-permit-oregon'
const TITLE = 'Do You Need a Permit to Remodel a Bathroom?'
const DATE = '2026-10-06'
const TAGS: BlogTag[] = [{ label: 'Costs and permits' }]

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
  H2('When does a bathroom remodel need a permit?'),
  P([
    'The Oregon Building Codes Division (BCD) explains which work needs a local permit on homes. Moved plumbing, new or altered wiring, and changes to structure all need one. The BCD guide is the state baseline (',
    EXT('Oregon BCD permit guide', BCD_URL),
    ').',
  ]),
  UL(
    'Building: moving or removing walls, and any framing change. A new shower opening or a larger shower footprint usually falls here.',
    'Plumbing: relocating drain or supply lines. The BCD lists a remodel that requires existing plumbing to be relocated as a permit item.',
    'Electrical: running additional wiring, or installing a new or upgraded outlet or light fixture.',
    'Mechanical: heating, cooling, and ventilation work, including bath fans and their ducting.'
  ),
  P(
    'Exempt work is not always exempt from every trade. The BCD notes that work exempt from a building permit can still need a mechanical, electrical, or plumbing permit. Adding a bathroom is a larger project, and the local office sets its scope.'
  ),
  H2('Cosmetic work that usually needs no permit'),
  P([
    'The BCD list of exempt work covers most finish work. Applying paint, paper, or tile to walls, floors, and ceilings is exempt. So is replacing a sink, toilet, faucet, or shower head that is not concealed in a wall. Replacing doors and windows is exempt when the structure does not change. Like-for-like outlets, switches, and light fixtures are exempt on the electrical side (',
    EXT('Oregon BCD', BCD_URL),
    ').',
  ]),
  P(
    'Exempt work has to meet every condition of its exemption. A new tile floor over the same drain is exempt. A new drain position is not.'
  ),
  UL(
    'Usually no permit: new tile, paint, a new vanity in the same spot, a new faucet, a new shower head, a new toilet on the same drain.',
    'Usually a permit: a new shower in a new location, moved drains, a new circuit or added wiring, a new or relocated bath fan, a wall removed or framed.'
  ),
  H2('Who may do the work: homeowners and contractors'),
  P([
    'Oregon asks two separate questions. The first is whether the work needs a permit. The second is whether the person doing the work needs a license. The Construction Contractors Board (CCB) answers the second under ORS chapter 701 (',
    EXT('ORS 701', ORS701_URL),
    ').',
  ]),
  H3('Contractor licensing'),
  P([
    'A contractor who does residential remodel work needs a CCB license. The CCB requires the license number on everything from business cards to written bids and contracts. A written contract is required once a residential job exceeds $2,000 (',
    EXT('Oregon CCB', CCB_URL),
    '). Smile Tile’s CCB number is ' + site.license.number + '. Check any contractor’s license on the CCB site before you sign.',
  ]),
  H3('Homeowner exemptions'),
  P([
    'ORS 701.010 exempts several owners from the license requirement. Subsection (7) covers a person performing work on property that person owns. Subsection (5) covers an owner who contracts with licensed contractors. Subsection (6) limits the owner exemption to three existing residential structures, and it does not cover permit work unless a residential general contractor performs or directs that work (',
    EXT('ORS 701.010', ORS701_URL),
    ').',
  ]),
  P(
    'The homeowner exemption removes the license requirement. It does not remove the permit, the inspection, or the code. Electrical and plumbing work carries its own rules on who may perform it, so call the issuing office before you start a trade task yourself.'
  ),
  P([
    'ORS 701.010 also exempts casual, minor work where the total price of all labor and materials is under $1,000 (',
    EXT('ORS 701.010', ORS701_URL),
    '). A bathroom remodel rarely fits under that limit.',
  ]),
  H2('Which office issues the permit in Lane County'),
  P([
    'Lane County’s jurisdiction list shows which office issues building permits inside each city limit (',
    EXT('Lane County jurisdictions', LANE_LIST_URL),
    '). Lane County Building Safety issues the permit for most of the county. The cities of Eugene and Springfield issue their own. Some cities also publish their own building pages, and the sources do not always agree. Call first, because hours and online systems change.',
  ]),
  UL(
    [
      BOLD('Eugene: '),
      'the Permit Information Center is at 99 West 10th. Plumbing is a trade permit applied for through eBuild, with no plan review (',
      EXT('Eugene eBuild FAQ', 'https://pdd.eugene-or.gov/EBuild/Help/FAQ'),
      ').',
    ],
    [
      BOLD('Springfield: '),
      'the city issues its own permits from the Development Center at 225 Fifth Street, 541-726-3753. Its plumbing permit application is on the city site (',
      EXT(
        'Springfield building permits',
        'https://springfield-or.gov/city/development-public-works/applications-licenses-and-permits/building-permits-and-applications/'
      ),
      ').',
    ],
    [
      BOLD('Veneta: '),
      'the city’s building office is at 88184 8th Street, 541-935-2191. The city says it contracts building and electrical permit services to Cottage Grove (',
      EXT('Veneta building', 'https://venetaoregon.gov/176/Building'),
      ').',
    ],
    [
      BOLD('Creswell, Coburg, Cottage Grove, Junction City, Lowell, Oakridge, Westfir: '),
      'Lane County’s list places these under Lane County Building Safety. Creswell publishes its own building page (',
      EXT('City of Creswell building', 'https://creswellcityor.sites.thrillshare.com/page/building'),
      '), so confirm the office before you apply.',
    ],
    [
      BOLD('Florence: '),
      'Lane County Building Safety runs a satellite office at Florence City Hall, 250 Highway 101. It is open every other Thursday from 9:30 a.m. to noon, by appointment (',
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
    ]
  ),
  P([
    'Smile Tile is based in Creswell and works across Lane County. For bathroom work in any of these towns, see our ',
    { text: 'bathroom remodeling', href: routes.service('bathroom-remodeling') },
    ' service or our ',
    { text: 'Eugene page', href: routes.location('eugene-or') },
    '.',
  ]),
  H2('Questions to ask before you apply'),
  P(
    'A permit application is easier to finish when the scope is written down first. Bring the same details to the office and to every contractor who bids the job.'
  ),
  UL(
    'Which office issues the permit for this address, and whether it takes applications online.',
    'Which trades the permit covers: building, plumbing, electrical, or mechanical, and whether each one is a separate permit.',
    'Whether a plan review is required, and how long the office takes to review a plan.',
    'Who schedules the inspections, and what must be open for each one, such as the rough-in before the walls close.'
  ),
  P(
    ['The answers shape the schedule. A trade permit with no plan review can move faster than a building permit that needs drawings, so ask early and build the inspection dates into the plan. The ', { text: 'bathroom remodel timeline', href: routes.article('how-long-does-a-bathroom-remodel-take') }, ' shows where inspections fall.']
  ),
  H2('Timing, inspections, and unpermitted work'),
  P([
    'A permit expires if work does not start within 180 days of issue. Once work starts, it expires if work is suspended or abandoned for 180 days or more. Keep the permit and approved plans on site for the inspector (',
    EXT('Oregon BCD', BCD_URL),
    ').',
  ]),
  P([
    'Work done without a required permit can be fined, and the building official can require the work to be opened for inspection or removed. Pulling the permit before demolition avoids that risk and the cost of reopening finished walls. For what a remodel costs, see the ',
    { text: 'bathroom remodel cost guide', href: routes.article('bathroom-remodel-cost-lane-county') },
    '.',
  ]),
]

export const post: BlogPost = {
  slug: SLUG,
  title: TITLE,
  date: DATE,
  author: { name: site.guideAuthor.name },
  tags: TAGS,
  mediaLabel: 'A bathroom ready for inspection: shower membrane and drain in place, a valve rough-in on new blocking',
}

export const content: Omit<ArticleContent, 'related'> = {
  primaryKeyword: 'do you need a permit to remodel a bathroom',
  updated: '2026-12-02',
  takeaways: [
    'Yes, Oregon requires a local permit when a bathroom remodel moves plumbing, adds wiring, changes framing, or adds a bath fan.',
    'New tile, a vanity, or fixtures in the same place usually need no permit.',
    'Contractors need a CCB license. Homeowners doing their own work are exempt from the license, but not from the permit or the inspection.',
  ],
  faq: [
    {
      question: 'Do you need a permit to remodel a bathroom in Oregon?',
      answer:
        'Yes, in many cases. Oregon requires a local permit when a remodel moves or adds plumbing, adds or changes wiring, changes framing, or adds a bath fan. Replacing tile, a vanity, or a fixture in the same place usually needs no permit.',
    },
    {
      question: 'What bathroom work does not need a permit?',
      answer:
        'Most finish work is exempt. Applying paint, paper, or tile to walls, floors, and ceilings is exempt, as is replacing a sink, toilet, faucet, or shower head that is not concealed in a wall. Like-for-like outlets, switches, and light fixtures are exempt too. Exempt work must meet every condition of its exemption.',
    },
    {
      question: 'Can a homeowner do their own bathroom remodel in Oregon?',
      answer:
        'A homeowner can be exempt from the contractor license, but not from the permit, the inspection, or the code. ORS 701.010 covers a person doing work on property they own. Electrical and plumbing work carries its own rules on who may perform it, so call the issuing office first.',
    },
    {
      question: 'Does a contractor need a license for a bathroom remodel in Oregon?',
      answer:
        'Yes. A contractor doing residential remodel work needs a Construction Contractors Board license, and the number must appear on bids, contracts, and business cards. A written contract is required once a residential job exceeds $2,000. Check any contractor license on the CCB site before you sign.',
    },
    {
      question: 'Which office issues bathroom permits in Lane County?',
      answer:
        'It depends on the city. Lane County Building Safety issues permits for most of the county, while Eugene and Springfield issue their own. Veneta contracts permit services to Cottage Grove, and Dunes City files through Oregon ePermitting. Call the office first, because hours and online systems change.',
    },
    {
      question: 'How long does a bathroom permit last in Oregon?',
      answer:
        'A permit expires if work does not start within 180 days of issue. Once work starts, it expires if work is suspended or abandoned for 180 days or more. Keep the permit and approved plans on site for the inspector.',
    },
    {
      question: 'What happens if you skip a required bathroom permit?',
      answer:
        'Work done without a required permit can be fined, and the building official can require the work to be opened for inspection or removed. Pulling the permit before demolition avoids that risk and the cost of reopening finished walls.',
    },
  ],
  header: {
    title: TITLE,
    date: DATE,
    authorName: post.author.name,
    tags: TAGS,
    mediaLabel: 'A bathroom ready for inspection: shower membrane and drain in place, a valve rough-in on new blocking',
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
    cta: { label: 'Start your project', href: routes.contact },
  },
  note: {
    blocks: [
      P([
        'Lane County cities differ on which office issues a permit. The ',
        EXT('county jurisdiction list', LANE_LIST_URL),
        ' is the starting point, and the city’s own office confirms the details. Call Smile Tile at ' + site.phone.display + ' and we will tell you which office handles your address before any drawings are made. You can also ', { text: 'send your project details', href: routes.contact }, '.',
      ]),
    ],
  },
}
