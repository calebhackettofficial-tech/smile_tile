import type { CarouselProps } from '@/components/site/Carousel'

/** Homepage module-carousel: heading, two items with nav. */
export const homeCarousel: CarouselProps = {
  heading: 'Section name',
  showNav: true,
  items: [
    {
      title: 'Slide',
      text: 'A short statement about the first product goes here in about twelve words.',
      asset: 'Product photo portrait 4:5',
    },
    {
      title: 'Detail',
      text: 'A longer statement about the second product goes here, written to run for roughly twenty words—with a short clause at the end.',
      asset: 'Product photo portrait 4:5',
    },
  ],
}
