/**
 * Project brief rules, shared by the form (client) and app/api/quote (server) so both enforce the
 * same checks. Option values and labels come from content/pages/project-brief.ts; this file adds
 * only the checks. Hand-rolled on purpose: no schema library in this app.
 */

import {
  brief,
  CONDITION,
  CONTACT_PREFERENCE,
  DETAILS,
  EXISTING,
  INVESTMENT,
  ROOMS,
  START,
  type BriefChoice,
  type RoomValue,
} from '@/content/pages/project-brief'
import { CITIES } from '@/lib/site'

/** Town value for "Outside Lane County". */
export const OUTSIDE_TOWN = 'outside'

/** Rooms that ask what is there now. The form reads this list too, so there is one source. */
export const EXISTING_ROOMS: readonly string[] = ['shower', 'bathroom']

const MESSAGE_MAX = 2000
const NAME_MIN = 2
const NAME_MAX = 100

/** The answers as the server reads them. Optional fields are absent when not given. */
export type QuoteData = {
  room: RoomValue
  existing?: string
  details: string[]
  vision?: string
  condition?: string
  start: string
  investment?: string
  name: string
  phone: string
  email?: string
  town: string
  preference: string
  photos: boolean
  /** Honeypot. Real visitors never see or fill it. */
  website: string
}

/** Field names used in errors and in the API's `fields` object. */
export type QuoteField = Exclude<keyof QuoteData, 'photos' | 'website'>

export type QuoteErrors = Partial<Record<QuoteField, string>>

export type QuoteResult = { ok: true; data: QuoteData } | { ok: false; errors: QuoteErrors }

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const roomValues: readonly string[] = ROOMS.map((room) => room.value)
const townValues: readonly string[] = [...CITIES.map((city) => city.slug), OUTSIDE_TOWN]

function valuesOf(choices: readonly BriefChoice[]): readonly string[] {
  return choices.map((choice) => choice.value)
}

export function isRoomValue(value: string): value is RoomValue {
  return roomValues.includes(value)
}

/** Human label for a room value. */
export function roomLabel(value: string): string {
  return ROOMS.find((room) => room.value === value)?.label ?? value
}

/** Human label for a choice from a list, or the raw value if it is unknown. */
export function choiceLabel(choices: readonly BriefChoice[], value: string): string {
  return choices.find((choice) => choice.value === value)?.label ?? value
}

/** Human label for a town value. */
export function townLabel(value: string): string {
  if (value === OUTSIDE_TOWN) return brief.town.outside
  return CITIES.find((city) => city.slug === value)?.name ?? value
}

/** Detail options that belong to a room. Empty for 'other'. */
export function detailsFor(room: RoomValue): readonly BriefChoice[] {
  return DETAILS[room]
}

/** True when the honeypot field carries text. Checked on the raw body, before validation. */
export function isHoneypotFilled(raw: unknown): boolean {
  if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) return false
  const value = (raw as Record<string, unknown>)['website']
  return typeof value === 'string' && value.trim().length > 0
}

/** Quickest a person can fill the four-step brief; faster sends are treated as bots. */
export const MIN_FILL_MS = 4000
/** Most links a real project description is likely to carry. */
const MAX_LINKS = 2

/**
 * Spam filter (owner 2026-12-04), checked after the honeypot. True when the brief was sent faster than a
 * person could fill it (or without the timing the form always adds, i.e. posted straight at the API), or
 * when the description is stuffed with links. The route answers these with the normal success reply.
 */
export function isLikelySpam(raw: unknown): boolean {
  if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) return false
  const input = raw as Record<string, unknown>
  const elapsed = input['elapsedMs']
  if (typeof elapsed !== 'number' || !Number.isFinite(elapsed) || elapsed < MIN_FILL_MS) return true
  const vision = input['vision']
  const links = typeof vision === 'string' ? (vision.match(/https?:\/\/|www\./gi) ?? []).length : 0
  return links > MAX_LINKS
}

function text(input: Record<string, unknown>, key: string): string {
  const value = input[key]
  return typeof value === 'string' ? value.trim() : ''
}

/**
 * Validates a project brief. Accepts anything (the server reads an untrusted JSON body) and returns
 * normalised values or one error per bad field. Empty strings count as "not given" for optional
 * fields. Every message is brief.errors copy.
 */
export function validateQuote(raw: unknown): QuoteResult {
  const input: Record<string, unknown> =
    typeof raw === 'object' && raw !== null && !Array.isArray(raw)
      ? (raw as Record<string, unknown>)
      : {}
  const errors: QuoteErrors = {}

  const roomText = text(input, 'room')
  if (!isRoomValue(roomText)) errors.room = brief.errors.room
  const room: RoomValue = isRoomValue(roomText) ? roomText : 'other'

  const existing = text(input, 'existing')
  if (existing) {
    if (!EXISTING_ROOMS.includes(room) || !valuesOf(EXISTING).includes(existing)) {
      errors.existing = brief.errors.choice
    }
  }

  const rawDetails = input['details']
  const details: string[] = []
  if (rawDetails !== undefined && !Array.isArray(rawDetails)) {
    errors.details = brief.errors.choice
  } else if (Array.isArray(rawDetails)) {
    const allowed = valuesOf(detailsFor(room))
    for (const item of rawDetails) {
      if (typeof item !== 'string' || !allowed.includes(item)) {
        errors.details = brief.errors.choice
        break
      }
      if (!details.includes(item)) details.push(item)
    }
  }

  const vision = text(input, 'vision')
  if (vision.length > MESSAGE_MAX) errors.vision = brief.errors.visionLength

  const condition = text(input, 'condition')
  if (condition && !valuesOf(CONDITION).includes(condition)) errors.condition = brief.errors.choice

  const start = text(input, 'start')
  if (!valuesOf(START).includes(start)) errors.start = brief.errors.start

  const investment = text(input, 'investment')
  if (investment && !valuesOf(INVESTMENT).includes(investment)) {
    errors.investment = brief.errors.choice
  }

  const name = text(input, 'name')
  if (name.length < NAME_MIN || name.length > NAME_MAX) errors.name = brief.errors.name

  // A US number: 10 digits, or 11 digits starting with 1.
  const digits = text(input, 'phone').replace(/\D/g, '')
  if (!(digits.length === 10 || (digits.length === 11 && digits.startsWith('1')))) {
    errors.phone = brief.errors.phone
  }

  const email = text(input, 'email')
  if (email && (email.length > 254 || !EMAIL_RE.test(email))) errors.email = brief.errors.email

  const town = text(input, 'town')
  if (!townValues.includes(town)) errors.town = brief.errors.town

  const preference = text(input, 'preference')
  if (!valuesOf(CONTACT_PREFERENCE).includes(preference)) errors.preference = brief.errors.choice

  if (Object.keys(errors).length > 0) return { ok: false, errors }

  const data: QuoteData = {
    room,
    details,
    start,
    name,
    phone: text(input, 'phone'),
    town,
    preference,
    photos: input['photos'] === true,
    website: text(input, 'website'),
  }
  if (existing) data.existing = existing
  if (vision) data.vision = vision
  if (condition) data.condition = condition
  if (investment) data.investment = investment
  if (email) data.email = email
  return { ok: true, data }
}

/** Fields that the form checks when Continue is pressed, per step. */
export const STEP_FIELDS: readonly (readonly QuoteField[])[] = [
  ['room', 'existing'],
  ['details', 'vision', 'condition'],
  ['start', 'investment'],
  ['name', 'phone', 'email', 'town', 'preference'],
]
