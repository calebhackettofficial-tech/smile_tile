'use client'

/**
 * Product detail overlay (reference: the global overlay in js/d66f3a0.js module 505, css/eb04da8.css
 * .overlay-*). MediaCard overlay CTAs dispatch OVERLAY_OPEN_EVENT with a slug; this listens on window
 * and opens the matching item. Render it once per page that has overlay CTAs.
 *
 * Layout: blurred dark backdrop; white 1160 px panel (40 px radius, 8 px padding) with a square media
 * box (40 %) beside the text (60 %, 96 px padding, scrolls past 80vh). Below 1180 px the panel is a
 * bottom sheet (120 px from the top, 60 px under 768) that scrolls as one column, media at 2:1 (1.5:1).
 * Motion: backdrop fades in 0.25 s linear; panel rises 40 px and fades in over 0.66 s (power4.out)
 * 100 ms later; backdrop fades out 0.25 s. Escape, the close button and a backdrop click close it.
 */

import { Modal } from '@otesse/design-system'
import { Fragment, useEffect, useId, useState } from 'react'

import { AssetPlaceholder, type SiteImage } from '@/components/site/AssetPlaceholder'
import { OVERLAY_OPEN_EVENT, type OverlayOpenDetail } from '@/components/site/MediaCard'
import { titleCase } from '@/lib/title-case'

export type ProductOverlayItem = {
  /** Matches the MediaCard overlay CTA's `overlay` slug. */
  slug: string
  title: string
  /** Body text; `\n\n` starts a new paragraph, `\n` is a line break. */
  text: string
  /** Placeholder label for the square media. Omit for the narrow text-only panel. */
  mediaLabel?: string
  /** Real square image for the media; renders instead of the placeholder. */
  image?: SiteImage
}

export type ProductOverlayProps = {
  items: readonly ProductOverlayItem[]
}

const POWER4_OUT = [0.23, 1, 0.32, 1] as const

/* Breakpoints match globals.css: tablet <= 1179.98px, mobile <= 767px. */
const ROOT =
  'z-[120] items-center justify-center overflow-y-auto overscroll-none px-[8px] py-[36px] backdrop-blur-[20px] [scrollbar-width:none] ' +
  'max-[1179.98px]:items-end max-[1179.98px]:px-0 max-[1179.98px]:pb-0 max-[1179.98px]:pt-[120px] max-[1179.98px]:backdrop-blur-[6px] ' +
  'max-[767px]:pt-[60px]'
const CONTENT =
  'my-[50px] h-fit max-h-none w-[1160px] max-w-full overflow-hidden rounded-[40px] bg-[var(--color-white)] p-[8px] text-[var(--color-black)] shadow-none ' +
  'max-[1179.98px]:m-0 max-[1179.98px]:h-full max-[1179.98px]:rounded-b-none max-[1179.98px]:p-0'
const CONTENT_NARROW = 'w-[700px]'
const HEADER =
  'absolute right-[30px] top-[30px] z-10 p-0 max-[1179.98px]:right-[16px] max-[1179.98px]:top-[16px]'
const CLOSE =
  'inline-flex size-[48px] items-center justify-center rounded-full bg-[var(--color-bg-blur-dark)] p-0 text-[var(--color-white)] backdrop-blur-[50px] transition-colors duration-[250ms] ' +
  'hover:bg-[var(--color-white-off)] hover:text-[var(--color-black)] active:scale-[0.985]'
const BODY =
  'flex h-full items-stretch justify-between ' +
  'max-[1179.98px]:flex-col max-[1179.98px]:items-center max-[1179.98px]:justify-start max-[1179.98px]:gap-[48px] max-[1179.98px]:overflow-y-auto max-[1179.98px]:rounded-[inherit] max-[1179.98px]:p-[8px] max-[1179.98px]:[scrollbar-width:none]'

