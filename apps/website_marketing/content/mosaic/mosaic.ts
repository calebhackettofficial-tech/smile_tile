/**
 * Copy and image slots for the mosaic and light-up glass section: /mosaic (hub), /mosaic/process
 * and the six design studies at /mosaic/{slug}.
 *
 * HONESTY RULE: every design study is a generated design study. The pages label them "Design
 * study" in visible text and never present them as an installed Smile Tile job or a client home.
 * Installed work is shown only as real photos on the hub and lives on /projects.
 */

import type { SiteImage } from '@/components/site/AssetPlaceholder'
import type { RichBlock } from '@/components/site/TextFormatted'

/** Design-study label, shown in visible text on every design page and card. */
export const DESIGN_STUDY_LABEL = 'Design study'

/** Caption for the real old-site mosaic photos. Neutral: no claim about light or the client. */
const INSTALLED_CAPTION = 'Mosaic and stone tile in a shower, from the project photos'

const processImg = (name: string, alt: string): SiteImage => ({
  src: `/images/mosaic/process/${name}-1200.webp`,
  alt,
})
const designHero = (slug: string, alt: string): SiteImage => ({
  src: `/images/mosaic/designs/${slug}-hero-1200.webp`,
  alt,
})
const designDetail = (slug: string, n: 1 | 2, alt: string): SiteImage => ({
  src: `/images/mosaic/designs/${slug}-detail-${n}-1200.webp`,
  alt,
})
const realPhoto = (file: string, alt: string): SiteImage => ({
  src: `/images/projects/${file}-1200.webp`,
  alt,
})

/* ---------------------------------------------------------------- hub: /mosaic */

export const mosaicHubMeta = {
  title: 'Custom Glass Mosaic and Light-Up Art',
  description:
    'Custom glass mosaic walls, floors and light-up stained-glass panels, set by hand in Lane County. See the making process and design studies.',
} as const

export const mosaicHub = {
  headline: 'Mosaic and glass, set by hand',
  heroImage: designHero(
    'pacific-tide-shower-wall',
    'Design study: a glass wave mosaic across a shower wall'
  ),
  intro:
    'Smile Tile makes custom mosaic and glass art for showers, niches, floors and kitchen walls. Each piece is drawn for one wall and set one piece at a time.\n\nEvery installation is built to Oregon code: the wall behind the art is waterproofed and flood tested like the rest of the shower, and any lighting is wired by a licensed electrician.',
  /** Design-study hub note: the studies show what is possible; installed work is on /projects. */
  studiesNote:
    'These are design studies, made to show what is possible in glass and stone. They are not installed jobs. Installed work is on the projects page.',
  whatWeMake: {
    heading: 'What we make',
    items: [
      {
        title: 'Glass mosaic walls and floors',
        description:
          'Small glass tesserae set on mesh sheets. Walls and shower floors are laid to the room’s dimensions, with the pattern carried to the drain.',
      },
      {
        title: 'Niche art',
        description:
          'A niche framed and waterproofed to hold a glass or stone panel, so it reads as part of the wall.',
      },
      {
        title: 'Light-up stained-glass panels',
        description:
          'Leaded or fused glass panels lit from behind by a recessed LED channel and a diffuser. The panel is planned before the wall closes. A licensed electrician makes any connection to household wiring.',
      },
      {
        title: 'Glow-in-the-dark grout',
        description:
          'Grout that stores light from a lamp or daylight and releases it slowly in the dark. It is an accent in the design, not a night light.',
      },
      {
        title: 'Backsplash art',
        description:
          'Glass mosaic fans, borders and panels over a range or sink, grouted in the same colours as the countertop.',
      },
    ],
  },
  studiesHeading: 'Design studies',
  howItIsMade: {
    heading: 'How a mosaic is made',
    steps: [
      'The idea: a sketch and colour study, held against glass samples.',
      'Choosing the glass: glass and smalti sorted by colour on the bench.',
      'Cutting: glass cut with wheeled nippers into tesserae.',
      'Laying out on mesh: the pattern set face-up over the drawing.',
      'Setting: the pieces bedded in white thinset on a waterproofed backer.',
    ],
    cta: { label: 'Read the full process', href: '/mosaic/process' },
  },
  installedHeading: 'Installed work',
  installedText:
    'These are photos of mosaic and stone tile in showers. More photos are on the projects page.',
  installedPhotos: [
    realPhoto('work-02-mosaic-band-pebble-floor', INSTALLED_CAPTION),
    realPhoto('work-04-stone-mosaic-niche', INSTALLED_CAPTION),
    realPhoto('work-08-hex-niche-grab-bar', INSTALLED_CAPTION),
  ],
  installedCta: { label: 'See all projects', href: '/projects' },
  faqHeading: 'Questions about mosaic work',
  faqs: [
    {
      q: 'Are the designs on this site installed jobs?',
      a: 'No. The six design pages are design studies, generated to show what glass and stone can do in a bathroom. They are not Smile Tile jobs or client homes. Installed work is shown on the projects page.',
    },
    {
      q: 'Can you design a mosaic for my shower?',
      a: 'Yes. Each piece is drawn for one wall or floor, measured on site, and shared for approval before any glass is cut. You choose the subject and colours, and we say which designs work in mosaic and which work better as a panel.',
    },
    {
      q: 'Does a lit glass panel need an electrician?',
      a: 'Lit panels run on low-voltage LED. Any connection to household wiring is made by a licensed electrician, with a permit where the work needs one. Power is planned during framing, so it is in place before the wall closes.',
    },
    {
      q: 'Does glass mosaic work on a shower floor?',
      a: 'It can, when the pieces are small enough to follow the slope to the drain and the joints are sealed. The slope is built first. The finish is checked for traction before the floor is approved.',
    },
  ],
} as const

