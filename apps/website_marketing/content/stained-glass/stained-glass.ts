/**
 * Copy and image slots for the stained glass and tile art section: /stained-glass (hub),
 * /stained-glass/process and the design study at /stained-glass/{slug}.
 *
 * HONESTY RULE: every design study is a generated design study. The pages label them "Design
 * study" in visible text and never present them as an installed Smile Tile job or a client home.
 * Installed work lives on /projects.
 */

import type { SiteImage } from '@/components/site/AssetPlaceholder'
import type { RichBlock } from '@/components/site/TextFormatted'

/** Design-study label, shown in visible text on every design page and card. */
export const DESIGN_STUDY_LABEL = 'Design study'

const processImg = (name: string, alt: string): SiteImage => ({
  src: `/images/stained-glass/process/${name}-1200.webp`,
  alt,
})
// Heroes fill the screen, so they use the full-size file.
const designHero = (slug: string, alt: string): SiteImage => ({
  src: `/images/stained-glass/designs/${slug}-hero.webp`,
  alt,
})
const designDetail = (slug: string, n: 1 | 2, alt: string): SiteImage => ({
  src: `/images/stained-glass/designs/${slug}-detail-${n}-1200.webp`,
  alt,
})
const siteImg = (name: string, alt: string): SiteImage => ({
  src: `/images/site/${name}-1200.webp`,
  alt,
})

/* ---------------------------------------------------------------- hub: /stained-glass */

export const stainedGlassHubMeta = {
  title: 'Stained glass and tile art',
  description:
    'Light-up stained-glass panels, stained-glass shower windows and custom tile art, built into showers and walls by hand in Lane County.',
} as const

