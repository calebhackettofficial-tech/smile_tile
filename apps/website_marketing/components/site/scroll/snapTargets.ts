import { SCROLL_TUNING } from './scrollConfig'

/** Attribute marking a top-level page module as a snap target. */
export const SNAP_ATTRIBUTE = 'data-snap'

/**
 * One query of the page's top-level sections. A module is a snap target when its height is between
 * snapMinHeight and snapMaxHeight viewports, so it fits on screen. Taller modules and shorter ones
 * lose the marker. Call on mount, on resize and after ScrollTrigger refresh.
 */
export function markSnapTargets(): void {
  const vh = window.innerHeight
  document.querySelectorAll<HTMLElement>('main section').forEach((section) => {
    if (section.parentElement?.closest('section')) return
    const height = section.getBoundingClientRect().height
    const isTarget =
      height >= SCROLL_TUNING.snapMinHeight * vh && height <= SCROLL_TUNING.snapMaxHeight * vh
    if (isTarget) {
      section.setAttribute(SNAP_ATTRIBUTE, '')
    } else {
      section.removeAttribute(SNAP_ATTRIBUTE)
    }
  })
}

/** Snap targets currently marked on the page. */
export function getSnapTargets(): HTMLElement[] {
  return Array.from(document.querySelectorAll<HTMLElement>(`[${SNAP_ATTRIBUTE}]`))
}

/** Removes every snap marker, used on teardown. */
export function clearSnapTargets(): void {
  getSnapTargets().forEach((section) => section.removeAttribute(SNAP_ATTRIBUTE))
}
