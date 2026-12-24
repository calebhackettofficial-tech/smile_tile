import type { MetadataRoute } from 'next'

// Colours mirror the site tokens in app/globals.css: --color-white-off (background) and --color-black (theme).
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Smile Tile',
    short_name: 'Smile Tile',
    description: 'Tile showers, bathroom remodeling, and stained glass and tile art in Lane County, Oregon.',
    start_url: '/',
    display: 'standalone',
    background_color: '#f0efe9',
    theme_color: '#0f0e12',
    icons: [
      { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' },
      { src: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
      { src: '/brand/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/brand/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  }
}
