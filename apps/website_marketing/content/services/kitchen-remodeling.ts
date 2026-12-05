import type { ServiceCopy } from '@/content/copy-types'
import { site } from '@/lib/site'

export const service: ServiceCopy = {
  slug: 'kitchen-remodeling',
  metaTitle: 'Kitchen Remodeling in Lane County, Oregon',
  metaDescription:
    'Kitchen remodeling in Lane County: tile floors, backsplashes, layout and general contracting from Smile Tile, licensed by Oregon CCB #' + site.license.number + '.',
  headline: 'Kitchen remodeling',
  intro:
    'Smile Tile does kitchen remodeling as general contracting as well as tile. We take on backsplashes, tile floors, demolition of old finishes, and repair of water damage under sinks. A kitchen remodel that goes beyond tile can run under one contract.',
  features: [
    {
      title: 'Tile floors',
      text: 'Kitchen floors are tiled over a prepared subfloor. The subfloor is checked for flex and level, since a floor that flexes cracks grout.',
    },
    {
      title: 'Backsplashes',
      text: 'Backsplashes are the most common kitchen tile job, and the layout is set from the range and the counter edge.',
    },
    {
      title: 'Backsplash art',
      text: 'One panel of stained glass or tile art can sit above the range as the room’s focal point.',
    },
    {
      title: 'Demolition',
      text: 'Old backsplash and floor tile come out down to sound material before new work starts.',
    },
    {
      title: 'Water-damage repair',
      text: 'Leaks under sinks and at dishwashers rot the subfloor and the base of the wall. The damage is cut back to sound wood and replaced before new tile goes in.',
    },
    {
      title: 'Framing and general contracting',
      text: 'Framing is added where a wall, soffit or pocket shelf needs support. Work beyond tile, such as wall changes or other trades, is handled under general contracting, with the scope written line by line.',
    },
  ],
  process: [
    {
      title: 'First visit and measure',
      text: 'We look at the floor, the walls behind the counter and any water damage, then measure. Those findings set the scope.',
    },
    {
      title: 'Layout and selections',
      text: 'We agree on the floor and backsplash tile, the pattern and the grout. Floor and wall samples are laid out on site before anything is ordered.',
    },
    {
      title: 'Demo, repair and prep',
      text: 'Old finishes are removed and damaged subfloor is replaced. Areas under sinks and dishwashers are waterproofed before tile is set.',
    },
    {
      title: 'Set and grout',
      text: 'Floor and wall tile are set to the marked layout, then grouted and sealed where the grout requires it. Caulk goes at the counter line.',
    },
    {
      title: 'Walkthrough',
      text: 'We walk the finished floor and wall with the owner and go over the care each surface needs before the job is closed out.',
    },
  ],
  materials: [
    {
      title: 'Porcelain floor tile',
      text: 'Dense, water resistant, and built for foot traffic. Each finish is checked for slip resistance before it is chosen.',
    },
    {
      title: 'Backsplash tile and glass',
      text: 'Ceramic, porcelain, glass and small tile are all used on backsplashes, chosen for the wall and the cleaning the owner will accept.',
    },
    {
      title: 'Natural stone',
      text: 'Stone needs sealing and wears differently from porcelain. It is used where that care is acceptable.',
    },
    {
      title: 'Underlayment, thinset and grout',
      text: 'Underlayment stiffens a floor that flexes. Thinset holds the tile on that base, and cement or epoxy grout is chosen for the joint.',
    },
  ],
  faqs: [
    {
      q: 'Can Smile Tile handle a full kitchen remodel?',
      a: 'Yes. Smile Tile does general contracting as well as tile. A full remodel with a new layout is a general contracting job, and tile is part of it. We can take on the whole scope or the tile and wall work alone. Send the scope and we will say which parts Smile Tile does itself.',
    },
    {
      q: 'Do I need a permit to change a kitchen?',
      a: 'Often, yes. Moving or adding plumbing, adding electrical circuits, or changing walls needs a permit. Replacing a backsplash or tiling a floor without moving utilities usually does not. We check the scope against the permit list and tell you before work starts.',
    },
    {
      q: 'What floor tile works in a kitchen?',
      a: 'Porcelain is the usual choice: it is dense, resists water and wears well under chairs and foot traffic. Stone needs sealing. The subfloor must be stiff and level, with underlayment where it flexes. Slip resistance is checked on the finish chosen.',
    },
    {
      q: 'How is the rest of the house kept clear during a kitchen job?',
      a: 'Before demolition we agree how the work area is separated from the rest of the house, and when the sink and range are out of use. Those dates are fixed with the owner first.',
    },
  ],
  relatedArticles: ['bathroom-remodel-permit-oregon', 'epoxy-vs-cement-grout'],
}
