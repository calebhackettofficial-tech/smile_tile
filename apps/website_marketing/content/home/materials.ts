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
    },
    {
      title: 'Repair',
      description:
        'Old showers often hide soft subfloor and stained studs. We cut out the rot and replace it before anything new goes in.',
      mediaLabel: 'Subfloor rot repair 1:1',
    },
    {
      title: 'Pre-slope',
      description:
        'A mortar bed pitched a quarter inch per foot toward the drain, so water never sits under the floor.',
      mediaLabel: 'Mortar pre-slope at drain 1:1',
    },
    {
      title: 'Membrane',
      description:
        'A continuous waterproof layer over walls, floor, curb, bench and niche, with every seam and corner sealed.',
      mediaLabel: 'Waterproof membrane in shower 1:1',
    },
    {
      title: 'Flood test',
      description:
        'We plug the drain and fill the pan, then check the water line after it sits. Tile goes on only after it passes.',
      mediaLabel: 'Shower pan flood test 1:1',
    },
    {
      title: 'Setting',
      description:
        'The right thinset for the tile: white for glass, large-format mortar for big porcelain, full coverage on every piece.',
      mediaLabel: 'Thinset trowel lines 1:1',
    },
    {
      title: 'Tile',
      description:
        'Layout drawn before the first cut. Centred niches, balanced cuts, joints that line up from wall to floor.',
      mediaLabel: 'Tile layout on shower wall 1:1',
    },
    {
      title: 'Grout',
      description:
        'Cement, epoxy or glow-in-the-dark grout, chosen for the room, then cured and sealed where the material needs it.',
      mediaLabel: 'Grout joints close-up 1:1',
    },
  ],
} satisfies MaterialsAccordionProps
