import { NextResponse } from 'next/server'

import { isSignedIn, postConfig } from '@/lib/post/auth'
import { parseEntry } from '@/lib/post/entry'
import { json, openSignedIn, readJson, sanityFailed } from '@/lib/post/http'
import { listPosted, publish } from '@/lib/post/sanity-write'

/** The crew's posting page. GET: is this phone signed in, and what is on the site. POST: publish one entry. */

const MAX_BODY_BYTES = 128 * 1024

export async function GET() {
  const config = postConfig()
  if (!config) return json({ error: 'not_configured' }, 503)
  if (!(await isSignedIn(config))) return json({ error: 'signed_out' }, 401)
  try {
    return json({ entries: await listPosted(config) })
  } catch (error) {
    return sanityFailed('list', error)
  }
}

export async function POST(request: Request) {
  const config = await openSignedIn(request)
  if (config instanceof NextResponse) return config
  const entry = parseEntry(await readJson(request, MAX_BODY_BYTES))
  if (!entry) return json({ error: 'invalid' }, 400)
  try {
    return json({ entry: await publish(config, entry) })
  } catch (error) {
    return sanityFailed('publish', error)
  }
}
