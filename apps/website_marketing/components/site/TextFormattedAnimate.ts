import type { MotionProps } from '@otesse/design-system'

/*
 * The reference's reveal directives (js/d66f3a0.js), expressed as design-system motion props:
 *   v-animate-in:          from { y: 40, autoAlpha: 0 }, 0.75 s, power4.out, once, when the element enters the viewport.
 *   v-animate-in-stagger:  the same tween on each child, 0.1 s apart.
 * Use with `<Motion preset="in-view-up" {...REVEAL} motionDelay={ms}>`.
 */

/** v-animate-in: 40 px rise, 750 ms, power4.out. */
export const REVEAL = {
  motionDistance: 40,
  motionDuration: 750,
  motionEasing: [0.23, 1, 0.32, 1],
} as const satisfies MotionProps

/** v-animate-in-stagger step, in ms. */
export const REVEAL_STAGGER = 100

/**
 * Delay for the index-th child of a staggered grid. Each child reveals as it enters the viewport, so the step
 * restarts on every row instead of growing down the grid.
 */
export function staggerDelay(index: number, columns: number, base = 0): number {
  return base + (index % columns) * REVEAL_STAGGER
}
