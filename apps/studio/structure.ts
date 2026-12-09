import type { StructureResolver } from 'sanity/structure'

import { SINGLETONS } from './schemaTypes'

/** Sidebar: each main page once, then the service pages as a list. */
export const structure: StructureResolver = (S) =>
  S.list()
    .title('Website pages')
    .items([
      ...SINGLETONS.map((page) =>
        S.listItem()
          .title(page.title)
          .id(page.id)
          .child(S.document().schemaType(page.id).documentId(page.id).title(page.title))
      ),
      S.divider(),
      S.documentTypeListItem('servicePage').title('Service pages'),
    ])
