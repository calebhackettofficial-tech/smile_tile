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
      image: {
        src: '/images/site/home/carousel-1-1200.webp',
        alt: 'Tiled shower niche with a small glass mosaic back panel in a room of large porcelain tile',
      },
    },
    {
      title: 'Benches',
      text: 'Built-in and corner benches, blocked into the framing and pitched toward the drain.',
      asset: 'Built-in tiled shower bench 4:5',
      image: {
        src: '/images/site/home/carousel-2-1200.webp',
        alt: 'Built-in tile bench in a walk-in shower with a mosaic front edge beside a window',
      },
    },
    {
      title: 'Curbless',
      text: 'Zero-entry floors recessed into the subfloor, so the bathroom and the shower read as one room.',
      asset: 'Curbless shower entry 4:5',
      image: {
        src: '/images/site/home/carousel-3-1200.webp',
        alt: 'Curbless shower entry with a porcelain floor sloping to a linear drain beside a glass screen',
      },
    },
    {
      title: 'Glow grout',
      text: 'Photoluminescent grout that holds a soft light after dark. A night light built into the joints.',
      asset: 'Glow-in-the-dark grout at dusk 4:5',
      image: {
        src: '/images/site/home/carousel-4-1200.webp',
        alt: 'Dark tiled shower wall at dusk with pale grout lines that glow faintly green and blue',
      },
    },
  ],
}
