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

## oldsite-picks (15 client old-site photos, 15 used)

Source: the client's old WordPress image set (200 files, reviewed on contact sheets). Originals copied to `brand/oldsite-picks/` for the record. Prepared by `scripts/assets/prepare-oldsite.mjs` (crop boxes are constants there; re-run to rebuild). Grade: `scripts/assets/grade.mjs`. Every photo is a client job photo. Owner must confirm each is a Smile Tile job before any "real work" caption (brief rule). Nothing here is GoldFox, Leadbitter, mascot, trademark or face content. Crew and customer photos were excluded.

| Output | Dimensions (2400 / 1200) | Source file | Subject | Materials visible | Suggested alt text | Best use | Quality note |
|---|---|---|---|---|---|---|---|
| `work-01-niche-glass-bench` | 2400x3200 / 1200x1600 | img_1951.jpeg | Shower with a recessed niche holding a lit glass panel, bench | Marble-look porcelain wall, hex mosaic floor, brushed-nickel valve, glass dove panel | Shower with a lit stained-glass dove panel in a recessed niche, a built-in bench and a hex mosaic floor | Gallery tile (portrait) | Good sharpness, phone white balance now neutral. Owner to confirm the glass panel is Smile Tile's own, not a third-party piece (same dove design as img_1930/img_1945). |
| `work-02-mosaic-band-pebble-floor` | 1125x1407 both | img_4225.jpeg | Shower with mosaic accent band, niche and pebble floor | Marble-look wall tile, linear mosaic strip with gold grout, pebble floor, brass fixtures | Shower with a linear mosaic accent band, a wall niche and a pebble floor | Gallery tile; card | Native width only (not upscaled). Soft in low light, fine at card size. |
| `work-03-mosaic-band-rain-head` | 1125x1401 both | img_4226.jpeg | Same mosaic-band shower with rain head | Marble-look wall tile, linear mosaic strip, brass rain head and handset, pebble floor | Shower with a brass rain head above a linear mosaic band and a pebble floor | Gallery tile; card | Native width only. Near-duplicate angle of work-02; keep one of the two in any single layout. |
| `work-04-stone-mosaic-niche` | 1125x1399 both | img_4228.jpeg | Tiled recess with stone mosaic insert | Travertine-look tile, diamond and lattice stone mosaic border and insert | Tiled shower recess framed by a stone mosaic diamond border with a white lattice insert | Card; mosaic detail | The insert is not visibly lit in this frame, so do not caption it as light-up glass. Photo is a little warm. |
| `work-05-black-fixtures-hex-floor` | 1125x1398 both | img_4230.jpeg | Shower with black fixtures and grab bar | Marble-look wall tile, black rain head and handset, black grab bar, grey hex floor, niche | Walk-in shower with black fixtures, a grab bar, a wall niche and a grey hex mosaic floor | Gallery tile | Clean frame, no clutter. Native width. |
| `work-06-glass-door-black-frame` | 860x1396 both | img_4231.jpeg | Sliding glass door on a marble-look shower | Black-frame sliding glass door, marble-look wall tile, black grab bars, grey hex floor | Shower with a black-frame sliding glass door, black grab bars and a grey hex floor | Card (narrow portrait) | Cropped to remove a towel at the left edge and the cabinet edge at right. Narrow, so card or inset only. |
| `work-07-bronze-door-hex-niche` | 1125x1396 both | img_4239.jpeg | Bronze-frame sliding door on a shower with hex mosaic niche | Bronze-frame glass door, marble-look wall tile, hex mosaic floor and niche, grab bar | Shower with a bronze-frame sliding glass door and a hex mosaic niche | Gallery tile; card | Native width. Warm room light, grade brings it toward neutral. |
| `work-08-hex-niche-grab-bar` | 1125x1401 both | img_4240.jpeg | Shower with hex mosaic niche and grab bar | Marble-look wall tile, hex mosaic floor and niche, brushed-nickel grab bar and valve | Shower with a grab bar, a valve and a hex mosaic niche on marble-look tile | Gallery tile | Native width. Good detail on the hex mosaic niche. |
| `work-09-brass-fixtures-bench` | 1125x1404 both | img_4242.jpeg | Shower with brass fixtures, bench and accent band | Marble-look wall tile, linear mosaic accent band with brass grout lines, brass rain head and handset, mosaic niche | Shower with brass fixtures, a linear mosaic accent band and a wall niche | Gallery tile | Native width. Some ceiling and wall-edge clutter cropped by the frame, none inside. |
| `work-10-marble-niche-bench` | 1125x1395 both | img_4243.jpeg | Shower niche and built-in bench | Marble-look wall tile, white stone bench top, hex mosaic floor | Shower with a built-in white stone bench and a recessed niche on marble-look tile | Card; gallery tile | Native width. Clean and calm, good for a process or detail card. |
| `work-11-niche-black-shower-head` | 1125x1404 both | img_4249.jpeg | Shower with recessed niche and black hand shower | Marble-look wall tile, black hand shower and valve, recessed niche | Shower with a black hand shower and a recessed niche on marble-look wall tile | Gallery tile | Native width. Plain wall, no props. |
| `work-12-travertine-glass-shower` | 1125x1399 both | img_4266.jpeg | Glass-door shower with travertine-look walls and herringbone ceiling | Travertine-look porcelain walls, herringbone mosaic ceiling, glass door, brass fixtures, stone bench top | Walk-in shower with travertine-look walls, a herringbone mosaic ceiling and a glass door | Wide or hero-adjacent candidate; gallery tile | Vaulted room. Brief lists this room as mid-install on the contact sheet; owner must confirm the shower is complete before use. Native width. |
| `work-13-corner-glass-shelves` | 2400x3200 / 1200x1600 | img_9950_original-2.jpeg | Corner glass shower with two corner shelves | Marble-look wall tile, corner shelves, framed glass enclosure, white shower pan | Corner glass shower with marble-look tile walls and two tile corner shelves | Gallery tile (portrait); card | Phone photo with a warm cast, now neutral. Toilet cropped out. Frame is a standard shower pan, not a custom build, so do not claim custom work on it. |
| `work-14-kitchen-subway-backsplash` | 2400x3200 / 1200x1600 | img_6110.jpeg | Kitchen with white subway tile backsplash | White subway tile backsplash with dark grout, dark green cabinets, butcher-block counter, black floor tile | Kitchen with a white subway tile backsplash, dark green cabinets and a butcher-block counter | Backsplash card; gallery tile (portrait) | Finished kitchen. Only the finished frame was used. The in-progress backsplash photo (img_6058) was excluded. |
| `work-15-hex-floor-niche` | 1125x1396 both | img_4247.jpeg | Shower with hex mosaic floor and niche | Marble-look wall tile, grey hex mosaic floor, niche, black rain-style hand shower | Shower with a grey hex mosaic floor and a recessed niche on marble-look tile | Gallery tile | Native width. Plain wall, no props. |

