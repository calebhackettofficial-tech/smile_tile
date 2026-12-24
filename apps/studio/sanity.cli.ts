import { defineCliConfig } from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: process.env['SANITY_STUDIO_PROJECT_ID'] ?? 'jnj7nnn4',
    dataset: process.env['SANITY_STUDIO_DATASET'] ?? 'production',
  },
  // `pnpm deploy` publishes the Studio at https://smiletile.sanity.studio (pick another name if taken).
  studioHost: 'smiletile',
  // The published Studio app, so `sanity deploy` updates it without asking.
  deployment: { appId: 'yebrlzyxh20ffvhw6k0c21aa' },
})
