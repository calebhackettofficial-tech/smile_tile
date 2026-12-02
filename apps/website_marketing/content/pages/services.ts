import type { HeroProps } from '@/components/site/Hero'
import type { HeadlineProps } from '@/components/site/Headline'
import type { MediaAccordionProps } from '@/components/site/MediaAccordion'
import type { MediaCardProps } from '@/components/site/MediaCard'
import type { MediaGroupLayout } from '@/components/site/MediaGroup'
import type { PrefooterProps } from '@/components/site/Prefooter'
import type { TextModuleProps } from '@/components/site/TextModule'

/**
 * Services hub (reference solutions.html): hero (first, 1.745:1, two-line headline, scroll-next CTA),
 * one-colour headline, text with external CTA, two image-only mediaCards (equal), dark mediaAccordion
 * with a caption heading and five items, prefooter with the newsletter form.
 */

export const servicesHero = {
  mediaLabel: 'Services hero image 1.745:1',
  mediaAspect: 1.745,
  headline: 'Placeholder service built\nfor the people we serve',
  cta: { label: 'Learn More', action: 'scroll-next' },
  isFirst: true,
} satisfies HeroProps

export const servicesHeadline = {
  headline: 'Full Service Project Care',
} satisfies HeadlineProps

export const servicesText = {
  heading: 'Approach',
  text: 'From first visit to final walkthrough, every part of the job must fit together without effort. Placeholder work is planned, done, and checked by our own local crew. Every time.',
  // No contact form URL yet; the reference opens an external form in a new tab.
  cta: { label: 'Get in touch', href: '#', external: true },
} satisfies TextModuleProps

export const servicesGroup: { layout: MediaGroupLayout; cards: MediaCardProps[] } = {
  layout: 'equal',
  cards: [{ asset: 'Services photo one 1:1' }, { asset: 'Services photo two 1:1' }],
}

export const servicesAccordion = {
  scheme: 'dark',
  heading: 'Process',
  items: [
    {
      title: 'Site Visit',
      description: 'A short look at the space, before any work begins',
      mediaLabel: 'Process step 1 visual 1:1',
    },
    {
      title: 'Planning',
      description: 'Clear quotes, schedules, and material lists',
      mediaLabel: 'Process step 2 visual 1:1',
    },
    {
      title: 'Install',
      description: 'Careful placeholder work, done right the first time',
      mediaLabel: 'Process step 3 visual 1:1',
    },
    {
      title: 'Inspection',
      description: 'Every surface checked, measured, and signed off before handover',
      mediaLabel: 'Process step 4 visual 1:1',
    },
    {
      title: 'Aftercare',
      description: 'Ongoing support line & on demand return visits when needed',
      mediaLabel: 'Process step 5 visual 1:1',
    },
  ],
} satisfies MediaAccordionProps

export const servicesPrefooter = {
  heading: 'We Build Spaces',
  mediaLabel: 'Prefooter photo 1440:700',
  newsletter: { placeholder: 'Enter your email address', submitLabel: 'Subscribe' },
} satisfies PrefooterProps
