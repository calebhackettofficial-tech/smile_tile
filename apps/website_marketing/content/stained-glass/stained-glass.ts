/**
 * Copy and image slots for the stained glass and tile art section: /stained-glass (hub) and
 * /stained-glass/process.
 *
 * REAL PHOTOS ONLY (Caleb, 2026-12-29): every picture here is Smile Tile's own work. No generated
 * images and no design studies.
 */

import type { SiteImage } from '@/components/site/AssetPlaceholder'
import type { HeroVideo } from '@/components/site/Hero'
import type { RichBlock } from '@/components/site/TextFormatted'

/** A real job photo at card size, from public/images/projects or public/images/guides. */
const photo = (path: string, alt: string): SiteImage => ({ src: `/images/${path}-1200.webp`, alt })

/** The client's own stained glass and tile art, shared by the pages that show it. */
export const artPhotos = {
  doveNiche: photo('guides/dove-niche-square', 'Lit stained-glass dove carrying an olive branch, set in a tiled shower niche'),
  doveClose: photo('guides/dove-glass-square', 'Close view of a stained-glass dove and olive branch, lit from behind'),
  peacock: photo('projects/stained-glass-peacock-square', 'Backlit stained-glass peacock in blue, teal and purple, set in black subway tile'),
  hebrewPanel: photo('projects/work-16-hebrew-lit-panel', 'Lit stained-glass panel with blue Hebrew letters set in a tiled shower wall'),
  latticeNiche: photo('projects/work-04-stone-border-niche', 'Shower niche with a white lattice tile panel inside a border of stone diamonds'),
  letterFloor: photo('projects/tile-art-herringbone-letter', 'Herringbone stone floor with a large letter A set into the pattern'),
  vineTile: photo('projects/shower-niche-vine-tile', 'Tile shower with a raised vine pattern running up the wall and through a three-shelf niche'),
  lanternBacksplash: photo('projects/kitchen-lantern-backsplash', 'Kitchen backsplash in white lantern-shaped tile with dark grout, above a quartz counter'),
} satisfies Record<string, SiteImage>

/**
 * The dove's light turning down and up: made from the client's own photos (scripts/assets/dove-dimming.py), one cut
 * for computers and an upright one for phones. Each still is its video's exact first frame.
 */
const doveStill = '/images/stained-glass/dove-light-wide-poster.jpg'
const dovePhoneStill = '/images/stained-glass/dove-light-phone-poster.jpg'
export const doveHero = {
  image: {
    src: doveStill,
    phoneSrc: dovePhoneStill,
    alt: 'Lit stained-glass dove carrying an olive branch, set in a tiled shower niche',
  },
  video: {
    src: '/videos/dove-light-wide.mp4',
    phoneSrc: '/videos/dove-light-phone.mp4',
    poster: doveStill,
    phonePoster: dovePhoneStill,
  },
} satisfies { image: SiteImage; video: HeroVideo }

/* ---------------------------------------------------------------- hub: /stained-glass */

export const stainedGlassHubMeta = {
  title: 'Stained glass and tile art',
  description:
    'Light-up stained-glass panels, stained-glass shower windows and custom tile art, built into showers and walls in Lane County.',
} as const

export const stainedGlassHub = {
  headline: 'Stained glass and tile art',
  intro:
    'Smile Tile builds stained glass and tile art into showers, niches and kitchen walls. Each piece is drawn for the wall it goes on.\n\nEvery installation is built to Oregon code: the wall behind the art is waterproofed and flood tested like the rest of the shower, glass near a shower is set behind or laminated to safety glass, and any lighting is wired by a licensed electrician.',
  whatWeMake: {
    heading: 'What we make',
    items: [
      {
        title: 'Light-up stained-glass panels',
        image: artPhotos.hebrewPanel,
        description:
          'Stained-glass panels lit from behind by a recessed LED channel and a diffuser. The panel is planned before the wall closes. A licensed electrician makes any connection to household wiring.',
      },
      {
        title: 'Stained-glass shower windows',
        image: artPhotos.peacock,
        description:
          'A stained-glass panel set into a framed opening in the shower wall, backed or laminated with safety glass so it meets code beside the water.',
      },
      {
        title: 'Niche art',
        image: artPhotos.latticeNiche,
        description:
          'A niche framed and waterproofed to hold a stained-glass or tile panel, so it reads as part of the wall.',
      },
      {
        title: 'Tile art feature walls',
        image: artPhotos.vineTile,
        description:
          'Handmade and patterned tile laid out as one picture across a shower wall, a bath surround or a fireplace.',
      },
      {
        title: 'Backsplash art',
        image: artPhotos.lanternBacksplash,
        description:
          'A stained-glass or tile art panel over a range or sink, planned around the outlets and hood and grouted to match the countertop.',
      },
      {
        title: 'Tile art floors',
        image: artPhotos.letterFloor,
        description:
          'A patterned stone or tile floor with an initial or a shape set into it, cut so the pattern runs right up to the edge.',
      },
    ],
  },
  howItIsMade: {
    heading: 'How a stained-glass panel is made',
    steps: [
      'The design: a drawing and colour study, held against glass samples in the room’s light.',
      'Cutting and joining: glass cut to the pattern and joined into one panel.',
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
      q: 'Are the photos on this page real Smile Tile work?',
      a: 'Yes. Every photo here is stained glass or tile art made by Smile Tile, including the lit dove at the top of the page. More finished work is on the projects page.',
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
    src: '/images/projects/stained-glass-peacock.webp',
    alt: artPhotos.peacock.alt,
    // Keeps the bird in view on a tall phone screen.
    position: '42% 50%',
  },
  intro:
    'A stained-glass panel is drawn, cut and planned into the wall before anything is set. Each step is checked before the next one starts. The steps below are the same for a shower window, a niche or a backsplash. The photos are all Smile Tile work.',
  steps: [
    {
      title: 'The design',
      text: 'A drawing and a colour study are made to the size of the opening. Glass samples are held against the drawing in the room’s light, at the hour the room is used.',
      image: artPhotos.latticeNiche,
    },
    {
      title: 'Cutting and leading',
      text: 'Glass is cut to the pattern and joined with lead came. The joints are soldered on both sides and the panel is cemented so it stays rigid in its frame.',
      image: artPhotos.doveClose,
    },
    {
      title: 'The wall behind it',
      text: 'The backer is cement board with a waterproof membrane, seamed and sealed at every corner. For a lit panel, a recessed LED channel and a diffuser are set into the wall first.',
      image: photo('guides/red-membrane-shower', 'Shower walls and pan coated in red waterproofing membrane before tile'),
    },
    {
      title: 'Setting the panel',
      text: 'The panel is fixed in a frame behind or laminated to safety glass, and the frame is sealed into the waterproofing. The tile is finished tight to the frame and grouted.',
      image: artPhotos.hebrewPanel,
    },
    {
      title: 'Light',
      text: 'A lit panel is checked in the dark. A licensed electrician makes any connection to household wiring, and the LED driver is tested. The panel is shown lit and unlit at the walkthrough.',
      image: artPhotos.doveNiche,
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
