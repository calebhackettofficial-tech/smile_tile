/**
 * The "Start your project" brief on /contact. Lead-written copy (owner 2026-12-02: premium, on brand,
 * the questions and wording matter). components/site/QuoteForm renders it; lib/quote.ts validates it and
 * the API emails it. Change wording here only.
 *
 * Shape: four short steps. Choices in step 2 depend on the room picked in step 1. A live summary of the
 * answers sits beside the form. Nothing here promises a price, a response time or a schedule.
 */

export type BriefChoice = { value: string; label: string; hint?: string }

export type RoomValue = 'shower' | 'bathroom' | 'art' | 'backsplash' | 'kitchen' | 'other'

export const ROOMS: readonly (BriefChoice & { value: RoomValue })[] = [
  { value: 'shower', label: 'A shower', hint: 'New, rebuilt or converted from a tub' },
  { value: 'bathroom', label: 'A full bathroom', hint: 'Floor, walls, shower or tub, vanity' },
  { value: 'art', label: 'Stained glass or tile art', hint: 'Niche art, a feature wall, a lit panel' },
  { value: 'backsplash', label: 'A backsplash', hint: 'Kitchen, bar or laundry' },
  { value: 'kitchen', label: 'A kitchen', hint: 'Tile as part of a larger remodel' },
  { value: 'other', label: 'Something else', hint: 'Tell us in your own words' },
]

/** Step 1 follow-up: what is there now. Asked for shower and bathroom only. */
export const EXISTING: readonly BriefChoice[] = [
  { value: 'tub-surround', label: 'A tub with a surround' },
  { value: 'tiled-shower', label: 'An older tiled shower' },
  { value: 'fiberglass', label: 'A fiberglass or acrylic shower' },
  { value: 'new-space', label: 'Nothing yet: new space or addition' },
]

/** Step 2 details, by room. Every option is work Smile Tile lists in brand/company_info.txt. */
export const DETAILS: Readonly<Record<RoomValue, readonly BriefChoice[]>> = {
  shower: [
    { value: 'curbless', label: 'Curbless entry' },
    { value: 'bench', label: 'A bench' },
    { value: 'stained-glass-niche', label: 'Stained glass niche' },
    { value: 'niche', label: 'Niches or pocket shelves' },
    { value: 'glass', label: 'Glass door or panel' },
    { value: 'tile-art-accent', label: 'A tile art accent' },
    { value: 'glow-grout', label: 'Glow-in-the-dark grout' },
    { value: 'grab-bars', label: 'Grab bars' },
    { value: 'fixtures', label: 'New fixtures' },
  ],
  bathroom: [
    { value: 'tub-to-shower', label: 'Tub to shower' },
    { value: 'curbless', label: 'Curbless entry' },
    { value: 'bench', label: 'A bench' },
    { value: 'stained-glass-niche', label: 'Stained glass niche' },
    { value: 'niche', label: 'Niches or pocket shelves' },
    { value: 'floor', label: 'New floor tile' },
    { value: 'heated-floor', label: 'Heated floor' },
    { value: 'glass', label: 'Glass door or panel' },
    { value: 'skylight', label: 'A skylight' },
    { value: 'grab-bars', label: 'Grab bars' },
  ],
  art: [
    { value: 'shower-wall', label: 'A shower feature wall' },
    { value: 'niche-art', label: 'Art in a niche' },
    { value: 'lit-panel', label: 'A light-up stained-glass panel' },
    { value: 'floor-medallion', label: 'A floor piece' },
    { value: 'backsplash-art', label: 'Backsplash art' },
    { value: 'glow-grout', label: 'Glow-in-the-dark grout' },
  ],
  backsplash: [
    { value: 'full-height', label: 'Counter to ceiling' },
    { value: 'range-feature', label: 'A feature behind the range' },
    { value: 'tile-art-accent', label: 'A tile art accent' },
    { value: 'remove-old', label: 'Remove an old backsplash' },
  ],
  kitchen: [
    { value: 'backsplash', label: 'Backsplash' },
    { value: 'floor', label: 'Floor tile' },
    { value: 'general-contracting', label: 'The wider remodel, not only tile' },
  ],
  other: [],
}

