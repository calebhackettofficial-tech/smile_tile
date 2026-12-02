'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

import { handoffScrollY } from '@/components/site/headerHandoff'

/**
 * Page scrollbar (owner 2026-12-02): transparent track, a thin thumb that widens while the pointer is
 * over the scrollbar column. Chromium cannot style the thumb from a hover on the track, so this marks
 * <html data-scrollbar-hover> while the pointer sits in the column; app/globals.css does the rest.
 * Fine pointers only; touch devices use overlay scrollbars and never get the attribute.
 *
 * On a page that opens on a photo hero, the scrollbar is hidden (<html data-scrollbar-hidden>) until
 * the header hands off (components/site/headerHandoff), so the photo runs to the window edge.
 * Past that same point every page gets <html data-past-hero>; the header breadcrumb shows only then
 * (owner 2026-12-02: no breadcrumb while the hero is on screen; Breadcrumbs.module.css).
 */
const LOGO_BOTTOM = 80

export function ScrollbarHover() {
  const pathname = usePathname()

  useEffect(() => {
    const root = document.documentElement
    const hasPhotoHero = () => document.querySelector('main section[data-header-on-image="true"]') !== null
    let frame = 0
    const update = () => {
      frame = 0
      const past = window.scrollY > handoffScrollY(LOGO_BOTTOM)
      if (past) root.setAttribute('data-past-hero', '')
      else root.removeAttribute('data-past-hero')
      if (hasPhotoHero() && !past) root.setAttribute('data-scrollbar-hidden', '')
      else root.removeAttribute('data-scrollbar-hidden')
    }
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
      root.removeAttribute('data-scrollbar-hidden')
      root.removeAttribute('data-past-hero')
    }
  }, [pathname])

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
