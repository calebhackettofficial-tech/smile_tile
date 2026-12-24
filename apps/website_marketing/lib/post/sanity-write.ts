import 'server-only'

import { createHash } from 'node:crypto'

import { revalidateTag } from 'next/cache'

import { API_VERSION, CMS_TAG, dataset, entrySlug, projectId } from '@/lib/cms'
import { routes } from '@/lib/routes'

import type { PostConfig } from './auth'
import { OTHER_JOB, projectTitle, type PostedEntry, type PostEntry, type PostKind } from './entry'

/**
 * Writes the crew's posts to Sanity, as the same `project` and `blogPost` documents the Studio edits, so the
 * site shows both the same way. The write token is only ever sent to Sanity.
 *
 * Taking a post down moves it to a Sanity draft, which the public cannot read. Nothing here deletes for good.
 */

const TIMEOUT_MS = 25_000
const LIST_SIZE = 30

type Doc = { _id: string; _type: string } & Record<string, unknown>

async function sanity<T>(config: PostConfig, path: string, init: RequestInit = {}): Promise<T> {
  const response = await fetch(`https://${projectId}.api.sanity.io/v${API_VERSION}${path}`, {
    ...init,
    headers: { ...init.headers, Authorization: `Bearer ${config.writeToken}` },
    cache: 'no-store',
    signal: AbortSignal.timeout(TIMEOUT_MS),
  })
  if (!response.ok) throw new Error(`Sanity answered ${response.status}`)
  return (await response.json()) as T
}

/** Drafts included: the default view of this API version leaves them out. */
async function query<T>(config: PostConfig, groq: string, params: Record<string, unknown> = {}): Promise<T> {
  const search = new URLSearchParams({ query: groq, perspective: 'raw' })
  for (const [key, value] of Object.entries(params)) search.set(`$${key}`, JSON.stringify(value))
  return (await sanity<{ result: T }>(config, `/data/query/${dataset}?${search}`)).result
}

async function mutate(config: PostConfig, mutations: Record<string, unknown>[]): Promise<void> {
  await sanity(config, `/data/mutate/${dataset}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ mutations }),
  })
  // The next visitor gets fresh pages, not the ones cached before the change.
  revalidateTag(CMS_TAG, { expire: 0 })
}

/** Sends one photo to Sanity and returns its id there. */
export async function uploadPhoto(config: PostConfig, jpeg: Uint8Array<ArrayBuffer>): Promise<string> {
  const { document } = await sanity<{ document: { _id: string } }>(
    config,
    `/assets/images/${dataset}?filename=photo.jpg`,
    { method: 'POST', headers: { 'Content-Type': 'image/jpeg' }, body: jpeg }
  )
  return document._id
}

/** Stable keys, which Sanity needs on every list item. */
const itemKey = (...parts: (string | number)[]) =>
  createHash('sha256').update(parts.join('/')).digest('hex').slice(0, 12)

const image = (id: string) => ({ _type: 'image', asset: { _type: 'reference', _ref: id } })

function toDocument(entry: PostEntry): Doc {
  if (entry.kind === 'project') {
    return {
      _id: entry.id,
      _type: 'project',
      jobType: entry.jobType,
      // The listed kinds get their title from the site, so it follows later edits to the job or town.
      ...(entry.jobType === OTHER_JOB ? { title: projectTitle(entry.jobType, entry.town, entry.title) } : {}),
      town: entry.town,
      description: entry.text,
      photos: entry.photos.map((id, index) => ({ ...image(id), _key: itemKey(entry.id, id, index) })),
    }
  }
  const [photo] = entry.photos
  return {
    _id: entry.id,
    _type: 'blogPost',
    title: entry.title,
    ...(photo ? { photo: image(photo) } : {}),
    body: entry.text
      .split(/\n+/)
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line, index) => ({
        _type: 'block',
        _key: itemKey(entry.id, index),
        style: 'normal',
        markDefs: [],
        children: [{ _type: 'span', _key: itemKey(entry.id, index, 'text'), text: line, marks: [] }],
      })),
  }
}

type Listed = {
  id: string
  kind: PostKind
  title?: string | null
  jobType?: string | null
  town?: string | null
}

function toPosted({ id, kind, title, jobType, town }: Listed): PostedEntry {
  const name = title?.trim() || (kind === 'project' ? projectTitle(jobType, town) : 'Blog post')
  const slug = entrySlug(name, id)
  return {
    id,
    kind,
    title: name,
    href: kind === 'project' ? routes.project(slug) : routes.article(slug),
    live: true,
  }
}

/** Publishes an entry. The id comes from the phone, so sending it again changes nothing. */
export async function publish(config: PostConfig, entry: PostEntry): Promise<PostedEntry> {
  await mutate(config, [{ createIfNotExists: toDocument(entry) }])
  return toPosted(
    entry.kind === 'project' ? { ...entry, title: projectTitle(entry.jobType, entry.town, entry.title) } : entry
  )
}

/** The newest posts and jobs on the site, from this page or the Studio. */
export async function listPosted(config: PostConfig): Promise<PostedEntry[]> {
  const listed = await query<Listed[]>(
    config,
    `*[_type in ["blogPost", "project"] && !(_id in path("drafts.**")) && !(_id in path("versions.**"))] | order(_createdAt desc)[0...${LIST_SIZE}]{ "id": _id, "kind": _type, title, jobType, town }`
  )
  return listed.map(toPosted)
}

/** Takes a post off the site, or puts it back. Returns false when there is no such post. */
export async function setLive(config: PostConfig, id: string, live: boolean): Promise<boolean> {
  const from = live ? `drafts.${id}` : id
  const to = live ? id : `drafts.${id}`
  const doc = await query<Doc | null>(
    config,
    `*[_id == $from && _type in ["blogPost", "project"]][0]`,
    { from }
  )
  if (!doc) return false
  const kept = Object.fromEntries(
    Object.entries(doc).filter(([key]) => !['_id', '_rev', '_updatedAt'].includes(key))
  )
  // One transaction: the copy is written before the original goes, or neither happens.
  await mutate(config, [{ createIfNotExists: { ...kept, _id: to } }, { delete: { id: from } }])
  return true
}
