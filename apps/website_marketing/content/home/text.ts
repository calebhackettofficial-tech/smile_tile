import type { TextModuleProps } from '@/components/site/TextModule'
import { routes, SERVICE_SLUGS } from '@/lib/routes'

/** Homepage "Mission" text module (reference index.html module 1). */
export const missionTextContent = {
  heading: 'Mission',
  text:
    'Placeholder copy describes what the company is building here, so readers see the scope, scale, and the value it brings.\n\n' +
    'Placeholder statement for this section goes here. Readers need these placeholder lines to see what the company does each day.',
  cta: { label: 'Learn More', href: routes.locations },
} satisfies TextModuleProps

/** Homepage "Supply Chain" text module (reference index.html module 6). */
export const supplyChainTextContent = {
  heading: 'Supply Chain',
  text: 'Placeholder text about the common materials used here, such as stone, glass and steel. The company is building a placeholder supply line.',
  cta: { label: 'Learn More', href: `${routes.service(SERVICE_SLUGS.serviceOne)}#design` },
} satisfies TextModuleProps
