import type { ArticleContent } from '@/content/pages/blog'
import type { BlogPost } from '@/components/site/BlogIndexShared'
import { routes } from '@/lib/routes'
import { site } from '@/lib/site'

export const post: BlogPost = {
  slug: 'how-long-does-a-bathroom-remodel-take',
  title: 'How Long Does a Bathroom Remodel Take?',
  date: '2026-09-22',
  author: { name: site.guideAuthor.name },
  tags: [{ label: 'Planning' }, { label: 'Costs and permits' }],
  mediaLabel: 'Bathroom under renovation: open studs with a shower valve rough-in, a wrapped freestanding tub, tile boxes by the window',
}

export const content: Omit<ArticleContent, 'related'> = {
  primaryKeyword: 'how long does a bathroom remodel take',
  updated: '2026-12-02',
  takeaways: [
    'A typical bathroom remodel takes six to 12 weeks from design meeting to walkthrough, with three to six weeks of active construction.',
    'Tile and waterproofing take the most calendar time, because each cure period has to pass before the next step.',
    'Order long-lead items early, and never close a wall before its rough-in inspection passes.',
  ],
  faq: [
    {
      question: 'How long does a bathroom remodel take?',
      answer:
        'Most full remodels take six to 12 weeks from the first design meeting to the final walkthrough, with roughly three to six weeks of active construction, per Modernize. The total depends on scope. A custom shower, rot repair, or a relocated drain adds time and inspections.',
    },
    {
      question: 'What are the phases of a bathroom remodel?',
      answer:
        'The build runs in a fixed order: demolition, framing and rot repair, rough-in plumbing and electrical, substrate and waterproofing, a flood test of at least 24 hours, tile setting, grout and sealing, then final trim, fixtures, glass, and the final inspection. Each phase passes before the next starts.',
    },
    {
      question: 'What slows down a bathroom remodel?',
      answer:
        'Most delays come from a short list: rot found after demolition, a failed or rescheduled inspection, late owner decisions, backordered tile or glass, wet weather that stretches cure periods, and layout changes after the walls close. Settling the design, ordering early, and booking inspections ahead controls most of them.',
    },
    {
      question: 'Why is a flood test part of the schedule?',
      answer:
        'A flood test of at least 24 hours confirms the waterproofing holds before tile goes on. The pan is filled and held, and the level and the ceiling below are checked. The membrane needs its own cure period before the test, so the test sits inside the schedule, not after it.',
    },
    {
      question: 'Do cure times change how long a remodel takes?',
      answer:
        'Yes. Waterproofing and grout set by chemistry, not by the crew, and each product lists a cure time on its data sheet. Cure time runs longer in cold or damp rooms. Tile and waterproofing take the most calendar time because each cure period has to pass before the next step.',
    },
    {
      question: 'How long do materials take to arrive?',
      answer:
        'Standard fixtures and common tile often ship in days, but made-to-order tile, specialty mosaic, custom vanities, and cabinetry can each take weeks. Order them as soon as the design is approved. Shower glass is usually measured after the tile is set, so plan its delivery for the week after final tile and grout.',
    },
    {
      question: 'Can you use the bathroom during a remodel?',
      answer:
        'Plan for the room to be out of use for the whole job. Water is shut off for stretches of each day, and the toilet and sink may be unavailable for several days during rough-in and the first tile week. Dust barriers add a little time at the start and end of each day.',
    },
    {
      question: 'Does a permit affect the bathroom remodel timeline?',
      answer:
        'Yes. Most remodels that move plumbing, add wiring, or change framing need a permit. A plumbing or electrical permit usually adds a rough-in inspection before the walls close and a final inspection at the end. Permit timing depends on the city, so check the office before setting the schedule.',
    },
  ],
  header: {
    title: 'How Long Does a Bathroom Remodel Take?',
    date: '2026-09-22',
    authorName: post.author.name,
    tags: [{ label: 'Planning' }, { label: 'Costs and permits' }],
    mediaLabel: 'Bathroom under renovation: open studs with a shower valve rough-in, a wrapped freestanding tub, tile boxes by the window',
  },
  summary: {
    heading:
      'A typical bathroom remodel takes six to 12 weeks from design meeting to walkthrough, with three to six weeks of active construction.',
    largeHeading: true,
    blocks: [
      {
        type: 'paragraph',
        content: [
          'Modernize’s bathroom remodel timeline puts most full remodels at six to 12 weeks from the first design meeting to the final walkthrough, with roughly three to six weeks of that spent on active construction (',
          {
            text: 'Modernize bathroom timeline',
            href: 'https://modernize.com/bathroom-remodel/timeline',
            external: true,
          },
          ').',
        ],
      },
      {
        type: 'paragraph',
        content:
          'The total time depends on scope. A bathroom that keeps its layout and its shower pan can move quickly. A bathroom that needs new framing, a relocated drain or a custom glass shower takes longer. The schedule has three parts: planning and ordering, permits and inspections, and the build itself, which runs in a fixed order because each phase has to pass before the next one starts.',
      },
    ],
  },
  quote: {
    text: 'A bathroom schedule is set by its slowest order and its first inspection, so order early and never close a wall before it passes.',
    footer: '- Smile Tile',
  },
  body: {
    blocks: [
      {
        type: 'heading',
        level: 2,
        text: 'Planning and selections: two to four weeks',
      },
      {
        type: 'paragraph',
        content:
          'Before any work starts, the layout, fixtures and finishes need to be fixed. This includes the shower size and door style, the tile and grout, the vanity, the lighting and the fan. Decisions made late are the most common cause of a remodel running long, because a late change can mean a new order, a new template or a rebuilt piece.',
      },
      {
        type: 'paragraph',
        content:
          'Planning also covers the rough measurements. Glass is measured after tile, and cabinets and countertops are measured after the walls are finished. Plan the order of those measurements before the job starts so no trade waits on a number.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Permits and inspections',
      },
      {
        type: 'paragraph',
        content:
          'Most bathroom remodels that move plumbing, add wiring or change framing need a permit. A plumbing or electrical permit usually adds an inspection at rough-in, before the walls are closed, and a final inspection when the work is done. Rough-in is the step most often missed, and a wall closed before its inspection has to be opened again.',
      },
      {
        type: 'paragraph',
        content:
          'Permit timing depends on the city and the permit type. Lane County cities use different offices, so check before the schedule is set:',
      },
      {
        type: 'list',
        items: [
          'Eugene: plumbing is a trade permit with no plan review, applied through eBuild',
          'Springfield: the Development Center at 225 Fifth Street issues the city’s permits',
          'Creswell and Cottage Grove: Lane County’s list places them under Lane County Building Safety, while each city publishes its own building information',
          'Unincorporated Lane County: Lane County Building Safety issues the permit',
        ],
      },
      {
        type: 'paragraph',
        content:
          'Each office publishes its own fee schedule and inspection rules, and those change. Confirm the current process with the office that will issue the permit, and build the inspection dates into the schedule. The Oregon Building Codes Division publishes the state rules that the local offices apply.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Phase by phase, from demolition to grout cure',
      },
      {
        type: 'paragraph',
        content:
          'The build itself follows a fixed order. The durations below are planning ranges for a single bathroom with no major framing change. They are not a quote, and each one moves when the phase before it moves.',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'Demolition: old tile, tub or shower, vanity and fixtures come out, and the framing is exposed',
          'Framing and rot repair: damaged studs, plates and subfloor are replaced, and blocking is added for niches and grab bars',
          'Rough-in plumbing and electrical: new drain and supply lines, a new circuit or fan, then the rough-in inspection',
          'Substrate and waterproofing: cement board or foam board, then the membrane, with a cure period before the flood test',
          'Flood test, 24 hours minimum: the pan is filled and held, and the level and ceiling below are checked before tile goes on',
          'Tile setting: floor and walls are set in thinset or mortar, with a cure period before grout',
          'Grout and sealing: grout is applied, cleaned and kept under the grout maker’s cure rules before the room is used heavily',
          'Final trim, fixtures and glass: vanity, toilet, shower door, lighting and fan are set, followed by the final inspection',
        ],
      },
      {
        type: 'paragraph',
        content:
          'Simple layouts with no framing change run on the short end of these phases. A custom shower, rot repair or a relocated drain adds time to several of them, and it adds inspections. Tile and waterproofing take the most calendar time because each cure period has to pass before the next step.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Cure times are not optional',
      },
      {
        type: 'paragraph',
        content: [
          'Waterproofing and grout set by chemistry, not by the crew. Each membrane and grout has a cure time on its data sheet, and that time is longer in cold or damp rooms. Cementitious grout has to stay damp while it cures and needs time before it takes water. Epoxy grout has its own rules. Follow the data sheet for each product, and do not seal grout or run water over it early. For how membranes and flood tests work, read ', { text: 'shower waterproofing explained', href: routes.article('shower-waterproofing-explained') }, '.',
        ],
      },
      {
        type: 'heading',
        level: 2,
        text: 'Material lead times',
      },
      {
        type: 'paragraph',
        content:
          'Standard fixtures and common tile often ship in days. Custom and special-order items do not. Made-to-order tile, imported ceramic, specialty mosaic, custom vanities and cabinetry can each take weeks, and some cabinetry lead times run longer than that. Order these items as soon as the design is approved. A tile that is not on site when the setter is ready costs a crew day, and that day repeats every week the order is late.',
      },
      {
        type: 'paragraph',
        content:
          'Custom glass needs its own sequence. Most shower glass is measured after the tile is set, so the glass order cannot be placed until the tile is in. Plan the glass delivery for the week after the final tile and grout, and confirm the date with the glass shop.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'What slows a bathroom remodel',
      },
      {
        type: 'list',
        items: [
          'Rot or water damage found after demolition, which adds framing repair and another inspection',
          'A permit correction or a rough-in inspection that fails and has to be rescheduled',
          'Late owner decisions on tile, fixtures or glass, which force a reorder',
          'Backordered tile, vanity or glass with no approved substitute',
          'Weather that keeps a cure period from finishing, especially in wet winters',
          'Changes to the layout after the walls are closed',
        ],
      },
      {
        type: 'paragraph',
        content:
          'Most of these can be controlled by the plan. Settle the design, order the long-lead items, book the inspections and open the walls only after the framing is checked. A remodel that starts this way runs close to its schedule.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Living with a bathroom under construction',
      },
      {
        type: 'paragraph',
        content:
          'A bathroom is often the only one in the house, so the schedule has to work for the household as well as the crew. Plan for the room to be out of use for the whole job. Water is shut off for stretches of each day, and the toilet and sink may be unavailable for several days during rough-in and the first tile week.',
      },
      {
        type: 'paragraph',
        content:
          'Dust control and protection of the rest of the house add a little time at the start and end of each day. Ask the crew to set up a dust barrier at the door and to keep the hallway clear. Pick up the vanity, lighting and fan well before the final week, so the last phase is not waiting on a box that arrived late.',
      },
      {
        type: 'paragraph',
        content:
          'Inspections are the fixed points in the schedule, and they are the easiest to plan around. Book the rough-in inspection as soon as the trades finish, and keep the wall open until it passes. If the crew is waiting on an inspector, the cure periods in the next phase still run, so the calendar keeps moving even when the crew does not. A schedule that shows the inspection dates beside the cure times makes those gaps visible before they cost a week.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Reading a bathroom schedule',
      },
      {
        type: 'paragraph',
        content: [
          'Ask for the schedule as phases with dates, not as a single finish date. Each phase should list its inspection, its order and the cure time it needs. A schedule that shows the permit, the long-lead orders and the rough-in inspection is one that can be checked week to week. For the permit steps in your city, see our guide to ',
          {
            text: 'bathroom remodel permits in Oregon',
            href: routes.article('bathroom-remodel-permit-oregon'),
          },
          '. For what the scope costs, see the ', { text: 'bathroom remodel cost guide', href: routes.article('bathroom-remodel-cost-lane-county') }, '.',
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
          'Lane County permit offices differ, and the Eugene plumbing process is described in the ',
          {
            text: 'Eugene eBuild FAQ',
            href: 'https://pdd.eugene-or.gov/EBuild/Help/FAQ',
            external: true,
          },
          '. Smile Tile works across Lane County and can lay out a schedule for your city through its ', { text: 'bathroom remodeling service', href: routes.service('bathroom-remodeling') }, '. Call ' + site.phone.display + ' or ',
          { text: 'send your project details', href: routes.contact },
          '.',
        ],
      },
    ],
  },
}
