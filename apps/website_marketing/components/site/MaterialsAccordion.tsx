'use client'

/**
 * module-materialsAccordion: a square media box (one asset per item, the active one faded in) beside
 * a caption heading and a list of dropdowns. Opening a dropdown closes the others and shows its media.
 * An off-white background shrinks and rounds as the module scrolls out (>= 1081px).
 *
 * Reference pages and variants (same layout on both; only content differs):
 * - home: short caption heading ("TECHNOLOGY"), 8 items, titles with subscripts.
 * - technology: anchor id "design", sentence-long heading, 7 items with longer descriptions.
 * The reference's optional per-item title tag (a pill after the title) is supported through `tag`.
 * A FactoryAsset placed directly after this module gets the reference's 120px top margin
 * (FactoryAsset.module.css, via data-module).
 */

import { useEffect, useRef, useState } from 'react'

import { Accordion, type AccordionItem, Motion, Tag } from '@otesse/design-system'

import { AssetPlaceholder, type SiteImage } from '@/components/site/AssetPlaceholder'
import {
  type AccordionTitle,
  DROPDOWN_EASE,
  DROPDOWN_MS,
  DropdownToggle,
  nl2br,
  REVEAL,
  refreshScrollTriggers,
  renderAccordionTitle,
} from '@/components/site/MaterialsAccordionShared'
import { materialsContent } from '@/content/home/materials'
import { gsap, prefersReducedMotion } from '@/lib/gsap'
import { titleCase } from '@/lib/title-case'

import styles from './MaterialsAccordion.module.css'

const c = (name: string): string => styles[name] ?? ''

export type MaterialsAccordionItem = {
  title: AccordionTitle
  /** Optional pill after the title (reference "title-tag"). */
  tag?: string
  /** Mono caption shown when open. `\n` becomes a line break. */
  description: string
  /** Placeholder label for this item's 1:1 visual. */
  mediaLabel?: string
  /** Real 1:1 visual for this item; renders instead of the placeholder. */
  image?: SiteImage
}

export type MaterialsAccordionProps = {
  /** Anchor id on the section (technology uses "design"). */
  id?: string
  /** Caption heading above the dropdowns. Omit to hide. `\n` becomes a line break. */
  heading?: string
  items: readonly MaterialsAccordionItem[]
  /** Leave the module out on phones (<= 767px). The home page uses this to keep the phone layout short. */
  hideOnPhone?: boolean
  /** Leave the photo box out on phones; the dropdowns stay. */
  hideMediaOnPhone?: boolean
}

export function MaterialsAccordionModule({
  id,
  heading,
  items,
  hideOnPhone,
  hideMediaOnPhone,
}: MaterialsAccordionProps) {
  const bgRef = useRef<HTMLDivElement>(null)
  // Opening a dropdown selects its media; closing keeps the current one (reference setActiveIndex on "open").
  const [activeIndex, setActiveIndex] = useState(0)

  // Background shrink + round on scroll out (js/5a7f5bc.js, initRadiusSt): >= 1081px only, scrubbed.
  // GSAP stays for this scroll-scrubbed moment: the library has no scrub preset for it.
  useEffect(() => {
    const bg = bgRef.current
    if (!bg || prefersReducedMotion()) return
    const mm = gsap.matchMedia()
    mm.add('(min-width: 1081px)', () => {
      gsap
        .timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: bg, start: 'bottom bottom-=25%', end: '+=50%', scrub: true },
        })
        .to(
          bg,
          { scale: () => (100 - 800 / window.innerWidth) / 100, force3D: true, borderRadius: 80 },
          0
        )
    })
    return () => mm.revert()
  }, [])

  if (items.length === 0) return null

  const accordionItems: AccordionItem[] = items.map((item, index) => ({
    id: String(index),
    title: (
      <span className={c('title')}>
        <span>{renderAccordionTitle(item.title)}</span>
        {item.tag ? (
          <Tag variant="outlined" size="sm" className={c('titleTag')}>
            {item.tag}
          </Tag>
        ) : null}
      </span>
    ),
    content: (
      <Motion
        preset="fade-down"
        motionDistance={20}
        motionDuration={666}
        motionEasing={DROPDOWN_EASE}
        className={c('bodyInner')}
      >
        <p>{nl2br(item.description)}</p>
      </Motion>
    ),
  }))

  return (
    <section
      id={id}
      data-module="materialsAccordion"
      className={hideOnPhone ? `${c('section')} ${c('hideOnPhone')}` : c('section')}
    >
      <div ref={bgRef} className={c('bg')} />
      <div className={c('inner')}>
        <div className={hideMediaOnPhone ? `${c('media')} ${c('hideOnPhone')}` : c('media')}>
          {items.map((item, index) => (
            <Motion
              key={index}
              preset="crossfade"
              show={activeIndex === index}
              motionKeepMounted
              motionDuration={250}
              className={`${c('mediaItem')} ${activeIndex === index ? c('isActive') : ''}`}
            >
              <AssetPlaceholder
                label={item.mediaLabel ?? `Item ${index + 1} visual 1:1`}
                image={item.image}
                sizes="(max-width: 767px) calc(100vw - 24px), (max-width: 1179.98px) 60vw, 50vw"
                className={c('mediaAsset')}
              />
            </Motion>
          ))}
        </div>
        <div className={c('content')}>
          <div className={c('accordions')}>
            {heading ? (
              <Motion {...REVEAL} className={c('heading')}>
                <h2>{nl2br(titleCase(heading))}</h2>
              </Motion>
            ) : null}
            {/* DS gap: Accordion.itemMotion (no per-item reveal), so the list reveals as one block */}
            <Motion {...REVEAL}>
              <Accordion
                items={accordionItems}
                mode="single"
                collapsible
                defaultOpen={['0']}
                variant="divided"
                hoverHighlight={false}
                motionDuration={DROPDOWN_MS}
                motionEasing={DROPDOWN_EASE}
                onChange={(_open, payload) => {
                  if (payload?.action === 'open') setActiveIndex(Number(payload.itemId))
                  refreshScrollTriggers(DROPDOWN_MS)
                }}
                renderIcon={({ isOpen }) => (
                  <DropdownToggle
                    isOpen={isOpen}
                    classNames={{
                      root: c('toggle'),
                      open: c('isOpen'),
                      plus: c('iconPlus'),
                      minus: c('iconMinus'),
                    }}
                  />
                )}
                classNames={{
                  root: c('list'),
                  item: c('dropdown'),
                  trigger: c('header'),
                  label: c('label'),
                  title: c('titleSlot'),
                  icon: c('iconSlot'),
                  panel: c('body'),
                  content: c('bodyContent'),
                }}
              />
            </Motion>
          </div>
        </div>
      </div>
    </section>
  )
}

/** Homepage materials accordion with the homepage content. */
export function MaterialsAccordion() {
  return <MaterialsAccordionModule {...materialsContent} hideOnPhone />
}
