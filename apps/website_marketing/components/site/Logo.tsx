import { useId } from 'react'

/**
 * The Smile Tile logo, inline so it takes the CSS `color` of its parent (an <img> cannot).
 * Mark: a solid rounded tile with the eyes and the smile cut out, so it reads the same on a photo,
 * on off-white and inside the dark nav pill. One colour: currentColor.
 * Artwork matches public/brand/logo.svg (viewBox 552 x 92, about 6:1).
 */
export function Logo({ className, markOnly = false }: { className?: string; markOnly?: boolean }) {
  const maskId = `logo-cut-${useId().replace(/:/g, '')}`
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={markOnly ? '10 23 80 80' : '10 23 544 80'}
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="120">
          <rect x="10" y="23" width="80" height="80" rx="11" fill="#fff" />
          <path
            d="M28 51Q36 43 44 51M56 51Q64 43 72 51"
            fill="none"
            stroke="#000"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <path d="M30 66Q50 92 70 66" fill="none" stroke="#000" strokeWidth="8.5" strokeLinecap="round" />
        </mask>
      </defs>
      <rect x="10" y="23" width="80" height="80" rx="11" fill="currentColor" mask={`url(#${maskId})`} />
      {markOnly ? null : (
        <g
          transform="translate(120 33)"
          fill="none"
          stroke="currentColor"
          strokeWidth="8"
          strokeLinecap="square"
          strokeMiterlimit="10"
        >
          <path d="M40 10C40 6 34 4 22 4C10 4 4 8 4 16C4 24 10 28 22 30C34 32 40 36 40 44C40 52 34 56 22 56C10 56 4 52 4 48" />
          <path
            d="M56 0H64V3L82 32.5L100 3V0H108V60H100V18.2L85.4 42.1H78.6L64 18.2V60H56Z"
            fill="currentColor"
            stroke="none"
          />
          <path d="M124 4V56M144 4V56H174M226 4H194V56H226M194 30H220M274 4H306M290 4V56M326 4V56M346 4V56H376M428 4H396V56H428M396 30H422" />
        </g>
      )}
    </svg>
  )
}
