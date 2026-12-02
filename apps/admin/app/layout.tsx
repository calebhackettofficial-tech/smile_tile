import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import '@otesse/design-system/styles'
import './globals.css'

// Internal operator app: never indexed.
export const metadata: Metadata = {
  title: 'Smile Tile Admin',
  robots: { index: false, follow: false },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
