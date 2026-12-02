import type { MaterialsAccordionProps } from '@/components/site/MaterialsAccordion'

/** Homepage signature section: the eight layers inside every shower, studs to grout. */
export const materialsContent = {
  heading: 'Inside a Smile Tile shower',
  items: [
    {
      title: 'Framing',
      description:
        'Plumb, flat walls with blocking for benches, niches, grab bars and glass. Tile only looks as straight as what is behind it.',
      mediaLabel: 'Framed shower walls with blocking 1:1',
      image: {
        src: '/images/site/process/framing-1200.webp',
        alt: 'Bathroom wall framing with fir studs, grab-bar blocking and a shower valve rough-in, square and plumb',
      },
    },
    {
      title: 'Repair',
      description:
        'Old showers often hide soft subfloor and stained studs. We cut out the rot and replace it before anything new goes in.',
      mediaLabel: 'Subfloor rot repair 1:1',
      image: {
        src: '/images/site/process/rot-repair-1200.webp',
        alt: 'Bathroom subfloor opened where an old shower came out, a new fir joist beside the drain, a moisture meter on the floor',
      },
    },
    {
      title: 'Pre-slope',
      description:
        'A mortar bed pitched a quarter inch per foot toward the drain, so water never sits under the floor.',
      mediaLabel: 'Mortar pre-slope at drain 1:1',
      image: {
        src: '/images/site/process/pre-slope-1200.webp',
        alt: 'Grey mortar bed sloping to a square drain in a shower floor, with a level on the edge',
      },
    },
    {
      title: 'Membrane',
      description:
        'A continuous waterproof layer over walls, floor, curb, bench and niche, with every seam and corner sealed.',
      mediaLabel: 'Waterproof membrane in shower 1:1',
      image: {
        src: '/images/site/process/membrane-1200.webp',
        alt: 'Sheet waterproofing membrane seamed and sealed at an inside corner of a shower',
      },
    },
    {
      title: 'Flood test',
      description:
        'We plug the drain and fill the pan, then check the water line after it sits. Tile goes on only after it passes.',
      mediaLabel: 'Shower pan flood test 1:1',
      image: {
        src: '/images/site/process/flood-test-1200.webp',
        alt: 'White shower pan around a drain grate, with a blue tape line marked on the wall above it',
      },
    },
    {
      title: 'Setting',
      description:
        'The right thinset for the tile: white for glass, large-format mortar for big porcelain, full coverage on every piece.',
      mediaLabel: 'Thinset trowel lines 1:1',
      image: {
        src: '/images/site/process/trowel-lines-1200.webp',
        alt: 'Thinset combed in even ridges on the cement board of a shower wall, a notched trowel resting below the valve',
      },
    },
    {
      title: 'Tile',
      description:
        'Layout drawn before the first cut. Centred niches, balanced cuts, joints that line up from wall to floor.',
      mediaLabel: 'Tile layout on shower wall 1:1',
      image: {
        src: '/images/site/process/tile-layout-1200.webp',
        alt: 'Large porcelain tiles set on a wall with plastic spacers between them and a level along the bottom',
      },
    },
    {
      title: 'Grout',
      description:
        'Cement, epoxy or glow-in-the-dark grout, chosen for the room, then cured and sealed where the material needs it.',
      mediaLabel: 'Grout joints close-up 1:1',
      image: {
        src: '/images/site/process/grout-joint-1200.webp',
        alt: 'Freshly grouted porcelain on a shower wall beside the valve trim, a rubber float resting on the tile',
      },
    },
  ],
} satisfies MaterialsAccordionProps
