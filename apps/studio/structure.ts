import type { StructureResolver } from 'sanity/structure'

import { SINGLETONS } from './schemaTypes'

const NEWEST_FIRST = [{ field: '_createdAt', direction: 'desc' as const }]

/** Sidebar: the two things added often (projects, blog posts), then the wording of the fixed pages. */
export const structure: StructureResolver = (S) =>
  S.list()
    .title('Smile Tile website')
    .items([
      S.listItem()
        .title('Projects')
        .id('projects')
        .schemaType('project')
        .child(S.documentTypeList('project').title('Projects').defaultOrdering(NEWEST_FIRST)),
      S.listItem()
        .title('Blog posts')
        .id('blogPosts')
        .schemaType('blogPost')
        .child(S.documentTypeList('blogPost').title('Blog posts').defaultOrdering(NEWEST_FIRST)),
      S.divider(),
      S.listItem()
        .title('Page wording')
        .id('pageWording')
        .child(
          S.list()
            .title('Page wording')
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
        ),
    ])
