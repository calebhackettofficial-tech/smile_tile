'use client'

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type FormEvent,
  type KeyboardEvent as ReactKeyboardEvent,
} from 'react'

import {
  Accordion,
  Button,
  Card,
  Checkbox,
  ErrorSummary,
  Input,
  Link,
  Motion,
  RadioGroup,
  Select,
  StepIndicator,
  Tag,
  Textarea,
  ValidationMessage,
  type ErrorSummaryEntry,
} from '@otesse/design-system'

import {
  brief,
  CONDITION,
  CONTACT_PREFERENCE,
  EXISTING,
  INVESTMENT,
  ROOMS,
  START,
  type RoomValue,
} from '@/content/pages/project-brief'
import { contactDetails } from '@/content/pages/contact'
import {
  choiceLabel,
  detailsFor,
  EXISTING_ROOMS,
  OUTSIDE_TOWN,
  roomLabel,
  STEP_FIELDS,
  townLabel,
  validateQuote,
  type QuoteErrors,
  type QuoteField,
} from '@/lib/quote'
import { routes } from '@/lib/routes'
import { CITIES, mailHref, publicAddress, site, telHref } from '@/lib/site'
import { titleCase } from '@/lib/title-case'

import styles from './QuoteForm.module.css'

/** The brief as typed. Empty strings are "not chosen"; lib/quote.ts validates it. */
type Form = {
  room: string
  existing: string
  details: string[]
  vision: string
  condition: string
  start: string
  investment: string
  name: string
  phone: string
  email: string
  town: string
  preference: string
  photos: boolean
  website: string
}

type Status = 'idle' | 'sending' | 'sent' | 'unavailable' | 'failed'

const EMPTY_FORM: Form = {
  room: '',
  existing: '',
  details: [],
  vision: '',
  condition: '',
  start: '',
  investment: '',
  name: '',
  phone: '',
  email: '',
  town: '',
  // The first option is the default: a phone call.
  preference: CONTACT_PREFERENCE[0]?.value ?? '',
  photos: false,
  website: '',
}

const TOTAL_STEPS = brief.steps.length

const TOWN_OPTIONS = [
  ...CITIES.map((city) => ({ value: city.slug, label: city.name })),
  { value: OUTSIDE_TOWN, label: brief.town.outside },
]

/** Which step a field lives on. */
function stepOf(field: QuoteField): number {
  return STEP_FIELDS.findIndex((fields) => fields.includes(field))
}

const FIRST_ROOM_ID = ROOMS[0]?.value ?? 'shower'

/** Radio-group fields. An error links to their first option, which is the focusable control. */
const RADIO_FIELDS: readonly QuoteField[] = ['existing', 'condition', 'start', 'preference']

const COMPACT_QUERY = '(max-width: 1023.98px)'

