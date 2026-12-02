/**
 * When the top-left logo hands off to the compact header (owner 2026-12-02: the logo must never blend
 * into the page). The logo is white over a photo hero and dark on off-white pages, so it has to leave
 * while it still sits on the hero: the handoff happens when the hero's bottom edge comes within
 * `logoBottom + HANDOFF_MARGIN` px of the viewport top. The margin covers the logo's fade so it is gone
 * before the hero edge reaches it.
 *
 * Hero = the first section in <main> (the first module on every page). Without one, one viewport.
 */
export const HANDOFF_MARGIN = 120

export function handoffScrollY(logoBottom: number): number {
  const hero = document.querySelector('main section')
  const heroBottom = hero
    ? hero.getBoundingClientRect().bottom + window.scrollY
    : window.innerHeight
  return Math.max(0, heroBottom - logoBottom - HANDOFF_MARGIN)
}
