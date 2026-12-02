import type { RichBlock } from './TextFormatted'

/**
 * Placeholder bodies with the same structure and about the same length as the reference's legal pages and
 * article. Phase 2 passes these to <TextFormatted>.
 */

const P = (content: string): RichBlock => ({ type: 'paragraph', content })
const H3 = (text: string): RichBlock => ({ type: 'heading', level: 3, text })
const UL = (...items: string[]): RichBlock => ({ type: 'list', items })

/** Terms page: effective date, intro, ten numbered h3 sections, contact line. */
export const TERMS_PLACEHOLDER: RichBlock[] = [
  P('Effective Date: 00.00.0000'),
  P(
    'Welcome to this website ("Site"). These Terms of Use ("Terms") govern your access to and use of the Site. By using the Site, you agree to these Terms. If you do not agree, please do not use the Site.'
  ),
  H3('1. Use of the Site'),
  P(
    'You agree to use the Site only for lawful purposes and in line with these Terms. You may not:'
  ),
  UL(
    'Break any law or regulation that applies to you',
    'Infringe the intellectual property rights of the company or of others',
    'Use the Site to spread viruses or harmful software',
    'Try to gain access to any part of the Site or the systems connected to it'
  ),
  H3('2. Intellectual Property'),
  P(
    'All content on the Site, including text, graphics, logos, images and software, belongs to the company or its content suppliers and is protected by copyright and other laws. You may not copy, share or build on it without written permission.'
  ),
  H3('3. User Content'),
  P(
    'If you send or post content to the Site, you grant the company a non-exclusive, worldwide, royalty-free licence to use, copy and show that content. You confirm you own it or may post it and that it breaks no one else’s rights.'
  ),
  H3('4. Links to Other Sites'),
  P(
    'The Site may link to other websites. The company is not responsible for their content or practices and provides the links only for convenience.'
  ),
  H3('5. Disclaimer of Warranties'),
  P(
    'The Site is provided “as is” and “as available.” The company makes no promise, express or implied, about its accuracy, completeness, reliability or availability.'
  ),
  H3('6. Limitation of Liability'),
  P(
    'As far as the law allows, the company is not liable for any indirect, incidental, special or consequential damages from your use of, or inability to use, the Site.'
  ),
  H3('7. Indemnification'),
  P(
    'You agree to protect the company, its affiliates and employees from any claims, losses or costs that come from your use of the Site or your breach of these Terms.'
  ),
  H3('8. Changes to the Terms'),
  P(
    'The company may change these Terms at any time by posting a new version on this page. Using the Site after a change means you accept the new Terms.'
  ),
  H3('9. Governing Law'),
  P(
    'These Terms are governed by the laws of the placeholder state, without regard to its conflict-of-law rules.'
  ),
  H3('10. Contact'),
  P('If you have questions about these Terms, contact the company at:'),
  P('Company Name · hello@example.com · 0000 Placeholder Street, City, ST 00000'),
]

/** Privacy page: same shape as the reference (h2 groups with h3 sections, bold labels, lists). */
export const PRIVACY_PLACEHOLDER: RichBlock[] = [
  P('Effective Date: 00.00.0000'),
  P(
    'This Privacy Policy explains how the company collects, uses and protects personal information when you visit the Site or contact the company. By using the Site you agree to the practices described here.'
  ),
  { type: 'heading', level: 2, text: 'Information We Collect' },
  H3('1. Information You Give Us'),
  {
    type: 'paragraph',
    content: [
      { text: 'Contact details: ', bold: true },
      'name, email address, phone number and company, when you fill in a form or write to the company.',
    ],
  },
  H3('2. Information Collected Automatically'),
  UL(
    'Device and browser type, language and operating system',
    'Pages visited, time spent on them and the page that referred you',
    'Approximate location based on your IP address'
  ),
  { type: 'heading', level: 2, text: 'How We Use Information' },
  P(
    'The company uses this information to answer requests, run and improve the Site, keep it secure and meet legal duties.'
  ),
  H3('3. Sharing'),
  P(
    'The company does not sell personal information. It shares it only with service providers who help run the Site, and when the law requires it.'
  ),
  H3('4. Your Choices'),
  P(
    'You can ask to see, correct or delete your personal information at any time by contacting the company.'
  ),
  H3('5. Contact'),
  P('Company Name · hello@example.com · 0000 Placeholder Street, City, ST 00000'),
]

/** Cookie page: intro, h3 sections, one list. */
export const COOKIES_PLACEHOLDER: RichBlock[] = [
  P('Effective Date: 00.00.0000'),
  P(
    'This Cookie Policy explains what cookies are, how the Site uses them and how you can control them.'
  ),
  H3('1. What Are Cookies'),
  P(
    'Cookies are small text files a website stores on your device. They help the Site work and help the company understand how it is used.'
  ),
  H3('2. Cookies We Use'),
  UL(
    'Essential cookies that the Site needs to work',
    'Analytics cookies that count visits and show which pages are used most',
    'Preference cookies that remember your settings'
  ),
  H3('3. Managing Cookies'),
  P(
    'You can block or delete cookies in your browser settings. Some parts of the Site may not work without them.'
  ),
  H3('4. Contact'),
  P('Company Name · hello@example.com · 0000 Placeholder Street, City, ST 00000'),
]

/** Article: large-heading summary module, then body, then the long forward-looking note. */
export const ARTICLE_SUMMARY_PLACEHOLDER: RichBlock[] = [
  { type: 'paragraph', content: [{ text: 'SUMMARY:', bold: true }] },
  UL(
    'Placeholder summary point one about the announcement and what it covers.',
    'Placeholder summary point two names the partners involved in the agreement.',
    'Placeholder summary point three describes what the work will use and when it is expected to start.'
  ),
  P('This morning, the company announced a placeholder agreement covering a new body of work.'),
  P(
    'Placeholder paragraph about the contracts, the partners that signed them and the products the company will supply from its first facility over the next two years.'
  ),
]

export const ARTICLE_BODY_PLACEHOLDER: RichBlock[] = [
  P(
    'Placeholder paragraph about how the company expects to grow the share of work done in-house, the construction that started last year and the first phase expected to open next year.'
  ),
  P(
    'Placeholder paragraph about the commercial plan: offering customers a traceable and reliable supply and helping them plan schedules, financing and returns.'
  ),
  {
    type: 'paragraph',
    content: [
      'Placeholder paragraph about the technology the company uses and an earlier announcement about it, ',
      { text: 'linked to the earlier article.', href: '#', external: true },
    ],
  },
]

export const ARTICLE_NOTE_PLACEHOLDER: RichBlock[] = [
  { type: 'paragraph', content: [{ text: 'Forward-Looking Statements', bold: true }] },
  {
    type: 'paragraph',
    content: [
      {
        italic: true,
        text: 'This article contains forward-looking statements. Placeholder legal note: statements that are not historical facts are based on current expectations and involve risks and uncertainties that may cause actual results to differ. Placeholder text continues here at length to match the size of the reference note, covering construction timing, customers and suppliers, key staff, intellectual property, regulation, trade policy, financing, the concentration of operations in one region, the cost of materials and equipment, economic conditions, legal proceedings and the need for further capital. The company assumes no duty to update these statements except as the law requires.',
      },
    ],
  },
]
