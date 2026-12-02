'use client'

import { useRef, useState, type FormEvent } from 'react'

import { Button, Checkbox, Input, Link, Select, Textarea } from '@otesse/design-system'

import { contactDetails } from '@/content/pages/contact'
import {
  EMPTY_QUOTE,
  OTHER,
  OTHER_PROJECT,
  TIMELINES,
  validateQuote,
  type QuoteErrors,
  type QuoteField,
  type QuoteValues,
} from '@/lib/quote'
import { routes } from '@/lib/routes'
import { CITIES, mailHref, site, SERVICES, telHref } from '@/lib/site'

import styles from './QuoteForm.module.css'

type Status = 'idle' | 'sending' | 'sent' | 'unavailable' | 'error'

type Focusable = { focus: () => void }

/** Field order on screen; the first invalid one gets focus after a failed submit. */
const FIELD_ORDER: readonly QuoteField[] = [
  'name',
  'phone',
  'email',
  'city',
  'project',
  'timeline',
  'message',
]

const CITY_OPTIONS = [
  ...CITIES.map((city) => ({ value: city.name, label: city.name })),
  { value: OTHER, label: 'Other' },
]

const PROJECT_OPTIONS = [
  ...SERVICES.map((service) => ({ value: service.slug, label: service.name })),
  { value: OTHER_PROJECT, label: 'Other or not sure' },
]

/**
 * Quote request form. Built only from @otesse/design-system controls. Submit stays enabled so a
 * press always runs the shared rules in lib/quote.ts (the server runs the same rules): invalid
 * fields get an error tied to the field with aria-describedby, and focus moves to the first one.
 * Errors also show once a field has been left. A disabled submit gave no reason and no feedback.
 */
export function QuoteForm() {
  const [values, setValues] = useState<QuoteValues>(EMPTY_QUOTE)
  const [touched, setTouched] = useState<Partial<Record<QuoteField, boolean>>>({})
  const [attempted, setAttempted] = useState(false)
  const [status, setStatus] = useState<Status>('idle')
  const [serverErrors, setServerErrors] = useState<QuoteErrors>({})
  const fieldRefs = useRef<Partial<Record<QuoteField, Focusable | null>>>({})

  const result = validateQuote(values)
  const clientErrors: QuoteErrors = result.ok ? {} : result.errors
  const errors: QuoteErrors = { ...clientErrors, ...serverErrors }
  const shownError = (field: QuoteField): string | undefined =>
    (touched[field] || attempted) && errors[field] ? errors[field] : undefined

  const setField = <K extends keyof QuoteValues>(field: K, value: QuoteValues[K]) => {
    setValues((current) => ({ ...current, [field]: value }))
    setServerErrors((current) => {
      if (!(field in current)) return current
      const next = { ...current }
      delete next[field as QuoteField]
      return next
    })
  }

  /* exactOptionalPropertyTypes: pass the error only when there is one. */
  const errorFor = (field: QuoteField): { error?: string } => {
    const message = shownError(field)
    return message ? { error: message } : {}
  }

  const touch = (field: QuoteField) => setTouched((current) => ({ ...current, [field]: true }))

  const focusFirst = (fields: QuoteErrors) => {
    const first = FIELD_ORDER.find((field) => fields[field])
    if (first) fieldRefs.current[first]?.focus()
  }

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setAttempted(true)
    if (!result.ok) {
      focusFirst(clientErrors)
      return
    }
    setStatus('sending')
    setServerErrors({})
    try {
      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      })
      if (response.status === 503) {
        setStatus('unavailable')
        return
      }
      if (response.status === 400) {
        const body = (await response.json().catch(() => ({}))) as { fields?: QuoteErrors }
        const fields = body.fields ?? {}
        setServerErrors(fields)
        setStatus('idle')
        focusFirst(fields)
        return
      }
      if (!response.ok) {
        setStatus('error')
        return
      }
      setStatus('sent')
      setValues(EMPTY_QUOTE)
      setTouched({})
      setAttempted(false)
    } catch {
      setStatus('error')
    }
  }

  const sending = status === 'sending'
  const locked = sending || status === 'sent'

  return (
    <div className={styles.formWrap}>
      <form className={styles.form} onSubmit={onSubmit} noValidate aria-label="Quote request">
        <div className={styles.grid}>
          <Input
            label="Name"
            name="name"
            autoComplete="name"
            required
            value={values.name}
            ref={(el) => {
              fieldRefs.current.name = el
            }}
            onChange={(event) => setField('name', event.target.value)}
            onBlur={() => touch('name')}
            {...errorFor('name')}
            className={styles.field}
          />
          <Input
            label="Phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            required
            value={values.phone}
            ref={(el) => {
              fieldRefs.current.phone = el
            }}
            onChange={(event) => setField('phone', event.target.value)}
            onBlur={() => touch('phone')}
            {...errorFor('phone')}
            helperText="Area code first. We call or text this number about the job."
            className={styles.field}
          />
          <Input
            label="Email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            ref={(el) => {
              fieldRefs.current.email = el
            }}
            onChange={(event) => setField('email', event.target.value)}
            onBlur={() => touch('email')}
            {...errorFor('email')}
            helperText="Optional. Add it if you want the quote in writing."
            className={styles.field}
          />
          <Select
            label="City"
            name="city"
            required
            placeholder="Choose a city"
            options={CITY_OPTIONS}
            value={values.city}
            ref={(el) => {
              fieldRefs.current.city = el
            }}
            onChange={(event) => setField('city', event.target.value)}
            onBlur={() => touch('city')}
            {...errorFor('city')}
            className={styles.field}
          />
          <Select
            label="Kind of work"
            name="project"
            required
            placeholder="Choose the work"
            options={PROJECT_OPTIONS}
            value={values.project}
            ref={(el) => {
              fieldRefs.current.project = el
            }}
            onChange={(event) => setField('project', event.target.value)}
            onBlur={() => touch('project')}
            {...errorFor('project')}
            className={styles.field}
          />
          <Select
            label="Timeline"
            name="timeline"
            required
            placeholder="Choose a timeline"
            options={TIMELINES.map((timeline) => ({
              value: timeline.value,
              label: timeline.label,
            }))}
            value={values.timeline}
            ref={(el) => {
              fieldRefs.current.timeline = el
            }}
            onChange={(event) => setField('timeline', event.target.value)}
            onBlur={() => touch('timeline')}
            {...errorFor('timeline')}
            className={styles.field}
          />
          <Textarea
            label="About the job"
            name="message"
            required
            rows={5}
            maxLength={2000}
            showCharacterCount
            value={values.message}
            ref={(el) => {
              fieldRefs.current.message = el
            }}
            onChange={(event) => setField('message', event.target.value)}
            onBlur={() => touch('message')}
            {...errorFor('message')}
            helperText="The room, the tile or fixtures you have picked, and anything that is already damaged."
            className={`${styles.field} ${styles.span}`}
          />
          <div className={`${styles.span} ${styles.photos}`}>
            <Checkbox
              name="photosByText"
              checked={values.photosByText}
              onChange={(event) => setField('photosByText', event.target.checked)}
              label="I will send photos later by text"
              helperText="Optional. Text photos to the number above, or add them after you send the form."
            />
          </div>
          {/* Honeypot: hidden from people and screen readers; bots tend to fill it. */}
          <div className={styles.honeypot} aria-hidden="true">
            <Input
              label="Company website"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={values.website}
              onChange={(event) => setField('website', event.target.value)}
            />
          </div>
        </div>

        <div className={styles.actions}>
          <Button
            type="submit"
            variant="primary"
            disabled={locked}
            loading={sending}
            loadingLabel="Sending"
            aria-describedby="quote-form-note"
          >
            Send request
          </Button>
          <p id="quote-form-note" className={styles.note}>
            {result.ok ? 'Ready to send.' : 'Fill in the fields marked as required to send.'}
          </p>
        </div>

        <div className={styles.status} aria-live="polite" role="status">
          {status === 'sent' ? (
            <p className={styles.statusOk}>
              Thanks, your request is in. For anything urgent, call {site.phone.display}.
            </p>
          ) : null}
        </div>
        <div className={styles.status} aria-live="assertive" role="alert">
          {status === 'unavailable' ? (
            <p className={styles.statusError}>
              Online quotes are not available right now. Call or text{' '}
              <Link href={telHref} external={false} color="inherit" underline="always">
                {site.phone.display}
              </Link>
              .
            </p>
          ) : null}
          {status === 'error' ? (
            <p className={styles.statusError}>
              The request did not send. Try again, or call or text{' '}
              <Link href={telHref} external={false} color="inherit" underline="always">
                {site.phone.display}
              </Link>
              .
            </p>
          ) : null}
        </div>
      </form>
    </div>
  )
}