export const stainedGlassHub = {
  headline: 'Stained glass and tile art, set by hand',
  /** A finished Smile Tile job (the client's own photos): the niche on wide screens, the panel up close on phones. */
  heroImage: {
    src: '/images/guides/dove-niche-wide.webp',
    phoneSrc: '/images/guides/dove-panel-tall.webp',
    alt: 'Lit stained-glass dove carrying an olive branch, set in a tiled shower niche',
  },
  intro:
    'Smile Tile builds stained glass and tile art into showers, niches and kitchen walls. Each piece is drawn for one wall and set by hand.\n\nEvery installation is built to Oregon code: the wall behind the art is waterproofed and flood tested like the rest of the shower, glass near a shower is set behind or laminated to safety glass, and any lighting is wired by a licensed electrician.',
  /** Design-study note: the study shows what is possible; installed work is on /projects. */
  studiesNote:
    'This is a design study, made to show what is possible in stained glass and tile. It is not an installed job. Installed work is on the projects page.',
  whatWeMake: {
    heading: 'What we make',
    items: [
      {
        title: 'Light-up stained-glass panels',
        image: {
          src: '/images/projects/work-16-hebrew-lit-panel-1200.webp',
          alt: 'Lit stained-glass panel with blue Hebrew letters set in a tiled shower niche',
        },
        description:
          'Leaded or fused glass panels lit from behind by a recessed LED channel and a diffuser. The panel is planned before the wall closes. A licensed electrician makes any connection to household wiring.',
      },
      {
        title: 'Stained-glass shower windows',
        image: designDetail('leaded-light-panel', 2, 'Design study: a stained-glass shower window beside a shower bench'),
        description:
          'A leaded panel set into a framed opening in the shower wall, backed or laminated with safety glass so it meets code beside the water.',
      },
      {
        title: 'Niche art',
        image: processImg('step-8-light', 'Design study: a lit stained-glass panel in a dark shower niche'),
        description:
          'A niche framed and waterproofed to hold a stained-glass or tile panel, so it reads as part of the wall.',
      },
      {
        title: 'Tile art feature walls',
        image: siteImg('services/detail-03', 'Zellige tile in sage glaze with uneven handmade edges and pale grout'),
        description:
          'Handmade and patterned tile laid out as one picture across a shower wall, a bath surround or a fireplace.',
      },
      {
        title: 'Backsplash art',
        image: siteImg('services/detail-05', 'Back-lit stained glass fern panel in amber and green'),
        description:
          'A stained-glass or tile art panel over a range or sink, planned around the outlets and hood and grouted to match the countertop.',
      },
      {
        title: 'Glow-in-the-dark grout',
        image: siteImg('services/detail-06', 'Back-lit stained glass river panel with blue and grey ribbons of glass'),
        description:
          'Grout that stores light from a lamp or daylight and releases it slowly in the dark. It is an accent in the design, not a night light.',
      },
    ],
  },
  studiesHeading: 'Design study',
  howItIsMade: {
    heading: 'How a stained-glass panel is made',
    steps: [
      'The design: a drawing and colour study, held against glass samples in the room’s light.',
      'Cutting and leading: glass cut to the pattern and joined with lead came.',
      'The wall behind it: a waterproofed backer with a recessed LED channel.',
      'Setting the panel: the panel fixed in its frame and the tile finished around it.',
      'Light: the panel checked lit and unlit before the walkthrough.',
    ],
    cta: { label: 'Read the full process', href: '/stained-glass/process' },
  },
  projectsHeading: 'Installed work',
  projectsText: 'Photos of finished Smile Tile showers, kitchens and bathrooms are on the projects page.',
  projectsCta: { label: 'See all projects', href: '/projects' },
  faqHeading: 'Questions about stained glass and tile art',
  faqs: [
    {
      q: 'Is the design study on this page an installed job?',
      a: 'No. The design study is generated to show what stained glass can do in a bathroom. It is not a Smile Tile job or a client home. The lit dove at the top of this page is a finished Smile Tile job, and more installed work is on the projects page.',
    },
    {
      q: 'Can you design stained glass or tile art for my shower?',
      a: 'Yes. Each piece is drawn for one wall, measured on site, and shared for approval before any glass or tile is cut. You choose the subject and colours, and we say which designs work in glass and which work better in tile.',
    },
    {
      q: 'Is stained glass safe in a shower?',
      a: 'Yes, when it is built for it. Glass next to a shower or tub must be safety glazing under the residential code, so a stained-glass panel is set behind tempered glass or laminated to it. The frame is sealed into the waterproofing like any other opening.',
    },
    {
      q: 'Does a lit glass panel need an electrician?',
      a: 'Lit panels run on low-voltage LED. Any connection to household wiring is made by a licensed electrician, with a permit where the work needs one. Power is planned during framing, so it is in place before the wall closes.',
    },
  ],
} as const

/* ---------------------------------------------------------------- process: /stained-glass/process */

export const stainedGlassProcessMeta = {
  title: 'How a Smile Tile stained-glass panel is made',
  description:
    'The five steps of a light-up stained-glass panel: the design, cutting and leading, the wall behind it, setting the panel and the light.',
} as const

export type StainedGlassProcessStep = { title: string; text: string; image: SiteImage }

