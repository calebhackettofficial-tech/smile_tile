import 'server-only'

import { NextResponse } from 'next/server'

import { isSignedIn, postConfig, type PostConfig } from './auth'

/** Request helpers shared by the /api/post routes. */

export function json(body: Record<string, unknown>, status = 200) {
  return NextResponse.json(body, { status, headers: { 'Cache-Control': 'no-store' } })
}

/** Reads a request body, or returns null when it is over `max` bytes. */
export async function readBody(request: Request, max: number): Promise<Uint8Array<ArrayBuffer> | null> {
  if (Number(request.headers.get('content-length') ?? 0) > max) return null
  const chunks: Uint8Array[] = []
  let total = 0
  const reader = request.body?.getReader()
  while (reader) {
    const { done, value } = await reader.read()
    if (done) break
    total += value.byteLength
    if (total > max) {
      await reader.cancel()
      return null
    }
    chunks.push(value)
  }
  const bytes = new Uint8Array(total)
  let offset = 0
  for (const chunk of chunks) {
    bytes.set(chunk, offset)
    offset += chunk.byteLength
  }
  return bytes
}

/** The JSON body, or undefined when it is missing, too big or not JSON. */
export async function readJson(request: Request, max: number): Promise<unknown> {
  const bytes = await readBody(request, max)
  if (!bytes) return undefined
  try {
    return JSON.parse(new TextDecoder().decode(bytes)) as unknown
  } catch {
    return undefined
  }
}

/** True when the request comes from a page on this site. Other sites cannot fake the Origin header. */
function isOwnPage(request: Request): boolean {
  const origin = request.headers.get('origin')
  const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host')
  try {
    return origin !== null && new URL(origin).host === host
  } catch {
    return false
  }
}

/** The settings, or the reply to send when the page is off or the request is from somewhere else. */
export function openRequest(request: Request): PostConfig | NextResponse {
  const config = postConfig()
  if (!config) return json({ error: 'not_configured' }, 503)
  if (!isOwnPage(request)) return json({ error: 'forbidden' }, 403)
  return config
}

/** openRequest, for a phone that has signed in. */
export async function openSignedIn(request: Request): Promise<PostConfig | NextResponse> {
  const config = openRequest(request)
  if (config instanceof NextResponse) return config
  return (await isSignedIn(config)) ? config : json({ error: 'signed_out' }, 401)
}

export function clientKey(request: Request): string {
  return (
    request.headers.get('x-real-ip')?.trim() ||
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    'unknown'
  )
}

/** Logs what failed, without anything the crew typed. */
export function sanityFailed(step: string, error: unknown) {
  console.error(`post: ${step} failed`, error instanceof Error ? error.message : 'unknown')
  return json({ error: 'failed' }, 502)
}
