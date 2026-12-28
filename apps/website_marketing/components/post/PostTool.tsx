'use client'

import Image from 'next/image'
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react'

import { Button, Input, Link, RadioGroup, Select, Textarea } from '@otesse/design-system'

import { Logo } from '@/components/site/Logo'
import { siteApi, type Failure, type PostApi } from '@/lib/post/client'
import {
  checkDraft,
  JOBS,
  MAX_JOB_NAME,
  MAX_PHOTOS,
  MAX_TITLE,
  OTHER_JOB,
  TOWNS,
  type PostedEntry,
  type PostEntry,
  type PostErrors,
  type PostField,
  type PostKind,
} from '@/lib/post/entry'
import { shrinkPhoto } from '@/lib/post/photo'

import styles from './PostTool.module.css'

/**
 * The crew's posting page: pick one of two things, fill in a few boxes, tap Post. Made for a phone and for
 * people who never want to see a CMS. The Sanity Studio stays for the page copy.
 *
 * Half-written words are kept on the phone until they are posted. Photos are kept while the page is open.
 */

type Screen = 'loading' | 'off' | 'passcode' | 'home' | 'write' | 'done'
type Words = { title: string; text: string; jobType: string; town: string }
/** `sentId` is set once the photo is stored, so trying again does not send it twice. */
type Photo = { key: string; preview: string; blob: Blob; sentId?: string }

const NO_WORDS: Words = { title: '', text: '', jobType: '', town: '' }
/** Top to bottom, to scroll to the first box that needs fixing. */
const FIELD_ORDER: Record<PostKind, readonly PostField[]> = {
  blogPost: ['title', 'photos', 'text'],
  project: ['photos', 'jobType', 'title', 'town', 'text'],
}

const COPY = {
  blogPost: {
    choice: 'Write a blog post',
    heading: 'Write a blog post',
    textLabel: 'Your post',
    textHint: 'Just talk like you would to a customer. Tap the microphone on your keyboard to say it instead of typing.',
    photosLabel: 'Photo',
    addPhotos: 'Add a photo',
  },
  project: {
    choice: 'Show a finished job',
    heading: 'Show a finished job',
    textLabel: 'Tell us about it',
    textHint: 'A sentence or two is plenty: what you built and what tile you used. Leave out names and addresses.',
    photosLabel: 'Photos',
    addPhotos: 'Add photos',
  },
} as const satisfies Record<PostKind, Record<string, string>>

const PROBLEMS: Record<Failure, string> = {
  signed_out: 'Type the passcode again. What you wrote is still here.',
  wrong_passcode: 'That is not the passcode. Check it and try again.',
  wait: 'Too many tries. Wait 15 minutes, then try again.',
  not_configured: 'Posting is not turned on yet.',
  failed: 'That did not go through. Check your signal and try again. Nothing you wrote was lost.',
}

const draftKey = (kind: PostKind) => `smile-tile-post-${kind}`

function readWords(kind: PostKind): Words {
  try {
    const saved = JSON.parse(localStorage.getItem(draftKey(kind)) ?? '{}') as Partial<Words>
    return { ...NO_WORDS, ...saved }
  } catch {
    return NO_WORDS
  }
}

function keepWords(kind: PostKind, words: Words | null) {
  try {
    if (words) localStorage.setItem(draftKey(kind), JSON.stringify(words))
    else localStorage.removeItem(draftKey(kind))
  } catch {
    // Private browsing: the words still live on the page.
  }
}

