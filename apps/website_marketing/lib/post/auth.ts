import 'server-only'

import { createHash, createHmac, timingSafeEqual } from 'node:crypto'

import { cookies } from 'next/headers'

/**
 * Sign-in for the crew's posting page. One team passcode, typed once on each phone, then remembered by a
 * signed cookie that page scripts cannot read. Changing the passcode (or the Sanity token) signs every phone out.
 *
 * Env, server-side only, never NEXT_PUBLIC:
 * - POST_PASSCODE: the team passcode, at least MIN_PASSCODE letters and numbers. Three or four plain words work well.
 * - SANITY_API_WRITE_TOKEN: a Sanity token with Editor rights. It never leaves the server.
 */

const COOKIE = 'st_post'
const SIGNED_IN_SECONDS = 180 * 24 * 60 * 60
const MIN_PASSCODE = 12

const FAIL_WINDOW_MS = 15 * 60_000
const MAX_FAILS_PER_PHONE = 8
const MAX_FAILS_TOTAL = 60

export type PostConfig = { passcode: string; writeToken: string }

/** Capitals, spaces and dashes do not count: phones add capitals on their own. */
function plain(value: string): string {
  return value.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '')
}

/** Null until both settings exist and the passcode is long enough. */
export function postConfig(): PostConfig | null {
  const passcode = plain(process.env['POST_PASSCODE'] ?? '')
  const writeToken = process.env['SANITY_API_WRITE_TOKEN'] ?? ''
  if (!writeToken || !passcode) return null
  if (passcode.length < MIN_PASSCODE) {
    console.error(`post: POST_PASSCODE needs at least ${MIN_PASSCODE} letters and numbers`)
    return null
  }
  return { passcode, writeToken }
}

function same(a: string, b: string): boolean {
  const digest = (value: string) => createHash('sha256').update(value).digest()
  return timingSafeEqual(digest(a), digest(b))
}

function sign(config: PostConfig, expires: number): string {
  return createHmac('sha256', `${config.writeToken}\n${config.passcode}`)
    .update(`${COOKIE}.${expires}`)
    .digest('base64url')
}

export async function isSignedIn(config: PostConfig): Promise<boolean> {
  const value = (await cookies()).get(COOKIE)?.value ?? ''
  const dot = value.indexOf('.')
  const expires = Number(value.slice(0, dot))
  if (dot < 1 || !Number.isSafeInteger(expires) || expires * 1000 < Date.now()) return false
  return same(value.slice(dot + 1), sign(config, expires))
}

async function remember(config: PostConfig): Promise<void> {
  const expires = Math.floor(Date.now() / 1000) + SIGNED_IN_SECONDS
  ;(await cookies()).set(COOKIE, `${expires}.${sign(config, expires)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/api/post',
    maxAge: SIGNED_IN_SECONDS,
  })
}

/** Wrong tries, newest last. In memory, so each server instance counts its own. */
const fails = new Map<string, number[]>()

function recentFails(now: number): number {
  let total = 0
  for (const [key, stamps] of fails) {
    const recent = stamps.filter((stamp) => now - stamp < FAIL_WINDOW_MS)
    if (recent.length > 0) fails.set(key, recent)
    else fails.delete(key)
    total += recent.length
  }
  return total
}

export async function signIn(
  config: PostConfig,
  attempt: string,
  client: string
): Promise<'ok' | 'wrong' | 'wait'> {
  const now = Date.now()
  const total = recentFails(now)
  const own = fails.get(client) ?? []
  if (own.length >= MAX_FAILS_PER_PHONE || total >= MAX_FAILS_TOTAL) return 'wait'
  if (!same(plain(attempt), config.passcode)) {
    fails.set(client, [...own, now])
    return 'wrong'
  }
  fails.delete(client)
  await remember(config)
  return 'ok'
}
