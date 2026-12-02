import type { TextFormattedProps } from '@/components/site/TextFormatted'
import {
  COOKIES_PLACEHOLDER,
  PRIVACY_PLACEHOLDER,
  TERMS_PLACEHOLDER,
} from '@/components/site/TextFormattedPlaceholder'

/*
 * Legal pages (reference pages/legal_*.html): one centred textFormatted each, page title as the eyebrow,
 * first module on the page.
 */

export const privacyContent = {
  heading: 'Privacy Policy',
  align: 'center',
  blocks: PRIVACY_PLACEHOLDER,
  isFirst: true,
} satisfies TextFormattedProps

export const termsContent = {
  heading: 'Terms of Use',
  align: 'center',
  blocks: TERMS_PLACEHOLDER,
  isFirst: true,
} satisfies TextFormattedProps

export const cookiesContent = {
  heading: 'Cookies Policy',
  align: 'center',
  blocks: COOKIES_PLACEHOLDER,
  isFirst: true,
} satisfies TextFormattedProps
