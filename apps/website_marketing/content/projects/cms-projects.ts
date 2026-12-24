import type { MediaCardProps } from '@/components/site/MediaCard'
import type { SiteImage } from '@/components/site/AssetPlaceholder'
import {
  cmsPhoto,
  entrySlug,
  excerpt,
  findEntry,
  getCmsProjects,
  text,
  type CmsProject,
} from '@/lib/cms'
import { projectTitle } from '@/lib/post/entry'
import { routes } from '@/lib/routes'
import { CITIES, SERVICES, type City, type Service, site } from '@/lib/site'

/**
 * Projects added on the posting page (/post) or in the Studio. The crew gives photos, the kind of job, the town and a sentence or two;
 * the title, photo descriptions, web address and Google listing are written here when left empty.
 * The two long case studies stay in case-studies.ts.
 */

export type ProjectEntry = {
  slug: string
  title: string
  metaTitle: string
  metaDescription: string
  city: City | undefined
  /** "Eugene, Oregon", or the county when the town is not one of ours. */
  place: string
  service: Service | undefined
  /** The description, one item per paragraph. */
  paragraphs: string[]
  /** First photo is the main one. Never empty. */
  photos: [SiteImage, ...SiteImage[]]
  updated: string
}

function toEntry(project: CmsProject): ProjectEntry | undefined {
  const city = CITIES.find((entry) => entry.slug === project.town)
  const service = SERVICES.find((entry) => entry.slug === project.jobType)
  const autoTitle = projectTitle(project.jobType, project.town)
  const [main, ...rest] = (project.photos ?? []).flatMap((photo, index) => {
    const image = cmsPhoto(photo, `${autoTitle} by ${site.name}, photo ${index + 1}`)
    return image ? [image] : []
  })
  if (!main) return undefined

  const title = text(project.title, autoTitle)
  const place = `${city?.name ?? site.county}, Oregon`
  const description = text(project.description, `${autoTitle}, by ${site.name}.`)
  return {
    slug: entrySlug(title, project.id),
    title,
    metaTitle: text(project.seo?.title, title),
    metaDescription: text(project.seo?.description, excerpt(description)),
    city,
    place,
    service,
    paragraphs: description
      .split(/\n+/)
      .map((line) => line.trim())
      .filter(Boolean),
    photos: [main, ...rest],
    updated: project.updatedAt,
  }
}

/** Every project from the Studio, newest first. */
export async function getProjectEntries(): Promise<ProjectEntry[]> {
  return (await getCmsProjects()).flatMap((project) => toEntry(project) ?? [])
}

/** One project, by the id at the end of its slug. Its `slug` can differ after a title edit. */
export async function getProjectEntry(slug: string): Promise<ProjectEntry | undefined> {
  const project = findEntry(await getCmsProjects(), slug)
  return project ? toEntry(project) : undefined
}

/** The project's card on /projects, in the same form as the case study cards. */
export function projectCard(entry: ProjectEntry): MediaCardProps {
  const [main] = entry.photos
  return {
    asset: `${entry.title} photo`,
    image: main,
    cta: { label: 'View the project', href: routes.project(entry.slug) },
    caption: `${entry.title}. ${entry.place}. ${excerpt(entry.paragraphs.join(' '), 120)}`,
  }
}
