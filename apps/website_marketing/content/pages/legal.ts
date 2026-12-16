import type { SiteImage } from '@/components/site/AssetPlaceholder'
import type { HeroProps } from '@/components/site/Hero'
import type { RichBlock, TextFormattedProps } from '@/components/site/TextFormatted'
import { site } from '@/lib/site'

/*
 * Legal pages: a hero with the page title, then one centred textFormatted with the body. Facts come
 * from lib/site.ts. Plain copy, not legal advice.
 */

/** One calm bathroom detail shared by every legal page and the sitemap (owner 2026-12-02). */
export const legalHeroImage: SiteImage = {
  src: '/images/site/legal/hero.webp',
  alt: 'Tiled shower wall with a honed stone ledge, a folded white towel and a brushed nickel shower valve in soft window light',
  position: '50% 50%',
  priority: true,
}

const legalHero = (name: string, headline: string): HeroProps => ({
  mediaLabel: `${name} hero image`,
  image: legalHeroImage,
  headline,
  isFirst: true,
})

export const privacyHero = legalHero('Privacy policy', 'Privacy Policy')
export const termsHero = legalHero('Terms of use', 'Terms of Use')
export const cookiesHero = legalHero('Cookies policy', 'Cookies Policy')
export const accessibilityHero = legalHero('Accessibility', 'Accessibility')

const EFFECTIVE = 'Effective Date: December 16, 2026'
const OREGON_DOJ_PRIVACY = 'https://www.doj.state.or.us/consumer-protection/id-theft-data-breaches/privacy/'
const CCB_CONSUMER = 'https://www.oregon.gov/ccb'

const P = (content: string): RichBlock => ({ type: 'paragraph', content })
const H2 = (text: string): RichBlock => ({ type: 'heading', level: 2, text })
const H3 = (text: string): RichBlock => ({ type: 'heading', level: 3, text })
const UL = (...items: string[]): RichBlock => ({ type: 'list', items })

const CONTACT_LINE: RichBlock = P(
  `${site.legalName}, ${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}. ${site.phone.display}. ${site.email}.`
)

export const privacyContent = {
  align: 'center',
  blocks: [
    P(EFFECTIVE),
    P(
      `${site.legalName} (“Smile Tile,” “we”) runs this website and handles the requests it receives. This policy says what personal information we collect, why, and what we do with it.`
    ),
    H2('What We Collect'),
    H3('1. Project requests'),
    P('If you send a project request, the form asks for:'),
    UL(
      'Your name and phone number',
      'Your email address (optional, but we need it to reply by email)',
      'Your city',
      'The space, what is there now, the details you choose, and any water damage you know of',
      'When you would like to start, and an investment range if you choose to give one',
      'A message describing the work, how you would like us to reach you first, and whether you have photos'
    ),
    P('We also use a hidden field that real visitors never fill in. It stops automated form spam.'),
    H3('2. Visiting the site'),
    P(
      'We use PostHog, a web analytics service, to count visits and see which pages and buttons people use. When you visit, PostHog records the pages you view, the links and buttons you click, the page that sent you here, your browser and device type, and an approximate location (city or region) worked out from your IP address. It does not record what you type into the project form, and we do not record your screen or sessions. PostHog gives your browser a random ID so a return visit is counted as the same visitor; that ID does not carry your name or contact details.'
    ),
    P(
      'Our hosting provider also keeps standard server records, such as the address a request came from and the page requested, to keep the site running and secure. We do not use advertising trackers.'
    ),
    H2('Why We Use It'),
    P(
      'We use project request details to answer you, write your estimate, and arrange the work. We use analytics to understand which pages help people and to improve the site. We use server records to keep the site running and to find and stop abuse.'
    ),
    H2('How Project Requests Are Sent'),
    P(
      `Each project request is emailed to ${site.name} through Resend, an email delivery service that we use to send the message. The email goes to our business inbox. If you gave an email address, we set it as the reply address so we can answer you directly.`
    ),
    H2('How Long We Keep It'),
    P(
      'We keep project requests in our business email for as long as we need them to write a quote and do the work, and for our own business records. You can ask us to delete yours at any time. We will delete it from our inbox unless the law requires us to keep it.'
    ),
    H2('Selling and Sharing'),
    P(
      'We do not sell personal information. We do not share it with anyone except the service providers that carry our messages, host the site and run our analytics (PostHog), and when the law requires it.'
    ),
    H2('Cookies'),
    P(
      'We use one analytics cookie, set by PostHog, and no advertising cookies. See the Cookies Policy for details.'
    ),
    H2('Oregon Privacy Rights'),
    P(
      'Oregon’s Consumer Privacy Act (ORS 646A.570 to 646A.589) gives Oregon residents the right to know what personal data a business has about them, to get a copy, to correct it, to delete it, and to opt out of certain uses. The law applies only to businesses that meet its size thresholds. We honor these requests from any visitor who asks, and you can read how the Oregon Department of Justice explains the law at ' +
        OREGON_DOJ_PRIVACY +
        '.'
    ),
    H2('Contact Us'),
    P(
      `To ask what we hold about you, correct it, or delete it, contact us by email at ${site.email} or by phone at ${site.phone.display}.`
    ),
    CONTACT_LINE,
  ],
} satisfies TextFormattedProps

