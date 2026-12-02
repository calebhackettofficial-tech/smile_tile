'use client'

/**
 * module-media: one full-width image or video (radius-large corners) with an optional mono caption.
 *
 * Reference pages and variants:
 * - factory_g1-dallas: landscape autoplay loop video, 3456 x 1944 (16:9), no caption.
 * - factory_g2-austin: landscape autoplay loop video, 3840 x 2160 (16:9), no caption.
 * Fades up as one block (v-animate-in on module-media-inner).
 */

import { Motion } from '@otesse/design-system'

import { AssetPlaceholder, type SiteImage } from '@/components/site/AssetPlaceholder'
import { REVEAL } from '@/components/site/MaterialsAccordionShared'

import styles from './Media.module.css'

const c = (name: string): string => styles[name] ?? ''

export type MediaProps = {
  /** Placeholder label for the image or video. */
  asset: string
  /** Real image for the slot; renders instead of the placeholder box. */
  image?: SiteImage
  /** CSS aspect-ratio of the media's natural size. Default '16 / 9'. */
  aspect?: string
  caption?: string
  id?: string
}

export function Media({ asset, image, aspect = '16 / 9', caption, id }: MediaProps) {
  // No asset yet, so the design-system VideoBlock/ImageBlock are not used: AssetPlaceholder marks the box.
  return (
    <section id={id} className={c('section')}>
      <Motion {...REVEAL} className={c('inner')}>
        <div className={c('media')}>
          <div className={c('mediaBox')}>
            <AssetPlaceholder
              label={asset}
              image={image}
              sizes="100vw"
              className={c('asset')}
              style={{ aspectRatio: aspect }}
            />
          </div>
          {caption?.trim() && <p className={c('caption')}>{caption.trim()}</p>}
        </div>
      </Motion>
    </section>
  )
}
