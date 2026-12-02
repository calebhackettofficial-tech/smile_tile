/**
 * Media cards entry point: re-exports the generic MediaGroup and MediaCard modules, and keeps the
 * no-prop `MediaCards` export that renders the homepage group (content/home/media.ts).
 * See MediaGroup.tsx and MediaCard.tsx for the reference pages and variants they cover.
 */

import { homeMediaGroup } from '@/content/home/media'

import { MediaCard } from './MediaCard'
import { MediaGroup } from './MediaGroup'

export { MediaCard, OVERLAY_OPEN_EVENT } from './MediaCard'
export type {
  MediaCardCta,
  MediaCardLinkCta,
  MediaCardOverlayCta,
  MediaCardProps,
  OverlayOpenDetail,
} from './MediaCard'
export { MediaGroup } from './MediaGroup'
export type { MediaGroupLayout, MediaGroupProps, MediaGroupSpacing } from './MediaGroup'

/** Homepage: module-group (is-equal) holding two linked mediaCards. */
export function MediaCards() {
  return (
    <MediaGroup layout={homeMediaGroup.layout}>
      {homeMediaGroup.cards.map((card, i) => (
        <MediaCard key={i} {...card} />
      ))}
    </MediaGroup>
  )
}
