# Project photos: site outputs

Real job photos from `brand/`, graded with `scripts/assets/grade.mjs` and cropped by
`scripts/assets/prepare-projects.mjs` (crop boxes are constants in that script; re-run it to rebuild).
Output folder: `apps/website_marketing/public/images/projects/`.

Each photo has two files:
- `<name>.webp`: 2400 px wide, or the source's native width when smaller. Never upscaled.
- `<name>-1200.webp`: 1200 px wide, or native width when smaller.

Every photo is real completed work. Label it as a real project, never as a generic illustration.
Alt text describes only what is visible.

## oakridge-onyx-shower (4 originals, 3 used)

| Output | Dimensions (2400 / 1200) | Shows | Suggested alt text | Best aspect use |
|---|---|---|---|---|
| `oakridge-onyx-shower-1` | 2400x3490 / 1200x1745 | Full-height shower, window in the back wall. Onyx-look large-format porcelain wall, hex mosaic floor, tiled curb at the front. Door jamb and unfinished toilet flange cropped out. | Walk-in shower with onyx-look porcelain wall tile, a window, a hex mosaic floor and a tiled curb | Portrait (card, tall split layout) |
| `oakridge-onyx-shower-2` | 2400x2105 / 1200x1053 | Shower seen from the doorway. Onyx-look wall tile, taupe hex mosaic floor, tiled curb with onyx-look trim, square chrome drain. Window sliver and flange cropped out. | Shower floor of taupe hex mosaic tile with a tiled curb and onyx-look wall tile above it | Landscape (wide band, hero-adjacent); also usable as a 4:3 crop |
| `oakridge-onyx-shower-3` | 2400x3243 / 1200x1621 | Shower with window, onyx-look wall, hex floor and curb, straight-on. Right wall edge cropped. | Shower with onyx-look porcelain walls, a small window and a mosaic hex floor | Portrait |

Not used: `IMG_7052` (door opening and outlets, no shower in frame). Hero-unsuitable.

## black-marble-bath (3 originals, all used)

Source photos are small (958 to 1125 px wide, 1482 to 1498 px tall). Outputs are not upscaled, so the `-1200` file is the same size as the `2400` file.

| Output | Dimensions (2400 / 1200) | Shows | Suggested alt text | Best aspect use |
|---|---|---|---|---|
| `black-marble-bath-1` | 680x1498 (both) | Doorway view of the bath. Black veined porcelain floor, two glass vessel sinks on a black vanity, wood slat wainscot, toilet, shower edge at right. Door frame cropped out. | Bathroom with black veined porcelain floor, glass vessel sinks on a black vanity and a wood slat wainscot | Portrait only (narrow). Small cards or inset |
| `black-marble-bath-2` | 1065x1482 (both) | Vanity wall: two glass vessel sinks, black vanity, wood slat wainscot, black veined floor, toilet. Counter edge cropped out. | Vanity with two glass vessel sinks, a wood slat wainscot wall and a black veined porcelain floor | Portrait (about 0.72). Cards, not heroes |
| `black-marble-bath-3` | 795x1489 (both) | Glass sliding shower door, black veined wall tile, pebble mosaic shower floor, floor drain. Toilet and counter cropped out. | Shower with a frameless glass sliding door, black veined wall tile and a pebble mosaic floor | Portrait only |

Note: the `black-marble-bath` source images are phone photos taken in low light. They are visibly softer
than the Oakridge set when shown large, so keep them at card or inset size.

## Grading and crop notes

- Oakridge photos are shot with EXIF orientation 6 (portrait). Rotation is applied before the crop, so the crop boxes are in the corrected frame.
- No straightening was needed. Verticals converge from camera height (keystone), which was left as shot.
- No retouching beyond the shared grade. Fixtures, tile, and the flange-free crops are untouched.
- Crops only remove door jambs, the toilet flange, the toilet, the counter and window slivers. The shower and vanity themselves stay whole.
