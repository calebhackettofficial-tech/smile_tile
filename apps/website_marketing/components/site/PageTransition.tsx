'use client'

import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

import { gsap, prefersReducedMotion } from '@/lib/gsap'

import styles from './PageTransition.module.css'

/**
 * Page change (owner 2026-12-02): tiles lay across the screen in a diagonal wave from the top left,
 * the next page loads under them, then they lift away in the same wave. Internal link clicks are
 * caught in the capture phase (before next/link), so the cover is down before the route changes.
 * Back/forward, modified clicks, new tabs, hash links and reduced motion navigate normally.
 *
 * Look (owner 2026-12-07): honed travertine-look stone tiles in grout, each tile showing its own
 * patch of grain. Tiles stay square; the bottom row runs past the screen edge.
 */

/** Stable 0..1 value per tile, so shade and stone grain differ tile to tile but not render to render. */
function noise(i: number, salt: number): number {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453
  return x - Math.floor(x)
}

/** Target tile edge in CSS px; the grid fits whole tiles to the viewport. */
const TILE = 132
const IN_S = 0.22
const OUT_S = 0.26
const WAVE_IN_S = 0.16
const WAVE_OUT_S = 0.2
/** Never leave the cover down if the route stalls. */
const COVER_TIMEOUT_MS = 6000

/** Square tiles of edge `cell`: rows of that height run past the bottom edge. */
type Grid = { cols: number; rows: number; cell: number }

function gridFor(width: number, height: number): Grid {
  const cols = Math.max(4, Math.round(width / TILE))
  const cell = width / cols
  return { cols, rows: Math.ceil(height / cell), cell }
}

function internalHref(event: MouseEvent): string | null {
  if (event.defaultPrevented || event.button !== 0) return null
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return null
  const anchor = (event.target as Element | null)?.closest?.('a[href]')
  if (!(anchor instanceof HTMLAnchorElement)) return null
  if (anchor.target && anchor.target !== '_self') return null
  if (anchor.hasAttribute('download')) return null
  const url = new URL(anchor.href, window.location.href)
  if (url.origin !== window.location.origin) return null
  // Same page (or only the hash differs): let the browser scroll.
  if (url.pathname === window.location.pathname && url.search === window.location.search)
    return null
  return url.pathname + url.search + url.hash
}

export function PageTransition() {
  const router = useRouter()
  const pathname = usePathname()
  const rootRef = useRef<HTMLDivElement>(null)
  const [grid, setGrid] = useState<Grid | null>(null)
  const gridRef = useRef<Grid | null>(null)
  const coveringRef = useRef(false)
  const timeoutRef = useRef(0)

  const tiles = () => rootRef.current?.querySelectorAll<HTMLElement>(`.${styles.tile}`) ?? []

  // Lift the tiles once the new route has rendered.
  useEffect(() => {
    if (!coveringRef.current) return
    window.clearTimeout(timeoutRef.current)
    const frame = window.requestAnimationFrame(() => {
      const root = rootRef.current
      const grid = gridRef.current
      if (!root || !grid) return
      gsap.to(tiles(), {
        scale: 0.86,
        opacity: 0,
        y: 10,
        duration: OUT_S,
        ease: 'power3.inOut',
        stagger: { grid: [grid.rows, grid.cols], from: 'start', amount: WAVE_OUT_S },
        onComplete: () => {
          coveringRef.current = false
          root.dataset['active'] = 'false'
        },
      })
    })
    return () => window.cancelAnimationFrame(frame)
  }, [pathname])

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (prefersReducedMotion()) return
      const href = internalHref(event)
      if (!href) return
      event.preventDefault()
      if (coveringRef.current) return
      coveringRef.current = true
      router.prefetch(href)
      const next = gridFor(window.innerWidth, window.innerHeight)
      gridRef.current = next
      setGrid(next)
      window.requestAnimationFrame(() => {
        const root = rootRef.current
        if (!root) {
          coveringRef.current = false
          router.push(href)
          return
        }
        root.dataset['active'] = 'true'
        gsap.killTweensOf(tiles())
        gsap.fromTo(
          tiles(),
          { scale: 1.18, opacity: 0, y: -12 },
          {
            scale: 1,
            opacity: 1,
            y: 0,
            duration: IN_S + 0.06,
            ease: 'power3.out',
            stagger: { grid: [next.rows, next.cols], from: 'start', amount: WAVE_IN_S },
            onComplete: () => {
              router.push(href)
              timeoutRef.current = window.setTimeout(() => {
                gsap.to(tiles(), { scale: 0, opacity: 0, duration: OUT_S, ease: 'power3.inOut' })
                coveringRef.current = false
                root.dataset['active'] = 'false'
              }, COVER_TIMEOUT_MS)
            },
          }
        )
      })
    }
    document.addEventListener('click', onClick, true)
    return () => {
      document.removeEventListener('click', onClick, true)
      window.clearTimeout(timeoutRef.current)
    }
  }, [router])

  return (
    <>
      <div ref={rootRef} className={styles.root} data-active="false" aria-hidden="true">
        {grid && (
          <div
            className={styles.grid}
            style={{
              gridTemplateColumns: `repeat(${grid.cols}, 1fr)`,
              gridTemplateRows: `repeat(${grid.rows}, ${grid.cell}px)`,
            }}
          >
            {Array.from({ length: grid.cols * grid.rows }, (_, i) => (
              <span
                key={i}
                className={styles.tile}
                style={{
                  ['--shade' as string]: noise(i, 1).toFixed(3),
                  ['--grain-x' as string]: `${Math.round(noise(i, 2) * 100)}%`,
                  ['--grain-y' as string]: `${Math.round(noise(i, 3) * 100)}%`,
                }}
              />
            ))}
          </div>
        )}
      </div>
    </>
  )
}
