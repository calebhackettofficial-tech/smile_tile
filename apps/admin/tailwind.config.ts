import { createRequire } from 'node:module'
import type { Config } from 'tailwindcss'

// Components come from the ui.itibg.com library (@otesse/design-system).
// Its Tailwind preset is CommonJS with no declaration file, so it is loaded through createRequire.
const require = createRequire(import.meta.url)
const dsPreset = require('@otesse/design-system/tailwind') as Config

export default {
  presets: [dsPreset],
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
    './node_modules/@otesse/design-system/dist/**/*.{js,mjs}',
  ],
  theme: { extend: {} },
  plugins: [],
} satisfies Config