Excluded from this batch (reasons): GoldFox Artistry and Leadbitter Glass panels (signed by other makers); Oregon mascot and cartoon-duck panels (trademark or character); crew and customer photos (faces); phone screenshots (img_4238, img_4273); in-progress or cluttered job frames (img_6058, img_8318, img_5871, img_5894, vaulted-room in-progress set img_4270-4286); Hebrew-script lit panel img_4236 (darker duplicate; img_4232 is used, see below); tub-only and vanity frames without tile art.

## white-oak (Dec 2026 job photos from the owner, 14 used)

Source: the owner's full-size exports (IMG_5944-5962, 1920px wide, AirDropped 2026-12-28; the Drive "Final Shots"
copies are 480px previews of the same frames). One job: white kitchen with a wood island, white handmade
(zellige-look) tile, brass fixtures, marble basketweave and hex floors. Already level (vertical-edge check),
graded with `scripts/assets/grade.mjs`, base file 1920px (not upscaled) and a 1200px card file. Crops are
object-position values in the content files.

Used in: service heroes for custom tile showers (shower-double-brass-heads), bathroom remodeling
(primary-bath-freestanding-tub), kitchen remodeling (kitchen-island-stools), backsplash (kitchen-sink-window-view);
contact hero (bath-black-wall-shower); kitchen and backsplash bottom banner (kitchen-long-view, replaces the
off-brand terracotta kitchen); projects gallery (powder-room-wallpaper, tub-shower-zellige,
double-vanity-arched-mirrors, bath-black-wall-shower, pantry-hex-floor, laundry-sink); services hub cards and the
home custom showers card; custom tile showers feature 7 (shower-glass-door-double); kitchen and backsplash steps 2
and 5 (kitchen-island-wide-shelves, kitchen-sink-zellige-window). Only frames that match the Final Shots folder are used (owner 2026-12-28: those are the ones the client wants). IMG_5945, 5952 and 5953 are not in Final Shots; 5950 and 5958 are but have no slot yet. Three Final Shots frames are wider crops with no full-size file and are not used.

## work-16-hebrew-lit-panel (owner 2026-12-28)

From the old site (`brand/oldsite-picks/img_4232.jpeg`, 1125x1395), cropped square around the panel and graded; native width,
not upscaled. The owner asked for it on /stained-glass as the "Light-up stained-glass panels" visual. White-oak frames 5950
(walk-in shower, black door) and 5958 (wood and brass vanity) are now used too: home stats image (replaced the AI tools
image) and the projects gallery. Projects hero is white-oak-double-vanity-arched-mirrors; the about hero is
oakridge-onyx-shower-2 at full size; stained glass heroes use the full-size files.

