/**
 * PostHog web analytics (owner 2026-12-16). Off unless NEXT_PUBLIC_POSTHOG_KEY is set in the
 * deployment environment, so previews and local builds send nothing. The privacy and cookies
 * pages in content/pages/legal.ts describe exactly this setup: change them together.
 */

/** The project API key (phc_...). Public by design: it can only send events, not read them. */
export const POSTHOG_KEY: string = process.env['NEXT_PUBLIC_POSTHOG_KEY'] ?? ''

/** Ingestion host: https://us.i.posthog.com (US cloud) or https://eu.i.posthog.com (EU cloud). */
export const POSTHOG_HOST: string =
  process.env['NEXT_PUBLIC_POSTHOG_HOST'] ?? 'https://us.i.posthog.com'

/**
 * Client settings. Page views follow client-side navigation, visitors stay anonymous (no person
 * profiles), and session recording stays off; turning it on needs a privacy-page change first.
 */
export const POSTHOG_CONFIG = {
  api_host: POSTHOG_HOST,
  defaults: '2025-05-24',
  capture_pageview: 'history_change',
  person_profiles: 'identified_only',
  disable_session_recording: true,
} as const
