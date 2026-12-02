import type { Metadata } from 'next'

import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { HeroModule } from '@/components/site/Hero'
import { TextFormatted } from '@/components/site/TextFormatted'
import { accessibilityHero } from '@/content/pages/legal'
import { routes } from '@/lib/routes'
import { socialMetadata } from '@/lib/seo'
import { site } from '@/lib/site'

const accessibilityTitle = 'Accessibility Statement and Contact for Smile Tile'
const accessibilityDescription =
  'How the Smile Tile website is built for access, what has not been checked yet, and how to tell us about a problem.'

export const metadata: Metadata = {
  title: accessibilityTitle,
  description: accessibilityDescription,
  alternates: { canonical: routes.accessibility },
  ...socialMetadata(accessibilityTitle, accessibilityDescription, routes.accessibility),
}

/** Accessibility statement. Makes no conformance claim the site has not been audited for. */
export default function AccessibilityPage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <HeroModule {...accessibilityHero} />
        <TextFormatted
          align="left"
          blocks={[
            {
              type: 'paragraph',
              content:
                'Smile Tile wants every visitor to read this site, find the work we do and start a project without difficulty. This page says what we aim for, what has not been checked yet, and how to tell us when something does not work.',
            },
            { type: 'heading', level: 2, text: 'What we aim for' },
            {
              type: 'paragraph',
              content:
                'We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.1, Level AA. That means the site should work with a keyboard, with screen readers, and when text is enlarged in the browser. Photographs carry text descriptions, and form fields carry labels.',
            },
            { type: 'heading', level: 2, text: 'What has not been checked yet' },
            {
              type: 'paragraph',
              content:
                'The site has not yet had an independent accessibility audit. Until it has, we do not claim full conformance with WCAG 2.1 AA.',
            },
            { type: 'heading', level: 2, text: 'Tell us about a problem' },
            {
              type: 'paragraph',
              content: `If a page, a form or a photo is hard to use, call ${site.phone.display} or email ${site.email}. Include the page address and what you were trying to do. We will tell you what we can change.`,
            },
            {
              type: 'paragraph',
              content: 'Last reviewed: 2 December 2026.',
            },
          ]}
          cta={{ label: 'Contact Smile Tile', href: routes.contact }}
        />
      </main>
      <Footer />
    </>
  )
}
