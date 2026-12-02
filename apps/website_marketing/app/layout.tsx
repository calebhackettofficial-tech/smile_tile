import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import type { ReactNode } from 'react'
import '@otesse/design-system/styles'
import './globals.css'

const sans = Inter({ subsets: ['latin'], weight: ['300', '400'], variable: '--font-site-sans' })
const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['400'], variable: '--font-site-mono' })

export const metadata: Metadata = {
  title: 'Smile Tile',
  robots: { index: false, follow: false },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  )
}
