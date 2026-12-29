'use client'

/**
 * module-mediaAccordion: a square media box (one asset per item, the active one faded in) beside a
 * list of white card dropdowns. Opening a dropdown closes the others and shows its media. Unlike
 * MaterialsAccordion it has a flat full-bleed background, no scroll animation and no reveal.
 *
 * Reference pages and variants:
 * - solutions: scheme "dark" (black section, translucent white cards), caption heading, 5 items.
 * - factory g1 (location page): scheme "light" (off-white section, white cards), no heading, 5 items
 *   with video media.
 * A FactoryAsset placed directly after this module gets the reference's 120px top margin at
 * >= 1180px (FactoryAsset.module.css, via data-module).
 */

import { useState } from 'react'

import { Accordion, type AccordionItem, Motion } from '@otesse/design-system'

import { AssetPlaceholder, type SiteImage } from '@/components/site/AssetPlaceholder'
import {
  type AccordionTitle,
  DROPDOWN_EASE,
  DROPDOWN_MS,
  DropdownToggle,
  nl2br,
  refreshScrollTriggers,
  renderAccordionTitle,
} from '@/components/site/MaterialsAccordionShared'
import { titleCase } from '@/lib/title-case'

import styles from './MediaAccordion.module.css'

const c = (name: string): string => styles[name] ?? ''

export type MediaAccordionItem = {
  title: AccordionTitle
  /** Optional plain tag after the title (reference "title-tag"). */
  tag?: string
  /** Body text shown when open. `\n` becomes a line break. */
  description?: string
  /** Placeholder label for this item's 1:1 image or video. */
  mediaLabel?: string
  /** Real 1:1 image for this item; renders instead of the placeholder. */
  image?: SiteImage
}

export type MediaAccordionProps = {
  id?: string
  /** "light" (default): off-white section. "dark": black section, white text, translucent cards. */
  scheme?: 'light' | 'dark'
  /** Caption heading above the dropdowns. Omit to hide. `\n` becomes a line break. */
  heading?: string
  items: readonly MediaAccordionItem[]
}

export function MediaAccordion({ id, scheme = 'light', heading, items }: MediaAccordionProps) {
  // Opening a dropdown selects its media; closing keeps the current one (reference setActiveIndex on "open").
  const [activeIndex, setActiveIndex] = useState(0)

  if (items.length === 0) return null

  const accordionItems: AccordionItem[] = items.map((item, index) => ({
    id: String(index),
    title: (
      <span className={c('title')}>
        <span>{renderAccordionTitle(item.title)}</span>
        {item.tag ? <span>{item.tag}</span> : null}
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
        {item.description ? <p>{nl2br(item.description)}</p> : null}
      </Motion>
    ),
  }))

  return (
    <section
      id={id}
      data-module="mediaAccordion"
      data-scheme={scheme}
      className={`${c('section')} ${scheme === 'dark' ? c('dark') : ''}`}
    >
      <div className={c('inner')}>
        <div className={c('media')}>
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
                sizes="(max-width: 1179.98px) calc(100vw - 24px), 50vw"
                className={c('mediaAsset')}
              />
            </Motion>
          ))}
        </div>
        <div className={c('content')}>
          <div className={c('accordions')}>
            {heading ? (
              <div className={c('heading')}>
                <h2>{nl2br(titleCase(heading))}</h2>
              </div>
            ) : null}
            <Accordion
              items={accordionItems}
              mode="single"
              collapsible
              defaultOpen={['0']}
              variant="card"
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
          </div>
        </div>
      </div>
    </section>
  )
}