/* ---------------------------------------------------------------- process: /mosaic/process */

export const mosaicProcessMeta = {
  title: 'How a Smile Tile Mosaic Is Made',
  description:
    'The eight steps of a custom glass mosaic: the idea, glass selection, cutting, layout on mesh, the backer, setting, grout and light.',
} as const

export type MosaicProcessStep = { title: string; text: string; image: SiteImage }

export const mosaicProcess: {
  headline: string
  heroImage: SiteImage
  intro: string
  steps: readonly MosaicProcessStep[]
  careHeading: string
  careBlocks: RichBlock[]
  faqHeading: string
  faqs: readonly { q: string; a: string }[]
  prefooterHeading: string
} = {
  headline: 'How a Smile Tile mosaic is made',
  heroImage: processImg('step-8-light', 'Design study: a lit stained-glass panel in a dark shower niche'),
  intro:
    'A mosaic is drawn, cut and laid out before any glass is set. Each step is checked before the next one starts. The steps below are the same for a shower wall, a niche or a floor. The images on this page illustrate each step; they are not photos of a Smile Tile job.',
  steps: [
    {
      title: 'The idea',
      text: 'A sketch and a colour study are made on paper. Glass samples are held against the drawing in the room’s light.',
      image: processImg('step-1-idea', 'Process illustration: a mosaic sketch with a colour study beside glass samples'),
    },
    {
      title: 'Choosing the glass',
      text: 'Glass and smalti are sorted by colour on a bench. The sorted trays show how each colour reads before any cutting starts.',
      image: processImg('step-2-glass', 'Process illustration: glass smalti sorted by colour into trays'),
    },
    {
      title: 'Cutting',
      text: 'Glass is cut with wheeled nippers into tesserae of one size, so the joints stay even across the wall.',
      image: processImg('step-3-cutting', 'Process illustration: wheeled nippers beside cut glass tesserae'),
    },
    {
      title: 'Laying out on mesh',
      text: 'The pattern is assembled face-up on paper-backed mesh over the full-size drawing. The layout is checked square before it moves.',
      image: processImg('step-4-mesh', 'Process illustration: mosaic pieces laid face-up on mesh over a drawing'),
    },
    {
      title: 'The wall behind it',
      text: 'The backer is cement board with a waterproof membrane, seamed and sealed at every corner. For a lit panel, a recessed LED channel and a diffuser are set into the wall first.',
      image: processImg('step-5-backer', 'Process illustration: waterproofed backer with a recessed LED channel and diffuser'),
    },
    {
      title: 'Setting',
      text: 'White thinset is combed onto the backer. Mesh sheets are pressed into it, and each sheet is checked for level and gap before the thinset cures.',
      image: processImg('step-6-setting', 'Process illustration: thinset combed on a backer with glass mosaic sheets set'),
    },
    {
      title: 'Grout',
      text: 'Epoxy grout is used for a sealed, stain-resistant joint. Glow grout goes only in the joints the design calls for. Every surface is cleaned before the grout sets.',
      image: processImg('step-7-grout', 'Process illustration: a grouted glass mosaic wall with the surface wiped clean'),
    },
    {
      title: 'Light',
      text: 'A lit panel is checked in the dark. A licensed electrician makes any connection to household wiring, and the LED driver is tested. The panel is shown lit and unlit at the walkthrough.',
      image: processImg('step-8-light', 'Design study: a lit stained-glass panel in a dark shower niche'),
    },
  ],
  careHeading: 'Care notes',
  careBlocks: [
    {
      type: 'list',
      items: [
        'Clean glass mosaic with a pH-neutral cleaner and a soft cloth. Avoid acid cleaners on grout.',
        'Epoxy grout does not need sealing. Cement grout in a mosaic should be sealed and resealed on the schedule given at the walkthrough.',
        'Glow grout charges in light and fades overnight. Leave it in daylight or lamplight to charge.',
        'The LED channel and driver are low voltage. Keep the access panel and driver clear of water.',
      ],
    },
  ],
  faqHeading: 'Questions about the process',
  faqs: [
    {
      q: 'How do you cut glass for a mosaic?',
      a: 'Glass is scored and broken or cut with wheeled nippers into small tesserae. Pieces are cut to one size within a design so the joints stay even. Cut pieces are sorted by size and colour before layout starts, so each sheet is built from the same stock.',
    },
    {
      q: 'Why is the backer waterproofed before the mosaic goes on?',
      a: 'Water passes through grout and thinset over time. A waterproof membrane on the cement board keeps moisture out of the wall behind the glass. Seams and corners are sealed, so water that gets past the grout is stopped by the membrane rather than reaching the wall.',
    },
    {
      q: 'Can a light-up panel be added to an existing wall?',
      a: 'Sometimes. It depends on the wall, the framing and whether a new circuit is needed. The wall is opened and inspected first, and any permit is confirmed at the design stage. A licensed electrician makes any connection to household wiring.',
    },
  ],
  prefooterHeading: 'Send a sketch or a photo of the wall.',
}

