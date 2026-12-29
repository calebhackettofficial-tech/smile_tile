'use client'

/**
 * module-mediaFormFactor: a square (0.6 portrait below 1180 px) panel with a product image pinned to
 * the bottom and a centred heading, tag pill, optional mono specs line and text near the top.
 *
 * Reference pages and variants:
 * - technology: 2 inside MediaGroup "equal": colorScheme "dark" (black, 1 px grey1 outline, square
 *   product image) and colorScheme "light" (off-white, 1558 x 1800 product image).
 * The reference component also supports an optional specs line; no page fills it.
 * No animation of its own: the group's stagger fades it in.
 * Built from the design-system Card (media + title + body) and Tag (the heading pill).
 */

import { useContext } from 'react'

import { Card, Tag } from '@otesse/design-system'

import { AssetPlaceholder, type SiteImage } from '@/components/site/AssetPlaceholder'
import { titleCase } from '@/lib/title-case'

import { MediaGroupSizesContext } from './MediaGroup'
import styles from './MediaFormFactor.module.css'

const c = (name: string): string => styles[name] ?? ''

export type MediaFormFactorProps = {
  heading: string
  /** Bordered pill next to the heading. */
  headingTag?: string
  /** Mono uppercase line between heading and text. */
  specs?: string
  /** Body text; line breaks (\n) become <br>. */
  text?: string
  /** is-light (default) or is-dark. */
  colorScheme?: 'light' | 'dark'
  /** Placeholder label for the product image. */
  asset: string
  /** Real product image; renders instead of the placeholder. */
  image?: SiteImage
  /** CSS aspect-ratio of the product image (its natural size), e.g. '1' or '1558 / 1800'. Default '1'. */
  assetAspect?: string
  id?: string
}

function nl2br(text: string) {
  const lines = text.split('\n')
  return lines.map((line, i) => (
    <span key={i}>
      {line}
      {i < lines.length - 1 && <br />}
    </span>
  ))
}

export function MediaFormFactor({
  heading,
  headingTag,
  specs,
  text,
  colorScheme = 'light',
  asset,
  image,
  assetAspect = '1',
  id,
}: MediaFormFactorProps) {
  const hasBody = Boolean(specs || text)
  // Inside a MediaGroup the group's layout sets the sizes; standalone the panel is full width.
  const groupSizes = useContext(MediaGroupSizesContext) ?? '100vw'
  return (
    <section id={id} className={c('section')}>
      <div className={c('inner')}>
        <Card
          variant="ghost"
          padding="none"
          radius="none"
          density="spacious"
          mediaPlacement="top"
          media={
            <AssetPlaceholder
              label={asset}
              image={image}
              sizes={groupSizes}
              className={c('asset')}
              style={{ aspectRatio: assetAspect, position: 'absolute' }}
            />
          }
          title={
            <div className={c('headingRow')}>
              <h2 className={c('heading')}>{titleCase(heading)}</h2>
              {headingTag && (
                <Tag variant="outlined" size="md" className={c('headingTag')}>
                  {headingTag}
                </Tag>
              )}
            </div>
          }
          className={`${c('media')} ${c(colorScheme === 'dark' ? 'isDark' : 'isLight')}`}
          classNames={{
            media: c('mediaBox'),
            content: c('content'),
            header: c('header'),
            title: c('title'),
            body: c('body'),
          }}
        >
          {hasBody ? (
            <>
              {specs && <div className={c('specs')}>{specs}</div>}
              {text && (
                <div className={c('text')}>
                  <p>{nl2br(text)}</p>
                </div>
              )}
            </>
          ) : undefined}
        </Card>
      </div>
    </section>
  )
}
