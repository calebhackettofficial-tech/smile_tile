import type { PostedEntry, PostEntry } from './entry'

/** How the posting page talks to the site. A demo can pass its own version of PostApi. */

export type Failure = 'signed_out' | 'wrong_passcode' | 'wait' | 'not_configured' | 'failed'
export type Result<T> = { ok: true; value: T } | { ok: false; reason: Failure }

export type PostApi = {
  load: () => Promise<Result<PostedEntry[]>>
  signIn: (passcode: string) => Promise<Result<null>>
  sendPhoto: (photo: Blob) => Promise<Result<string>>
  publish: (entry: PostEntry) => Promise<Result<PostedEntry>>
  setLive: (id: string, live: boolean) => Promise<Result<null>>
}

const REASONS: readonly string[] = ['signed_out', 'wrong_passcode', 'wait', 'not_configured']

async function call<T>(
  path: string,
  pick: (body: Record<string, unknown>) => T,
  init: RequestInit = {}
): Promise<Result<T>> {
  try {
    const response = await fetch(`/api/post${path}`, { cache: 'no-store', ...init })
    const body = (await response.json()) as Record<string, unknown>
    if (response.ok) return { ok: true, value: pick(body) }
    const reason = String(body['error'])
    return { ok: false, reason: REASONS.includes(reason) ? (reason as Failure) : 'failed' }
  } catch {
    return { ok: false, reason: 'failed' }
  }
}

const send = (body: unknown): RequestInit => ({
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body),
})

export const siteApi: PostApi = {
  load: () => call('', (body) => body['entries'] as PostedEntry[]),
  signIn: (passcode) => call('/sign-in', () => null, send({ passcode })),
  sendPhoto: (photo) =>
    call('/photo', (body) => body['id'] as string, {
      method: 'POST',
      headers: { 'Content-Type': 'image/jpeg' },
      body: photo,
    }),
  publish: (entry) => call('', (body) => body['entry'] as PostedEntry, send(entry)),
  setLive: (id, live) => call('/visibility', () => null, send({ id, live })),
}
