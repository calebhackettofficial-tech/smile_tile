'use client'

/**
 * module-mediaCard: a square media tile, optionally with a centred pill CTA and a caption below.
 *
 * Reference pages and variants:
 * - home: link CTA to a factory page (2 cards, inside MediaGroup "equal").
 * - technology: image only (no-cta) x2; overlay-button CTA x4 (opens a detail overlay).
 * - storage: overlay-button CTA x3; image only x2.
 * - solutions, company: image only x2.
 * - p4tf: external link CTA (video link, new tab) x11.
 * The component also supports the reference's optional caption (module-mediaCard-caption), which no
 * page currently fills. Standalone (outside a group) it carries the module's own 120 px bottom margin
 * and 8 px side padding; inside MediaGroup those are reset.
 *
 * With a CTA the image sits at 0.8 opacity over black, the whole tile is clickable (clicks the CTA)
 * and zooms 1.033 on hover. Without a CTA (no-cta) the image is at full opacity and static.
 */

import NextLink from 'next/link'
import { useContext, useRef } from 'react'
import type { MouseEvent } from 'react'

import { Button, Card, Link } from '@otesse/design-system'

import { AssetPlaceholder, type SiteImage } from '@/components/site/AssetPlaceholder'
import { LinkLabel } from '@/components/site/LinkLabel'
import { titleCase } from '@/lib/title-case'

import { MediaGroupSizesContext } from './MediaGroup'
import styles from './MediaCard.module.css'

const c = (name: string): string => styles[name] ?? ''
const cx = (...names: (string | false | undefined)[]): string =>
  names
    .filter((n): n is string => Boolean(n))
    .map(c)
    .join(' ')

/** The pill's see-through glass backdrop (owner 2026-12-04: the photo shows through). */
const PILL_BLUR = { backdropFilter: 'var(--glass-filter)', WebkitBackdropFilter: 'var(--glass-filter)' }

/** Event the overlay-button CTA dispatches on window (reference: $nuxt.$emit('overlay:open', { slug })). */
export const OVERLAY_OPEN_EVENT = 'overlay:open'
export type OverlayOpenDetail = { slug: string }

export type MediaCardLinkCta = {
  label: string
  /**
   * Internal links use routes.*. Without an href the CTA renders as a plain pill, not a link, so no
   * placeholder '#' target ever reaches the page.
   */
  href?: string
  /** Opens in a new tab with rel="noopener" (reference "external" CTA type). */
  external?: boolean
}

export type MediaCardOverlayCta = {
  label: string
  /** Slug sent with the OVERLAY_OPEN_EVENT window event. */
  overlay: string
}

export type MediaCardCta = MediaCardLinkCta | MediaCardOverlayCta

export type MediaCardProps = {
  /** Placeholder label for the square image. */
  asset: string
  /** Real square image; renders instead of the placeholder. */
  image?: SiteImage
  /** Pill CTA centred on the image. Omit for the image-only (no-cta) card. */
  cta?: MediaCardCta
  /** Optional mono caption under the image. */
  caption?: string
  /** Tile shape. 'portrait' (2:3) shows upright photos without a square crop. Default 'square'. */
  shape?: 'square' | 'portrait'
  id?: string
}

function ArrowRight() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6 12H18M18 12L12 6M18 12L12 18"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="square"
      />
    </svg>
  )
}

export function MediaCard({ asset, image, cta, caption, shape = 'square', id }: MediaCardProps) {
  const ctaRef = useRef<HTMLElement | null>(null)
  // Inside a MediaGroup the group's layout sets the sizes; standalone the card is full width.
  const groupSizes = useContext(MediaGroupSizesContext) ?? '100vw'

  // Reference onClickMedia: a click anywhere on the media clicks the CTA.
  const onClickMedia = (event: MouseEvent<HTMLDivElement>) => {
    const el = ctaRef.current
    if (!el || el.contains(event.target as Node)) return
    el.click()
  }

  const renderCta = (value: MediaCardCta) => {
    if ('overlay' in value) {
      return (
        <Button
          ref={(el) => {
            ctaRef.current = el
          }}
          type="button"
          variant="ghost"
          radius="full"
          focusRing="soft"
          iconRight={<ArrowRight />}
          iconGap="1.7em"
          className={c('ctaIcon')}
          classNames={{ iconRight: c('iconWrapper') }}
          styles={{ root: PILL_BLUR }}
          onClick={() =>
            window.dispatchEvent(
              new CustomEvent<OverlayOpenDetail>(OVERLAY_OPEN_EVENT, {
                detail: { slug: value.overlay },
              })
            )
          }
        >
          {titleCase(value.label)}
        </Button>
      )
    }
    if (!value.href) {
      return (
        <span
          ref={(el) => {
            ctaRef.current = el
          }}
          className={c('ctaIcon')}
          style={PILL_BLUR}
        >
          {titleCase(value.label)}
          <span className={c('iconWrapper')}>
            <ArrowRight />
          </span>
        </span>
      )
    }
    return (
      <Link
        ref={(el) => {
          ctaRef.current = el
        }}
        href={value.href}
        variant="pill"
        linkComponent={value.external ? 'a' : NextLink}
        external={value.external ?? false}
        rel={value.external ? 'noopener' : undefined}
        showExternalIcon={false}
        icon={<ArrowRight />}
        iconPosition="right"
        className={c('ctaIcon')}
        classNames={{ icon: c('iconWrapper') }}
        styles={{ root: PILL_BLUR }}
      >
        <LinkLabel external={value.external ?? false}>{titleCase(value.label)}</LinkLabel>
      </Link>
    )
  }

  const media = (
    // The media box is clickable like the reference; the CTA inside it is the keyboard target.
    <div className={cx('mediaFill', !cta && 'noCta')} onClick={cta ? onClickMedia : undefined}>
      <AssetPlaceholder
        label={asset}
        image={image}
        sizes={groupSizes}
        className={cx('asset', shape === 'portrait' && 'assetPortrait')}
      />
      {cta && <div className={c('cta')}>{renderCta(cta)}</div>}
    </div>
  )

  return (
    <section id={id} className={c('card')}>
      <Card
        variant="ghost"
        padding="none"
        radius="none"
        density="compact"
        mediaPlacement="top"
        media={media}
        footer={caption?.trim() ? <p className={c('caption')}>{caption.trim()}</p> : undefined}
        className={c('cardInner')}
        classNames={{ media: cx('media', !cta && 'noCta'), content: c('cardContent') }}
      />
    </section>
  )
}
