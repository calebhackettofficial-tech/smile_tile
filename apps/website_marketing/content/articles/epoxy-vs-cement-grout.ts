import type { ArticleContent } from '@/content/pages/blog'
import type { BlogPost } from '@/components/site/BlogIndexShared'
import { routes } from '@/lib/routes'

export const post: BlogPost = {
  slug: 'epoxy-vs-cement-grout',
  title: 'Epoxy vs Cement Grout for Showers: Which to Choose',
  date: '2026-09-16',
  author: { name: 'Smile Tile' },
  tags: [{ label: 'Grout' }],
  mediaLabel: 'Article cover 16:9',
}

export const content: Omit<ArticleContent, 'related'> = {
  header: {
    title: post.title,
    date: post.date,
    authorName: post.author.name,
    tags: post.tags,
    mediaLabel: 'Tile shower with pale grout, close-up of joints',
  },
  summary: {
    heading:
      'Cement grout suits most showers; epoxy grout suits wet floors that must resist water and stains for years.',
    largeHeading: true,
    blocks: [
      {
        type: 'paragraph',
        content:
          'Cement grout is the common choice. It is sand, cement and water, with polymers in the better products, and it costs less per pound than epoxy. It is porous, so it must be sealed and it stains if neglected. Epoxy grout is a two-part resin. It is close to waterproof, does not need sealing, and resists stains far better, but it is harder to mix, works fast and is harder to clean off the tile.',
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
          "Cementitious grout is a mineral product. Standard cement grout is rated under ANSI A118.6. High-performance cement grout is rated under ANSI A118.7, which sets tighter limits on strength, porosity and colour consistency. Many high-performance products use calcium aluminate cement alongside or in place of Portland cement, which is one reason they cure harder and stain less. ([Sika grout selection guide](https://usa.sika.com/dam/dms/us01/o/SikaTile%20Grout%20Selection%20Guide%200325.pdf); [Mapei, specifying today's grouts](https://www.mapei.com/pr/en-us/realta-mapei/detail/specifying-todays-grouts-design))",
      },
      {
        type: 'paragraph',
        content:
          'Epoxy grout is a resin with a hardener. Mapei describes epoxy grouts as typically 100 percent solids, nearly impervious to water, and the most resistant of the grout families to chemicals and stains. ANSI A118.3 is the product standard for chemical-resistant epoxy grouts. The installation method is covered separately under ANSI A108.6. ([Mapei](https://www.mapei.com/pr/en-us/realta-mapei/detail/specifying-todays-grouts-design))',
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
          'Sanded grout has fine sand in the mix, which keeps it from shrinking and cracking in wide joints. It is the right choice for floor tile and for any joint wider than about 1/8 inch. The sand also makes it harder to scratch-proof, so a sanded grout on a polished tile can leave a dull haze if it is not sealed and wiped.',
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
          'High-performance cement grout is the upgrade inside the cement family. It is denser, less porous and more even in colour from batch to batch, so it resists staining better than standard cement grout. It still needs sealing. For a shower, it is the cement option to ask for by name, and the product data sheet should list its A118.7 rating.',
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
        type: 'heading',
        level: 2,
        text: 'Staining, sealing and maintenance',
      },
      {
        type: 'paragraph',
        content:
          'Staining in a shower comes from three sources: soap scum, mildew, and mineral deposits left by water. Hard water leaves the most visible residue. Public water in Eugene is drawn from the McKenzie River, and the EWEB 2024 testing summary gives an average hardness of 16 as calcium carbonate, with a range from 13 to 19. Hardness is a property of the water supply, so check your own utility report before you pick a grout colour.',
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
          'The grout bag is a small part of the bill. Epoxy costs more per pound than cement grout, and the labor to mix, place and clean epoxy is higher, because the working time is short and a missed patch of residue is hard to remove. The amount of grout depends on tile size, joint width and joint depth. Manufacturers publish a coverage formula and a chart for each product, and the usual estimate is the tile length plus width over the tile area, multiplied by joint width and depth, then by the product density factor. Measure the tile and the joint before you order.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Which suits a damp shower in the Willamette Valley',
      },
      {
        type: 'paragraph',
        content:
          'The Eugene normals from the National Weather Service show 40.83 inches of precipitation in an average year, and the NWS climate book lists a 4 a.m. relative humidity of 91 percent. A bathroom in the valley stays damp for hours each day. That is the case for a grout that does not absorb water, and for a membrane under the tile that does the real waterproofing. Grout cracks, and water finds the crack. The membrane is the layer that stops it. ([NWS Eugene normals](https://www.weather.gov/media/pqr/climate/2020Normals/Eugene.pdf))',
      },
      {
        type: 'paragraph',
        content:
          'In practice, epoxy is the strongest choice for a shower floor and for a wall that sees a spray every morning. A sealed high-performance cement grout works in the same places if the owner will reseal it. Both want a slope of about 1/4 inch per foot to the drain under the mortar bed, so water drains rather than pools in the joints. ([JLC, mortar bed shower floors](https://www.jlconline.com/how-to/interiors/mortar-bed-shower-floors_o))',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Glow-in-the-dark grout as an additive',
      },
      {
        type: 'paragraph',
        content:
          'Glow-in-the-dark grout is an ordinary grout with a photoluminescent additive mixed in. The additive stores light from a lamp or from daylight and releases it slowly in the dark. It is a night marker, not a light source. One manufacturer, Litokol, describes its additive as making the grout look bluish for about one hour in the dark after exposure. Laticrete sells a similar option under the SpectraLOCK Dazzle name. ([Litokol Starlike Night Vision](https://archiexpo.com/prod/litokol/product-70812-2401687.html); [Laticrete SpectraLOCK Dazzle](https://laticrete.com/products/spectralock-dazzle))',
      },
      {
        type: 'paragraph',
        content:
          'The additive works in either grout type, but the grout maker must approve it for your product. A sealer that blocks ultraviolet light can also stop the additive from charging, so check the sealer data sheet. Plan on the glow fading within an hour or so, and treat it as a feature that adds a soft accent on a night walk to the shower.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Choosing the grout for your shower',
      },
      {
        type: 'paragraph',
        content:
          'Choose the grout after the membrane, slope and drain are right, because the grout cannot fix a leak. Then match the grout to the joint width, the tile face and how much cleaning the household will do. A sealed high-performance cement grout is the lower-cost route, and epoxy is the lower-maintenance route. Both need a crew that works clean and fast.',
      },
    ],
    cta: { label: 'Get a quote', href: routes.contact },
  },
  note: {
    blocks: [
      {
        type: 'paragraph',
        content:
          'In Creswell and the other Lane County cities, a shower with a new drain, valve or membrane may need a building permit. Creswell runs its own building department and takes applications through ePermitting ([City of Creswell building](https://creswellcityor.sites.thrillshare.com/page/building)). Smile Tile is a licensed Oregon contractor, CCB #250535. Call 541-914-1249 to talk through grout choice and the shower build.',
      },
    ],
  },
}