/** Direct-contact block: phone, email, address, licence, service area with a link to /locations. */
export function ContactDetails() {
  return (
    <aside className={styles.details} aria-label="Direct contact">
      <dl className={styles.detailList}>
        <div className={styles.detailRow}>
          <dt className={styles.detailLabel}>{contactDetails.phoneLabel}</dt>
          <dd className={styles.detailValue}>
            <Link href={telHref} external={false} color="inherit" underline="always">
              {site.phone.display}
            </Link>
          </dd>
        </div>
        <div className={styles.detailRow}>
          <dt className={styles.detailLabel}>{contactDetails.emailLabel}</dt>
          <dd className={styles.detailValue}>
            <Link href={mailHref} external={false} color="inherit" underline="always">
              {site.email}
            </Link>
          </dd>
        </div>
        <div className={styles.detailRow}>
          <dt className={styles.detailLabel}>{contactDetails.addressLabel}</dt>
          <dd className={styles.detailValue}>
            {site.address.street}
            <br />
            {site.address.city}, {site.address.region} {site.address.postalCode}
          </dd>
        </div>
        <div className={styles.detailRow}>
          <dt className={styles.detailLabel}>{contactDetails.licenseLabel}</dt>
          <dd className={styles.detailValue}>{contactDetails.licenseText}</dd>
        </div>
        <div className={styles.detailRow}>
          <dt className={styles.detailLabel}>{contactDetails.areaLabel}</dt>
          <dd className={styles.detailValue}>
            {contactDetails.areaText}
            <br />
            <Link href={routes.locations} color="inherit" underline="always">
              {contactDetails.areaLinkLabel}
            </Link>
          </dd>
        </div>
      </dl>
    </aside>
  )
}

/** The contact module: quote form beside the direct-contact block. */
export function QuoteModule() {
  return (
    <section className={styles.module}>
      <div className={styles.split}>
        <QuoteForm />
        <ContactDetails />
      </div>
    </section>
  )
}