export const stainedGlassProcess: {
  headline: string
  heroImage: SiteImage
  intro: string
  steps: readonly StainedGlassProcessStep[]
  careHeading: string
  careBlocks: RichBlock[]
  faqHeading: string
  faqs: readonly { q: string; a: string }[]
  prefooterHeading: string
} = {
  headline: 'How a Smile Tile stained-glass panel is made',
  heroImage: {
    src: '/images/stained-glass/process/step-8-light.webp',
    alt: 'Design study: a lit stained-glass panel in a dark shower niche',
  },
  intro:
    'A stained-glass panel is drawn, cut and planned into the wall before anything is set. Each step is checked before the next one starts. The steps below are the same for a shower window, a niche or a backsplash. The images on this page illustrate each step; they are not photos of a Smile Tile job.',
  steps: [
    {
      title: 'The design',
      text: 'A drawing and a colour study are made to the size of the opening. Glass samples are held against the drawing in the room’s light, at the hour the room is used.',
      image: siteImg('services/detail-06', 'A back-lit stained glass river panel with blue and grey ribbons of glass'),
    },
    {
      title: 'Cutting and leading',
      text: 'Glass is cut to the pattern and joined with lead came. The joints are soldered on both sides and the panel is cemented so it stays rigid in its frame.',
      image: designDetail('leaded-light-panel', 1, 'Design study: a leaded panel in amber and blue, lit from behind'),
    },
    {
      title: 'The wall behind it',
      text: 'The backer is cement board with a waterproof membrane, seamed and sealed at every corner. For a lit panel, a recessed LED channel and a diffuser are set into the wall first.',
      image: processImg('step-5-backer', 'Process illustration: waterproofed backer with a recessed LED channel and diffuser'),
    },
    {
      title: 'Setting the panel',
      text: 'The panel is fixed in a frame behind or laminated to safety glass, and the frame is sealed into the waterproofing. The tile is finished tight to the frame and grouted.',
      image: designDetail('leaded-light-panel', 2, 'Design study: a stained-glass shower window beside a shower bench'),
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
        'Clean the glass with a pH-neutral cleaner and a soft cloth. Avoid acid cleaners on grout.',
        'Epoxy grout does not need sealing. Cement grout around a panel should be sealed and resealed on the schedule given at the walkthrough.',
        'Glow grout charges in light and fades overnight. Leave it in daylight or lamplight to charge.',
        'The LED channel and driver are low voltage. Keep the access panel and driver clear of water.',
      ],
    },
  ],
  faqHeading: 'Questions about the process',
  faqs: [
    {
      q: 'How is a stained-glass panel put together?',
      a: 'Glass is cut to a full-size pattern, then each piece is wrapped in lead came or copper foil and soldered at the joints. The panel is cemented and cleaned so it stays rigid and sealed before it goes into its frame.',
    },
    {
      q: 'Why is the wall waterproofed before the panel goes in?',
      a: 'Water passes through grout and thinset over time. A waterproof membrane on the cement board keeps moisture out of the wall behind the glass. The panel’s frame is sealed into the membrane, so water that gets past the grout is stopped before it reaches the wall.',
    },
    {
      q: 'Can a light-up panel be added to an existing wall?',
      a: 'Sometimes. It depends on the wall, the framing and whether a new circuit is needed. The wall is opened and inspected first, and any permit is confirmed at the design stage. A licensed electrician makes any connection to household wiring.',
    },
  ],
  prefooterHeading: 'Send a sketch or a photo of the wall.',
}

/* ---------------------------------------------------------------- design studies: /stained-glass/{slug} */

export type StainedGlassDesignStudy = {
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
  /** Where the design works. */
  whereItWorks: readonly string[]
  hero: SiteImage
  details: readonly [SiteImage, SiteImage]
}

export const stainedGlassDesignStudies: readonly StainedGlassDesignStudy[] = [
  {
    slug: 'leaded-light-panel',
    title: 'Leaded light: a backlit stained-glass shower window',
    metaTitle: 'Leaded light shower window, design study',
    metaDescription:
      'A design study for a backlit leaded stained-glass panel set in a tiled shower wall, lit by low-voltage LED. Shows a light-up panel in a bathroom.',
    shortName: 'Leaded light',
    idea: 'Leaded panels of amber, blue and clear glass sit in a frame set into the shower wall. A low-voltage LED strip behind the panel lights the glass, so the lead lines read dark against the warm colour.',
    materials: [
      { label: 'Glass type', value: 'Amber, blue and clear leaded stained glass, backed with tempered safety glass' },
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

export function getStainedGlassDesignStudy(slug: string): StainedGlassDesignStudy | undefined {
  return stainedGlassDesignStudies.find((study) => study.slug === slug)
}
