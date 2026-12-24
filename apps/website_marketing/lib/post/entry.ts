/**
 * The crew's posting page (/post): what can be posted, and the one check both the phone and the server run.
 * Shared by the browser and the server, so nothing secret belongs here.
 */

import { CITIES, site } from '@/lib/site'

/** One job, by service slug, as it reads in a title. Keep in step with JOB_TYPES in apps/studio/schemaTypes/posts.ts. */
export const JOBS = [
  { value: 'custom-tile-showers', label: 'Tile shower' },
  { value: 'bathroom-remodeling', label: 'Bathroom remodel' },
  { value: 'stained-glass-and-tile-art', label: 'Stained glass and tile art' },
  { value: 'backsplash-installation', label: 'Tile backsplash' },
  { value: 'kitchen-remodeling', label: 'Kitchen remodel' },
] as const

/** Anything else, such as one-off boutique work (owner 2026-12-23). The crew says what it was in a few words. */
export const OTHER_JOB = 'other'
export const MAX_JOB_NAME = 60

/** A town that has no page of its own. */
export const COUNTY_TOWN = 'lane-county'

export const TOWNS: { value: string; label: string }[] = [
  ...CITIES.map((city) => ({ value: city.slug, label: city.name })),
  { value: COUNTY_TOWN, label: `Somewhere else in ${site.county}` },
]

export const MAX_PHOTOS = 20
export const MAX_TITLE = 120
export const MAX_TEXT = 20_000

export type PostKind = 'blogPost' | 'project'

/** What the phone sends. `id` is made on the phone, so tapping Post twice never makes two posts. */
export type PostEntry =
  | { kind: 'blogPost'; id: string; title: string; text: string; photos: string[] }
  | {
      kind: 'project'
      id: string
      jobType: string
      /** What the job was, for OTHER_JOB only. Empty for the listed kinds. */
      title: string
      town: string
      text: string
      photos: string[]
    }

export type PostField = 'title' | 'text' | 'photos' | 'jobType' | 'town'
export type PostErrors = Partial<Record<PostField, string>>

/** One line in the "On the website" list. */
export type PostedEntry = {
  id: string
  kind: PostKind
  title: string
  href: string
  live: boolean
}

export type PostDraft = {
  kind: PostKind
  title: string
  text: string
  jobType: string
  town: string
  photoCount: number
}

/** The title the site gives a job: "Tile shower in Eugene". `name` is what the crew called a job of another kind. */
export function projectTitle(
  jobType: string | null | undefined,
  town: string | null | undefined,
  name = ''
) {
  const listed = JOBS.find((entry) => entry.value === jobType)?.label
  const job = listed ?? (name ? name.charAt(0).toUpperCase() + name.slice(1) : 'Tile project')
  const city = CITIES.find((entry) => entry.slug === town)
  return `${job} in ${city?.name ?? site.county}`
}

export function checkDraft(draft: PostDraft): PostErrors {
  const errors: PostErrors = {}
  if (draft.kind === 'blogPost') {
    if (!draft.title.trim()) errors.title = 'Give your post a title.'
    else if (draft.title.trim().length > MAX_TITLE) errors.title = 'Make the title a bit shorter.'
    if (draft.photoCount !== 1) errors.photos = 'Add one photo.'
  } else {
    if (draft.photoCount < 1) errors.photos = 'Add at least one photo.'
    else if (draft.photoCount > MAX_PHOTOS) errors.photos = `Use ${MAX_PHOTOS} photos or fewer.`
    if (draft.jobType === OTHER_JOB) {
      if (!draft.title.trim()) errors.title = 'Say what the job was.'
      else if (draft.title.trim().length > MAX_JOB_NAME) errors.title = 'Make that a bit shorter.'
    } else if (!JOBS.some((job) => job.value === draft.jobType)) errors.jobType = 'Pick the kind of job.'
    if (!TOWNS.some((town) => town.value === draft.town)) errors.town = 'Pick a town.'
  }
  if (!draft.text.trim()) {
    errors.text = draft.kind === 'blogPost' ? 'Write something first.' : 'Write a sentence about the job.'
  } else if (draft.text.length > MAX_TEXT) errors.text = 'That is too long for one post.'
  return errors
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/
/** The id Sanity gives an uploaded photo. */
const PHOTO_ID = /^image-[A-Za-z0-9]+-\d+x\d+-[a-z]+$/

/** Reads an entry out of an untrusted request body. Returns null when any part is wrong. */
export function parseEntry(body: unknown): PostEntry | null {
  if (typeof body !== 'object' || body === null) return null
  const raw = body as Record<string, unknown>
  const field = (key: string): string => {
    const value = raw[key]
    return typeof value === 'string' ? value : ''
  }
  const kind = raw['kind']
  if (kind !== 'blogPost' && kind !== 'project') return null
  const id = field('id')
  const list: unknown = raw['photos']
  if (!UUID.test(id) || !Array.isArray(list)) return null
  const photos = list.filter((photo): photo is string => typeof photo === 'string' && PHOTO_ID.test(photo))
  if (photos.length !== list.length) return null

  const title = field('title').replace(/\s+/g, ' ').trim()
  const text = field('text').trim()
  const jobType = field('jobType')
  const town = field('town')
  const errors = checkDraft({ kind, title, text, jobType, town, photoCount: photos.length })
  if (Object.keys(errors).length > 0) return null
  if (kind === 'blogPost') return { kind, id, title, text, photos }
  return { kind, id, jobType, title: jobType === OTHER_JOB ? title : '', town, text, photos }
}
