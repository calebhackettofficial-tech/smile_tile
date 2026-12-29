import { SiteLink } from './SiteLink'

import { type Crumb } from '@/lib/breadcrumbs'
import { breadcrumbSchema } from '@/lib/schema'
import { titleCase } from '@/lib/title-case'

import { JsonLd } from './JsonLd'
import styles from './Breadcrumbs.module.css'

/**
 * Visible breadcrumb trail, with its BreadcrumbList JSON-LD from the same trail. Pass the full
 * trail from lib/breadcrumbs.ts (Home first, current page last). The last crumb is plain text
 * with aria-current; the others are links.
 */
export function Breadcrumbs({ crumbs }: { crumbs: readonly Crumb[] }) {
  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <nav aria-label="Breadcrumb" className={styles.nav}>
        <ol className={styles.list}>
          {crumbs.map((crumb, index) => {
            const current = index === crumbs.length - 1
            return (
              <li key={crumb.path} className={styles.item}>
                {current ? (
                  <span aria-current="page" className={styles.current}>
                    {titleCase(crumb.name)}
                  </span>
                ) : (
                  <SiteLink
                    href={crumb.path}
                    color="inherit"
                    underline="hover"
                    className={styles.link}
                  >
                    {crumb.name}
                  </SiteLink>
                )}
              </li>
            )
          })}
        </ol>
      </nav>
    </>
  )
}
