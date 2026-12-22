import { contactPage, homePage, stainedGlassPage, projectsPage, servicePage } from './pages'
import { blogPost, project } from './posts'
import { faq, seo, titledText } from './shared'

/** Pages that exist exactly once; their document id is the type name. */
export const SINGLETONS = [
  { id: 'homePage', title: 'Home page' },
  { id: 'stainedGlassPage', title: 'Stained glass page' },
  { id: 'projectsPage', title: 'Projects page' },
  { id: 'contactPage', title: 'Contact page' },
] as const

export const schemaTypes = [
  project,
  blogPost,
  homePage,
  servicePage,
  stainedGlassPage,
  projectsPage,
  contactPage,
  seo,
  titledText,
  faq,
]
