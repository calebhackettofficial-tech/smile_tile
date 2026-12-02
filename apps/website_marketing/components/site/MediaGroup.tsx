'use client'

/**
 * module-group: a row of modules (mediaCard or mediaFormFactor) side by side.
 *
 * Reference pages and variants:
 * - home: 2 mediaCards with link CTAs, layout "equal".
 * - technology: 2 image-only mediaCards, "right-leading" (1/3 + 2/3); 2 mediaFormFactors, "equal";
 *   4 mediaCards with overlay-button CTAs, "equal" (2 x 2 below 1180 px).
 * - storage: 3 mediaCards with overlay-button CTAs, "equal"; 2 image-only mediaCards, "right-leading".
 * - solutions: 2 image-only mediaCards, "equal".
 * - company: 2 image-only mediaCards, "left-leading" (2/3 + 1/3).
 * - p4tf: 4 / 3 / 4 mediaCards with external link CTAs, "equal", with
 *   paddingTop/paddingBottom "small" / "none" (pt-small pb-small, pt-none pb-small, pt-none).
 *
 * Groups of 3 or 4 get 120 px top and bottom padding (data-total rule) unless overridden.
 * Children reveal with v-animate-in-stagger { delay: 0.2 }: design-system Motion, 100 ms apart.
 */

import { Children } from 'react'
import type { ReactNode } from 'react'

import { Motion } from '@otesse/design-system'

import { REVEAL, REVEAL_STAGGER_MS } from '@/components/site/MaterialsAccordionShared'

import styles from './MediaGroup.module.css'

const c = (name: string): string => styles[name] ?? ''
const cx = (...names: (string | false | undefined)[]): string =>
  names
    .filter((n): n is string => Boolean(n))
    .map(c)
    .join(' ')

/** is-equal, is-left-leading (first 2/3), is-right-leading (first 1/3). */
export type MediaGroupLayout = 'equal' | 'left-leading' | 'right-leading'

/** default = the module's own padding; small = gutter (pt-small/pb-small); none = 0 (pt-none/pb-none). */
export type MediaGroupSpacing = 'default' | 'small' | 'none'

export type MediaGroupProps = {
  /** MediaCard or MediaFormFactor elements, 2 to 4. */
  children: ReactNode
  layout?: MediaGroupLayout
  paddingTop?: MediaGroupSpacing
  paddingBottom?: MediaGroupSpacing
  id?: string
}

const LAYOUT_CLASS: Record<MediaGroupLayout, string> = {
  equal: 'isEqual',
  'left-leading': 'isLeftLeading',
  'right-leading': 'isRightLeading',
}

export function MediaGroup({
  children,
  layout = 'equal',
  paddingTop = 'default',
  paddingBottom = 'default',
  id,
}: MediaGroupProps) {
  const items = Children.toArray(children)
  const total = items.length

  return (
    <section
      id={id}
      className={cx(
        'group',
        paddingTop === 'none' && 'ptNone',
        paddingTop === 'small' && 'ptSmall',
        paddingBottom === 'none' && 'pbNone',
        paddingBottom === 'small' && 'pbSmall'
      )}
      data-total={total}
    >
      <div className={cx('groupInner', LAYOUT_CLASS[layout])}>
        {/* DS gap: MotionGroup.motionDistance/motionDuration/motionEasing/motionDelay (per-child Motion props), so each child gets its own Motion */}
        {items.map((child, i) => (
          <Motion
            key={i}
            {...REVEAL}
            motionDelay={200 + i * REVEAL_STAGGER_MS}
            className={c('item')}
          >
            {child}
          </Motion>
        ))}
      </div>
    </section>
  )
}
