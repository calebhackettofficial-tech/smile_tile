import type { CarouselProps } from '@/components/site/Carousel'

/** Homepage details carousel: the built-in features Smile Tile frames and tiles. */
export const homeCarousel: CarouselProps = {
  heading: 'Built in',
  showNav: true,
  items: [
    {
      title: 'Niches',
      text: 'Recessed shelves framed between the studs, waterproofed, and sloped so water runs back out.',
      asset: 'Tiled shower niche with mosaic back 4:5',
    },
    {
      title: 'Benches',
      text: 'Built-in and corner benches, blocked into the framing and pitched toward the drain.',
      asset: 'Built-in tiled shower bench 4:5',
    },
    {
      title: 'Curbless',
      text: 'Zero-entry floors recessed into the subfloor, so the bathroom and the shower read as one room.',
      asset: 'Curbless shower entry 4:5',
    },
    {
      title: 'Glow grout',
      text: 'Photoluminescent grout that holds a soft light after dark. A night light built into the joints.',
      asset: 'Glow-in-the-dark grout at dusk 4:5',
    },
  ],
}
