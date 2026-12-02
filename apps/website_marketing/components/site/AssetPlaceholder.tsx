import type { CSSProperties } from 'react'

type AssetPlaceholderProps = {
  /** What will go here, e.g. "Hero video 16:9". Shown as a small label. */
  label: string
  className?: string
  style?: CSSProperties
}

/** Marks where a real asset (image, video, 3D) will go. No asset is loaded. */
export function AssetPlaceholder({ label, className, style }: AssetPlaceholderProps) {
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
