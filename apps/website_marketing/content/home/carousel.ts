import type { CarouselProps } from '@/components/site/Carousel'

/** Homepage details carousel: the built-in features Smile Tile frames and tiles. */
export const homeCarousel: CarouselProps = {
  heading: 'Built in',
  showNav: true,
  items: [
    {
      title: 'Niches',
      text: 'Recessed shelves framed between the studs, waterproofed, and sloped so water runs back out.',
      asset: 'Tiled shower niche beside a stained-glass panel 4:5',
      image: {
        src: '/images/site/services/pair-01-tall-1200.webp',
        alt: 'Recessed shower niche in dark tile beside a tall back-lit stained-glass fern panel',
      },
    },
    {
      title: 'Benches',
      text: 'Built-in and corner benches, blocked into the framing and pitched toward the drain.',
      asset: 'Built-in tiled shower bench 4:5',
      image: {
        src: '/images/site/services/detail-10-1200.webp',
        alt: 'Tiled shower bench with a rounded front edge beside a glass screen',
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
      title: 'Stained glass',
      text: 'Light-up stained-glass art set into the shower wall or niche, framed and wired before the tile goes on.',
      asset: 'Back-lit stained glass panel 4:5',
      image: {
        src: '/images/site/services/detail-06-1200.webp',
        alt: 'Back-lit stained glass river panel with blue and grey ribbons of glass',
      },
    },
  ],
}
