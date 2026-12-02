// Exercises POST/GET /api/quote over HTTP against a running dev server (default http://localhost:3300).
// Start the server yourself first. Run: pnpm check:quote  (or BASE_URL=... node scripts/check-quote.mjs)
//
// Expects the server to have no RESEND_* / QUOTE_* env (local default). Then nothing is sent, and a
// valid payload answers 503. If the server answers 200 to a valid payload, email may have been sent.

const BASE_URL = process.env.BASE_URL ?? 'http://localhost:3300'
const ENDPOINT = `${BASE_URL}/api/quote`

const validPayload = {
  room: 'shower',
  existing: 'tiled-shower',
  details: ['curbless', 'bench'],
  vision: 'Check run for the quote endpoint. Please ignore.',
  condition: 'no',
  start: 'planning',
  investment: 'not-sure',
  name: 'Test Person',
  phone: '541-555-0100',
  email: 'test@example.com',
  town: 'creswell-or',
  preference: 'call',
  photos: false,
  website: '',
}

function post(body, headers = { 'Content-Type': 'application/json' }) {
  return fetch(ENDPOINT, { method: 'POST', headers, body })
}

function asJson(text) {
  try {
    return JSON.parse(text)
  } catch {
    return undefined
  }
}

/** Each case: name, request function, expected status, optional extra check on the parsed body. */
const cases = [
  {
    name: 'valid payload -> 503 not_configured',
    run: () => post(JSON.stringify(validPayload)),
    status: 503,
    check: (body) => body?.error === 'not_configured' && typeof body.message === 'string',
  },
  {
    name: 'valid payload without optional answers -> 503',
    run: () =>
      post(
        JSON.stringify({
          room: 'other',
          details: [],
          start: 'next-month',
          name: 'Test Person',
          phone: '541-555-0100',
          town: 'outside',
          preference: 'email',
          photos: true,
          website: '',
        })
      ),
    status: 503,
    check: (body) => body?.error === 'not_configured',
  },
  {
    name: 'missing name -> 400 fields.name',
    run: () => post(JSON.stringify({ ...validPayload, name: '' })),
    status: 400,
    check: (body) => typeof body?.fields?.name === 'string',
  },
  {
    name: 'missing phone -> 400 fields.phone',
    run: () => post(JSON.stringify({ ...validPayload, phone: '' })),
    status: 400,
    check: (body) => typeof body?.fields?.phone === 'string',
  },
  {
    name: 'invalid phone (too short) -> 400 fields.phone',
    run: () => post(JSON.stringify({ ...validPayload, phone: '555-01' })),
    status: 400,
    check: (body) => typeof body?.fields?.phone === 'string',
  },
  {
    name: 'invalid email -> 400 fields.email',
    run: () => post(JSON.stringify({ ...validPayload, email: 'not-an-email' })),
    status: 400,
    check: (body) => typeof body?.fields?.email === 'string',
  },
  {
    name: 'missing start -> 400 fields.start',
    run: () => post(JSON.stringify({ ...validPayload, start: '' })),
    status: 400,
    check: (body) => typeof body?.fields?.start === 'string',
  },
  {
    name: 'unknown room -> 400 fields.room',
    run: () => post(JSON.stringify({ ...validPayload, room: 'garage' })),
    status: 400,
    check: (body) => typeof body?.fields?.room === 'string',
  },
  {
    name: 'unknown detail for room (grab-bars is not a mosaic detail) -> 400 fields.details',
    run: () => post(JSON.stringify({ ...validPayload, room: 'mosaic', details: ['grab-bars'] })),
    status: 400,
    check: (body) => typeof body?.fields?.details === 'string',
  },
  {
    name: 'unknown town -> 400 fields.town',
    run: () => post(JSON.stringify({ ...validPayload, town: 'atlantis-or' })),
    status: 400,
    check: (body) => typeof body?.fields?.town === 'string',
  },
  {
    name: 'existing given for a kitchen -> 400 fields.existing',
    run: () =>
      post(JSON.stringify({ ...validPayload, room: 'kitchen', details: [], existing: 'tiled-shower' })),
    status: 400,
    check: (body) => typeof body?.fields?.existing === 'string',
  },
  {
    name: 'vision 2001 chars -> 400 fields.vision',
    run: () => post(JSON.stringify({ ...validPayload, vision: 'a'.repeat(2001) })),
    status: 400,
    check: (body) => typeof body?.fields?.vision === 'string',
  },
  {
    name: 'honeypot filled -> 200 ok (valid payload)',
    run: () => post(JSON.stringify({ ...validPayload, website: 'http://spam.example' })),
    status: 200,
    check: (body) => body?.ok === true,
  },
  {
    name: 'honeypot filled + invalid payload -> 200 ok (bot sees success)',
    run: () => post(JSON.stringify({ name: '', website: 'http://spam.example' })),
    status: 200,
    check: (body) => body?.ok === true,
  },
  {
    name: 'non-JSON body -> 400 invalid_json',
    run: () => post('this is not json {', { 'Content-Type': 'text/plain' }),
    status: 400,
    check: (body) => body?.error === 'invalid_json',
  },
  {
    name: 'GET -> 405',
    run: () => fetch(ENDPOINT, { method: 'GET' }),
    status: 405,
    check: (body) => body?.error === 'method_not_allowed',
  },
  {
    name: 'oversize body (64 KB) -> 413',
    run: () => post(JSON.stringify({ ...validPayload, vision: 'x'.repeat(64 * 1024) })),
    status: 413,
    check: (body) => body?.error === 'too_large',
  },
  {
    name: 'script/HTML in name passes validation -> 503 (text email, not HTML)',
    run: () => post(JSON.stringify({ ...validPayload, name: '<script>alert(1)</script>' })),
    status: 503,
    check: (body) => body?.error === 'not_configured',
  },
]

let failures = 0
const rows = []

for (const testCase of cases) {
  let status = 'ERROR'
  let detail = ''
  try {
    const response = await testCase.run()
    const text = await response.text()
    const body = asJson(text)
    const leaksStack = /\n\s+at |Error: /.test(text)
    const pass =
      response.status === testCase.status && !leaksStack && (body === undefined ? false : testCase.check(body))
    status = pass ? 'PASS' : 'FAIL'
    detail = `http ${response.status}${leaksStack ? ', stack in body' : ''}`
    if (!pass) {
      failures += 1
      detail += `, body ${text.slice(0, 200)}`
    }
  } catch (error) {
    failures += 1
    detail = error instanceof Error ? error.message : 'request failed'
  }
  rows.push({ case: testCase.name, expected: testCase.status, result: status, detail })
}

console.table(rows)

if (failures > 0) {
  console.error(`check:quote: ${failures} case(s) failed against ${ENDPOINT}`)
  process.exit(1)
}
console.log(`check:quote: all ${cases.length} cases passed against ${ENDPOINT}`)
