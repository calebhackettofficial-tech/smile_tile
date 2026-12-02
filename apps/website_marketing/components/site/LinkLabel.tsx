import type { ReactNode } from 'react'

/**
 * Visible link text, plus a visually hidden "(opens in new tab)" for external links. Used as the children of
 * the design-system Link: a fragment (not a bare string) stops the library from replacing the accessible name
 * with its own aria-label, so the visible text stays inside the name (WCAG 2.5.3). The library's own hidden
 * suffix only renders with its external icon on, which the site turns off.
 */
export function LinkLabel({ children, external }: { children: ReactNode; external: boolean }) {
  return (
    <>
      {children}
      {external ? <span className="sr-only"> (opens in new tab)</span> : null}
    </>
  )
}
