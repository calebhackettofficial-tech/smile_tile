import type { CtaLink } from '@/components/site/HeroShared';
import { routes } from '@/lib/routes';
import { site, telHref } from '@/lib/site';

export const quoteCta: CtaLink = { label: 'Start your project', href: routes.contact };
export const phoneCta: CtaLink = { label: `Or call ${site.phone.display}`, href: telHref };
export const quoteActions = { cta: quoteCta, secondary: phoneCta };
