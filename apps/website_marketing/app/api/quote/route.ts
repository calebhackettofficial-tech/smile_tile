import { NextResponse } from 'next/server'

import {
  brief,
  CONDITION,
  CONTACT_PREFERENCE,
  DETAILS,
  EXISTING,
  INVESTMENT,
  START,
} from '@/content/pages/project-brief'
import {
  choiceLabel,
  isHoneypotFilled,
  isLikelySpam,
  roomLabel,
  townLabel,
  validateQuote,
  type QuoteData,
} from '@/lib/quote'

/**
 * POST /api/quote: validates a quote request and emails it through the Resend REST API.
 *
 * Order of checks: body size, JSON, honeypot and spam filter (silent 200), field validation (400), configuration
 * (503), rate limit (429), send (502 on upstream failure).
 *
 * Env (all server-side, never NEXT_PUBLIC):
 * - RESEND_API_KEY: Resend API key.
 * - QUOTE_TO_EMAIL: recipient(s), comma separated.
 * - QUOTE_FROM_EMAIL: verified sender address on the Resend domain.
 *
 * Without all three the route answers 503 { error: 'not_configured' } and the form falls back to
 * the phone number. Nothing personal is logged: failures log the upstream status only.
 *
 * Rate limit: in-memory, per client IP, counts send attempts only (not validation or honeypot
 * replies). Best effort: each server instance has its own map, and the client IP comes from
 * x-real-ip, then x-vercel-forwarded-for, then x-forwarded-for, which a client can set itself when
 * the host does not overwrite it.
 */

const RESEND_URL = 'https://api.resend.com/emails'
const SEND_TIMEOUT_MS = 10_000
const MAX_BODY_BYTES = 16 * 1024
const RATE_WINDOW_MS = 10 * 60_000
const RATE_MAX_SENDS = 5
const RATE_SWEEP_AT = 1000

const sendLog = new Map<string, number[]>()

function json(body: Record<string, unknown>, status: number, headers: Record<string, string> = {}) {
  return NextResponse.json(body, {
    status,
    headers: { 'Cache-Control': 'no-store', ...headers },
  })
}

