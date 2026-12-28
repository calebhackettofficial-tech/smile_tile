import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import type { ReactNode } from 'react'
import '@otesse/design-system/styles'
import './globals.css'
import { Analytics } from '@/components/site/Analytics'
import { JsonLd } from '@/components/site/JsonLd'
import { PageTransition } from '@/components/site/PageTransition'
import { SmoothScroll } from '@/components/site/scroll/SmoothScroll'
import { ScrollbarHover } from '@/components/site/scroll/ScrollbarHover'
import { SkipLink } from '@/components/site/SkipLink'
import {
  absoluteUrl,
  DEFAULT_SHARE_IMAGE,
  GOOGLE_SITE_VERIFICATION,
  SITE_INDEXABLE,
} from '@/lib/seo'
import { businessSchema } from '@/lib/schema'
import { site } from '@/lib/site'

const sans = Inter({ subsets: ['latin'], weight: ['300', '400'], variable: '--font-site-sans' })
const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['400'], variable: '--font-site-mono' })

/** Edge-to-edge on notched phones; the header and footer pad with env(safe-area-inset-*). */
export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover' }

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'Smile Tile | Tile and bathroom remodels, Lane County',
    template: '%s | Smile Tile',
  },
  description:
    'Custom tile showers, bathroom and kitchen remodeling, and stained glass and tile art from Smile Tile Inc. Licensed Oregon contractor (CCB #' + site.license.number + ') in Creswell.',
  openGraph: {
    type: 'website',
    siteName: site.name,
    locale: 'en_US',
    images: [{ url: absoluteUrl(DEFAULT_SHARE_IMAGE), width: 1200, height: 630 }],
  },
  robots: { index: SITE_INDEXABLE, follow: SITE_INDEXABLE },
  ...(GOOGLE_SITE_VERIFICATION ? { verification: { google: GOOGLE_SITE_VERIFICATION } } : {}),
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>
        <SmoothScroll />
        <ScrollbarHover />
        <PageTransition />
        <SkipLink />
        <JsonLd data={businessSchema()} />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
