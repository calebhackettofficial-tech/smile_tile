import type { CarouselProps } from '@/components/site/Carousel'
import { artPhotos } from '@/content/stained-glass/stained-glass'

/** Homepage details carousel: the built-in features Smile Tile frames and tiles. Real job photos only (Caleb, 2026-12-29). */
export const homeCarousel: CarouselProps = {
  heading: 'Built in',
  showNav: true,
  items: [
    {
      title: 'Niches',
      text: 'Recessed shelves framed between the studs, waterproofed, and sloped so water runs back out.',
      asset: 'Three-shelf tiled shower niche 4:5',
      image: artPhotos.vineTile,
    },
    {
      title: 'Benches',
      text: 'Built-in and corner benches, blocked into the framing and pitched toward the drain.',
      asset: 'Built-in tiled shower bench 4:5',
      image: {
        src: '/images/projects/shower-bench-dove-1200.webp',
        alt: 'Built-in corner bench in a marble-look tile shower with a hex tile floor',
      },
    },
    {
      title: 'Curbless',
      text: 'Zero-entry floors recessed into the subfloor, so the bathroom and the shower read as one room.',
      asset: 'Curbless shower entry 4:5',
      image: {
        src: '/images/projects/shower-curbless-vine-tile-1200.webp',
        alt: 'Curbless shower where the small stone floor tile meets the bathroom floor at the same height',
      },
    },
    {
      title: 'Stained glass',
      text: 'Light-up stained-glass art set into the shower wall or niche, framed and wired before the tile goes on.',
      asset: 'Back-lit stained glass panel 4:5',
      image: artPhotos.doveNiche,
    },
    {
      title: 'Heated floors',
      text: 'Heating cable laid in a mat under the tile, so the bathroom floor is warm when you step on it.',
      asset: 'Heating cable under a bathroom tile floor 4:5',
      image: {
        src: '/images/projects/heated-floor-cable-1200.webp',
        alt: 'Bathroom floor with yellow heating cable laid in a blue mat, the first floor tiles going on top',
      },
    },
  ],
}
