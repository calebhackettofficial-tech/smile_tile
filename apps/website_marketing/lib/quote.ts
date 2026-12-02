/**
 * Quote request rules, shared by the form (client) and app/api/quote (server) so both enforce the
 * same checks. Hand-rolled on purpose: no schema library in this app.
 */

import { CITIES, SERVICES } from '@/lib/site'

export const OTHER = 'Other'
export const OTHER_PROJECT = 'other'

export const TIMELINES = [
  { value: 'asap', label: 'As soon as possible' },
  { value: '1-3-months', label: '1–3 months' },
  { value: '3-6-months', label: '3–6 months' },
  { value: 'just-planning', label: 'Just planning' },
] as const

export type TimelineValue = (typeof TIMELINES)[number]['value']

export type QuoteValues = {
  name: string
  phone: string
  email: string
  /** City name from CITIES, or OTHER. */
  city: string
  /** Service slug from SERVICES, or OTHER_PROJECT. */
  project: string
  timeline: string
  message: string
  photosByText: boolean
  /** Honeypot. Real visitors never see or fill it. */
  website: string
}

export const EMPTY_QUOTE: QuoteValues = {
  name: '',
  phone: '',
  email: '',
  city: '',
  project: '',
  timeline: '',
  message: '',
  photosByText: false,
  website: '',
}

export type QuoteField = Exclude<keyof QuoteValues, 'photosByText' | 'website'>

export type QuoteErrors = Partial<Record<QuoteField, string>>

export type QuoteResult = { ok: true; data: QuoteValues } | { ok: false; errors: QuoteErrors }

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const CITY_NAMES: readonly string[] = [...CITIES.map((city) => city.name), OTHER]
const PROJECT_SLUGS: readonly string[] = [...SERVICES.map((service) => service.slug), OTHER_PROJECT]
const TIMELINE_VALUES: readonly string[] = TIMELINES.map((timeline) => timeline.value)

/** Human label for a project value, for the notification email. */
export function projectLabel(value: string): string {
  if (value === OTHER_PROJECT) return 'Other or not sure'
  return SERVICES.find((service) => service.slug === value)?.name ?? value
}

/** Human label for a timeline value, for the notification email. */
export function timelineLabel(value: string): string {
  return TIMELINES.find((timeline) => timeline.value === value)?.label ?? value
}

/**
 * True when the honeypot field carries text. Checked on the raw body, before validation, so a bot
 * gets the same success reply whatever else it sent.
 */
export function isHoneypotFilled(raw: unknown): boolean {
  if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) return false
  const value = (raw as Record<string, unknown>)['website']
  return typeof value === 'string' && value.trim().length > 0
}

function str(input: Record<string, unknown>, key: keyof QuoteValues): string {
  const value = input[key]
  return typeof value === 'string' ? value.trim() : ''
}

/**
 * Validates a quote request. Accepts anything (the server reads an untrusted JSON body) and returns
 * normalised values or one message per bad field.
 */
export function validateQuote(raw: unknown): QuoteResult {
  const input: Record<string, unknown> =
    typeof raw === 'object' && raw !== null && !Array.isArray(raw)
      ? (raw as Record<string, unknown>)
      : {}

  const data: QuoteValues = {
    name: str(input, 'name'),
    phone: str(input, 'phone'),
    email: str(input, 'email'),
    city: str(input, 'city'),
    project: str(input, 'project'),
    timeline: str(input, 'timeline'),
    message: str(input, 'message'),
    photosByText: input['photosByText'] === true,
    website: str(input, 'website'),
  }

  const errors: QuoteErrors = {}

  if (data.name.length < 2 || data.name.length > 100) {
    errors.name = 'Enter your name.'
  }

  // A US number: 10 digits, or 11 digits starting with 1.
  const digits = data.phone.replace(/\D/g, '')
  if (!(digits.length === 10 || (digits.length === 11 && digits.startsWith('1')))) {
    errors.phone = 'Enter a phone number with area code, like 541-914-1249.'
  }

  if (data.email && (data.email.length > 254 || !EMAIL_RE.test(data.email))) {
    errors.email = 'Enter an email like name@example.com, or leave it empty.'
  }

  if (!CITY_NAMES.includes(data.city)) {
    errors.city = 'Choose the city closest to the job.'
  }

  if (!PROJECT_SLUGS.includes(data.project)) {
    errors.project = 'Choose the kind of work.'
  }

  if (!TIMELINE_VALUES.includes(data.timeline)) {
    errors.timeline = 'Choose a timeline.'
  }

  if (data.message.length < 10 || data.message.length > 2000) {
    errors.message = 'Describe the job in a sentence, up to 2000 characters.'
  }

  if (Object.keys(errors).length > 0) return { ok: false, errors }
  return { ok: true, data }
}
