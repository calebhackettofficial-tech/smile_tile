import { defineCliConfig } from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: process.env['SANITY_STUDIO_PROJECT_ID'] ?? 'missing-project-id',
    dataset: process.env['SANITY_STUDIO_DATASET'] ?? 'production',
  },
  // `pnpm deploy` publishes the Studio at https://smiletile.sanity.studio (pick another name if taken).
  studioHost: 'smiletile',
})
