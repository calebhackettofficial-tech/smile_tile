'use client'

/**
 * module-hero (css/abef17b.css, js/53e9f45.js module 686).
 *
 * Exports: HeroModule (prop-driven, HeroProps) and Hero (homepage content, no props).
 *
 * Reference pages and variants:
 * - home: first module, 16:9 video, headline, "scroll-next" CTA button, corner news card.
 * - technology: first module, 1.44:1 video, headline, internal link CTA (to an anchor), no corner.
 * - storage: first module, 1.6:1 image, headline, scroll-next CTA, no corner.
 * - solutions: first module, 1.745:1 image, two-line headline, scroll-next CTA, no corner.
 * - p4tf: first module, 16:9 video, headline only (no CTA, no corner).
 * - company: mid-page (isFirst false), 16:9 video only: no headline, CTA or corner, so no overlay.
 *
 * Every hero gets the desktop scroll-out (shrink 8 px per side, round to 80 px).
 */

import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'

import { Button, Card } from '@otesse/design-system'

import { AssetPlaceholder, PHONE_QUERY, type SiteImage } from '@/components/site/AssetPlaceholder'
import {
  CtaAnchor,
  renderRichTitle,
  RevealIn,
  type CtaLink,
  type RichText,
} from '@/components/site/HeroShared'
import { heroContent } from '@/content/home/hero'
import { gsap, prefersReducedMotion } from '@/lib/gsap'
import { titleCase } from '@/lib/title-case'

import styles from './Hero.module.css'

// DS gap: Section and TextBlock are not exported from the package root (ds-v0.1.6); the section
// and text wrappers stay page-level elements.
const c = (name: string): string => styles[name] ?? ''

gsap.registerPlugin(ScrollToPlugin)

/** A link CTA, or the reference's "scroll-next" button that scrolls to the next module. */
export type HeroCta = CtaLink | { label: string; action: 'scroll-next' }

export type HeroCorner = {
  /** Caption-style heading, e.g. "Announcement". */
  heading: string
  text: string
  link: CtaLink
  /** Label for the 1:1 thumbnail placeholder. */
  mediaLabel: string
  /** Real 1:1 thumbnail; renders instead of the placeholder. */
  image?: SiteImage
}

/**
 * Optional background video, played over the still. Decorative: muted, looping, autoplaying,
 * inline, with a pause button. It loads only after the page has loaded, and never with reduced
 * motion or Save-Data. Phones play `phoneSrc`, or keep the still when it is unset.
 */
export type HeroVideo = {
  src: string
  /** Upright (9:16) cut for phones held upright. Without it they show the still only. */
  phoneSrc?: string
  /** Shown while the video loads; the still should be the same frame. */
  poster: string
  /** The same for `phoneSrc`. */
  phonePoster?: string
  /** MIME type of `src`. Defaults to video/mp4. */
  type?: string
}

export type HeroProps = {
  /** Label for the background asset placeholder. */
  mediaLabel: string
  /**
   * Real background image; renders instead of the placeholder. `image.priority` preloads it (LCP);
   * when unset it defaults to true on the first module.
   */
  image?: SiteImage
  /** Optional background video over the still (see HeroVideo). */
  video?: HeroVideo | undefined
  /** Even dark layer over the media, for bright photos or video behind the white text. */
  shade?: boolean
  /** Background asset width / height. The reference assets are 16:9, 1.44, 1.6 and 1.745. */
  mediaAspect?: number
  /** Headline; `\n` breaks the line and `{ strong }` renders grey. Omit for a media-only hero. */
  headline?: RichText
  cta?: HeroCta
  /** Optional corner card (home). Without it the content uses the reference's `no-corner` padding. */
  corner?: HeroCorner
  /**
   * The hero is the page's first module (moduleIndex 0): full-viewport min height, 0.5 s reveal
   * delay, first-module padding. Default true.
   */
  isFirst?: boolean
  /** Anchor id. */
  id?: string
}

type NavigatorWithConnection = Navigator & { connection?: { saveData?: boolean } }

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

type VideoCut = 'wide' | 'phone' | 'none'

