import { NextResponse } from 'next/server'

import { json, openSignedIn, readBody, sanityFailed } from '@/lib/post/http'
import { uploadPhoto } from '@/lib/post/sanity-write'

/** Takes one photo, already shrunk to a JPEG by the phone, and stores it in Sanity. */

/** The host refuses request bodies over about 4.5 MB. */
const MAX_PHOTO_BYTES = 4 * 1024 * 1024

const isJpeg = (bytes: Uint8Array) => bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff

export async function POST(request: Request) {
  const config = await openSignedIn(request)
  if (config instanceof NextResponse) return config
  const bytes = await readBody(request, MAX_PHOTO_BYTES)
  if (!bytes) return json({ error: 'too_large' }, 413)
  if (!isJpeg(bytes)) return json({ error: 'invalid' }, 400)
  try {
    return json({ id: await uploadPhoto(config, bytes) })
  } catch (error) {
    return sanityFailed('photo', error)
  }
}
