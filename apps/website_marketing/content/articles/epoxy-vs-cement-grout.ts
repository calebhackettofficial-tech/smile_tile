import type { ArticleContent } from '@/content/pages/blog'
import type { BlogPost } from '@/components/site/BlogIndexShared'
import { routes } from '@/lib/routes'
import { site } from '@/lib/site'

export const post: BlogPost = {
  slug: 'epoxy-vs-cement-grout',
  title: 'Epoxy Grout vs Cementitious Grout for Showers',
  date: '2026-09-16',
  author: { name: site.guideAuthor.name },
  tags: [{ label: 'Materials' }, { label: 'Showers' }],
  mediaLabel: 'Shower wall tiles with light grout lines beside a glass enclosure',
}

export const content: Omit<ArticleContent, 'related'> = {
  primaryKeyword: 'epoxy grout vs cementitious grout',
  description: 'Cement grout suits most showers, while epoxy grout suits wet floors that must resist water and stains. Compare cost, sealing and cleaning.',
  updated: '2026-12-02',
  takeaways: [
    'Cement grout suits most showers, and epoxy grout suits wet floors that must resist water and stains for years.',
    'Epoxy is essentially impervious to water and needs no sealing, but it works fast and is harder to clean off the tile.',
    'Either grout works when a waterproof membrane sits under the tile, because grout cracks and the membrane is what stops water.',
  ],
  faq: [
    {
      question: 'Is epoxy grout better than cement grout in a shower?',
      answer:
        'Epoxy grout resists water and stains better and does not need sealing, so it suits a shower floor or a wall that gets daily spray. Sealed high-performance cement grout works in the same places if the owner will reseal it. Epoxy is the lower-maintenance route, and cement is the lower-cost route.',
    },
    {
      question: 'What is the difference between epoxy and cement grout?',
      answer:
        'Cement grout is sand, cement, and water, with polymers in better products. It is porous, so it must be sealed. Epoxy grout is a two-part resin that is essentially impervious to water and resists stains far better. It is harder to mix, works fast, and is harder to clean off the tile.',
    },
    {
      question: 'Does epoxy grout need to be sealed?',
      answer:
        'No. Epoxy does not absorb water, so it skips the sealing step. Cement grout should be sealed after it cures and resealed on the schedule the product data sheet lists. Clean both with a pH-neutral cleaner, and avoid acid cleaners, which etch cement grout and can dull epoxy.',
    },
    {
      question: 'Should I use sanded or unsanded grout?',
      answer:
        'Use sanded grout for floor tile and for joints wider than about 1/8 inch, and unsanded grout for narrower joints. Unsanded grout is the usual choice for wall tile and for glass or polished stone, where sand would scratch the face. It shrinks more, so it cracks in a wide joint.',
    },
    {
      question: 'Why is epoxy grout harder to install?',
      answer:
        'Epoxy has a short working time and sticks to the tile face, so the installer must move quickly and wipe it clean before it sets. Residue dries hard. A test area on a sample board or a hidden section of wall shows whether the crew can keep up with the mix.',
    },
    {
      question: 'Does glow-in-the-dark grout work?',
      answer:
        'Yes, as an accent. It is ordinary grout with a photoluminescent additive that stores light and releases it slowly in the dark, so it is a night marker and not a light source. The additive works only with grouts the maker approves, and a sealer that blocks ultraviolet light can stop it from charging.',
    },
    {
      question: 'What grout is best for a damp Willamette Valley shower?',
      answer:
        'Epoxy is the strongest choice for a shower floor and for a wall sprayed every morning, and a sealed high-performance cement grout works if the owner will reseal it. Either way, the membrane under the tile does the real waterproofing, and the floor needs about 1/4 inch per foot of slope to the drain.',
    },
  ],
  header: {
    title: post.title,
    date: post.date,
    authorName: post.author.name,
    tags: post.tags,
    mediaLabel: 'Shower wall tiles with light grout lines beside a glass enclosure',
  },
  summary: {
    heading:
      'Cement grout suits most showers; epoxy grout suits wet floors that must resist water and stains for years.',
    largeHeading: true,
    blocks: [
      {
        type: 'paragraph',
        content:
          'Cement grout is the common choice. It is sand, cement and water, with polymers in the better products, and it costs less per pound than epoxy. It is porous, so it must be sealed and it stains if neglected. Epoxy grout is a two-part resin. It is essentially impervious to water, does not need sealing, and resists stains far better, but it is harder to mix, works fast and is harder to clean off the tile.',
      },
      {
        type: 'paragraph',
        content:
          'For a shower in a damp Willamette Valley house, either grout works when the waterproofing sits under the tile. Pick epoxy for a shower floor or a wall that gets heavy use and little cleaning. Pick a high-performance cement grout, sealed on schedule, for most other joints.',
      },
    ],
  },
  quote: {
    text: 'Grout fills joints. The membrane under the tile keeps water out, so choose grout for how the shower will be cleaned and how much the joints will move.',
    footer: '- Smile Tile',
  },
  body: {
    blocks: [
      {
        type: 'heading',
        level: 2,
        text: 'What the two grouts are',
      },
      {
        type: 'paragraph',
        content:
          'Cementitious grout is a mineral product. Standard cement grout is rated under ANSI A118.6. High-performance cement grout is rated under ANSI A118.7, which sets tighter performance limits. The data sheet for any product should list its rating, so check it before you choose a color.',
      },
      {
        type: 'paragraph',
        content: [
          'Epoxy grout is a resin with a hardener. Mapei describes epoxy grouts as the most robust grout category, with superior stain and chemical resistance, and as essentially impervious to water. Its premium epoxy products are 100 percent solids. ANSI A118.3 is the product standard for chemical-resistant epoxy grouts, and ANSI A108.6 covers their installation (',
          {
            text: 'Mapei, specifying today’s grouts',
            href: 'https://www.mapei.com/pr/en-us/realta-mapei/detail/specifying-todays-grouts-design',
            external: true,
          },
          ').',
        ],
      },
      {
        type: 'heading',
        level: 2,
        text: 'Cement grout: sanded, unsanded and high performance',
      },
      {
        type: 'heading',
        level: 3,
        text: 'Sanded grout',
      },
      {
        type: 'paragraph',
        content:
          'Sanded grout has fine sand in the mix, which keeps it from shrinking and cracking in wide joints. It is the right choice for floor tile and for any joint wider than about 1/8 inch. The sand also makes it harder to keep the face clean, so a sanded grout on a polished tile can leave a dull haze if it is not sealed and wiped.',
      },
      {
        type: 'heading',
        level: 3,
        text: 'Unsanded grout',
      },
      {
        type: 'paragraph',
        content:
          'Unsanded grout is smooth and fills narrow joints without voids. It is the usual choice for wall tile and for glass or polished stone, where sand would scratch the face. It shrinks more than sanded grout, so it cracks in a wide joint. Keep it for joints up to about 1/8 inch.',
      },
      {
        type: 'heading',
        level: 3,
        text: 'High-performance cement grout',
      },
      {
        type: 'paragraph',
        content:
          'High-performance cement grout is the upgrade inside the cement family. It is denser, less porous and more even in color from batch to batch, so it resists staining better than standard cement grout. It still needs sealing. For a shower, it is the cement option to ask for by name, and the product data sheet should list its A118.7 rating.',
      },
      {
        type: 'list',
        items: [
          'Joints up to about 1/8 inch: unsanded grout, or a joint-width rating that covers the joint.',
          'Joints wider than about 1/8 inch: sanded grout, in floors and walls.',
          'Shower walls and floors that get daily use: high-performance cement grout, sealed, or epoxy.',
          'Glass, polished stone or a tile with a soft face: unsanded or epoxy, with a grout that matches the tile manufacturer instructions.',
        ],
      },
      {
        type: 'heading',
        level: 2,
        text: 'Epoxy and urethane grouts',
      },
      {
        type: 'paragraph',
        content:
          'Epoxy is the hardest-working grout. It does not absorb water, so mildew and soap scum have nothing to grow in, and it does not need sealing. The trade-offs are real. The mix has a short working time, so the installer must move quickly. Epoxy sticks to the tile face, so it must be wiped clean before it sets.',
      },
      {
        type: 'paragraph',
        content:
          'Urethane grout is a flexible resin grout. It is sold as a flexible alternative to cement and epoxy, but it is less common in residential showers and the product range is narrower. Check the data sheet for the ANSI standard the product meets and for the cleaning method before you choose it.',
      },
      {
        type: 'paragraph',
        content:
          'Install the epoxy in a small area first, such as a sample board or a hidden section of wall. Watch how the installer cleans the face, how fast the mix sets, and how the color looks once the grout is cured. Epoxy residue dries hard, so a test area shows whether the crew can keep up with the mix before the full wall is set.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Staining, sealing and maintenance',
      },
      {
        type: 'paragraph',
        content: [
          'Staining in a shower comes from three sources: soap scum, mildew, and mineral deposits left by water. Hard water leaves the most visible residue. Hardness is a property of the water supply, so check your utility’s annual water quality report before you pick a grout color. Eugene Water & Electric Board (',
          { text: 'EWEB', href: 'https://www.eweb.org/', external: true },
          ') publishes its test results each year.',
        ],
      },
      {
        type: 'paragraph',
        content:
          'Seal cement grout after it cures, and reseal on the schedule the product data sheet lists. Epoxy skips this step. Clean both with a pH-neutral cleaner, and avoid acid cleaners on either, since they etch cement grout and can dull epoxy.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'What drives the cost',
      },
      {
        type: 'paragraph',
        content:
          'The grout bag is a small part of the bill. Epoxy costs more per pound than cement grout, and the labor to mix, place and clean epoxy is higher, because the working time is short and a missed patch of residue is hard to remove. The amount of grout depends on tile size, joint width and joint depth. Manufacturers publish a coverage chart for each product, so measure the tile and the joint before you order.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Which suits a damp shower in the Willamette Valley',
      },
      {
        type: 'paragraph',
        content: [
          'The National Weather Service puts Eugene’s 1991 to 2020 normal annual precipitation at 40.83 inches, with December the wettest month at 7.21 inches (',
          {
            text: 'NWS Eugene climate normals',
            href: 'https://www.weather.gov/media/pqr/climate/ClimateBookEugene/pg61.pdf',
            external: true,
          },
          '). A bathroom in the valley stays damp for hours each day. That is the case for a grout that does not absorb water, and for a membrane under the tile that does the real waterproofing. Grout cracks, and water finds the crack. The membrane is the layer that stops it.',
        ],
      },
      {
        type: 'paragraph',
        content:
          'In practice, epoxy is the strongest choice for a shower floor and for a wall that sees a spray every morning. A sealed high-performance cement grout works in the same places if the owner will reseal it. Both want a slope of about 1/4 inch per foot to the drain under the mortar bed, so water drains rather than pools in the joints.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Glow-in-the-dark grout as an additive',
      },
      {
        type: 'paragraph',
        content: [
          'Glow-in-the-dark grout is an ordinary grout with a photoluminescent additive mixed in. The additive stores light from a lamp or from daylight and releases it slowly in the dark. It is a night marker, not a light source. Litokol’s Night Vision additive is made for its Starlike EVO epoxy grout, and Laticrete’s SpectraLOCK Dazzle is added to pre-mixed or epoxy grout (',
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
          'The additive works only with the grouts the maker approves, and Litokol recommends Night Vision for specific Starlike EVO colors only. A sealer that blocks ultraviolet light can also stop the additive from charging, so check the sealer data sheet. Plan on a soft glow that lasts a few hours after dark, and treat it as an accent for a night walk to the shower. See ', { text: 'glass mosaic tile showers', href: routes.article('glass-mosaic-tile-showers') }, ' for glow grout in a mosaic.',
        ],
      },
      {
        type: 'heading',
        level: 2,
        text: 'Choosing the grout for your shower',
      },
      {
        type: 'paragraph',
        content: [
          'Choose the grout after the ', { text: 'membrane', href: routes.article('shower-waterproofing-explained') }, ', slope and drain are right, because the grout cannot fix a leak. Then match the grout to the joint width, the tile face and how much cleaning the household will do. A sealed high-performance cement grout is the lower-cost route, and epoxy is the lower-maintenance route. For a shower in the Willamette Valley, the ', { text: 'bathroom remodel cost guide', href: routes.article('bathroom-remodel-cost-lane-county') }, ' covers the wider scope, and the ',
          { text: 'custom tile showers service', href: routes.service('custom-tile-showers') },
          ' page shows how Smile Tile handles the grout and the membrane together.',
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
          'In Creswell and the other Lane County cities, a shower with a new drain, valve or membrane may need a building permit. The ',
          { text: 'Oregon bathroom permit guide', href: routes.article('bathroom-remodel-permit-oregon') },
          ' lists the office for each city. Smile Tile is a licensed Oregon contractor, CCB #' + site.license.number + '. Call ' + site.phone.display + ' to talk through grout choice and the shower build.',
        ],
      },
    ],
  },
}
