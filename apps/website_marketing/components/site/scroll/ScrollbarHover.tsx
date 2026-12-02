'use client'

import { useEffect } from 'react'

/**
 * Page scrollbar (owner 2026-12-02): transparent track, a thin thumb that widens while the pointer is
 * over the scrollbar column. Chromium cannot style the thumb from a hover on the track, so this marks
 * <html data-scrollbar-hover> while the pointer sits in the column; app/globals.css does the rest.
 * Fine pointers only; touch devices use overlay scrollbars and never get the attribute.
 */
export function ScrollbarHover() {
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    const root = document.documentElement
    let frame = 0
    let lastX = 0

    const update = () => {
      frame = 0
      const column = window.innerWidth - root.clientWidth
      const over = column > 0 && lastX >= root.clientWidth
      if (over) root.setAttribute('data-scrollbar-hover', '')
      else root.removeAttribute('data-scrollbar-hover')
    }
    const onMove = (event: PointerEvent) => {
      lastX = event.clientX
      if (!frame) frame = window.requestAnimationFrame(update)
    }
    const onLeave = () => root.removeAttribute('data-scrollbar-hover')

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerleave', onLeave)
    return () => {
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
      if (frame) window.cancelAnimationFrame(frame)
      root.removeAttribute('data-scrollbar-hover')
    }
  }, [])

  return null
}