function paragraphs(text: string) {
  return text.split('\n\n').map((para, i) => (
    <p key={i} className="mt-[1em] first:mt-0">
      {para.split('\n').map((line, j) => (
        <Fragment key={j}>
          {j > 0 && <br />}
          {line}
        </Fragment>
      ))}
    </p>
  ))
}

export function ProductOverlay({ items }: ProductOverlayProps) {
  const [isOpen, setIsOpen] = useState(false)
  // Kept after close so the panel content stays during the exit fade.
  const [current, setCurrent] = useState<ProductOverlayItem | null>(null)
  const titleId = useId()

  useEffect(() => {
    const onOpen = (event: Event) => {
      if (!(event instanceof CustomEvent)) return
      const { slug } = event.detail as OverlayOpenDetail
      const item = items.find((entry) => entry.slug === slug)
      // The reference leaves the overlay closed when the slug is unknown.
      if (!item) return
      setCurrent(item)
      setIsOpen(true)
    }
    window.addEventListener(OVERLAY_OPEN_EVENT, onOpen)
    return () => window.removeEventListener(OVERLAY_OPEN_EVENT, onOpen)
  }, [items])

  const hasMedia = Boolean(current?.mediaLabel)

  return (
    <Modal
      isOpen={isOpen}
      onClose={() => setIsOpen(false)}
      ariaLabelledBy={titleId}
      closeLabel="Close"
      size="full"
      padding="none"
      scrollMode="none"
      backdropBlur
      closeOnEscape
      closeOnBackdrop
      lockScroll
      styleOverrides={{ backdropColor: 'var(--color-bg-blur-dark)' }}
      motion={{
        overlay: { motion: 'fade', motionDuration: 250, motionEasing: 'linear' },
        content: {
          motion: 'fade-up',
          motionDistance: 40,
          motionDuration: 660,
          motionDelay: 100,
          motionEasing: POWER4_OUT,
          // The reference fades the whole wrapper out; the panel only fades with it.
          motionExit: 'fade',
        },
      }}
      classNames={{
        root: ROOT,
        content: `${CONTENT} ${hasMedia ? '' : CONTENT_NARROW}`,
        header: HEADER,
        closeButton: CLOSE,
        body: BODY,
      }}
    >
      {current && (
        <>
          {current.mediaLabel && (
            <div className="flex w-[40%] items-center max-[1179.98px]:w-full">
              <AssetPlaceholder
                label={current.mediaLabel}
                image={current.image}
                sizes="(min-width: 1180px) 40vw, 100vw"
                className="aspect-square w-full rounded-[32px] max-[1179.98px]:aspect-[2] max-[767px]:aspect-[1.5]"
              />
            </div>
          )}
          <div
            className={
              `${hasMedia ? 'mx-auto my-[-8px] w-[60%]' : 'w-full'} flex max-h-[80vh] flex-col overflow-y-auto [scrollbar-width:none] ` +
              'max-[1179.98px]:m-0 max-[1179.98px]:max-h-none max-[1179.98px]:w-full max-[1179.98px]:items-center max-[1179.98px]:overflow-visible max-[1179.98px]:px-[48px] max-[1179.98px]:pb-[48px] max-[1179.98px]:pt-0 ' +
              'max-[767px]:px-[36px] max-[767px]:pb-[36px]'
            }
          >
            {/* my-auto centres the text and still lets a taller text scroll from its top (is-content-taller). */}
            <div
              className={`my-auto p-[96px] max-[1179.98px]:my-0 max-[1179.98px]:max-w-[500px] max-[1179.98px]:p-0 ${
                hasMedia ? '' : 'max-[1179.98px]:pt-[60px]'
              }`}
            >
              <h2
                id={titleId}
                className="mb-[24px] text-[length:var(--size-heading-md)] font-light leading-[1.1]"
              >
                {titleCase(current.title)}
              </h2>
              <div className="text-[length:var(--size-body-md)] leading-[var(--line-height)]">
                {paragraphs(current.text)}
              </div>
            </div>
          </div>
        </>
      )}
    </Modal>
  )
}
