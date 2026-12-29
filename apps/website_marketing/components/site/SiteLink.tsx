'use client'

import { Link } from '@otesse/design-system'
import NextLink from 'next/link'
import type { ComponentProps } from 'react'
import { titleCase } from '@/lib/title-case'

type SiteLinkProps = Omit<ComponentProps<typeof Link>, 'linkComponent'>

/**
 * The design-system Link wired to next/link, for server components. Server files must not import
 * the design-system root directly: its barrel pulls in optional client-only peers (map drawing).
 * Its links are menus, trails and lists, so plain text renders in title capitals.
 */
export function SiteLink({ children, ...props }: SiteLinkProps) {
  return (
    <Link linkComponent={NextLink} {...props}>
      {typeof children === 'string' ? titleCase(children) : children}
    </Link>
  )
}
