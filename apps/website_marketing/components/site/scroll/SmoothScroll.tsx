'use client'

import Lenis from 'lenis'
import { usePathname } from 'next/navigation'
import { useEffect, useSyncExternalStore } from 'react'
import { ScrollTrigger, gsap } from '@/lib/gsap'
import { SCROLL_TUNING, expoOut, quartOut } from './scrollConfig'
import { setActiveLenis } from './anchorScroll'
import { clearSnapTargets, getSnapTargets, markSnapTargets } from './snapTargets'

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'
const FINE_POINTER_QUERY = '(hover: hover) and (pointer: fine)'

function subscribeReducedMotion(onChange: () => void): () => void {
  const query = window.matchMedia(REDUCED_MOTION_QUERY)
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

const readReducedMotion = (): boolean => window.matchMedia(REDUCED_MOTION_QUERY).matches
const serverReducedMotion = (): boolean => false

/** The page is locked (mobile menu, any overlay that sets body overflow hidden). */
const isBodyLocked = (): boolean => document.body.style.overflow === 'hidden'

/**
 * Site-wide eased scrolling (Lenis, synced to GSAP's ticker and ScrollTrigger) plus the section
 * "click": after a wheel gesture settles, a snap-target module that sits near its centred resting
 * position eases into place. Renders nothing.
 *
 * Off under prefers-reduced-motion. Snap only on fine pointers (desktop), never while the page is
 * locked. Touch keeps native momentum; keyboard, anchor and focus scrolling are native and never arm
 * the snap, because only wheel input arms it.
 */
export function SmoothScroll() {
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    readReducedMotion,
    serverReducedMotion
  )

  // Client-side navigation swaps the page's sections; mark the new ones once they have rendered.
  const pathname = usePathname()
  useEffect(() => {
    if (reducedMotion) return
    const frame = window.requestAnimationFrame(markSnapTargets)
    return () => window.cancelAnimationFrame(frame)
  }, [pathname, reducedMotion])

  useEffect(() => {
    if (reducedMotion) return

    const finePointer = window.matchMedia(FINE_POINTER_QUERY)
    const lenis = new Lenis({
      duration: SCROLL_TUNING.smoothDuration,
      easing: expoOut,
      smoothWheel: true,
      syncTouch: false,
      anchors: false,
      allowNestedScroll: true,
    })

    setActiveLenis(lenis)
    const onLenisScroll = () => ScrollTrigger.update()
    const onTick = (time: number) => lenis.raf(time * 1000)
    lenis.on('scroll', onLenisScroll)
    gsap.ticker.add(onTick)
    gsap.ticker.lagSmoothing(0)

    // Pause smoothing and snapping while the page is locked; resume when the lock lifts.
    const syncLock = () => {
      if (isBodyLocked()) lenis.stop()
      else lenis.start()
    }
    const lockObserver = new MutationObserver(syncLock)
    lockObserver.observe(document.body, { attributes: true, attributeFilter: ['style'] })
    syncLock()

    const snapAllowed = (): boolean => finePointer.matches && !isBodyLocked()

    // Snap: a module's resting top is centred in the viewport (a full-height module rests at 0).
    let idleTimer: number | undefined
    let armed = false

    const settle = () => {
      idleTimer = undefined
      if (!armed) return
      if (!snapAllowed()) {
        armed = false
        return
      }
      // A smooth scroll is still running; check again once it lands.
      if (lenis.isScrolling === 'smooth') {
        scheduleSettle()
        return
      }
      armed = false

      // Image loads shift heights; re-mark so late sections count (one query per wheel idle).
      markSnapTargets()
      const vh = window.innerHeight
      let best: { top: number; distance: number } | null = null
      for (const section of getSnapTargets()) {
        const rect = section.getBoundingClientRect()
        const restTop = window.scrollY + rect.top - (vh - rect.height) / 2
        const distance = Math.abs(rect.top - (vh - rect.height) / 2)
        if (distance > SCROLL_TUNING.snapThreshold * vh) continue
        if (!best || distance < best.distance) best = { top: restTop, distance }
      }
      if (best && best.distance > 1) {
        lenis.scrollTo(best.top, {
          duration: SCROLL_TUNING.snapDuration,
          easing: quartOut,
        })
      }
    }

    function scheduleSettle() {
      window.clearTimeout(idleTimer)
      idleTimer = window.setTimeout(settle, SCROLL_TUNING.snapIdleMs)
    }

    const onWheel = () => {
      if (!snapAllowed()) return
      armed = true
      scheduleSettle()
    }
    const onScroll = () => {
      if (armed) scheduleSettle()
    }

    markSnapTargets()
    let resizeTimer: number | undefined
    const onResize = () => {
      window.clearTimeout(resizeTimer)
      resizeTimer = window.setTimeout(markSnapTargets, 150)
    }

    window.addEventListener('wheel', onWheel, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    ScrollTrigger.addEventListener('refresh', markSnapTargets)

    return () => {
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      ScrollTrigger.removeEventListener('refresh', markSnapTargets)
      window.clearTimeout(idleTimer)
      window.clearTimeout(resizeTimer)
      lockObserver.disconnect()
      gsap.ticker.remove(onTick)
      gsap.ticker.lagSmoothing(500, 33)
      setActiveLenis(null)
      lenis.destroy()
      clearSnapTargets()
    }
  }, [reducedMotion])

  return null
}
