import type { ServiceCopy } from '@/content/copy-types'
import { site } from '@/lib/site'

export const service: ServiceCopy = {
  slug: 'bathroom-remodeling',
  metaTitle: 'Bathroom Remodeling in Lane County, Oregon',
  metaDescription:
    'Bathroom remodeling in Lane County by Smile Tile: demolition, water-damage repair, tile showers, curbless floors and grab bars. Oregon CCB #' + site.license.number + '.',
  headline: 'Bathroom remodeling',
  intro:
    'A bathroom remodel in an older Lane County house usually starts behind the walls. Smile Tile opens the room, repairs framing and water-damaged wood, and rebuilds the shower, floor and fixtures to a plan agreed before demolition. Smile Tile also does general contracting, so a remodel can run under one contract.',
  features: [
    {
      title: 'Demolition',
      text: 'Old tubs, showers, tile and vanities come out. Exposed subfloor and studs are checked, and needed repairs are listed before new work is set.',
    },
    {
      title: 'Framing',
      text: 'New framing is added where the layout moves a wall, a niche or a bench. Blocking for grab bars and wall-hung fixtures goes in while the wall is open.',
    },
    {
      title: 'Water-damage repair',
      text: 'Wood rotted by old leaks is cut back to sound material and replaced. We report what was found and what was done.',
    },
    {
      title: 'Curbless entry',
      text: 'A curbless floor makes the bathroom step-free. The floor is framed to its slope, and the height at the doorway is planned with the adjoining room.',
    },
    {
      title: 'Tub-to-shower conversion',
      text: 'A tub can be replaced with a tile shower, with a bench or a curb where the owner wants one.',
    },
    {
      title: 'Skylights and light',
      text: 'A skylight can bring daylight into a windowless bathroom. Its flashing is built into the roof and wall work and checked before the tile goes on.',
    },
    {
      title: 'Heated floors',
      text: 'A heating cable is laid in a mat under the tile, so the floor is warm when you step on it. It is planned with the floor, before any tile is set.',
    },
  ],
  process: [
    {
      title: 'First visit and measure',
      text: 'We walk the room, check the floor and walls for soft wood or old repairs, and measure. What we find here sets the scope.',
    },
    {
      title: 'Layout and selections',
      text: 'We agree on the layout, the entry, the fixtures and the tile. Samples are checked in the room’s own light.',
    },
    {
      title: 'Demo, repair and rough-in',
      text: 'The room is opened and damaged framing is repaired. Where a permit applies, the inspection happens before the walls close.',
    },
    {
      title: 'Waterproof and flood test',
      text: 'The shower pan and walls get a waterproofing membrane. The pan is flood tested with the drain plugged, and any leak is found before tile is set.',
    },
    {
      title: 'Set and grout',
      text: 'Tile goes up to the marked layout, then the joints are grouted, cleaned and sealed where the grout requires it.',
    },
    {
      title: 'Walkthrough',
      text: 'We walk the finished room with the owner, show the fixtures, and close out any open item.',
    },
  ],
  materials: [
    {
      title: 'Tile',
      text: 'Porcelain for floors and wet walls, ceramic for lighter walls, and glass or stone where the design calls for it. Each is checked for wet-area use.',
    },
    {
      title: 'Membrane and cement board',
      text: 'Walls and pans are built on cement board with a waterproofing membrane chosen for the room.',
    },
    {
      title: 'Thinset and grout',
      text: 'Polymer-modified thinset for the tile. Cement grout for most joints, or epoxy where stain resistance matters most.',
    },
    {
      title: 'Fixtures and glass',
      text: 'Valves, heads, grab bars and shower doors are picked with the people who use the room in mind. Glass is tempered safety glass.',
    },
  ],
  faqs: [
    {
      q: 'Do I need a permit to remodel a bathroom?',
      a: 'Often, yes. Moving or adding plumbing inside a wall needs a plumbing permit, adding circuits needs an electrical permit, and moving a wall needs a building permit. Replacing fixtures and tile in place usually does not. We check the permit list against the scope before work starts.',
    },
    {
      q: 'How long does a bathroom remodel take?',
      a: 'The condition of the walls and floor sets most of the schedule. Water damage and rotted framing add time, and a plain same-layout remodel is the shortest path. We give a schedule after the first visit, once we have seen what is behind the finishes.',
    },
    {
      q: 'What if the subfloor or studs are damaged?',
      a: 'Damaged framing is repaired or replaced before the walls close. Rot is common in bathrooms with a history of leaks, so we open the area to see its extent before the layout is fixed. The repair is written as its own line, so its cost is clear.',
    },
    {
      q: 'Can one contract cover the whole remodel?',
      a: 'Yes. Smile Tile also does general contracting, so a bathroom remodel can run under one contract. Smile Tile is licensed with the Oregon Construction Contractors Board under CCB #' + site.license.number + '. Call with the scope, and we will say what we carry ourselves.',
    },
  ],
  relatedArticles: [
    'how-long-does-a-bathroom-remodel-take',
    'bathroom-remodel-cost-lane-county',
    'bathroom-remodel-permit-oregon',
  ],
}
