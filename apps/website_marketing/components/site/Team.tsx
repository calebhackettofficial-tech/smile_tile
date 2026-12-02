'use client'

/**
 * module-team: eyebrow on the left half, a grid of people on the right half (3 columns above 1400 px,
 * 2 below, full width on mobile). Each card is a 0.82 portrait, name, role and, when the person has a bio,
 * a "View" button that opens the bio overlay.
 *
 * Reference page: company (twice). "Leadership": 11 people, one without a bio (no button). "Board": 8 people,
 * all with bios. Both use the same layout; only the heading and people change.
 *
 * Animations:
 * - js/dd3bd47.js + js/d66f3a0.js: v-animate-in on the eyebrow; v-animate-in-stagger { delay 0.1, stagger 0.1 }
 *   on the cards (design-system `Motion preset="in-view-up"`).
 * - js/d66f3a0.js (overlay component): open fades the blurred backdrop in (0.25 s, linear), then after 100 ms the
 *   white panel rises from { y: 40, opacity: 0 } (0.66 s, power4.out). Close fades it out. Escape, the close
 *   button or a click on the backdrop closes it; the page scroll is locked while open. When the bio is taller
 *   than the panel (80vh), it scrolls from the top instead of centring.
 *
 * Library components: Motion (reveals), Card (team card), Button (View), Modal (bio overlay).
 */

import { Button, Card, Modal, Motion } from '@otesse/design-system'
import { useState } from 'react'

import { AssetPlaceholder, type SiteImage } from '@/components/site/AssetPlaceholder'

import { type RichBlock, RichText } from './TextFormatted'
import { REVEAL, staggerDelay } from './TextFormattedAnimate'
import styles from './Team.module.css'

const c = (name: string): string => styles[name] ?? ''

export type TeamMember = {
  name: string
  role: string
  /** Portrait placeholder label. Default "Portrait". */
  portraitLabel?: string
  /** Real 0.82 portrait; renders instead of the placeholder. */
  portraitImage?: SiteImage
  /** Bio shown in the overlay. Without it the card has no button. */
  bio?: RichBlock[]
  /** Overlay media placeholder label (square photo beside the bio). Omit for the narrow text-only overlay. */
  bioMediaLabel?: string
  /** Real square photo for the overlay; renders instead of the placeholder. */
  bioImage?: SiteImage
}

export type TeamProps = {
  /** Eyebrow, e.g. "Leadership" or "Board". */
  heading: string
  members: TeamMember[]
  /** Button label. Default "View". */
  ctaLabel?: string
  /** Anchor id ("team", "board" in the reference). */
  id?: string
  /** First module on the page: 240 px top padding (130 px on mobile), and the heading renders as the page h1. */
  isFirst?: boolean
}

/** power4.out */
const POWER4_OUT = [0.23, 1, 0.32, 1] as const

type OverlayProps = { member: TeamMember | undefined; onClose: () => void }

function TeamOverlay({ member, onClose }: OverlayProps) {
  const hasMedia = member?.bioMediaLabel !== undefined
  return (
    <Modal
      isOpen={member !== undefined}
      onClose={onClose}
      ariaLabel={member?.name ?? ''}
      closeLabel="Close"
      size="full"
      radius="none"
      padding="none"
      scrollMode="none"
      backdropBlur
      backdropOpacity={50}
      closeOnBackdrop
      closeOnEscape
      lockScroll
      motion={{
        overlay: { motion: 'fade', motionDuration: 250, motionEasing: 'linear' },
        content: {
          motion: 'fade-up',
          motionDistance: 40,
          motionDuration: 660,
          motionDelay: 100,
          motionEasing: POWER4_OUT,
        },
      }}
      styleOverrides={{ backdropColor: 'var(--color-bg-blur-dark)', zIndex: 120 }}
      classNames={{
        root: c('overlayRoot'),
        content: `${c('overlayInner')} ${hasMedia ? '' : c('noMedia')}`,
        header: c('overlayHeader'),
        // DS gap: Modal.closeIcon (the library draws its own X; the reference's pixel X stays out).
        closeButton: c('overlayClose'),
        body: c('overlayBody'),
      }}
    >
      {member ? (
        <div className={c('overlayScroller')}>
          {hasMedia && (
            <div className={c('overlayMedia')}>
              <AssetPlaceholder
                label={member.bioMediaLabel ?? ''}
                image={member.bioImage}
                sizes="(min-width: 1180px) 40vw, 100vw"
                className={c('overlayMediaAsset')}
              />
            </div>
          )}
          <div className={`${c('overlayContent')} ${hasMedia ? '' : c('noMedia')}`}>
            {/* margin: auto centres a short bio and lets a tall one scroll from the top (the reference's isTaller). */}
            <div className={c('overlayContentInner')}>
              <RichText blocks={member.bio ?? []} />
            </div>
          </div>
        </div>
      ) : null}
    </Modal>
  )
}

export function Team({ heading, members, ctaLabel = 'View', id, isFirst = false }: TeamProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const openMember = openIndex === null ? undefined : members[openIndex]

  const Heading = isFirst ? 'h1' : 'h2'

  return (
    <section id={id} className={`${c('section')} ${isFirst ? c('isFirst') : ''}`}>
      <div className={c('inner')}>
        <Motion preset="in-view-up" {...REVEAL} className={c('eyebrow')}>
          <Heading className={c('heading')}>{heading}</Heading>
        </Motion>
        <div className={c('grid')}>
          {members.map((member, i) => (
            <Motion
              key={`${member.name}-${i}`}
              preset="in-view-up"
              {...REVEAL}
              motionDelay={staggerDelay(i, 3, 100)}
              className={c('cardWrap')}
            >
              <Card
                variant="ghost"
                padding="none"
                radius="none"
                density="compact"
                media={
                  <AssetPlaceholder
                    label={member.portraitLabel ?? 'Portrait'}
                    image={member.portraitImage}
                    sizes="(min-width: 1400px) 17vw, (min-width: 768px) 25vw, 50vw"
                    className={c('portrait')}
                  />
                }
                title={member.name}
                subtitle={member.role}
                footer={
                  member.bio && member.bio.length > 0 ? (
                    <Button
                      variant="ghost"
                      focusRing="soft"
                      className={c('cta')}
                      styleOverrides={{ height: 'auto' }}
                      onClick={() => setOpenIndex(i)}
                    >
                      {ctaLabel}
                    </Button>
                  ) : undefined
                }
                classNames={{
                  root: c('card'),
                  media: c('cardMedia'),
                  content: c('cardContent'),
                  header: c('cardHeader'),
                  title: c('name'),
                  subtitle: c('role'),
                  footer: c('cardFooter'),
                }}
              />
            </Motion>
          ))}
        </div>
      </div>
      <TeamOverlay member={openMember} onClose={() => setOpenIndex(null)} />
    </section>
  )
}
