import type { ArticleContent } from '@/content/pages/blog'
import type { BlogPost } from '@/components/site/BlogIndexShared'
import { routes } from '@/lib/routes'
import { site } from '@/lib/site'

export const post: BlogPost = {
  slug: 'stained-glass-in-showers',
  title: 'Stained glass in showers: design, install and care',
  date: '2026-10-21',
  author: { name: site.guideAuthor.name },
  tags: [{ label: 'Stained glass and tile art' }, { label: 'Materials' }],
  mediaLabel: 'Lit stained-glass dove panel set in a recessed niche of a marble-look tile shower',
}

export const content: Omit<ArticleContent, 'related'> = {
  primaryKeyword: 'stained glass shower',
  updated: '2026-12-04',
  takeaways: [
    'Stained glass can go in a shower when it is set behind tempered glass or laminated to it, because glass beside a shower must be safety glazing.',
    'The panel sits in a framed opening that is sealed into the shower waterproofing, the same as a window.',
    'Plan the opening, the light and the wiring before the wall closes.',
  ],
  faq: [
    {
      question: 'Can you put stained glass in a shower?',
      answer:
        'Yes. A leaded or fused stained-glass panel can sit in a shower wall, a niche or a window opening. Because glass next to a shower is a hazardous location under the residential code, the panel is set behind tempered glass or laminated to it, and the frame is sealed into the waterproofing.',
    },
    {
      question: 'Does stained glass in a shower need safety glass?',
      answer:
        'Yes, in most places. The residential code treats glazing in the walls of a shower or tub as hazardous when its bottom edge is less than 60 inches above the standing surface, so it must be safety glazing. A stained-glass panel meets that by being laminated to, or set behind, a tempered or laminated pane.',
    },
    {
      question: 'Will steam damage a stained-glass panel?',
      answer:
        'Not when it is protected. Lead came and solder can tarnish with constant moisture, so the panel faces the shower through a sealed pane of safety glass. The cavity behind it is vented or sealed, and the frame is caulked into the membrane.',
    },
    {
      question: 'How do you light a stained-glass panel in a shower?',
      answer:
        'A low-voltage LED strip sits in a recessed channel behind the panel, with a diffuser to spread the light evenly. The driver sits outside the wet area where it can be reached. A licensed electrician makes any connection to household wiring.',
    },
    {
      question: 'How do you clean stained glass in a shower?',
      answer:
        'Clean the safety glass that faces the shower like any glass door: squeegee after use and wipe with a pH-neutral cleaner. The stained glass behind it stays dry and needs only a soft cloth when the access panel is opened.',
    },
    {
      question: 'Does glow-in-the-dark grout work with tile art?',
      answer:
        'Yes. The joints around tile art make a fine pattern that stands out in the dark. The additive is mixed into the grout, charges from light, and releases a soft glow for a few hours after dark. Test it on a sample board first.',
    },
  ],
  header: {
    title: post.title,
    date: post.date,
    authorName: post.author.name,
    tags: post.tags,
    mediaLabel: 'Lit stained-glass dove panel set in a recessed niche of a marble-look tile shower',
  },
  summary: {
    heading:
      'Stained glass belongs in a shower when it is set behind safety glass, sealed into the waterproofing and lit from a dry place.',
    largeHeading: true,
    blocks: [
      {
        type: 'paragraph',
        content:
          'Stained glass is coloured glass cut to a pattern and joined with lead came or copper foil. In a shower it works as a window, a panel in a niche or a backlit feature on the wall. It is not a tile and it is not waterproof on its own, so it is built into the wall the way a window is.',
      },
      {
        type: 'paragraph',
        content:
          'Smile Tile builds custom tile art and light-up stained glass into showers, from a single niche to a full shower window. The opening, the safety glass, the light and the wiring are planned before the wall closes.',
      },
    ],
  },
  quote: {
    text: 'Treat a stained-glass panel like a window: frame it, seal it and plan the light before the wall closes.',
    footer: '- Smile Tile',
  },
  body: {
    blocks: [
      { type: 'heading', level: 2, text: 'Where stained glass works in a shower' },
      {
        type: 'list',
        items: [
          'A shower window: a leaded panel in an exterior window opening, or in an interior wall between the shower and the room.',
          'A niche panel: a small panel at the back of a recessed niche, lit from behind.',
          'A feature panel: a backlit panel set flush in the shower wall above a bench.',
        ],
      },
      { type: 'heading', level: 2, text: 'Safety glazing beside a shower' },
      {
        type: 'paragraph',
        content: [
          'Glass in the walls of a shower or tub is a hazardous location when its bottom edge is less than 60 inches above the standing surface, so it must be safety glazing (',
          {
            text: 'International Residential Code, section R308.4.5',
            href: 'https://codes.iccsafe.org/content/IRC2021P2/chapter-3-building-planning',
            external: true,
          },
          '). Oregon’s residential code is based on it. A stained-glass panel is not safety glass by itself, so it is laminated to a tempered or laminated pane, or set behind one in the same frame.',
        ],
      },
      { type: 'heading', level: 2, text: 'Building the opening' },
      {
        type: 'paragraph',
        content:
          'The opening is framed to the panel size, with a header and a sill like a window. The shower membrane is carried into the opening and lapped onto the frame, and the sill slopes toward the shower so water runs off it. The tile is finished tight to the frame and the joint is caulked, not grouted, so it can move.',
      },
      { type: 'heading', level: 2, text: 'Lighting a panel from behind' },
      {
        type: 'paragraph',
        content:
          'A backlit panel needs a shallow cavity behind it, a recessed LED channel and a diffuser so the light spreads evenly across the glass. The LED runs on low voltage. The driver sits outside the wet area, behind an access panel, and a licensed electrician makes any connection to household wiring, with a permit where the work needs one.',
      },
      { type: 'heading', level: 2, text: 'Tile art around the panel' },
      {
        type: 'paragraph',
        content: [
          'The tile around a panel can carry the design onward: a border in a matching glaze, a handmade tile frame, or glow-in-the-dark grout in the joints closest to the glass. See the ',
          { text: 'stained glass and tile art service', href: routes.service('stained-glass-and-tile-art') },
          ' and the ',
          { text: 'stained glass', href: routes.stainedGlass },
          ' page.',
        ],
      },
      {
        type: 'paragraph',
        content: [
          'Glow-in-the-dark grout uses an additive that charges from light and releases a soft glow for a few hours after dark. Check that the grout maker approves it for your grout (',
          { text: 'Laticrete SpectraLOCK Dazzle', href: 'https://laticrete.com/products/spectralock-dazzle', external: true },
          ').',
        ],
      },
      { type: 'heading', level: 2, text: 'Caring for stained glass in a shower' },
      {
        type: 'list',
        items: [
          'Squeegee the safety glass that faces the shower after each use.',
          'Clean it and the tile with a pH-neutral cleaner and a soft cloth.',
          'Keep the access panel and the LED driver dry.',
          'Never use steel wool or an abrasive pad on glass; it scratches the face.',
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
          'An existing shower often has a wall that is out of plumb and wiring that is not where the plan says. A site check before the design finds them. The ',
          { text: 'Oregon bathroom permit guide', href: routes.article('bathroom-remodel-permit-oregon') },
          ' covers which office issues permits in each Lane County city. To plan stained glass or tile art in a shower in Creswell, Eugene or elsewhere in Lane County, call Smile Tile at ' + site.phone.display + '.',
        ],
      },
    ],
  },
}