function subscribeCompact(onChange: () => void): () => void {
  const query = window.matchMedia(COMPACT_QUERY)
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

/** True below the desktop breakpoint. Server render assumes desktop; the client corrects on mount. */
function useCompact(): boolean {
  return useSyncExternalStore(
    subscribeCompact,
    () => window.matchMedia(COMPACT_QUERY).matches,
    () => false
  )
}

function PhoneLink() {
  return (
    <Link href={telHref} external={false} color="inherit" underline="always">
      {site.phone.display}
    </Link>
  )
}

/** Live summary of the answers, shown beside the form (desktop) or in an accordion (mobile). */
function SummaryList({ form }: { form: Form }) {
  const room = form.room as RoomValue | ''
  const rows: { key: keyof typeof brief.summary.labels; value: string }[] = []

  if (room) rows.push({ key: 'room', value: roomLabel(room) })
  if (room && EXISTING_ROOMS.includes(room) && form.existing) {
    rows.push({ key: 'existing', value: choiceLabel(EXISTING, form.existing) })
  }
  if (room && form.details.length > 0) {
    const names = form.details.map((value) => choiceLabel(detailsFor(room), value))
    rows.push({ key: 'details', value: names.join(', ') })
  }
  if (form.condition) {
    rows.push({ key: 'condition', value: choiceLabel(CONDITION, form.condition) })
  }
  if (form.start) rows.push({ key: 'start', value: choiceLabel(START, form.start) })
  if (form.investment) {
    rows.push({ key: 'investment', value: choiceLabel(INVESTMENT, form.investment) })
  }
  if (form.town) rows.push({ key: 'town', value: townLabel(form.town) })

  if (rows.length === 0) {
    return <p className={styles.summaryEmpty}>{brief.summary.empty}</p>
  }

  return (
    <dl className={styles.summaryList}>
      {rows.map((row) => (
        <div key={row.key} className={styles.summaryRow}>
          <dt className={styles.summaryLabel}>{brief.summary.labels[row.key]}</dt>
          <dd className={styles.summaryValue}>{row.value}</dd>
        </div>
      ))}
    </dl>
  )
}

/**
 * The brief: four steps with a live summary beside it. Built only from @otesse/design-system
 * controls. Continue validates the current step; the error summary takes focus when it appears.
 */
export function QuoteModule() {
  const [form, setForm] = useState<Form>(EMPTY_FORM)
  const [step, setStep] = useState(0)
  const [attempted, setAttempted] = useState<Partial<Record<number, boolean>>>({})
  const [attemptKey, setAttemptKey] = useState(0)
  const [serverErrors, setServerErrors] = useState<QuoteErrors>({})
  const [status, setStatus] = useState<Status>('idle')
  const compact = useCompact()

  const headingRef = useRef<HTMLHeadingElement>(null)
  // When the form first rendered; the send carries the time taken so the API can drop bot-speed sends.
  const startedAt = useRef<number>(0)
  useEffect(() => {
    startedAt.current = Date.now()
  }, [])
  const doneRef = useRef<HTMLHeadingElement>(null)
  const moveFocusToHeading = useRef(false)

  const result = validateQuote({ ...form })
  const clientErrors: QuoteErrors = result.ok ? {} : result.errors
  const errors: QuoteErrors = { ...clientErrors, ...serverErrors }

  const room = form.room as RoomValue | ''
  const showDetails = room !== '' && detailsFor(room).length > 0
  const showExisting = room !== '' && EXISTING_ROOMS.includes(room)

  /** Errors that belong to the current step, shown once Continue has been pressed on it. */
  const stepErrors: QuoteErrors = {}
  if (attempted[step]) {
    for (const field of STEP_FIELDS[step] ?? []) {
      const message = errors[field]
      if (message) stepErrors[field] = message
    }
  }
  const shownError = (field: QuoteField): { error?: string } => {
    const message = stepErrors[field]
    return message ? { error: message } : {}
  }

  useEffect(() => {
    if (!moveFocusToHeading.current) return
    moveFocusToHeading.current = false
    headingRef.current?.focus()
  }, [step])

  useEffect(() => {
    if (status === 'sent') doneRef.current?.focus()
  }, [status])

  const setField = <K extends keyof Form>(field: K, value: Form[K]) => {
    setForm((current) => ({ ...current, [field]: value }))
    setServerErrors((current) => {
      const key = field as QuoteField
      if (!(key in current)) return current
      const next = { ...current }
      delete next[key]
      return next
    })
  }

  const clearServerErrors = (...keys: QuoteField[]) => {
    setServerErrors((current) => {
      if (!keys.some((key) => key in current)) return current
      const next = { ...current }
      for (const key of keys) delete next[key]
      return next
    })
  }

  const chooseRoom = (value: RoomValue) => {
    clearServerErrors('room', 'existing', 'details')
    setForm((current) => ({
      ...current,
      room: value,
      // Details and "what is there now" depend on the room, so they reset when it changes.
      details: current.room === value ? current.details : [],
      existing: current.room === value ? current.existing : '',
    }))
  }

  /** Room cards are one radio group: one tab stop (the chosen card), arrow keys move and choose. */
  const activeRoom = form.room || FIRST_ROOM_ID
  const moveRoomFocus = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    const delta =
      event.key === 'ArrowRight' || event.key === 'ArrowDown'
        ? 1
        : event.key === 'ArrowLeft' || event.key === 'ArrowUp'
          ? -1
          : 0
    if (delta === 0) return
    event.preventDefault()
    const current = Math.max(0, ROOMS.findIndex((item) => item.value === activeRoom))
    const next = ROOMS[(current + delta + ROOMS.length) % ROOMS.length]
    if (!next) return
    chooseRoom(next.value)
    document.getElementById(`brief-room-${next.value}`)?.focus()
  }

  const toggleDetail = (value: string) => {
    clearServerErrors('details')
    setForm((current) => ({
      ...current,
      details: current.details.includes(value)
        ? current.details.filter((item) => item !== value)
        : [...current.details, value],
    }))
  }

  /** Moves to a step. Focus goes to the step heading, unless an error summary takes focus instead. */
  const goToStep = (next: number, focusHeading = true) => {
    moveFocusToHeading.current = focusHeading
    setStep(next)
  }

  /** Focuses the first failing step and marks it as attempted so its errors show. */
  const jumpToErrors = (fields: QuoteErrors): boolean => {
    const first = (Object.keys(fields) as QuoteField[])
      .map(stepOf)
      .filter((index) => index >= 0)
      .sort((a, b) => a - b)[0]
    if (first === undefined) return false
    setAttempted((current) => ({ ...current, [first]: true }))
    setAttemptKey((key) => key + 1)
    // The error summary on the target step takes focus, so the heading must not take it back.
    if (first !== step) goToStep(first, false)
    return true
  }

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (status === 'sending') return

    if (!isLastStep(step)) {
      // Continue: check this step only.
      const stepFields = STEP_FIELDS[step] ?? []
      const hasStepError = stepFields.some((field) => Boolean(clientErrors[field]))
      if (hasStepError) {
        setAttempted((current) => ({ ...current, [step]: true }))
        setAttemptKey((key) => key + 1)
        return
      }
      setAttempted((current) => ({ ...current, [step]: false }))
      goToStep(step + 1)
      return
    }

    // Submit: check the whole brief, so nothing before the last step can be missing.
    const checked = validateQuote({ ...form })
    if (!checked.ok) {
      jumpToErrors(checked.errors)
      return
    }

    setAttempted((current) => ({ ...current, [step]: true }))
    setAttemptKey((key) => key + 1)
    setStatus('sending')
    setServerErrors({})
    try {
      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...checked.data, elapsedMs: Date.now() - startedAt.current }),
      })
      if (response.status === 503) {
        setStatus('unavailable')
        return
      }
      if (response.status === 400) {
        const body = (await response.json().catch(() => ({}))) as { fields?: QuoteErrors }
        const fields = body.fields ?? {}
        setStatus('idle')
        if (!jumpToErrors(fields)) {
          setStatus('failed')
          return
        }
        setServerErrors(fields)
        return
      }
      if (!response.ok) {
        setStatus('failed')
        return
      }
      setStatus('sent')
    } catch {
      setStatus('failed')
    }
  }

  const goBack = () => {
    setAttempted((current) => ({ ...current, [step]: false }))
    goToStep(Math.max(0, step - 1))
  }

  const sending = status === 'sending'
  const firstName = form.name.trim().split(/\s+/)[0] ?? ''

  /* Error summary: the current step's errors, each linked to its control by id. */
  const summaryEntries: ErrorSummaryEntry[] = []
  const pushEntry = (field: QuoteField, targetId?: string) => {
    const message = stepErrors[field]
    if (!message) return
    const id = targetId ?? `brief-${field}`
    summaryEntries.push({ fieldId: id, message, targetId: id })
  }
  for (const field of STEP_FIELDS[step] ?? []) {
    if (field === 'room') pushEntry(field, `brief-room-${form.room || FIRST_ROOM_ID}`)
    else if (field === 'details') pushEntry(field, 'brief-details-error')
    else if (RADIO_FIELDS.includes(field)) pushEntry(field, `brief-${field}-option-0`)
    else pushEntry(field)
  }

  const stepper = (
    <StepIndicator
      steps={brief.steps.map((item) => ({ label: item.short }))}
      currentStep={step}
      showLabels
      showNumbers
      className={styles.stepper}
    />
  )

  const summaryBody = <SummaryList form={form} />

  return (
    <section className={styles.module}>
      <div className={styles.split}>
        <div className={styles.formWrap}>
          {status === 'sent' ? (
            <Motion motion="fade-up" className={styles.stepBody}>
              <h2 ref={doneRef} tabIndex={-1} className={styles.stepHeading}>
                {brief.done.heading(firstName)}
              </h2>
              <p className={styles.lead}>{brief.done.text}</p>
              <h3 className={styles.nextHeading}>{titleCase(brief.done.nextHeading)}</h3>
              <ol className={styles.nextList}>
                {brief.done.next.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
            </Motion>
          ) : (
            <form className={styles.form} onSubmit={onSubmit} noValidate aria-label="Project brief">
              {stepper}
              <p className={styles.progress}>{brief.progress(step + 1, TOTAL_STEPS)}</p>

              <Motion key={step} motion="fade-up" className={styles.stepBody}>
                <h2 ref={headingRef} tabIndex={-1} className={styles.stepHeading}>
                  {titleCase(brief.steps[step]?.title ?? '')}
                </h2>

                {summaryEntries.length > 0 ? (
                  <ErrorSummary
                    title={brief.errors.summary}
                    entries={summaryEntries}
                    focusKey={attemptKey}
                    focusBehavior="always"
                    className={styles.errorSummary}
                  />
                ) : null}

                {step === 0 ? (
                  <>
                    <fieldset className={styles.fieldset}>
                      <legend id="brief-room-legend" className={styles.legend}>
                        {brief.room.legend}
                      </legend>
                      <div
                        role="radiogroup"
                        aria-labelledby="brief-room-legend"
                        aria-describedby={stepErrors['room'] ? 'brief-room-error' : undefined}
                        className={styles.cards}
                        onKeyDown={moveRoomFocus}
                      >
                        {ROOMS.map((item) => (
                          <Card
                            key={item.value}
                            id={`brief-room-${item.value}`}
                            tabIndex={item.value === activeRoom ? 0 : -1}
                            selectionMode="single"
                            selected={form.room === item.value}
                            onSelect={() => chooseRoom(item.value)}
                            selectionIndicator="check"
                            variant="bordered"
                            radius="md"
                            padding="md"
                            title={item.label}
                            description={item.hint}
                            className={styles.card}
                          />
                        ))}
                      </div>
                      {stepErrors['room'] ? (
                        <ValidationMessage
                          id="brief-room-error"
                          variant="error"
                          message={stepErrors['room']}
                        />
                      ) : null}
                    </fieldset>

                    {showExisting ? (
                      <fieldset className={styles.fieldset}>
                        <legend id="brief-existing-legend" className={styles.legend}>
                          {brief.existing.legend}
                          <Tag variant="subtle" size="sm" className={styles.optionalTag}>
                            {brief.optional}
                          </Tag>
                        </legend>
                        <RadioGroup
                          id="brief-existing"
                          name="existing"
                          options={EXISTING.map((item) => ({ value: item.value, label: item.label }))}
                          value={form.existing}
                          onChange={(value) => setField('existing', value)}
                          {...shownError('existing')}
                        />
                      </fieldset>
                    ) : null}
                  </>
                ) : null}

                {step === 1 ? (
                  <>
                    {showDetails ? (
                      <fieldset
                        className={styles.fieldset}
                        aria-describedby={
                          stepErrors['details']
                            ? 'brief-details-hint brief-details-error'
                            : 'brief-details-hint'
                        }
                      >
                        <legend className={styles.legend}>
                          {brief.details.legend}
                          <Tag variant="subtle" size="sm" className={styles.optionalTag}>
                            {brief.optional}
                          </Tag>
                        </legend>
                        <p id="brief-details-hint" className={styles.hint}>
                          {brief.details.hint}
                        </p>
                        <div className={styles.chips}>
                          {detailsFor(room as RoomValue).map((item) => {
                            const on = form.details.includes(item.value)
                            return (
                              <Tag
                                key={item.value}
                                clickable
                                selected={on}
                                variant={on ? 'filled' : 'outlined'}
                                color="primary"
                                size="md"
                                onClick={() => toggleDetail(item.value)}
                              >
                                {item.label}
                              </Tag>
                            )
                          })}
                        </div>
                        {stepErrors['details'] ? (
                          <ValidationMessage
                            id="brief-details-error"
                            variant="error"
                            message={stepErrors['details']}
                          />
                        ) : null}
                      </fieldset>
                    ) : null}

                    <div className={styles.optionalField}>
                      <Textarea
                        id="brief-vision"
                        name="vision"
                        label={brief.vision.label}
                        helperText={brief.vision.hint}
                        placeholder={brief.vision.placeholder}
                        rows={5}
                        maxLength={2000}
                        showCharacterCount
                        value={form.vision}
                        onChange={(event) => setField('vision', event.target.value)}
                        className={styles.field}
                      />
                      <Tag variant="subtle" size="sm" className={styles.fieldTag}>
                        {brief.optional}
                      </Tag>
                    </div>

                    <fieldset className={styles.fieldset}>
                      <legend className={styles.legend}>
                        {brief.condition.legend}
                        <Tag variant="subtle" size="sm" className={styles.optionalTag}>
                          {brief.optional}
                        </Tag>
                      </legend>
                      <RadioGroup
                        id="brief-condition"
                        name="condition"
                        options={CONDITION.map((item) => ({ value: item.value, label: item.label }))}
                        value={form.condition}
                        helperText={brief.condition.hint}
                        onChange={(value) => setField('condition', value)}
                        {...shownError('condition')}
                      />
                    </fieldset>
                  </>
                ) : null}

                {step === 2 ? (
                  <>
                    <fieldset className={styles.fieldset}>
                      <legend className={styles.legend}>{brief.start.legend}</legend>
                      <RadioGroup
                        id="brief-start"
                        name="start"
                        required
                        options={START.map((item) => ({ value: item.value, label: item.label }))}
                        value={form.start}
                        onChange={(value) => setField('start', value)}
                        {...shownError('start')}
                      />
                    </fieldset>

                    <fieldset className={styles.fieldset}>
                      <legend className={styles.legend}>
                        {brief.investment.legend}
                        <Tag variant="subtle" size="sm" className={styles.optionalTag}>
                          {brief.investment.optional}
                        </Tag>
                      </legend>
                      <RadioGroup
                        id="brief-investment"
                        name="investment"
                        options={INVESTMENT.map((item) => ({ value: item.value, label: item.label }))}
                        value={form.investment}
                        helperText={brief.investment.hint}
                        onChange={(value) => setField('investment', value)}
                      />
                    </fieldset>
                  </>
                ) : null}

                {step === 3 ? (
                  <>
                    <div className={styles.grid}>
                      <Input
                        id="brief-name"
                        name="name"
                        label={brief.name.label}
                        autoComplete="name"
                        required
                        value={form.name}
                        onChange={(event) => setField('name', event.target.value)}
                        {...shownError('name')}
                        className={styles.field}
                      />
                      <Input
                        id="brief-phone"
                        name="phone"
                        type="tel"
                        label={brief.phone.label}
                        autoComplete="tel"
                        inputMode="tel"
                        required
                        value={form.phone}
                        onChange={(event) => setField('phone', event.target.value)}
                        helperText={brief.phone.hint}
                        {...shownError('phone')}
                        className={styles.field}
                      />
                      <div className={styles.optionalField}>
                        <Input
                          id="brief-email"
                          name="email"
                          type="email"
                          label={brief.email.label}
                          autoComplete="email"
                          value={form.email}
                          onChange={(event) => setField('email', event.target.value)}
                          helperText={brief.email.hint}
                          {...shownError('email')}
                          className={styles.field}
                        />
                        <Tag variant="subtle" size="sm" className={styles.fieldTag}>
                          {brief.email.optional}
                        </Tag>
                      </div>
                      <Select
                        id="brief-town"
                        name="town"
                        label={brief.town.label}
                        autoComplete="address-level2"
                        required
                        placeholder={brief.town.placeholder}
                        options={TOWN_OPTIONS}
                        value={form.town}
                        onChange={(event) => setField('town', event.target.value)}
                        {...shownError('town')}
                        className={styles.field}
                      />
                    </div>

                    <fieldset className={styles.fieldset}>
                      <legend className={styles.legend}>{brief.preference.legend}</legend>
                      <RadioGroup
                        id="brief-preference"
                        name="preference"
                        required
                        options={CONTACT_PREFERENCE.map((item) => ({
                          value: item.value,
                          label: item.label,
                        }))}
                        value={form.preference}
                        onChange={(value) => setField('preference', value)}
                        {...shownError('preference')}
                      />
                    </fieldset>

                    <div className={styles.photos}>
                      <Checkbox
                        name="photos"
                        checked={form.photos}
                        onChange={(event) => setField('photos', event.target.checked)}
                        label={brief.photos.label}
                        helperText={brief.photos.hint}
                      />
                    </div>
                  </>
                ) : null}
              </Motion>

              {/* Honeypot: inert keeps it out of tab order and the accessibility tree; bots tend to fill it. */}
              <div className={styles.honeypot} inert>
                <Input
                  label="Company website"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(event) => setField('website', event.target.value)}
                />
              </div>

              <div className={styles.actions}>
                {step > 0 ? (
                  <Button type="button" variant="secondary" onClick={goBack} disabled={sending}>
                    {titleCase(brief.actions.back)}
                  </Button>
                ) : null}
                <Button
                  type="submit"
                  variant="primary"
                  loading={sending}
                  loadingLabel={brief.actions.sending}
                  disabled={sending}
                >
                  {titleCase(isLastStep(step) ? brief.actions.submit : brief.actions.next)}
                </Button>
              </div>

              <div className={styles.status} role="alert">
                {status === 'unavailable' ? (
                  <p className={styles.statusError}>
                    {brief.errors.unavailable} <PhoneLink />
                  </p>
                ) : null}
                {status === 'failed' ? (
                  <p className={styles.statusError}>
                    {brief.errors.failed} <PhoneLink />
                  </p>
                ) : null}
              </div>
            </form>
          )}
        </div>

        <div className={styles.side}>
          <aside className={styles.summary} aria-label={brief.summary.heading}>
            {compact ? (
              <div aria-live="polite">
                <Accordion
                  items={[{ id: 'project', title: titleCase(brief.summary.heading), content: summaryBody }]}
                  mode="single"
                  defaultOpen={[]}
                  ariaLabel={brief.summary.heading}
                />
              </div>
            ) : (
              <>
                <h2 className={styles.summaryHeading}>{titleCase(brief.summary.heading)}</h2>
                <div aria-live="polite">{summaryBody}</div>
              </>
            )}
          </aside>
          <ContactDetails />
        </div>
      </div>
    </section>
  )
}

function isLastStep(step: number): boolean {
  return step === TOTAL_STEPS - 1
}

/** Direct-contact block: phone, email, address, licence, service area with a link to /locations. */
export function ContactDetails() {
  return (
    <div className={styles.details}>
      <dl className={styles.detailList}>
        <div className={styles.detailRow}>
          <dt className={styles.detailLabel}>{contactDetails.phoneLabel}</dt>
          <dd className={styles.detailValue}>
            <PhoneLink />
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
            {publicAddress}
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
              {titleCase(contactDetails.areaLinkLabel)}
            </Link>
          </dd>
        </div>
      </dl>
    </div>
  )
}

