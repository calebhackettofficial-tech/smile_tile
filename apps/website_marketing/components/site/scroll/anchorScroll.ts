import type Lenis from 'lenis'

import { SCROLL_TUNING, expoOut } from './scrollConfig'

let activeLenis: Lenis | null = null

/** SmoothScroll registers its Lenis instance here while it runs. Null under reduced motion. */
export function setActiveLenis(lenis: Lenis | null): void {
  activeLenis = lenis
}

/**
 * Scrolls so the element's top sits `offsetPx` below the viewport top (clears the floating header).
 * Eased through Lenis when it runs; otherwise a plain jump, which is what reduced motion asks for.
 */
export function scrollToAnchor(element: HTMLElement, offsetPx: number): void {
  if (activeLenis) {
    activeLenis.scrollTo(element, {
      offset: -offsetPx,
      duration: SCROLL_TUNING.smoothDuration,
      easing: expoOut,
    })
    return
  }
  const top = element.getBoundingClientRect().top + window.scrollY - offsetPx
  window.scrollTo({ top, behavior: 'auto' })
}