/** Which cut to play. None until the page has loaded, so the video never competes with the still. */
function currentVideoCut(): VideoCut {
  const reduced = window.matchMedia(REDUCED_MOTION_QUERY).matches
  const phone = window.matchMedia(PHONE_QUERY).matches
  const saveData = (navigator as NavigatorWithConnection).connection?.saveData === true
  if (document.readyState !== 'complete' || reduced || saveData) return 'none'
  return phone ? 'phone' : 'wide'
}

function subscribeVideoCut(onChange: () => void): () => void {
  const queries = [REDUCED_MOTION_QUERY, PHONE_QUERY].map((q) => window.matchMedia(q))
  queries.forEach((mq) => mq.addEventListener('change', onChange))
  window.addEventListener('load', onChange)
  return () => {
    queries.forEach((mq) => mq.removeEventListener('change', onChange))
    window.removeEventListener('load', onChange)
  }
}

export function HeroModule({
  mediaLabel,
  image,
  video,
  shade = false,
  mediaAspect = 16 / 9,
  headline,
  cta,
  corner,
  isFirst = true,
  id,
}: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const bgRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  // Server render and first client render show the still only; the video mounts only when the media
  // checks pass, so reduced-motion and Save-Data visitors never download it.
  const videoCut = useSyncExternalStore<VideoCut>(
    subscribeVideoCut,
    currentVideoCut,
    () => 'none'
  )
  const videoSrcs = { wide: video?.src, phone: video?.phoneSrc, none: undefined }
  const videoSrc = videoSrcs[videoCut]
  const [readySrc, setReadySrc] = useState<string>()
  const [paused, setPaused] = useState(false)

  // React does not reflect `muted` to the DOM attribute; set the property so autoplay is allowed.
  useEffect(() => {
    if (videoSrc && videoRef.current) videoRef.current.muted = true
  }, [videoSrc])

  const handleToggleVideo = () => {
    const el = videoRef.current
    if (!el) return
    if (el.paused) void el.play().catch(() => undefined)
    else el.pause()
  }

  // Entrance (js/53e9f45.js): revealDelay is 0.5 on module 0, else 0. Headline +0, CTA +0.1,
  // corner card +0.2 with y 20 and 0.66 s.
  const delay = isFirst ? 500 : 0
  const HeadlineTag = isFirst ? 'h1' : 'h2'

  // Scroll-out: the background shrinks 8 px per side and rounds to 80 px as its bottom leaves
  // (js/53e9f45.js initRadiusSt).
  useEffect(() => {
    const bg = bgRef.current
    if (!bg || prefersReducedMotion()) return
    const mm = gsap.matchMedia()
    mm.add('(min-width: 1081px)', () => {
      gsap
        .timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: bg, start: 'bottom bottom-=33%', end: '+=33%', scrub: true },
        })
        .to(
          bg,
          { scale: () => (100 - 1600 / window.innerWidth) / 100, force3D: true, borderRadius: 80 },
          0
        )
    })
    return () => mm.revert()
  }, [])

  // CTA type "scroll-next" (js/53e9f45.js module 619): scroll to the next module, 1.33 s expo.inOut.
  const handleScrollNext = () => {
    const next = sectionRef.current?.nextElementSibling
    if (!next) return
    if (prefersReducedMotion()) {
      next.scrollIntoView()
      return
    }
    gsap.to(window, { scrollTo: { y: next }, duration: 1.33, ease: 'expo.inOut' })
  }

  const hasOverlay = headline !== undefined || corner !== undefined
  const contentClass = [
    c('content'),
    corner ? '' : c('noCorner'),
    !isFirst && corner ? c('contentLaterWithCorner') : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <section
      ref={sectionRef}
      id={id}
      className={c('section')}
      data-header-on-image={isFirst && image ? 'true' : undefined}
      data-hero={isFirst ? 'true' : undefined}
    >
      {/* Scroll-scrubbed shrink/round stays on GSAP: the library has no scroll-scrub preset for it. */}
      <div ref={bgRef} className={`${c('bg')} ${shade ? c('bgShade') : ''}`}>
        <AssetPlaceholder
          label={mediaLabel}
          image={image && { ...image, priority: image.priority ?? isFirst }}
          // On a portrait screen the full-height first hero is cropped from a much wider render (a 4:3
          // or 16:9 photo drawn at screen height), so ask for a file that wide, not one screen wide.
          sizes={isFirst ? '(orientation: portrait) 160vh, 100vw' : '100vw'}
          className={`${c('bgMedia')} ${isFirst ? c('bgMediaFirst') : ''}`}
          style={{ aspectRatio: String(mediaAspect) }}
        />
        {video && videoSrc && (
          // Sits over the still and under the ::after gradient and the ::before logo shade (both
          // later in the stacking order). Decorative, so hidden from assistive tech.
          <video
            key={videoSrc}
            ref={videoRef}
            aria-hidden="true"
            className={`${c('bgVideo')} ${readySrc === videoSrc ? c('bgVideoReady') : ''}`}
            poster={videoCut === 'phone' ? (video.phonePoster ?? video.poster) : video.poster}
            muted
            loop
            autoPlay
            playsInline
            preload="metadata"
            onCanPlayThrough={(event) => {
              setReadySrc(videoSrc)
              // A phone can refuse autoplay (Low Power Mode); then the button must offer Play.
              setPaused(event.currentTarget.paused)
            }}
            onPlay={() => setPaused(false)}
            onPause={() => setPaused(true)}
          >
            <source src={videoSrc} type={video.type ?? 'video/mp4'} />
          </video>
        )}
      </div>
      {videoSrc && readySrc === videoSrc && (
        <Button
          type="button"
          variant="ghost"
          motion="none"
          className={c('videoToggle')}
          aria-label={paused ? 'Play background video' : 'Pause background video'}
          onClick={handleToggleVideo}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
            <path d={paused ? 'M3 1v12l10-6z' : 'M2 1h3.5v12H2zM8.5 1H12v12H8.5z'} />
          </svg>
        </Button>
      )}
      {hasOverlay && (
        <div className={c('inner')}>
          <div className={contentClass}>
            <div className={c('left')}>
              {headline !== undefined && (
                <RevealIn as={HeadlineTag} motionDelay={delay} className={c('headline')}>
                  {renderRichTitle(headline)}
                </RevealIn>
              )}
              {cta && (
                <RevealIn motionDelay={delay + 100}>
                  {'action' in cta ? (
                    <Button
                      type="button"
                      variant="ghost"
                      motion="none"
                      className={c('cta')}
                      onClick={handleScrollNext}
                    >
                      {titleCase(cta.label)}
                    </Button>
                  ) : (
                    <CtaAnchor cta={cta} variant="pill" className={c('cta')}>
                      {cta.label}
                    </CtaAnchor>
                  )}
                </RevealIn>
              )}
            </div>
            {corner && (
              <div className={c('right')}>
                <RevealIn motionDelay={delay + 200} motionDistance={20} motionDuration={660}>
                  <CtaAnchor cta={corner.link} className={c('corner')}>
                    <Card
                      variant="ghost"
                      padding="none"
                      radius="none"
                      mediaPlacement="right"
                      media={
                        <div className={c('cornerMediaFrame')}>
                          {/* DS gap: Card.mediaHoverZoom (zoom stays a page-level CSS rule) */}
                          <AssetPlaceholder
                            label={corner.mediaLabel}
                            image={corner.image}
                            sizes="100px"
                            className={c('cornerMediaAsset')}
                          />
                        </div>
                      }
                      eyebrow={<h2 className={c('cornerHeadingText')}>{titleCase(corner.heading)}</h2>}
                      description={corner.text}
                      classNames={{
                        root: c('cornerCard'),
                        content: c('cornerContent'),
                        header: c('cornerHeader'),
                        eyebrow: c('cornerHeading'),
                        description: c('cornerText'),
                        media: c('cornerMedia'),
                      }}
                      styles={{ description: { marginTop: 'var(--gutter)' } }}
                    />
                  </CtaAnchor>
                </RevealIn>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  )
}

/** The homepage hero: HeroModule with the home content (app/page.tsx renders it with no props). */
export function Hero() {
  return <HeroModule {...heroContent} />
}
