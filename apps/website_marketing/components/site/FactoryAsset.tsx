'use client'

/**
 * module-factoryAsset: a full-width 1.83:1 site photo (0.475:1 on mobile) with a large white headline
 * and, on the right, a column of square blurred tiles: a map tile with coordinates and a stats tile
 * with a pulsing caption. When it links to a location page the whole card is a link and the photo
 * zooms 1.033 on hover.
 *
 * Reference pages and variants (all use the same layout, linked, with both tiles):
 * - technology: one card linking to location one (after MaterialsAccordion: 120px top margin).
 * - manufacturing (locations hub): two cards, one per location, linking to each location page.
 * - factory g1 (location one): one card linking to location two (after Stats).
 * - factory g2 (location two): one card linking to location one (after Stats).
 * Links use routes.location(citySlug). Omit `href` for a static card, `location` or `production`
 * to hide a tile. On mobile only the first stat shows, as in the reference.
 * Built from design-system Card (photo card and the two tiles), Link (the linked card) and Motion
 * (v-animate-in on the card and the headline).
 */

import NextLink from 'next/link'

import { Card, Link, Motion } from '@otesse/design-system'

import { AssetPlaceholder, type SiteImage } from '@/components/site/AssetPlaceholder'
import { nl2br, REVEAL } from '@/components/site/MaterialsAccordionShared'

import styles from './FactoryAsset.module.css'

const c = (name: string): string => styles[name] ?? ''

export type FactoryAssetStat = { value: string; caption: string }

export type FactoryAssetProps = {
  id?: string
  /** Large headline over the photo (the reference shows the site name). `\n` becomes a line break. */
  headline: string
  /** Internal link to the location page: routes.location(citySlug). Omit for a static card. */
  href?: string
  /** Placeholder label for the photo. */
  mediaLabel?: string
  /** Real site photo; renders instead of the placeholder. */
  image?: SiteImage
  /** Map tile. `caption` is the coordinates line, e.g. "00.00000º N, -00.00000º W". `mapImage` replaces the map placeholder. */
  location?: { caption: string; mapLabel?: string; mapImage?: SiteImage }
  /** Stats tile: pulsing caption heading and up to two stats. */
  production?: { heading?: string; stats: readonly FactoryAssetStat[] }
}

/** Shared slot classes for the blurred tiles (design-system Card, ghost). */
const TILE_CLASSES = { content: c('tileContent'), body: c('tileBody') }

export function FactoryAsset({
  id,
  headline,
  href,
  mediaLabel,
  image,
  location,
  production,
}: FactoryAssetProps) {
  const stats = production?.stats ?? []

  const card = (
    <Card
      variant="ghost"
      padding="none"
      radius="none"
      mediaPlacement="top"
      media={
        <AssetPlaceholder
          label={mediaLabel ?? 'Site photo 1.83:1'}
          image={image}
          sizes="100vw"
          className={c('mediaAsset')}
        />
      }
      className={c('card')}
      classNames={{ media: c('media'), content: c('cardContent'), body: c('cardBody') }}
    >
      <div className={c('content')}>
        <Motion {...REVEAL} className={c('headline')}>
          {nl2br(headline)}
        </Motion>
      </div>
      <div className={c('modules')}>
        {location ? (
          <Card
            variant="ghost"
            padding="none"
            radius="none"
            className={`${c('module')} ${c('isMap')}`}
            classNames={TILE_CLASSES}
          >
            <div className={c('caption')}>
              <p>{location.caption}</p>
            </div>
            <AssetPlaceholder
              label={location.mapLabel ?? 'Map'}
              image={location.mapImage}
              sizes="(min-width: 1180px) 25vw, 50vw"
              className={c('map')}
              style={{ position: 'absolute' }}
            />
          </Card>
        ) : null}
        {production ? (
          <Card
            variant="ghost"
            padding="none"
            radius="none"
            className={`${c('module')} ${c('isStats')}`}
            classNames={TILE_CLASSES}
          >
            {production.heading ? (
              <div className={c('caption')}>
                <p>{nl2br(production.heading)}</p>
              </div>
            ) : null}
            {stats.length > 0 ? (
              <div className={c('stats')}>
                {stats.map((stat, index) => (
                  <div key={index} className={c('statsItem')}>
                    <div className={c('statsValue')}>{stat.value}</div>
                    <div className={c('statsCaption')}>{stat.caption}</div>
                  </div>
                ))}
              </div>
            ) : null}
          </Card>
        ) : null}
      </div>
    </Card>
  )

  return (
    <section id={id} data-module="factoryAsset" className={c('section')}>
      <Motion {...REVEAL} className={c('inner')}>
        {href ? (
          <Link
            href={href}
            linkComponent={NextLink}
            color="inherit"
            underline="never"
            className={c('link')}
          >
            {card}
          </Link>
        ) : (
          card
        )}
      </Motion>
    </section>
  )
}