export function PostTool({ api = siteApi }: { api?: PostApi }) {
  const [screen, setScreen] = useState<Screen>('loading')
  const [posted, setPosted] = useState<PostedEntry[]>([])
  const [passcode, setPasscode] = useState('')
  const [kind, setKind] = useState<PostKind>('blogPost')
  const [words, setWords] = useState<Words>(NO_WORDS)
  const [photos, setPhotos] = useState<Photo[]>([])
  const [entryId, setEntryId] = useState('')
  const [errors, setErrors] = useState<PostErrors>({})
  const [problem, setProblem] = useState('')
  /** What is happening right now, e.g. "Sending photo 2 of 5". Empty when nothing is. */
  const [busy, setBusy] = useState('')
  const [latest, setLatest] = useState<PostedEntry | null>(null)
  /** Where to go once the passcode is right: back to a half-written post, or home. */
  const [resume, setResume] = useState<Screen>('home')

  const heading = useRef<HTMLHeadingElement>(null)
  const picker = useRef<HTMLInputElement>(null)
  const copy = COPY[kind]

  useEffect(() => {
    let current = true
    void api.load().then((result) => {
      if (!current) return
      if (result.ok) {
        setPosted(result.value)
        setScreen('home')
      } else if (result.reason === 'signed_out') setScreen('passcode')
      else {
        setProblem(PROBLEMS[result.reason])
        setScreen('off')
      }
    })
    return () => {
      current = false
    }
  }, [api])

  function show(next: Screen) {
    setScreen(next)
    setProblem('')
    window.scrollTo(0, 0)
    requestAnimationFrame(() => heading.current?.focus({ preventScroll: true }))
  }

  function fail(reason: Failure) {
    setBusy('')
    if (reason === 'signed_out') {
      setResume(screen === 'write' ? 'write' : 'home')
      show('passcode')
    }
    setProblem(PROBLEMS[reason])
  }

  async function submitPasscode(event: FormEvent) {
    event.preventDefault()
    setBusy('Checking')
    setProblem('')
    const signedIn = await api.signIn(passcode)
    if (!signedIn.ok) return fail(signedIn.reason)
    const list = await api.load()
    if (!list.ok) return fail(list.reason)
    setPosted(list.value)
    setPasscode('')
    setBusy('')
    show(resume)
  }

  function start(next: PostKind) {
    photos.forEach((photo) => URL.revokeObjectURL(photo.preview))
    setKind(next)
    setWords(readWords(next))
    setPhotos([])
    setErrors({})
    setEntryId(crypto.randomUUID())
    show('write')
  }

  function clearError(field: PostField) {
    setErrors((shown) => {
      const rest = { ...shown }
      delete rest[field]
      return rest
    })
  }

  function setWord(field: keyof Words, value: string) {
    const next = { ...words, [field]: value }
    setWords(next)
    keepWords(kind, next)
    clearError(field)
  }

  async function addPhotos(event: ChangeEvent<HTMLInputElement>) {
    const files = [...(event.target.files ?? [])]
    event.target.value = ''
    if (files.length === 0) return
    setBusy(files.length > 1 ? 'Getting your photos ready' : 'Getting your photo ready')
    setProblem('')
    const room = kind === 'blogPost' ? 1 : MAX_PHOTOS - photos.length
    const added: Photo[] = []
    let unreadable = 0
    // One at a time: a phone can run out of memory opening many big photos at once.
    for (const file of files.slice(0, room)) {
      try {
        const blob = await shrinkPhoto(file)
        added.push({ key: crypto.randomUUID(), preview: URL.createObjectURL(blob), blob })
      } catch {
        unreadable += 1
      }
    }
    if (added.length > 0) {
      setPhotos(kind === 'blogPost' ? added : [...photos, ...added])
      clearError('photos')
    }
    let note = ''
    if (unreadable === 1) note = 'One photo would not open. Try a different one.'
    else if (unreadable > 1) note = `${unreadable} photos would not open. Try different ones.`
    else if (files.length > room) note = `Only the first ${room} of those were added.`
    if (note) setErrors((shown) => ({ ...shown, photos: note }))
    setBusy('')
  }

  function removePhoto(photo: Photo) {
    URL.revokeObjectURL(photo.preview)
    setPhotos(photos.filter((item) => item.key !== photo.key))
  }

  async function submitPost(event: FormEvent) {
    event.preventDefault()
    const found = checkDraft({ kind, ...words, photoCount: photos.length })
    setErrors(found)
    const first = FIELD_ORDER[kind].find((field) => found[field])
    if (first) {
      document.getElementById(`post-${first}-area`)?.scrollIntoView({ block: 'center' })
      return
    }
    setProblem('')

    const sent: string[] = []
    let current = photos
    for (const [index, photo] of photos.entries()) {
      if (!photo.sentId) {
        setBusy(photos.length > 1 ? `Sending photo ${index + 1} of ${photos.length}` : 'Sending your photo')
        const result = await api.sendPhoto(photo.blob)
        if (!result.ok) return fail(result.reason)
        const sentId = result.value
        current = current.map((item) => (item.key === photo.key ? { ...item, sentId } : item))
        setPhotos(current)
        sent.push(sentId)
      } else sent.push(photo.sentId)
    }

    setBusy('Posting')
    const { title, text, jobType, town } = words
    const entry: PostEntry =
      kind === 'blogPost'
        ? { kind, id: entryId, title, text, photos: sent }
        : { kind, id: entryId, jobType, title, town, text, photos: sent }
    const result = await api.publish(entry)
    if (!result.ok) return fail(result.reason)

    keepWords(kind, null)
    setLatest(result.value)
    setPosted([result.value, ...posted.filter((item) => item.id !== result.value.id)])
    setBusy('')
    show('done')
  }

  async function setLive(entry: PostedEntry, live: boolean) {
    setBusy(entry.id)
    setProblem('')
    const result = await api.setLive(entry.id, live)
    if (!result.ok) return fail(result.reason)
    setPosted(posted.map((item) => (item.id === entry.id ? { ...item, live } : item)))
    setBusy('')
  }

  const problemNote = (
    <div role="alert">{problem ? <p className={styles.problem}>{problem}</p> : null}</div>
  )
  const title = (words: string) => (
    <h1 ref={heading} tabIndex={-1} className={styles.heading}>
      {words}
    </h1>
  )

  return (
    <main id="main" className={styles.page}>
      <Logo className={styles.logo} />

      {screen === 'loading' ? <p className={styles.lead}>One moment.</p> : null}

      {screen === 'off' ? (
        <section className={styles.stack}>
          {title('Not ready right now')}
          {problemNote}
        </section>
      ) : null}

      {screen === 'passcode' ? (
        <form onSubmit={submitPasscode} className={styles.stack} noValidate>
          {title('What is the passcode?')}
          <p className={styles.lead}>You only do this once on this phone.</p>
          <Input
            id="post-passcode"
            name="passcode"
            label="Team passcode"
            autoComplete="current-password"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            value={passcode}
            onChange={(event) => setPasscode(event.target.value)}
            className={styles.field}
          />
          {problemNote}
          <Button type="submit" size="xl" fullWidth loading={busy !== ''} loadingLabel={busy} disabled={!passcode.trim() || busy !== ''}>
            Continue
          </Button>
        </form>
      ) : null}

      {screen === 'home' ? (
        <section className={styles.stack}>
          {title('What do you want to do?')}
          <Button size="xl" fullWidth className={styles.choice} onClick={() => start('blogPost')}>
            {COPY.blogPost.choice}
          </Button>
          <Button size="xl" fullWidth className={styles.choice} onClick={() => start('project')}>
            {COPY.project.choice}
          </Button>
          {problemNote}
          {posted.length > 0 ? (
            <div className={styles.posted}>
              <h2 className={styles.label}>On the website</h2>
              <ul className={styles.list}>
                {posted.map((entry) => (
                  <li key={entry.id} className={styles.row}>
                    <span className={styles.rowTitle}>
                      {entry.live ? <Link href={entry.href}>{entry.title}</Link> : `${entry.title} (taken down)`}
                    </span>
                    <Button
                      variant="outline"
                      size="lg"
                      disabled={busy !== ''}
                      aria-label={`${entry.live ? 'Take down' : 'Put back'}: ${entry.title}`}
                      onClick={() => void setLive(entry, !entry.live)}
                    >
                      {entry.live ? 'Take down' : 'Put back'}
                    </Button>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </section>
      ) : null}

      {screen === 'write' ? (
        <form onSubmit={(event) => void submitPost(event)} className={styles.stack} noValidate>
          <div>
            <Button variant="ghost" size="lg" disabled={busy !== ''} onClick={() => show('home')} className={styles.back}>
              Back
            </Button>
          </div>
          {title(copy.heading)}

          {kind === 'blogPost' ? (
            <div id="post-title-area">
              <Input
                id="post-title"
                name="title"
                label="Title"
                helperText="For example: How to clean a pebble shower floor"
                maxLength={MAX_TITLE}
                value={words.title}
                onChange={(event) => setWord('title', event.target.value)}
                {...(errors.title ? { error: errors.title } : {})}
                className={styles.field}
              />
            </div>
          ) : null}

          <fieldset id="post-photos-area" className={styles.group}>
            <legend className={styles.label}>{copy.photosLabel}</legend>
            {photos.length > 0 ? (
              <ul className={styles.photos}>
                {photos.map((photo, index) => (
                  <li key={photo.key} className={styles.photo}>
                    <Image src={photo.preview} alt={`Photo ${index + 1}`} width={400} height={400} unoptimized />
                    <Button
                      variant="secondary"
                      size="lg"
                      fullWidth
                      disabled={busy !== ''}
                      aria-label={`Remove photo ${index + 1}`}
                      onClick={() => removePhoto(photo)}
                    >
                      Remove
                    </Button>
                  </li>
                ))}
              </ul>
            ) : null}
            <input
              ref={picker}
              type="file"
              accept="image/*"
              multiple={kind === 'project'}
              onChange={(event) => void addPhotos(event)}
              hidden
              aria-label={copy.addPhotos}
            />
            {photos.length < (kind === 'project' ? MAX_PHOTOS : 1) ? (
              <Button variant="outline" size="xl" fullWidth disabled={busy !== ''} onClick={() => picker.current?.click()}>
                {photos.length > 0 ? 'Add more photos' : copy.addPhotos}
              </Button>
            ) : null}
            {kind === 'project' && photos.length > 1 ? (
              <p className={styles.hint}>The first photo is the main one.</p>
            ) : null}
            <div role="alert">
              {errors.photos ? <p className={styles.problem}>{errors.photos}</p> : null}
            </div>
          </fieldset>

          {kind === 'project' ? (
            <>
              <fieldset id="post-jobType-area" className={styles.group}>
                <legend className={styles.label}>What kind of job was it?</legend>
                <RadioGroup
                  id="post-jobType"
                  name="jobType"
                  options={[...JOBS, { value: OTHER_JOB, label: 'Other' }]}
                  value={words.jobType}
                  onChange={(value) => setWord('jobType', value)}
                  {...(errors.jobType ? { error: errors.jobType } : {})}
                />
              </fieldset>
              {words.jobType === OTHER_JOB ? (
                <div id="post-title-area">
                  <Input
                    id="post-title"
                    name="title"
                    label="What was it?"
                    helperText="A few words, for example: Fireplace surround"
                    maxLength={MAX_JOB_NAME}
                    value={words.title}
                    onChange={(event) => setWord('title', event.target.value)}
                    {...(errors.title ? { error: errors.title } : {})}
                    className={styles.field}
                  />
                </div>
              ) : null}
              <div id="post-town-area">
                <Select
                  id="post-town"
                  name="town"
                  label="Which town?"
                  placeholder="Pick a town"
                  options={TOWNS}
                  value={words.town}
                  onChange={(event) => setWord('town', event.target.value)}
                  {...(errors.town ? { error: errors.town } : {})}
                  className={styles.field}
                />
              </div>
            </>
          ) : null}

          <div id="post-text-area">
            <Textarea
              id="post-text"
              name="text"
              label={copy.textLabel}
              helperText={copy.textHint}
              rows={kind === 'blogPost' ? 12 : 5}
              value={words.text}
              onChange={(event) => setWord('text', event.target.value)}
              {...(errors.text ? { error: errors.text } : {})}
              className={styles.field}
            />
          </div>

          {problemNote}
          <Button type="submit" size="xl" fullWidth loading={busy !== ''} loadingLabel={busy} disabled={busy !== ''}>
            Post
          </Button>
          <p className={styles.hint}>It goes on the website right away. To take it down later, open this page and tap Take down next to it.</p>
        </form>
      ) : null}

      {screen === 'done' && latest ? (
        <section className={styles.stack}>
          {title('It is on the website')}
          <p className={styles.lead}>{latest.title}</p>
          <p className={styles.lead}>
            <Link href={latest.href}>See it</Link>
          </p>
          <Button size="xl" fullWidth onClick={() => show('home')}>
            Done
          </Button>
          <p className={styles.hint}>
            Changed your mind? Tap Done, then Take down next to its name.
          </p>
        </section>
      ) : null}
    </main>
  )
}
