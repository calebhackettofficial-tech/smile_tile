import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import '@otesse/design-system/styles'
import './globals.css'

export const metadata: Metadata = { title: 'Smile Tile' }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
