import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import type { ReactNode } from 'react'
import '@otesse/design-system/styles'
import './globals.css'
import { JsonLd } from '@/components/site/JsonLd'
import { businessSchema } from '@/lib/schema'
import { site } from '@/lib/site'

const sans = Inter({ subsets: ['latin'], weight: ['300', '400'], variable: '--font-site-sans' })
const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['400'], variable: '--font-site-mono' })

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'Smile Tile | Tile and bathroom remodeling in Lane County, Oregon',
    template: '%s | Smile Tile',
  },
  description:
    'Custom tile showers, bathroom and kitchen remodeling, and mosaic and glass tile art from Smile Tile Inc. Licensed Oregon contractor (CCB #250535) in Creswell.',
  robots: { index: false, follow: false },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>
        <JsonLd data={businessSchema()} />
        {children}
      </body>
    </html>
  )
}