/* ---------------------------------------------------------------- design studies: /mosaic/{slug} */

export type MosaicDesignStudy = {
  slug: string
  /** Visible h1. */
  title: string
  /** Title tag before the " | Smile Tile" suffix; 52 characters or fewer. */
  metaTitle: string
  metaDescription: string
  /** Short name used on the hub card and the breadcrumb tail. */
  shortName: string
  idea: string
  /** Spec list: glass type, grout, size, setting. Design-study specs, not a quote. */
  materials: readonly { label: string; value: string }[]
  /** Where the design works, from the list of wall and floor uses. */
  whereItWorks: readonly string[]
  hero: SiteImage
  details: readonly [SiteImage, SiteImage]
}

export const mosaicDesignStudies: readonly MosaicDesignStudy[] = [
  {
    slug: 'pacific-tide-shower-wall',
    title: 'Pacific tide: a glass wave across a shower wall',
    metaTitle: 'Pacific tide mosaic shower wall, design study',
    metaDescription:
      'A design study for a glass mosaic shower wall in blue, teal and white, with a wave that rises across the upper wall. Made to show the possible.',
    shortName: 'Pacific tide',
    idea: 'A wave of teal and white glass rises from the shower floor and breaks across the upper wall. The curve follows the wall so the pattern does not stop at the corners. The blue reads as clear water when the wall is wet.',
    materials: [
      { label: 'Glass type', value: 'Transparent and opaque blue, teal and white glass tesserae' },
      { label: 'Grout', value: 'Epoxy grout in a pale grey' },
      { label: 'Size', value: '3/4 in. (19 mm) tesserae on 12 in. (305 mm) mesh sheets' },
      { label: 'Setting', value: 'White thinset on a waterproofed cement backer' },
    ],
    whereItWorks: ['Shower wall, full height', 'Shower floor sloping to a linear drain'],
    hero: designHero('pacific-tide-shower-wall', 'Design study: a glass wave mosaic across a shower wall'),
    details: [
      designDetail('pacific-tide-shower-wall', 1, 'Design study: teal and white glass mosaic along a curved edge'),
      designDetail('pacific-tide-shower-wall', 2, 'Design study: a mosaic shower floor sloping to a drain'),
    ],
  },
  {
    slug: 'forest-canopy-niche',
    title: 'Forest canopy: a lit glass niche',
    metaTitle: 'Forest canopy lit glass niche, design study',
    metaDescription:
      'A design study for a shower niche lined with green and amber glass mosaic in a leaf pattern, lit from behind. Shows what a lit niche can look like.',
    shortName: 'Forest canopy',
    idea: 'Green and amber glass forms a canopy of leaves over the back of a recessed niche. An LED channel behind a frosted diffuser lights the glass from inside the wall, so the pattern shows at night as well as by day.',
    materials: [
      { label: 'Glass type', value: 'Green and amber glass tesserae, with a frosted diffuser behind the niche back' },
      { label: 'Grout', value: 'Sanded grout in a warm grey' },
      { label: 'Size', value: '1/2 in. (13 mm) tesserae on 12 in. (305 mm) mesh sheets' },
      { label: 'Setting', value: 'White thinset; recessed LED channel and low-voltage driver. A licensed electrician makes any connection to household wiring' },
    ],
    whereItWorks: ['Shower niche, back wall', 'Wall beside a shower bench'],
    hero: designHero('forest-canopy-niche', 'Design study: a lit glass mosaic niche in a bathroom'),
    details: [
      designDetail('forest-canopy-niche', 1, 'Design study: green and amber mosaic at a niche edge with a light channel'),
      designDetail('forest-canopy-niche', 2, 'Design study: a lit shower niche with leaf-pattern glass and a matching shelf edge'),
    ],
  },
  {
    slug: 'night-garden-floor',
    title: 'Night garden: a pebble floor with glow grout',
    metaTitle: 'Night garden pebble floor, design study',
    metaDescription:
      'A design study for a pebble and glass mosaic shower floor with glow-in-the-dark grout in the joints. Shows how an accent grout can work on a floor.',
    shortName: 'Night garden',
    idea: 'Stone and dark glass pieces make a garden of paths and beds across a curbless shower floor. The joints between the stones use glow grout, so the paths show faintly after a day of light. The grout is an accent, not a night light.',
    materials: [
      { label: 'Glass type', value: 'Dark glass tesserae with small tumbled stone pebbles' },
      { label: 'Grout', value: 'Glow-in-the-dark grout in the design joints; epoxy grout elsewhere' },
      { label: 'Size', value: 'Pebbles 1 in. (25 mm) and smaller, glass 3/4 in. (19 mm)' },
      { label: 'Setting', value: 'White thinset on a sloped mortar pre-slope to a linear drain' },
    ],
    whereItWorks: ['Shower floor, curbless entry', 'Bathroom floor beside a tub'],
    hero: designHero('night-garden-floor', 'Design study: a pebble floor with glow grout in the joints'),
    details: [
      designDetail('night-garden-floor', 1, 'Design study: pebble mosaic with pale glow grout joints'),
      designDetail('night-garden-floor', 2, 'Design study: a curbless shower entry on a pebble mosaic floor'),
    ],
  },
  {
    slug: 'river-stone-medallion',
    title: 'River stone: a floor medallion in tumbled stone and glass',
    metaTitle: 'River stone floor medallion, design study',
    metaDescription:
      'A design study for a round floor medallion in tumbled river stone and grey glass, set in porcelain. Shows a medallion as a bathroom floor centrepiece.',
    shortName: 'River stone',
    idea: 'A round medallion sits in a plain porcelain floor. Tumbled river stone forms the outer ring and grey glass fills the centre. The medallion is set flush with the tile so it does not catch the foot.',
    materials: [
      { label: 'Glass type', value: 'Blue-grey glass tesserae and tumbled river stone' },
      { label: 'Grout', value: 'Epoxy grout in a dark grey' },
      { label: 'Size', value: 'Medallion 36 in. (914 mm) across; stone 1 in. (25 mm) and smaller' },
      { label: 'Setting', value: 'White thinset on a flat, level subfloor; medallion set flush with the porcelain' },
    ],
    whereItWorks: ['Bathroom floor, centred', 'Entry floor to a shower'],
    hero: designHero('river-stone-medallion', 'Design study: a bathroom floor medallion in tumbled stone and glass beside a freestanding tub'),
    details: [
      designDetail('river-stone-medallion', 1, 'Design study: the edge of a river stone and grey glass medallion'),
      designDetail('river-stone-medallion', 2, 'Design study: a round stone and glass medallion in a bathroom floor, a shower drain at the edge'),
    ],
  },
  {
    slug: 'sunrise-backsplash',
    title: 'Sunrise: a fan of glass over a kitchen range',
    metaTitle: 'Sunrise glass backsplash, design study',
    metaDescription:
      'A design study for a kitchen backsplash of orange, yellow and cream glass mosaic over the range. Shows glass art in a kitchen.',
    shortName: 'Sunrise',
    idea: 'A fan of warm glass rises from the cooktop and fades to cream at the edges. The colours grade across the wall, so the fan reads as light coming up over the range.',
    materials: [
      { label: 'Glass type', value: 'Orange, yellow and cream glass tesserae in a graded set' },
      { label: 'Grout', value: 'Sanded grout in a warm white' },
      { label: 'Size', value: '1/2 in. (13 mm) tesserae on 12 in. (305 mm) mesh sheets' },
      { label: 'Setting', value: 'White thinset on a cement backer behind the range' },
    ],
    whereItWorks: ['Kitchen backsplash behind a range', 'Wall beside a sink'],
    hero: designHero('sunrise-backsplash', 'Design study: a fan of radiating orange to cream glass mosaic rays over a kitchen range'),
    details: [
      designDetail('sunrise-backsplash', 1, 'Design study: a glass mosaic with graded orange to cream tesserae'),
      designDetail('sunrise-backsplash', 2, 'Design study: a grey-blue glass fan on a kitchen backsplash beside a window'),
    ],
  },
  {
    slug: 'leaded-light-panel',
    title: 'Leaded light: a backlit stained-glass shower window',
    metaTitle: 'Leaded light shower window, design study',
    metaDescription:
      'A design study for a backlit leaded stained-glass panel set in a tiled shower wall, lit by low-voltage LED. Shows a light-up panel in a bathroom.',
    shortName: 'Leaded light',
    idea: 'Leaded panels of amber, blue and clear glass sit in a frame set into the shower wall. A low-voltage LED strip behind the panel lights the glass, so the lead lines read dark against the warm colour.',
    materials: [
      { label: 'Glass type', value: 'Amber, blue and clear leaded stained glass in a frame' },
      { label: 'Grout', value: 'Sanded grout in a warm grey around the frame' },
      { label: 'Size', value: 'Panel 24 in. by 36 in. (610 mm by 914 mm)' },
      { label: 'Setting', value: 'Recessed in a framed opening; low-voltage LED. A licensed electrician makes any connection to household wiring' },
    ],
    whereItWorks: ['Shower wall, above the bench', 'Wall beside a window in a bathroom'],
    hero: designHero('leaded-light-panel', 'Design study: a backlit stained-glass shower window'),
    details: [
      designDetail('leaded-light-panel', 1, 'Design study: a leaded panel in amber and blue, lit from behind'),
      designDetail('leaded-light-panel', 2, 'Design study: a stained-glass shower window beside a shower bench'),
    ],
  },
] as const

export function getMosaicDesignStudy(slug: string): MosaicDesignStudy | undefined {
  return mosaicDesignStudies.find((study) => study.slug === slug)
}
