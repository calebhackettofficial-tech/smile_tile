import type { ArticleContent } from '@/content/pages/blog'
import type { BlogPost } from '@/components/site/BlogIndexShared'
import { routes } from '@/lib/routes'
import { site } from '@/lib/site'

export const post: BlogPost = {
  slug: 'glass-mosaic-tile-showers',
  title: 'Glass Mosaic Tile Showers: Design, Install and Care',
  date: '2026-10-21',
  author: { name: site.guideAuthor.name },
  tags: [{ label: 'Mosaic and glass' }, { label: 'Materials' }],
  mediaLabel: 'Blue-grey glass mosaic shower walls around a recessed niche, with a tile floor',
}

export const content: Omit<ArticleContent, 'related'> = {
  primaryKeyword: 'glass mosaic tile shower',
  updated: '2026-12-02',
  takeaways: [
    'A glass mosaic shower needs white thinset, a flat bed, and careful cutting, because the glass is translucent and shows what is behind it.',
    'Glass suits walls, niches, and feature panels. Porcelain mosaic is the better choice for a shower floor.',
    'Plan the layout, the lighting, and the cut lines before the first sheet is set.',
  ],
  faq: [
    {
      question: 'Can you use glass mosaic tile in a shower?',
      answer:
        'Yes. Glass mosaic suits shower walls, niches, and feature panels, where it shows light and color. Many glass tiles are sold for walls only, so a shower floor needs a glass product the maker rates for floors, with a textured face. Porcelain mosaic is the lower-risk choice for the floor.',
    },
    {
      question: 'Why does glass tile need white thinset?',
      answer:
        'Glass is translucent, so the color of the thinset under it shows through the face. Installers use white thinset, often the exact product the glass maker specifies, because gray mixes darken and muddy the glass color. Match the mix to the tile sample, not to the color of the bag.',
    },
    {
      question: 'How do you cut glass mosaic tile?',
      answer:
        'Use a wet saw with a diamond blade, or a glass cutter for straight scores. Cut slowly with water running on the blade, and wear eye protection. Cut curves and small pieces with a tile or glass nipper, one bite at a time. A chipped edge usually means a dull blade or a fast feed.',
    },
    {
      question: 'Is glass or porcelain mosaic better for a shower floor?',
      answer:
        'Porcelain mosaic is better for a shower floor. It is denser, more slip-resistant with a textured face, and more forgiving of a rough bed. Glass is non-porous and bright but shows every flaw in the bed, so it is best on walls, niches, and feature panels.',
    },
    {
      question: 'How do you clean a glass mosaic shower?',
      answer:
        'Squeegee the glass after each use, or at least every second day in a shared shower. Clean the grout monthly with a pH-neutral cleaner and a soft brush, and reseal cement grout on the manufacturer schedule. Avoid acid cleaners on cement grout, and never use steel wool on glass.',
    },
    {
      question: 'Does glow-in-the-dark grout work in a mosaic?',
      answer:
        'Yes. The joints make a fine pattern that stands out in the dark. The additive is mixed into the grout, charges from light, and releases a soft glow for a few hours after dark. Test it on a sample board, and confirm the sealer does not block the light that charges it.',
    },
    {
      question: 'How do you light a glass mosaic shower?',
      answer:
        'Place the light low, behind or inside a niche, so it shows color through the glass. A recessed fixture above the shower throws light straight onto the face and washes out the depth of the pattern. Plan the fixture with the mosaic layout, because wiring added after the wall closes is expensive.',
    },
  ],
  header: {
    title: post.title,
    date: post.date,
    authorName: post.author.name,
    tags: post.tags,
    mediaLabel: 'Blue-grey glass mosaic shower walls around a recessed niche, with a tile floor',
  },
  summary: {
    heading:
      'A glass mosaic shower needs white thinset, a flat bed and careful cutting, and it rewards a layout planned around light.',
    largeHeading: true,
    blocks: [
      {
        type: 'paragraph',
        content:
          'Glass mosaic tile is small glass pieces on a paper or mesh sheet. It reflects and transmits light, so it suits a shower that gets daylight or a designed light source. It is installed with white thinset because the glass is translucent, and any gray in the bed shows through. Porcelain mosaic is the lower-maintenance and lower-risk choice for a floor. Glass is the choice when the wall is the feature.',
      },
      {
        type: 'paragraph',
        content:
          'Smile Tile builds custom mosaic and light-up stained-glass art into showers, from a single niche to a full wall. The design is planned around the light, the grout and the cuts before the first sheet is set.',
      },
    ],
  },
  quote: {
    text: 'Glass shows what is behind it, so plan the bed, the thinset and the layout before the first tile goes up.',
    footer: '- Smile Tile',
  },
  body: {
    blocks: [
      {
        type: 'heading',
        level: 2,
        text: 'Glass mosaic or porcelain mosaic',
      },
      {
        type: 'paragraph',
        content:
          'Both are sold as mosaic sheets of small tiles on a paper face or a mesh back. The difference is the material. Glass is non-porous, bright and light-transmitting, and it has a smooth face that shows every flaw. Porcelain mosaic is denser and more slip-resistant on a floor, and it is more forgiving of a rough bed and of grout color. Many glass tiles are sold for walls only, so a shower floor needs a glass product the maker rates for floors and a textured face. Check the manufacturer data sheet for the floor rating before you pick glass for the pan.',
      },
      {
        type: 'list',
        items: [
          'Glass: best for shower walls, niches and feature panels. Shows light and color. Shows every bed flaw.',
          'Porcelain: best for shower floors and high-wear areas. Slip-resistant with a textured face. Forgives a rougher bed.',
          'Stone or ceramic: a middle choice, with more variety in color and a porous face that needs sealing.',
        ],
      },
      {
        type: 'heading',
        level: 2,
        text: 'Why glass needs white thinset',
      },
      {
        type: 'paragraph',
        content:
          'Glass tile is translucent, so the color of the thinset under it shows through the face. Installers use white thinset, and often the exact product the glass maker specifies, because gray mixes darken and muddy the glass color. A white thinset can still look slightly gray once mixed, so match the bag and the mix to the tile sample, not to the color of the bag. Mesh backing can also show through, so the bed is the place to get it right.',
      },
      {
        type: 'paragraph',
        content:
          'Trowel ridges and small voids in the bed show as shadows through clear glass. The fix is a smooth, level bed, back-buttering each tile or sheet, and removing thinset that pushes up through the mesh before it sets. Check the substrate for flatness before the glass goes on. A dip that a dark or textured tile hides can read clearly through a clear glass face.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Installing mosaic on a shower wall and floor',
      },
      {
        type: 'paragraph',
        content: [
          'A wall in a shower sits on a waterproof membrane, a cement backer or a tile backer board, and the glass goes on top. The same membrane logic applies to the floor, where the bed must be sloped to the drain at about 1/4 inch per foot. A mosaic floor has many joints, so the slope and the drain must be right before the first sheet is set, or water sits in the grout (',
          {
            text: 'Journal of Light Construction, mortar bed shower floors',
            href: 'https://www.jlconline.com/how-to/interiors/mortar-bed-shower-floors_o',
            external: true,
          },
          ').',
        ],
      },
      {
        type: 'paragraph',
        content:
          'Set mosaic sheets with the joints lined up on a level, straight-edged line. Press each sheet firmly and check for coverage with a lifted sheet. Mesh-backed sheets set faster but need the mesh fully bedded in thinset. Paper-faced sheets are set paper side out, and the paper is soaked and removed once the thinset has set, so check the sheet layout before the paper comes off.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Cutting glass mosaic',
      },
      {
        type: 'paragraph',
        content:
          'Glass cuts clean with a wet saw fitted with a diamond blade, or with a glass cutter for straight scores. Cut slowly with water running on the blade, and wear eye protection, because glass chips fly. Curved cuts and small pieces at an edge are cut with a tile nipper or a glass nipper, one bite at a time. A cut that chips at the edge is usually a dull blade or a fast feed.',
      },
      {
        type: 'paragraph',
        content:
          'Plan the cuts before the install. Edges in a shower wall should land on a full tile wherever possible, and a niche or a corner should be set so the cut pieces fall in the least visible places. A layout drawn to the full wall, with the cut lines marked, keeps the glass straight and saves waste.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Design layouts that suit a shower',
      },
      {
        type: 'paragraph',
        content:
          'Glass mosaic works best as a deliberate shape, not as a uniform field. Three layouts suit a shower. A feature wall behind the head, set in a single color family, gives the room a focal point. A niche or a row of niches, framed in a contrasting sheet, gives the glass a border and a place for soap and light. A full mosaic wall or a band at eye height, from floor to ceiling, adds drama and is the most demanding to set.',
      },
      {
        type: 'paragraph',
        content: [
          'Custom mosaic murals go a step further: the glass is cut and arranged into an image, with the colors chosen to read well under the shower light. Light-up stained-glass art places backlit panels into the wall or niche, so the glass glows from inside the shower. Both are built to the room, and both start with a plan drawn to the wall. See the ', { text: 'mosaic and glass tile art service', href: routes.service('mosaic-and-glass-tile-art') }, ' and the ', { text: 'mosaic work', href: routes.mosaic }, ' page.',
        ],
      },
      {
        type: 'heading',
        level: 2,
        text: 'Glow-in-the-dark grout for a mosaic',
      },
      {
        type: 'paragraph',
        content: [
          'Glow-in-the-dark grout works well in a mosaic because the joints make a fine pattern that stands out in the dark. The additive is mixed into the grout and charges from light, then releases a soft glow for a few hours after dark. It is a feature for a night walk, not a night light. Litokol and Laticrete both sell glow additives for their epoxy and pre-mixed grouts (',
          {
            text: 'Litokol Starlike Night Vision',
            href: 'https://archiexpo.com/prod/litokol/product-70812-2401687.html',
            external: true,
          },
          '; ',
          { text: 'Laticrete SpectraLOCK Dazzle', href: 'https://laticrete.com/products/spectralock-dazzle', external: true },
          ').',
        ],
      },
      {
        type: 'paragraph',
        content: [
          'Test the additive on a sample board before you commit to a wall. Check that the grout maker approves the additive for your grout type, and that the sealer on the glass does not block the light that charges it. Look at the sample in daylight and in the dark, because the grout color and the glow change with the light. The ', { text: 'epoxy and cement grout guide', href: routes.article('epoxy-vs-cement-grout') }, ' compares the grouts that carry the additive.',
        ],
      },
      {
        type: 'paragraph',
        content:
          'Lighting decides how the glass reads. A recessed fixture above the shower throws light straight onto the face and washes out the depth of the pattern. A light placed low, behind or inside a niche shows the color through the glass. Plan the fixture location with the mosaic layout, because a wiring path that is added after the wall closes is expensive to run.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Caring for a glass mosaic shower',
      },
      {
        type: 'paragraph',
        content:
          'Glass is easy to clean because it does not absorb water. Soap scum and mineral film are the real problem, and hard water leaves more of it. A daily squeegee after a shower prevents most of the film, and the local water report shows how hard the supply is. Use a pH-neutral cleaner on glass and grout. Avoid acid cleaners on cement grout and on any sealed stone.',
      },
      {
        type: 'list',
        items: [
          'Squeegee the glass after each use, or at least every second day in a shared shower.',
          'Clean the grout monthly with a pH-neutral cleaner and a soft brush.',
          'Reseal cement grout on the manufacturer schedule, and check the seal on any stone in the mosaic.',
          'Never use steel wool or an abrasive pad on glass; it scratches the face.',
        ],
      },
      {
        type: 'paragraph',
        content:
          'A glass mosaic shower that is set on a sound bed and cleaned on a steady schedule keeps its light for many years. The bed and the membrane do the waterproofing, so the glass can be picked for how it looks. For a wetter Willamette Valley house, a sealed grout and a squeegee habit are the two habits that matter most.',
      },
    ],
    cta: { label: 'Start your project', href: routes.contact },
  },
  note: {
    blocks: [
      {
        type: 'paragraph',
        content: [
          'An existing shower often has a wall that is out of plumb, a bed that is not flat and a drain that is not where the plan says. Those are the things that show through clear glass. A site check before the design is fixed saves rework. The ',
          { text: 'Oregon bathroom permit guide', href: routes.article('bathroom-remodel-permit-oregon') },
          ' covers which office issues permits in each Lane County city. To plan a glass or mosaic shower in Creswell, Eugene or elsewhere in Lane County, call Smile Tile at ' + site.phone.display + '. A niche is a common first piece of glass, so see the ', { text: 'shower niche guide', href: routes.article('shower-niche-guide') }, '.',
        ],
      },
    ],
  },
}
