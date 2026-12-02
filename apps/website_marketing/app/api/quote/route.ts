import { NextResponse } from 'next/server'

import { projectLabel, timelineLabel, validateQuote } from '@/lib/quote'

/**
 * POST /api/quote: validates a quote request and emails it through the Resend REST API.
 *
 * Env (all server-side, never NEXT_PUBLIC):
 * - RESEND_API_KEY: Resend API key.
 * - QUOTE_TO_EMAIL: recipient(s), comma separated.
 * - QUOTE_FROM_EMAIL: verified sender address on the Resend domain.
 *
 * Without all three the route answers 503 { error: 'not_configured' } and the form falls back to
 * the phone number. Nothing personal is logged: failures log the upstream status only.
 */

const RESEND_URL = 'https://api.resend.com/emails'
const SEND_TIMEOUT_MS = 10_000

function json(body: Record<string, unknown>, status: number) {
  return NextResponse.json(body, { status, headers: { 'Cache-Control': 'no-store' } })
}

export async function POST(request: Request) {
  const apiKey = process.env['RESEND_API_KEY']
  const to = process.env['QUOTE_TO_EMAIL']
  const from = process.env['QUOTE_FROM_EMAIL']
  if (!apiKey || !to || !from) {
    return json({ error: 'not_configured' }, 503)
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return json({ error: 'invalid_json' }, 400)
  }

  const result = validateQuote(body)
  if (!result.ok) {
    return json({ error: 'invalid', fields: result.errors }, 400)
  }

  const quote = result.data
  // Honeypot filled: report success so the bot learns nothing, and send nothing.
  if (quote.website) {
    return json({ ok: true }, 200)
  }

  const recipients = to
    .split(',')
    .map((address) => address.trim())
    .filter((address) => address.length > 0)

  const lines = [
    `Name: ${quote.name}`,
    `Phone: ${quote.phone}`,
    `Email: ${quote.email || 'not given'}`,
    `City: ${quote.city}`,
    `Work: ${projectLabel(quote.project)}`,
    `Timeline: ${timelineLabel(quote.timeline)}`,
    `Photos by text later: ${quote.photosByText ? 'yes' : 'no'}`,
    '',
    quote.message,
  ]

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
        subject: `Quote request: ${projectLabel(quote.project)}, ${quote.city}`,
        text: lines.join('\n'),
      }),
      signal: AbortSignal.timeout(SEND_TIMEOUT_MS),
    })
  } catch (error) {
    console.error(
      'quote: send failed before response',
      error instanceof Error ? error.name : 'unknown'
    )
    return json({ error: 'send_failed' }, 502)
  }

  if (!upstream.ok) {
    console.error('quote: resend responded', upstream.status)
    return json({ error: 'send_failed' }, 502)
  }

  return json({ ok: true }, 200)
}