export const termsContent = {
  align: 'center',
  blocks: [
    P(EFFECTIVE),
    P(
      `Welcome to the ${site.name} website. These Terms of Use govern your use of this site. By using the site you agree to them. If you do not agree, do not use the site.`
    ),
    H2('Using the Site'),
    H3('1. Lawful use'),
    P('You agree to use the site only for lawful purposes. Do not try to break into the site or its systems, or post anything harmful.'),
    H3('2. Estimates are not contracts'),
    P(
      'Anything we send you before work starts, including an estimate, a quote, or a reply to a project request, is an offer to talk about the work. It is not a contract. Our work is governed by a written contract signed by you and by us, which sets out the scope, price, schedule, and payment terms. If the contract and these terms differ about the work itself, the contract governs.'
    ),
    H3('3. Licence'),
    P(
      `${site.legalName} is licensed by the Oregon Construction Contractors Board (${site.license.label} #${site.license.number}). Check the license at https://search.ccb.state.or.us/search/. Read the Board’s consumer notices at ${CCB_CONSUMER}.`
    ),
    H2('Content and Intellectual Property'),
    H3('4. Our content'),
    P(
      'The text, photographs, graphics, and logos on this site belong to Smile Tile or are used with permission. You may view and print pages for your own use. Do not copy them for commercial use without written permission.'
    ),
    H3('5. Photos you send us'),
    P(
      'If you send us photos or a description of your project, you confirm you have the right to send them. You let us use them to write your estimate. We will not post your photos or name you on the site without asking first.'
    ),
    H2('Links and Accuracy'),
    H3('6. Links to other sites'),
    P(
      'The site may link to other websites, such as the Oregon CCB license search. We do not control those sites and are not responsible for them.'
    ),
    H3('7. Information on the site'),
    P(
      'We work to keep the information here accurate, including prices, service areas, and descriptions of past work. Each project is different, so the information here is general. Check your project details in your written contract.'
    ),
    H2('Liability'),
    H3('8. No warranty on the site'),
    P(
      'The site is provided as it is. We do not promise that it will always be available or free of errors.'
    ),
    H3('9. Limits on our liability'),
    P(
      'To the extent Oregon law allows, Smile Tile is not liable for indirect or consequential losses from your use of this site. Warranties and liability for construction work are governed by your signed contract and by Oregon law, and nothing in these terms takes away rights you have under Oregon law.'
    ),
    H2('Changes and Law'),
    H3('10. Changes to these terms'),
    P('We may change these terms by posting a new version here. Using the site after a change means you accept it.'),
    H3('11. Oregon law'),
    P(
      'These terms are governed by the laws of the State of Oregon. Any dispute about the site goes to the courts in Lane County, Oregon.'
    ),
    H2('Contact Us'),
    P(`Questions about these terms: ${site.email}, or ${site.phone.display}.`),
    CONTACT_LINE,
  ],
} satisfies TextFormattedProps

export const cookiesContent = {
  align: 'center',
  blocks: [
    P(EFFECTIVE),
    P(
      'This policy explains what cookies and browser storage the site uses. We keep this short because the site uses very little.'
    ),
    H2('What We Use'),
    H3('1. Cookies'),
    P(
      'The site uses one analytics cookie, set by PostHog (its name starts with ph_). It holds a random visitor ID and your current session, so we can count visits and return visits. It does not hold your name or contact details. The site sets no advertising cookies.'
    ),
    H3('2. Browser storage'),
    P(
      'PostHog keeps a copy of the same visitor ID and its settings in your browser’s local storage. The site saves nothing else there. Your browser may keep its own cache of the pages and images you view, as browsers do for every site. That cache is not sent to us.'
    ),
    H2('Managing It'),
    P(
      'You can block or delete cookies, clear site storage and clear your browser cache in your browser settings. Content blockers and your browser’s tracking protection can also stop the analytics. Blocking cookies or analytics will not affect the project form or the pages on this site.'
    ),
    H2('Contact Us'),
    P(`Questions about this policy: ${site.email}, or ${site.phone.display}.`),
    CONTACT_LINE,
  ],
} satisfies TextFormattedProps
