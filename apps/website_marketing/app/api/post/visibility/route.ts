import { NextResponse } from 'next/server'

import { json, openSignedIn, readJson, sanityFailed } from '@/lib/post/http'
import { setLive } from '@/lib/post/sanity-write'

/** Takes a post off the site, or puts it back. Nothing is deleted for good. */

const MAX_BODY_BYTES = 1024
/** Ids of published documents. Drafts and other private paths contain a dot. */
const DOCUMENT_ID = /^[A-Za-z0-9_-]{1,128}$/

export async function POST(request: Request) {
  const config = await openSignedIn(request)
  if (config instanceof NextResponse) return config
  const body = await readJson(request, MAX_BODY_BYTES)
  const { id, live } = (typeof body === 'object' && body !== null ? body : {}) as Record<string, unknown>
  if (typeof id !== 'string' || !DOCUMENT_ID.test(id) || typeof live !== 'boolean')
    return json({ error: 'invalid' }, 400)
  try {
    return (await setLive(config, id, live)) ? json({ ok: true }) : json({ error: 'not_found' }, 404)
  } catch (error) {
    return sanityFailed('visibility', error)
  }
}
