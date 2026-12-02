/**
 * Tuning for the site's scroll easing. Change the numbers here and nowhere else.
 *
 * smoothDuration: seconds one mouse-wheel gesture takes to ease out.
 * snapDuration:   seconds the section "click" takes to ease to its resting position.
 * snapThreshold:  fraction of the viewport height. The settle engages only when a module's
 *                 current top is within this distance of its centred resting top.
 * snapMinHeight:  a module is a snap target only when at least this fraction of the viewport
 *                 height tall. Shorter modules never snap.
 * snapMaxHeight:  a module taller than this fraction of the viewport never snaps (long text).
 * snapIdleMs:     milliseconds with no scrolling before the settle check runs.
 */
export const SCROLL_TUNING = {
  smoothDuration: 1.15,
  snapDuration: 0.8,
  snapThreshold: 0.25,
  snapMinHeight: 0.6,
  snapMaxHeight: 1,
  snapIdleMs: 150,
} as const

/** Expo out: fast start, long soft landing. Used for the wheel smoothing. */
export const expoOut = (t: number): number => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t))

/** Quart out: a gentler landing than expo, used for the section snap. */
export const quartOut = (t: number): number => 1 - Math.pow(1 - t, 4)