/** Reads the body up to MAX_BODY_BYTES. Returns null when it is larger. */
async function readCappedBody(request: Request): Promise<Uint8Array | null> {
  const declared = Number(request.headers.get('content-length') ?? 0)
  if (declared > MAX_BODY_BYTES) return null
  if (!request.body) return new Uint8Array(0)

  const reader = request.body.getReader()
  const chunks: Uint8Array[] = []
  let total = 0
  for (;;) {
    const { done, value } = await reader.read()
    if (done) break
    total += value.byteLength
    if (total > MAX_BODY_BYTES) {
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

function clientKey(request: Request): string {
  // Platform-set headers first; the first x-forwarded-for entry is client-controlled when the host does not overwrite it.
  const platform =
    request.headers.get('x-real-ip')?.trim() || request.headers.get('x-vercel-forwarded-for')?.trim()
  const forwarded = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim()
  return platform || forwarded || 'unknown'
}

/** Records a send attempt. Returns null when allowed, or the seconds to wait when limited. */
function takeSendSlot(key: string, now: number): number | null {
  if (sendLog.size > RATE_SWEEP_AT) {
    for (const [oldKey, stamps] of sendLog) {
      if (stamps.every((stamp) => now - stamp >= RATE_WINDOW_MS)) sendLog.delete(oldKey)
    }
  }

  const recent = (sendLog.get(key) ?? []).filter((stamp) => now - stamp < RATE_WINDOW_MS)
  if (recent.length >= RATE_MAX_SENDS) {
    sendLog.set(key, recent)
    const oldest = recent[0] ?? now
    return Math.max(1, Math.ceil((oldest + RATE_WINDOW_MS - now) / 1000))
  }

  recent.push(now)
  sendLog.set(key, recent)
  return null
}

/** Single-line fields cannot break the notification text with embedded newlines. */
function oneLine(value: string): string {
  return value.replace(/[\r\n\t]+/g, ' ')
}

/** Every answer with its human label, under the brief's step headings. Plain text. */
function buildNotificationLines(quote: QuoteData): string[] {
  const lines: string[] = [
    brief.steps[0].title.toUpperCase(),
    `${brief.summary.labels.room}: ${roomLabel(quote.room)}`,
  ]
  if (quote.existing) {
    lines.push(`${brief.summary.labels.existing}: ${choiceLabel(EXISTING, quote.existing)}`)
  }

  lines.push('', brief.steps[1].title.toUpperCase())
  if (quote.details.length > 0) {
    const names = quote.details.map((value) => choiceLabel(DETAILS[quote.room], value))
    lines.push(`${brief.summary.labels.details}: ${names.join(', ')}`)
  }
  if (quote.vision) lines.push(`${brief.vision.label}:`, quote.vision)
  if (quote.condition) {
    lines.push(`${brief.summary.labels.condition}: ${choiceLabel(CONDITION, quote.condition)}`)
  }

  lines.push('', brief.steps[2].title.toUpperCase())
  lines.push(`${brief.summary.labels.start}: ${choiceLabel(START, quote.start)}`)
  if (quote.investment) {
    lines.push(`${brief.summary.labels.investment}: ${choiceLabel(INVESTMENT, quote.investment)}`)
  }

  lines.push('', brief.steps[3].title.toUpperCase())
  lines.push(`${brief.name.label}: ${oneLine(quote.name)}`)
  lines.push(`${brief.phone.label}: ${oneLine(quote.phone)}`)
  lines.push(`${brief.email.label}: ${quote.email ? oneLine(quote.email) : '-'}`)
  lines.push(`${brief.summary.labels.town}: ${townLabel(quote.town)}`)
  lines.push(`${brief.preference.legend} ${choiceLabel(CONTACT_PREFERENCE, quote.preference)}`)
  lines.push(`${brief.photos.label}: ${quote.photos ? 'Yes' : 'No'}`)
  return lines
}

export async function POST(request: Request) {
  const bytes = await readCappedBody(request)
  if (bytes === null) {
    return json(
      { error: 'too_large', message: `Send under ${MAX_BODY_BYTES / 1024} KB.` },
      413
    )
  }

  let body: unknown
  try {
    body = JSON.parse(new TextDecoder().decode(bytes))
  } catch {
    return json({ error: 'invalid_json', message: 'Send the request as JSON.' }, 400)
  }

  // Honeypot first: bots get the same success reply and nothing is validated, sent or logged.
  if (isHoneypotFilled(body)) {
    return json({ ok: true }, 200)
  }
  // Same silent reply for sends faster than a person can fill the form, or stuffed with links.
  if (isLikelySpam(body)) {
    return json({ ok: true }, 200)
  }

  const result = validateQuote(body)
  if (!result.ok) {
    return json({ error: 'invalid', fields: result.errors }, 400)
  }

  const apiKey = process.env['RESEND_API_KEY']
  const to = process.env['QUOTE_TO_EMAIL']
  const from = process.env['QUOTE_FROM_EMAIL']
  if (!apiKey || !to || !from) {
    return json(
      {
        error: 'not_configured',
        message: 'Project requests are not available right now. Call the phone number on this page.',
      },
      503
    )
  }

  const waitSeconds = takeSendSlot(clientKey(request), Date.now())
  if (waitSeconds !== null) {
    return json(
      { error: 'rate_limited', message: 'Too many requests. Try again later.' },
      429,
      { 'Retry-After': String(waitSeconds) }
    )
  }

  const quote = result.data
  const recipients = to
    .split(',')
    .map((address) => address.trim())
    .filter((address) => address.length > 0)

  const subject = oneLine(`Project request: ${roomLabel(quote.room)} in ${townLabel(quote.town)}`)

  // Plain text only (no HTML part), so field values are never rendered as markup.
  const lines = buildNotificationLines(quote)

  let upstream: Response
  try {
    upstream = await fetch(RESEND_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: recipients,
        ...(quote.email ? { reply_to: quote.email } : {}),
        subject,
        text: lines.join('\n'),
      }),
      signal: AbortSignal.timeout(SEND_TIMEOUT_MS),
    })
  } catch (error) {
    console.error(
      'quote: send failed before response',
      error instanceof Error ? error.name : 'unknown'
    )
    return json({ error: 'send_failed', message: 'The request did not send. Please call us.' }, 502)
  }

  if (!upstream.ok) {
    console.error('quote: resend responded', upstream.status)
    return json({ error: 'send_failed', message: 'The request did not send. Please call us.' }, 502)
  }

  return json({ ok: true }, 200)
}

export function GET() {
  return json({ error: 'method_not_allowed', message: 'Use POST.' }, 405, { Allow: 'POST' })
}
