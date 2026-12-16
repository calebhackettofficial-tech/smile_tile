import type { ArticleContent } from '@/content/pages/blog'
import type { BlogPost } from '@/components/site/BlogIndexShared'
import { routes } from '@/lib/routes'
import { site } from '@/lib/site'

export const post: BlogPost = {
  slug: 'shower-waterproofing-explained',
  title: 'Shower Waterproofing: Membranes and Flood Tests',
  date: '2026-07-14',
  author: { name: site.guideAuthor.name },
  tags: [{ label: 'Showers' }, { label: 'Materials' }],
  mediaLabel: 'Grey liquid membrane rolled onto shower walls and a corner, with a roller on a sheet-covered floor',
}

export const content: Omit<ArticleContent, 'related'> = {
  primaryKeyword: 'shower waterproofing',
  description: 'Shower waterproofing is the layer behind the tile that keeps water out of the framing. Compare mortar beds, sheet and liquid membranes, and flood tests.',
  updated: '2026-12-02',
  takeaways: [
    'Shower waterproofing is the layer behind the tile that stops water from reaching the wall and floor framing, because tile and grout are not waterproof.',
    'Three methods do the job: a mortar bed with a sheet liner, a sheet membrane, or a liquid-applied membrane.',
    'Every method needs a flood test of at least 24 hours before tile goes on.',
  ],
  faq: [
    {
      question: 'What is shower waterproofing?',
      answer:
        'Shower waterproofing is the layer under the tile that keeps water out of the wall cavity and subfloor, drains the water that does get through back to the drain, and stays intact through years of heat, cold, and movement. Tile and grout do not do this job, because grout is porous.',
    },
    {
      question: 'What are the types of shower waterproofing?',
      answer:
        'There are three: a mortar bed with a sheet liner, a sheet membrane bonded with thinset, and a liquid-applied membrane that is painted, rolled, or troweled on. Liquid systems suit odd shapes like curved walls and benches. Mortar beds are the traditional method and take the most time.',
    },
    {
      question: 'What is a shower flood test?',
      answer:
        'A flood test fills the shower pan with water, marks the level, and leaves it for at least 24 hours before checking the level and the ceiling below. A drop in level, a damp spot, or a stain means the membrane needs repair before tile goes on.',
    },
    {
      question: 'What is ANSI A118.10?',
      answer:
        'ANSI A118.10 sets the performance requirements for bonded waterproof membranes under thin-set tile. Look for that rating on the product data sheet, and check that the installation follows the manufacturer and the Tile Council of North America Handbook detail.',
    },
    {
      question: 'Where do shower waterproofing failures happen?',
      answer:
        'Most failures happen at the drain, at the corner where the wall meets the curb, and at niches and valves, not in the middle of a flat wall. Seams, corners, and penetrations decide how well the layer works. Niches, benches, and curbless floors need special care.',
    },
    {
      question: 'What are the signs of failed shower waterproofing?',
      answer:
        'Signs include cracked or darkened grout at the floor-to-wall joint, hollow-sounding or shifted tile, a soft floor near the shower, a sagging ceiling below, stains or a musty smell in nearby rooms, and rust or dark wood at the base. The signs show up slowly.',
    },
    {
      question: 'How long does a liquid membrane take to cure?',
      answer:
        'Check the product data sheet, because cure time depends on the product, temperature, and humidity. Many products need a day or more, and longer in cold or damp rooms. Tiling early traps moisture under the tile, so wait for the cure before the flood test.',
    },
  ],
  header: {
    title: 'Shower Waterproofing: Membranes and Flood Tests',
    date: '2026-07-14',
    authorName: post.author.name,
    tags: [{ label: 'Showers' }, { label: 'Materials' }],
    mediaLabel: 'Grey liquid membrane rolled onto shower walls and a corner, with a roller on a sheet-covered floor',
  },
  summary: {
    heading:
      'Shower waterproofing is the layer behind the tile that stops water from reaching the wall and floor framing.',
    largeHeading: true,
    blocks: [
      {
        type: 'paragraph',
        content:
          'Tile and grout are not waterproof. Grout is porous, and water moves through it every day. The waterproofing sits under the tile, on the substrate, and runs from the shower floor up the walls past the spray zone. Three methods do this job: a mortar bed with a sheet liner, a sheet membrane, or a liquid-applied membrane.',
      },
      {
        type: 'paragraph',
        content:
          'Every method needs a flood test before tile goes on. A flood test fills the pan with water and holds it for a set time. If the level drops or the ceiling below stains, the membrane has a leak, and it is far cheaper to find that before the tile is set.',
      },
    ],
  },
  quote: {
    text: 'Grout keeps water off the surface. The membrane keeps it out of the house, and only a flood test shows whether the membrane works.',
    footer: '- Smile Tile',
  },
  body: {
    blocks: [
      {
        type: 'heading',
        level: 2,
        text: 'What shower waterproofing has to do',
      },
      {
        type: 'paragraph',
        content:
          'A shower takes water every day, and most of it runs down the walls and collects at the floor. The waterproofing has three jobs. It keeps water out of the wall cavity and the subfloor. It drains the water that does get through back to the drain. And it stays intact through years of heat, cold and small movements in the house.',
      },
      {
        type: 'paragraph',
        content:
          'The layer is only as good as its seams, corners and penetrations. Most failures are not in the middle of a flat wall. They happen at the drain, at the corner where the wall meets the curb, and at niches and valves.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Mortar bed with a liner',
      },
      {
        type: 'paragraph',
        content:
          'The traditional method builds a sloped mortar bed, often called a mud bed, on the subfloor. A sheet liner, usually PVC or a similar plastic sheet, lies over the bed and turns up the walls. The liner is sealed to the drain flange, and the bed is shaped so water runs to the drain. The tile is then set in mortar over the top.',
      },
      {
        type: 'paragraph',
        content:
          'This method has a long track record. It also takes the most time. The bed has to be built, shaped and cured before the liner goes in, and the work is heavy. It is common in older houses and in custom work where the owner wants a traditional pan.',
      },
      {
        type: 'list',
        items: [
          'Slope of at least 1/4 inch per foot toward the drain, the common minimum for a tiled floor',
          'Liner sealed to the drain flange with clamping ring and no loose edges',
          'Liner turned up the walls past the spray zone, lapped and sealed at each joint',
          'Flood test before the mortar bed is covered with tile',
        ],
      },
      {
        type: 'heading',
        level: 2,
        text: 'Sheet membranes',
      },
      {
        type: 'paragraph',
        content:
          'A sheet membrane is a pre-made waterproof sheet, often PVC, polyethylene or a fabric-backed product. It goes over a cement board or foam board substrate and is bonded with thinset. Sheet systems are faster than mortar beds because the sheet is ready to install, and the sloped pan is built into a prefabricated base or a foam form.',
      },
      {
        type: 'paragraph',
        content:
          'The membrane has to be a bonded, load-bearing product. The ANSI A118.10 standard sets the performance requirements for these membranes under thin-set tile. Look for that rating on the data sheet, and check that the installation follows the manufacturer and the Tile Council of North America (TCNA) Handbook detail.',
      },
      {
        type: 'list',
        items: [
          'Seams overlapped at least as the manufacturer specifies, with the membrane seam tape or welds applied',
          'Inside corners and wall-to-floor joints treated with the matching corner piece or sealant',
          'Drain connection made with the manufacturer’s clamping flange, not a bead of caulk',
          'Penetrations for valves, shower arms and niches cut and sealed before the tile goes on',
        ],
      },
      {
        type: 'heading',
        level: 2,
        text: 'Liquid-applied membranes',
      },
      {
        type: 'paragraph',
        content:
          'A liquid-applied membrane is painted, rolled or troweled onto the substrate. Most systems go on in two coats, with a fabric reinforcement at corners, the drain and wall-to-floor joints. The coating dries to a continuous layer with no joints, which is why it suits odd shapes like curved walls and benches.',
      },
      {
        type: 'paragraph',
        content:
          'Thickness and cure time are the two things that go wrong most often. Each product sets a minimum wet film thickness, and a thin coat leaves pinholes. Cure time depends on temperature and humidity. Check the data sheet for the cure time before a flood test. Many products need a day or more, and longer in cold or damp rooms. Tiling early traps moisture under the tile.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Flood testing to ANSI A118.10 and TCNA guidance',
      },
      {
        type: 'paragraph',
        content:
          'A flood test is the only direct check that the membrane holds water. ANSI A118.10 covers the membrane materials. The TCNA Handbook describes the installation details, including how a shower pan is tested. ASTM D5957 is the standard guide for flood testing horizontal waterproofing.',
      },
      {
        type: 'paragraph',
        content:
          'The test follows a simple order. The drain is plugged or sealed with a test cap. The pan is filled to the height set by the method, usually above the curb or threshold so the entire floor and the joints are covered. The water level is marked. The room is left alone for at least 24 hours, and the water level and the ceiling below are checked. A drop in level, a damp spot or a stain means the membrane needs repair before tile.',
      },
      {
        type: 'paragraph',
        content:
          'The exact fill height and hold time should come from the membrane data sheet and the TCNA detail being used. Some sources describe a fill height and a loss threshold in more detail than the standards publish, so the manufacturer and the detail govern the job.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Niches, benches and curbless floors',
      },
      {
        type: 'paragraph',
        content: [
          'A niche is a hole in the wall, and every hole is a place where water can get behind the tile. The membrane has to cover the back and sides of the niche and meet the wall membrane at each joint. The niche sill is a horizontal ledge, so it needs a slope toward the shower, or it will hold water and wick it into the grout. See the ', { text: 'shower niche guide', href: routes.article('shower-niche-guide') }, '.',
        ],
      },
      {
        type: 'paragraph',
        content: [
          'A bench is a horizontal surface inside the wall. Its top and its joint with the wall need the same care as the floor. A curbless, or zero-entry, floor has no curb to hold water in, so the slope has to be built into the subfloor and the drain has to sit at the lowest point. Rebuilding a curbless floor after a leak is harder than building it right the first time. See ', { text: 'shower bench ideas', href: routes.article('shower-bench-ideas') }, ' and the ', { text: 'curbless shower guide', href: routes.article('curbless-shower-guide') }, '.',
        ],
      },
      {
        type: 'heading',
        level: 2,
        text: 'Signs of failed waterproofing',
      },
      {
        type: 'paragraph',
        content:
          'Failed waterproofing rarely shows up as a flood in the bathroom. It shows up slowly, in the parts of the house that are hard to see. Watch for these signs:',
      },
      {
        type: 'list',
        items: [
          'Cracked or darkened grout at the floor-to-wall joint, or grout that crumbles',
          'Tile that sounds hollow when tapped, or tiles that have shifted',
          'A soft or spongy floor near the shower, or a sagging ceiling in the room below',
          'Stains, bubbling paint or a musty smell in the hall, the closet or the room under the shower',
          'Rust on the fasteners or the drain flange, or wood that is dark at its base',
        ],
      },
      {
        type: 'paragraph',
        content:
          'Older homes in wet climates often show these signs after decades of moisture. In those houses the wood at the base of the wall, the sill plate and the subfloor under the shower are the usual places for rot.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'The rot repair Smile Tile does',
      },
      {
        type: 'paragraph',
        content:
          'When a shower leaks, the repair starts with the wood, not the tile. We take the shower out to the framing, then check every stud, plate and subfloor board that the water touched. Wood that is soft, dark or crumbles under a screwdriver is cut out. Solid framing is sistered or replaced, and new blocking is added where the niche, bench or grab bar needs it.',
      },
      {
        type: 'list',
        items: [
          'Demolition of the old shower to the studs and subfloor',
          'Drying and testing the framing before anything new goes in',
          'Replacement of rotted framing and subfloor, with new blocking for niches and benches',
          'New waterproofing with a flood test, then cement board or the membrane substrate',
          'Tile set only after the flood test holds and the cure time has passed',
        ],
      },
      {
        type: 'paragraph',
        content:
          'Skipping the flood test to save a few days is the most common way a repaired shower fails again. A repair is only finished when the water stays in the pan.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'What drives the cost',
      },
      {
        type: 'paragraph',
        content: [
          'The membrane is a small part of the cost. The bigger drivers are how much of the shower has to come out, how much framing needs repair, and how many niches, benches and curbless transitions the design includes. A simple tile-over-membrane shower with no rot costs far less to waterproof than a shower with a bench, two niches and a repaired floor. Ask for the scope in writing, with the flood test listed as a line item. For whole-bathroom numbers, see the ', { text: 'bathroom remodel cost guide', href: routes.article('bathroom-remodel-cost-lane-county') }, '.',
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
          'Lane County has wet winters and many houses built before modern shower pans. In Eugene, a plumbing change for a shower is a trade permit handled through the city’s eBuild system, with no plan review, as described in the ',
          {
            text: 'Eugene eBuild FAQ',
            href: 'https://pdd.eugene-or.gov/EBuild/Help/FAQ',
            external: true,
          },
          '. Oregon construction rules are published by the ',
          {
            text: 'Oregon Building Codes Division',
            href: 'https://www.oregon.gov/bcd',
            external: true,
          },
          '. For a shower in your city, check the permit page before the demolition starts. Smile Tile works across Lane County. Call ' + site.phone.display + ' to talk through a shower, or ',
          { text: 'send your project details', href: routes.contact },
          '.',
        ],
      },
    ],
  },
}
