import type { CareersBodyProps } from '@/components/site/CareersBody'
import { CAREERS_JOBS_PLACEHOLDER } from '@/components/site/CareersBodyPlaceholder'

/** Careers page (reference pages/careers.html): eyebrow title, then the job board. */
export const careersContent = {
  title: 'Careers',
  jobs: CAREERS_JOBS_PLACEHOLDER,
} satisfies CareersBodyProps
