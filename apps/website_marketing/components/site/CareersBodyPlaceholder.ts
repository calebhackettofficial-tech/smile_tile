import type { CareersJob } from './CareersBody'

/** Placeholder openings: several departments and locations, like the reference board (59 jobs, 12 departments). */

const job = (
  title: string,
  department: string,
  location: string,
  workplace?: string
): CareersJob => ({
  title,
  department,
  location,
  employmentType: 'Full time',
  ...(workplace ? { workplace } : {}),
  href: '#',
})

export const CAREERS_JOBS_PLACEHOLDER: CareersJob[] = [
  job('Senior Process Engineer', 'Engineering', 'City One, ST', 'On-site'),
  job('Staff Electrical Engineer', 'Engineering', 'City Two, ST', 'On-site'),
  job('Project Manager, Engineering', 'Engineering', 'City Two, ST', 'On-site'),
  job('Production Supervisor', 'Operations', 'City One, ST', 'On-site'),
  job('Quality Assurance Engineer', 'Operations', 'City One, ST', 'On-site'),
  job('Facilities Technician', 'Operations', 'City One, ST', 'On-site'),
  job('Equipment Technician', 'Operations', 'City One, ST', 'On-site'),
  job('Inventory Clerk', 'Operations', 'City One, ST', 'On-site'),
  job('Manager, Accounting', 'Finance', 'City Two, ST', 'On-site'),
  job('Accounts Payable Specialist', 'Finance', 'City Two, ST', 'On-site'),
  job('Director, Corporate Counsel', 'Legal', 'City Three, ST', 'Hybrid'),
  job('Director, People', 'People', 'City One, ST'),
  job('Designer', 'Marketing', 'City Two, ST', 'On-site'),
]
