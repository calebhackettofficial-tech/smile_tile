import { visionTool } from '@sanity/vision'
import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'

import { schemaTypes, SINGLETONS } from './schemaTypes'
import { structure } from './structure'

const singletonIds = new Set<string>(SINGLETONS.map((page) => page.id))

export default defineConfig({
  name: 'smile-tile',
  title: 'Smile Tile website',
  projectId: process.env['SANITY_STUDIO_PROJECT_ID'] ?? 'missing-project-id',
  dataset: process.env['SANITY_STUDIO_DATASET'] ?? 'production',
  plugins: [structureTool({ structure }), visionTool()],
  schema: {
    types: schemaTypes,
    // Pages come from the seed and the site's routes: nothing new to create from the menu.
    templates: (templates) =>
      templates.filter(
        ({ schemaType }) => !singletonIds.has(schemaType) && schemaType !== 'servicePage'
      ),
  },
  document: {
    // Pages can be edited and published, not duplicated or deleted.
    actions: (actions, { schemaType }) =>
      singletonIds.has(schemaType) || schemaType === 'servicePage'
        ? actions.filter(({ action }) => action !== 'duplicate' && action !== 'delete')
        : actions,
  },
})
