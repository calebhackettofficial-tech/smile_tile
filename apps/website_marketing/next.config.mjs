import path from 'node:path'
import { fileURLToPath } from 'node:url'

const workspaceRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  poweredByHeader: false,
  trailingSlash: false,
  outputFileTracingRoot: workspaceRoot,
  turbopack: { root: workspaceRoot },
  images: {
    formats: ['image/avif', 'image/webp'],
    // Photos uploaded in the Sanity Studio (lib/cms.ts).
    remotePatterns: [{ protocol: 'https', hostname: 'cdn.sanity.io', pathname: '/images/**' }],
  },
  /* Old URLs kept alive after a rename or removal (owner 2026-12-04: no mosaic pages; four town pages taken down). */
  async redirects() {
    const STAINED_GLASS_DROPPED_STUDIES = [
      'pacific-tide-shower-wall',
      'forest-canopy-niche',
      'night-garden-floor',
      'river-stone-medallion',
      'sunrise-backsplash',
    ]
    return [
      { source: '/mosaic', destination: '/stained-glass', permanent: true },
      { source: '/mosaic/process', destination: '/stained-glass/process', permanent: true },
      { source: '/mosaic/leaded-light-panel', destination: '/stained-glass', permanent: true },
      // Owner 2026-12-29: real photos only for stained glass, so the generated design study is gone.
      { source: '/stained-glass/leaded-light-panel', destination: '/stained-glass', permanent: true },
      { source: '/stained-glass/backlit-stained-glass', destination: '/stained-glass', permanent: true },
      ...STAINED_GLASS_DROPPED_STUDIES.map((slug) => ({ source: `/mosaic/${slug}`, destination: '/stained-glass', permanent: true })),
      { source: '/services/mosaic-and-glass-tile-art', destination: '/services/stained-glass-and-tile-art', permanent: true },
      { source: '/blog/glass-mosaic-tile-showers', destination: '/blog/stained-glass-in-showers', permanent: true },
      ...['oakridge-or', 'florence-or', 'westfir-or', 'dunes-city-or'].map((slug) => ({
        source: `/locations/${slug}`,
        destination: '/locations',
        permanent: true,
      })),
    ]
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=()' },
          // Production refuses all framing. Dev allows same-origin frames so responsive checks can render
          // the site at phone widths inside a page of its own.
          { key: 'X-Frame-Options', value: process.env.NODE_ENV === 'production' ? 'DENY' : 'SAMEORIGIN' },
        ],
      },
    ]
  },
}

export default config
