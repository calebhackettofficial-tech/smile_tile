import Image, { getImageProps } from 'next/image'
import type { CSSProperties } from 'react'

/** A real image for an asset slot. `src` is a path under /public (graded WebP from scripts/assets). */
export type SiteImage = {
  src: string
  alt: string
  /** Upright (9:16) version, full screen height, for phones held upright (PHONE_QUERY). */
  phoneSrc?: string
  /** CSS object-position, e.g. '50% 30%'. Defaults to centre. */
  position?: string
  /** Set on the hero / first-viewport image only. */
  priority?: boolean
}

/** A phone held upright: where `phoneSrc` images and videos are used. */
export const PHONE_QUERY = '(max-width: 767px) and (orientation: portrait)'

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

/** The image itself; with `phoneSrc`, a <picture> so each screen downloads only its own version. */
function SlotImage({ image, sizes }: { image: SiteImage; sizes: string }) {
  const { src, phoneSrc, alt, position = '50% 50%', priority = false } = image
  const common = {
    alt,
    fill: true,
    priority,
    style: { objectFit: 'cover', objectPosition: position },
  } as const
  if (!phoneSrc) return <Image {...common} src={src} alt={alt} sizes={sizes} />
  const wide = getImageProps({ ...common, src, sizes }).props
  // Drawn at screen height, so a 9:16 image is about 57vh wide.
  const phone = getImageProps({ ...common, src: phoneSrc, sizes: '57vh' }).props
  return (
    <picture>
      <source media={PHONE_QUERY} srcSet={phone.srcSet} sizes={phone.sizes} />
      <img {...wide} alt={alt} />
    </picture>
  )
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
        <SlotImage image={image} sizes={sizes} />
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
