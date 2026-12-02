'use client'

/**
 * Careers page body. Reference page: careers (no modules). The reference renders only a small mono eyebrow
 * title ("Careers", css/c61a26c.css: 240 px top padding, 48 px gap) and then a third-party job-board embed
 * (an iframe injected client-side by js/fe54e78.js). The embed's look is not part of the reference's code, so
 * this rebuilds the visible shell in the site's own language: "Open positions (N)" heading, department and
 * location filters, then jobs grouped by department as bordered rows (title, then department · location ·
 * type). The filters work client-side. Job rows link to `href` (external, '#' until the board exists).
 *
 * No reveal animation in the reference.
 *
 * Library components: Select (department and location filters), Link (job rows).
 */

import { Link, Select, type SelectClassNames } from '@otesse/design-system'
import { useMemo, useState } from 'react'

import styles from './CareersBody.module.css'

const c = (name: string): string => styles[name] ?? ''

export type CareersJob = {
  title: string
  department: string
  location: string
  /** e.g. "Full time". */
  employmentType: string
  /** e.g. "On-site", "Hybrid". */
  workplace?: string
  href: string
}

export type CareersBodyProps = {
  /** Eyebrow title, "Careers" in the reference. */
  title: string
  jobs: CareersJob[]
  labels?: {
    openPositions?: string
    department?: string
    location?: string
    all?: string
    empty?: string
  }
}

const ALL = '__all__'

const unique = (values: string[]): string[] =>
  [...new Set(values)].sort((a, b) => a.localeCompare(b))

const SELECT_CLASSES: SelectClassNames = {
  root: c('filter'),
  label: c('filterLabel'),
  control: c('filterControl'),
  select: c('select'),
  indicator: c('selectIndicator'),
}

export function CareersBody({ title, jobs, labels = {} }: CareersBodyProps) {
  const l = {
    openPositions: labels.openPositions ?? 'Open positions',
    department: labels.department ?? 'Department:',
    location: labels.location ?? 'Location:',
    all: labels.all ?? 'All',
    empty: labels.empty ?? 'No open positions match these filters',
  }
  const [department, setDepartment] = useState(ALL)
  const [location, setLocation] = useState(ALL)

  const departments = useMemo(() => unique(jobs.map((j) => j.department)), [jobs])
  const locations = useMemo(() => unique(jobs.map((j) => j.location)), [jobs])

  const filtered = useMemo(
    () =>
      jobs.filter(
        (j) =>
          (department === ALL || j.department === department) &&
          (location === ALL || j.location === location)
      ),
    [jobs, department, location]
  )

  const groups = useMemo(() => {
    const map = new Map<string, CareersJob[]>()
    filtered.forEach((job) => map.set(job.department, [...(map.get(job.department) ?? []), job]))
    return [...map.entries()].sort((a, b) => a[0].localeCompare(b[0]))
  }, [filtered])

  return (
    <div className={c('page')}>
      <div className={c('inner')}>
        <h1 className={c('title')}>{title}</h1>
        <div className={c('board')}>
          <div className={c('boardHeader')}>
            <h2 className={c('boardTitle')}>
              {l.openPositions} <span className={c('count')}>({filtered.length})</span>
            </h2>
            <div className={c('filters')}>
              <Select
                size="xs"
                label={l.department}
                value={department}
                options={[
                  { value: ALL, label: l.all },
                  ...departments.map((d) => ({ value: d, label: d })),
                ]}
                onValueChange={setDepartment}
                classNames={SELECT_CLASSES}
              />
              <Select
                size="xs"
                label={l.location}
                value={location}
                options={[
                  { value: ALL, label: l.all },
                  ...locations.map((loc) => ({ value: loc, label: loc })),
                ]}
                onValueChange={setLocation}
                classNames={SELECT_CLASSES}
              />
            </div>
          </div>

          {groups.length === 0 && <p className={c('empty')}>{l.empty}</p>}

          {groups.map(([dept, deptJobs]) => (
            <section key={dept} className={c('group')}>
              <h3 className={c('groupTitle')}>
                {dept} ({deptJobs.length})
              </h3>
              <ul className={c('list')}>
                {deptJobs.map((job, i) => (
                  <li key={`${job.title}-${i}`} className={c('job')}>
                    <Link
                      href={job.href}
                      color="inherit"
                      underline="never"
                      showExternalIcon={false}
                      classNames={{ root: c('jobLink') }}
                    >
                      <span className={c('jobTitle')}>{job.title}</span>
                      <span className={c('jobMeta')}>
                        {[job.department, job.location, job.employmentType, job.workplace]
                          .filter(Boolean)
                          .join(' · ')}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </div>
  )
}
