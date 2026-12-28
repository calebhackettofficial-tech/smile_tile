import { NextResponse } from 'next/server'

import { signIn } from '@/lib/post/auth'
import { clientKey, json, openRequest, readJson } from '@/lib/post/http'

/** Checks the team passcode and remembers this phone. */

const MAX_BODY_BYTES = 1024

export async function POST(request: Request) {
  const config = openRequest(request)
  if (config instanceof NextResponse) return config
  const body = await readJson(request, MAX_BODY_BYTES)
  const passcode =
    typeof body === 'object' && body !== null && 'passcode' in body ? body.passcode : undefined
  if (typeof passcode !== 'string') return json({ error: 'invalid' }, 400)

  const result = await signIn(config, passcode, clientKey(request))
  if (result === 'wait') return json({ error: 'wait' }, 429)
  if (result === 'wrong') return json({ error: 'wrong_passcode' }, 403)
  return json({ ok: true })
}
