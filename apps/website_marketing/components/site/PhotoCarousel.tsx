'use client'

/**
 * Case-study photo carousel (owner 2026-12-04: "more pictures, carousel"). The design-system Carousel
 * (image variant): one photo at a time with arrows, dots, thumbnails and a lightbox.
 * Add photos to a study's `outcome.gallery` (content/projects/case-studies.ts) and they appear here.
 */

import { Carousel as DsCarousel } from '@otesse/design-system'

import type { SiteImage } from '@/components/site/AssetPlaceholder'

import styles from './PhotoCarousel.module.css'

export type PhotoCarouselProps = {
  photos: readonly SiteImage[]
  /** Accessible name for the carousel region. */
  label: string
}

export function PhotoCarousel({ photos, label }: PhotoCarouselProps) {
  return (
    <section className={styles.section} aria-label={label}>
      <DsCarousel
        variant="image"
        items={photos.map((photo) => ({ id: photo.src, src: photo.src, alt: photo.alt }))}
        aspectRatio="portrait"
        navigation
        arrowPosition="overlay"
        pagination
        showLightbox
        loop
        ariaLabel={label}
        classNames={{ slide: styles.slide, thumbnails: styles.thumbnails }}
      />
    </section>
  )
}
