import { SiteLink } from './SiteLink'

import styles from './SkipLink.module.css'

/**
 * First focusable element on every page. Jumps over the header to the page's <main id="main-content">.
 * Built on the design-system Link (through SiteLink) so it is not a custom control.
 */
export function SkipLink() {
  return (
    <SiteLink href="#main-content" color="inherit" underline="never" className={styles.skip}>
      Skip to main content
    </SiteLink>
  )
}
