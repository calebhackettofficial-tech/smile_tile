import { useId } from 'react'
import {
  LOGO_AQUA,
  LOGO_GRADIENTS,
  LOGO_SHAPES,
  LOGO_TEE_PALE,
  LOGO_TEE_RIM_WIDTH,
  LOGO_TEE_SOLID_AT,
} from './logo-artwork'

/**
 * The Smile Tile logo, inline so it takes the CSS `color` of its parent (an <img> cannot).
 * Shapes and gradients are measured from the client artwork (brand/IMG_2278.PNG) by scripts/assets/logo-trace.mjs.
 * Black parts (the eye arcs, SM and the dark side of I, L and E) use currentColor: white over photos, dark on
 * off-white. I, L and E run from that ink into aqua, and the T fades in through white to aqua, as in the artwork.
 * Wordmark viewBox 7332 x 3714 (about 2:1). markOnly renders the eye arcs over the smile curve (1000 x 1000).
 */

const INK_LETTERS = ['i', 'l', 'e'] as const

export function Logo({ className, markOnly = false }: { className?: string; markOnly?: boolean }) {
  // Several logos share a page and some are display: none, which would switch off a gradient they shared.
  const id = useId()
  if (markOnly) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1000 1000"
        className={className}
        aria-hidden="true"
        focusable="false"
      >
        <g fill="currentColor" fillRule="evenodd" transform="translate(500 388) scale(0.14) translate(-3570 -346)">
          <path d={LOGO_SHAPES.eyes} />
        </g>
        <path
          d="M250 560 Q500 720 750 560"
          fill="none"
          stroke={LOGO_AQUA}
          strokeWidth={60}
          strokeLinecap="round"
        />
      </svg>
    )
  }
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="-60 -60 7332 3714"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`${id}tee`} gradientUnits="userSpaceOnUse" {...LOGO_GRADIENTS.tee}>
          <stop stopColor={LOGO_TEE_PALE} stopOpacity={0} />
          <stop offset={LOGO_TEE_SOLID_AT} stopColor={LOGO_TEE_PALE} />
          <stop offset={1} stopColor={LOGO_AQUA} />
        </linearGradient>
        <linearGradient id={`${id}rim`} gradientUnits="userSpaceOnUse" {...LOGO_GRADIENTS.tee}>
          <stop stopColor={LOGO_AQUA} stopOpacity={0} />
          <stop offset={1} stopColor={LOGO_AQUA} />
        </linearGradient>
        {INK_LETTERS.map((letter) => (
          <linearGradient key={letter} id={id + letter} gradientUnits="userSpaceOnUse" {...LOGO_GRADIENTS[letter]}>
            <stop stopColor="currentColor" />
            <stop offset={1} stopColor={LOGO_AQUA} />
          </linearGradient>
        ))}
      </defs>
      <g fillRule="evenodd">
        <path fill="currentColor" d={LOGO_SHAPES.sm} />
        <path fill="currentColor" d={LOGO_SHAPES.eyes} />
        <path fill={`url(#${id}tee)`} d={LOGO_SHAPES.tee} />
        <path fill="none" stroke={`url(#${id}rim)`} strokeWidth={LOGO_TEE_RIM_WIDTH} d={LOGO_SHAPES.teeRim} />
        {INK_LETTERS.map((letter) => (
          <path key={letter} fill={`url(#${id + letter})`} d={LOGO_SHAPES[letter]} />
        ))}
      </g>
    </svg>
  )
}