export const CONDITION: readonly BriefChoice[] = [
  { value: 'no', label: 'No' },
  { value: 'yes', label: 'Yes' },
  { value: 'not-sure', label: 'Not sure' },
]

export const START: readonly BriefChoice[] = [
  { value: 'next-month', label: 'Within a month' },
  { value: '1-3-months', label: 'In one to three months' },
  { value: '3-6-months', label: 'In three to six months' },
  { value: 'planning', label: 'Planning ahead' },
]

/** Optional. A range the client sets; Smile Tile states no prices. */
export const INVESTMENT: readonly BriefChoice[] = [
  { value: 'under-15k', label: 'Under $15,000' },
  { value: '15-30k', label: '$15,000 to $30,000' },
  { value: '30-60k', label: '$30,000 to $60,000' },
  { value: 'over-60k', label: 'Over $60,000' },
  { value: 'not-sure', label: 'Not sure yet' },
]

export const CONTACT_PREFERENCE: readonly BriefChoice[] = [
  { value: 'call', label: 'A phone call' },
  { value: 'email', label: 'Email first' },
]

export const brief = {
  steps: [
    { id: 'space', title: 'The space', short: 'Space' },
    { id: 'vision', title: 'What you have in mind', short: 'Details' },
    { id: 'timing', title: 'Timing', short: 'Timing' },
    { id: 'you', title: 'About you', short: 'You' },
  ],
  progress: (step: number, total: number) => `Step ${step} of ${total}`,
  optional: 'Optional',

  room: { legend: 'What are we working on?' },
  existing: { legend: 'What is there now?' },
  details: {
    legend: 'What would you like in it?',
    hint: 'Choose any that apply. Nothing here is final.',
  },
  vision: {
    label: 'Tell us about it',
    hint: 'What you like, what is not working now, and any tile you have already picked.',
    placeholder: 'A walk-in shower with a bench under the window, warm grey tile, a glass niche…',
  },
  condition: {
    legend: 'Any water damage you know of?',
    hint: 'Soft floors, loose tile or stains on the ceiling below. We repair it before tile goes on.',
  },
  start: { legend: 'When would you like to start?' },
  investment: {
    legend: 'Investment range',
    optional: 'Optional',
    hint: 'It helps us suggest materials that fit. It is not a commitment.',
  },
  name: { label: 'Your name' },
  phone: { label: 'Phone', hint: 'We call this number to talk the project through.' },
  email: { label: 'Email', optional: 'Optional', hint: 'For a written summary of what we discuss.' },
  town: { label: 'Town', placeholder: 'Choose your town', outside: 'Outside Lane County' },
  preference: { legend: 'How should we reach you first?' },
  photos: {
    label: 'I have photos of the room',
    hint: 'Keep them handy. We will ask for them when we call.',
  },

  actions: { back: 'Back', next: 'Continue', submit: 'Send project details', sending: 'Sending' },

  summary: {
    heading: 'Your project',
    empty: 'Your answers appear here as you go.',
    labels: {
      room: 'Space',
      existing: 'There now',
      details: 'Details',
      condition: 'Water damage',
      start: 'Start',
      investment: 'Range',
      town: 'Town',
    },
  },

  done: {
    heading: (firstName: string) => (firstName ? `Thank You, ${firstName}.` : 'Thank You.'),
    text: 'Your project details are with us.',
    nextHeading: 'What happens next',
    next: [
      'We read your details and call to talk the project through.',
      'We set a time to see the room and measure.',
      'You receive a written scope of the work.',
    ],
  },

  errors: {
    summary: 'A few answers need a look',
    choice: 'Choose one of the options shown.',
    visionLength: 'Keep this under 2,000 characters.',
    room: 'Choose what we are working on.',
    start: 'Choose when you would like to start.',
    name: 'Add your name.',
    phone: 'Add a phone number with the area code.',
    email: 'Check the email address.',
    town: 'Choose your town.',
    failed: 'Your project details did not send. Try again, or call us.',
    unavailable: 'The form is not taking requests right now. Please call us.',
  },
} as const
