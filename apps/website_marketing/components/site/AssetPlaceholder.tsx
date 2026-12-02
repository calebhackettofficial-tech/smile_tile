import Image from 'next/image'
import type { CSSProperties } from 'react'

/** A real image for an asset slot. `src` is a path under /public (graded WebP from scripts/assets). */
export type SiteImage = {
  src: string
  alt: string
  /** CSS object-position, e.g. '50% 30%'. Defaults to centre. */
  position?: string
  /** Set on the hero / first-viewport image only. */
  priority?: boolean
}

type AssetPlaceholderProps = {
  /** What goes here, e.g. "Hero image 16:9". Shown as a small label while there is no image. */
  label: string
  /** When set, the slot renders this image (fill, cover) instead of the grey placeholder. */
  image?: SiteImage | undefined
  /** Responsive sizes hint for next/image. */
  sizes?: string
  className?: string
  style?: CSSProperties
}

/** An asset slot: renders `image` when given, otherwise a labelled grey box marking where it goes. */
export function AssetPlaceholder({
  label,
  image,
  sizes = '100vw',
  className,
  style,
}: AssetPlaceholderProps) {
  if (image) {
    return (
      <div
        data-asset={label}
        className={className}
        style={{
          position: 'relative',
          overflow: 'hidden',
          backgroundColor: 'var(--color-grey4)',
          ...style,
        }}
      >
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          priority={image.priority ?? false}
          style={{ objectFit: 'cover', objectPosition: image.position ?? '50% 50%' }}
        />
      </div>
    )
  }
  return (
    <div
      aria-hidden="true"
      data-asset-placeholder={label}
      className={className}
      style={{
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: 'var(--color-grey3)',
        ...style,
      }}
    >
      <span
        style={{
          // Centred so large corner radii (40-80px) never clip the label.
          position: 'absolute',
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -50%)',
          maxWidth: '80%',
          textAlign: 'center',
          fontFamily: 'var(--site-font-secondary)',
          fontSize: 'var(--size-caption)',
          textTransform: 'uppercase',
          color: 'var(--color-grey1)',
          opacity: 0.6,
        }}
      >
        {label}
      </span>
    </div>
  )
}
