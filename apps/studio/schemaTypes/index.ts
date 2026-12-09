import { contactPage, homePage, mosaicPage, projectsPage, servicePage } from './pages'
import { faq, seo, titledText } from './shared'

/** Pages that exist exactly once; their document id is the type name. */
export const SINGLETONS = [
  { id: 'homePage', title: 'Home page' },
  { id: 'mosaicPage', title: 'Mosaic page' },
  { id: 'projectsPage', title: 'Projects page' },
  { id: 'contactPage', title: 'Contact page' },
] as const

export const schemaTypes = [
  homePage,
  servicePage,
  mosaicPage,
  projectsPage,
  contactPage,
  seo,
  titledText,
  faq,
]
