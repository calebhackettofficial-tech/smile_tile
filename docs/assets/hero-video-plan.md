# Home hero video: 15-second plan

Replaces the still at `apps/website_marketing/public/images/site/home/hero.webp` (job `home-hero`). Five shots, 15.0 s, hard cuts, normal speed. The video ends on the hero composition (finished craftsman walk-in shower, fir window, lit glass mosaic niche, glass screen edge), so the page poster (the hero still) and the last frame agree. Draft before final, per the owner's rule for the Seedance hero.

Reference stills: `apps/website_marketing/public/images/site/home/video-refs/`, job file `scripts/assets/jobs/hero-video-refs.json` (Seedream v5 Lite, 16:9, 2048 px, graded through `scripts/assets/grade.mjs`).

## Shot list

| Shot | Time | Phase / location | Lens | Camera move | Reference still |
|---|---|---|---|---|---|
| 1 | 0.0 to 2.8 s | Opened wall to studs, craftsman bathroom (Creswell) | 63° (28mm) reportage wide, 0.9 m | Gentle handheld, slow slide right at 0.8 km/h, cant 4 to 7° | `video-refs/s1-stud-wall` |
| 2 | 2.8 to 5.6 s | Waterproofing membrane over sloped mortar bed, same craftsman bathroom | 47° (40mm), 0.4 m | Low dolly-in at 1.0 km/h toward the drain flange, cant 3 to 6° | `video-refs/s2-membrane` |
| 3 | 5.6 to 8.6 s | Porcelain being set, mid-century ranch bathroom | 47° (50mm), 1.2 m | Lateral track right at 1.2 km/h, cant 3 to 6° | `video-refs/s3-tile-set` |
| 4 | 8.6 to 11.4 s | Lit glass mosaic niche, modern Eugene bathroom | 12° (180mm), 1.1 m | Slow push-in at 0.4 km/h, cant 3 to 5° | `video-refs/s4-niche-detail` |
| 5 | 11.4 to 15.0 s | Finished walk-in shower from the doorway, craftsman bathroom | 47° (40mm), 1.5 m | Slow push-in at 0.6 km/h that settles onto the hero composition | `video-refs/s5-finished-shower` |

Timing sums to 15.0 s (2.8 + 2.8 + 3.0 + 2.8 + 3.6). Each shot sits in the 2.5 to 4 s band of the Elevated register (Tier 2), so the camera stays calm and every move reads as designed.

### Per-shot layers and light

**Shot 1, opened wall to studs.** Foreground: the aluminum level across the top plate, lower right (about 70% x), and the dark wood door casing, soft at the left edge. Midground: bare fir studs and copper stub-outs. Background: brass shower valve body, centre-left (about 40% x). Light: overcast north window from screen right, 6500K. Transition: hard cut.

**Shot 2, membrane.** Foreground: stainless drain flange on the mortar, lower left (about 25% x, 80% y), sharp. Midground: grey sheet membrane with taped seams running diagonally. Background: framed niche edge and brass valve body, centre-right. Light: same overcast north light, shadows open. Transition: hard cut.

**Shot 3, tile set.** Foreground: notched trowel on a bucket and a stack of porcelain, right (about 78% x). Midground: half-set grey porcelain across the centre, fresh thinset ridges. Background: chrome shower valve trim and tub spout, left third (about 30% x). Light: bathroom window, same 6500K. Transition: hard cut.

**Shot 4, niche detail.** Foreground: chrome valve handle, out of focus, lower left (about 12% x, 85% y). Midground: recessed niche at centre (about 55% x) filled with hand-cut mosaic in sea-green, deep blue and clear glass, translucent and glowing from the window. Light: side-lit north daylight; no lamps. Transition: hard cut.

**Shot 5, finished shower.** Foreground: clear glass screen edge with a brushed nickel clamp, far right (about 88% x), out of focus. Midground: warm-grey porcelain walls, mosaic niche (about 62% x). Background: rain shower head at top centre, brass-and-nickel valve lower right (about 74% x, 78% y), fir and moss through the window at back left (about 35% x). Light: same overcast north light. Transition: end of video.

## First and last frame

- **First frame:** shot 1 at 0.0 s, the opened craftsman wall with the level and studs. Not the hero composition.
- **Last frame (15.0 s):** the hero still composition, held for the final 0.3 s of shot 5. Same window position, mosaic niche, shower head and valve placement, and glass edge as `home/hero.webp`. The page poster is the hero still, so the poster and the video's last frame match.
- **Match check:** after the video is generated, compare its final frame with `home/hero-1200.webp` before shipping.
- **Known gap:** the shot 5 reference (`s5-finished-shower`) is a doorway view with the glass hinge in the right foreground. Its angle differs from the hero still (the hero's window sits left of centre and the niche right of centre, seen from a different side of the shower). The push-in will not land on the hero frame from this reference alone. Before the final render, either pick a shot 5 start frame closer to the hero angle, or re-cut the poster to the video's real last frame.

## Seedance prompt (multi-shot, timecoded)

**Smile Tile home hero — 15s — five shots**

1. @[Image 1](image_1) — shot 1 opening frame: opened craftsman wall, studs, brass valve, level in foreground
2. @[Image 2](image_2) — shot 2 opening frame: membrane over mortar bed, drain flange in foreground
3. @[Image 3](image_3) — shot 3 opening frame: ranch bathroom mid-tile, trowel and tile stack in foreground
4. @[Image 4](image_4) — shot 4 opening frame: lit mosaic niche, valve handle in foreground
5. @[Image 5](image_5) — shot 5 landing frame: the home hero still itself (public/images/site/home/hero.webp), so the video ends on the poster

```
5 shots. Total duration 15.0 seconds — shot 1 runs 0.0 to 2.8s, shot 2 runs 2.8 to 5.6s, shot 3 runs 5.6 to 8.6s, shot 4 runs 8.6 to 11.4s, shot 5 runs 11.4 to 15.0s. Each shot joins the next on a match cut: the key shape of the outgoing frame (the valve, the drain circle, the tile grid, the niche) sits in the same screen position at the first frame of the incoming shot, so the rooms and phases flow into one another. Cuts only, no dissolves, no wipes, no flashes. All shots at normal speed — no slow motion, no ramping, no speed change anywhere in this sequence.

CAPTURE CADENCE — CRITICAL: captured natively at 24 frames per second with a true 180-degree shutter angle, a real 1/48 second exposure on every frame. Every frame carries genuine photographic motion blur and blends smoothly into the next. Motion is fluid, filmic and continuous. Never choppy, never stuttering, never juddering. No frame interpolation, no ghosting, no video look.

NO TEXT ANYWHERE — CRITICAL: the film contains no text, lettering, typography, numbers or graphics of any kind, at any moment. No titles, no captions, no subtitles, no logos, no watermarks, no title cards, no motion graphics, no animated text, no shapes or overlays drawn on the picture. Nothing in the rooms carries print either: buckets, tile boxes, tape, membrane, tools and fixtures are plain and unbranded, with no labels, no printed words, no measuring marks and no numbers. The picture is only the rooms, the materials and the light.

NOBODY IN THE FRAME — CRITICAL: no people, no hands, no arms, no faces, no silhouettes, and no reflections of people in any shot. Every tool and material is still.

THE LIGHT — CRITICAL: soft overcast daylight from a north-facing window, 6500K, the same cool even light in every shot. No sun patches, no hard shadows, no lamp light. Shadows are soft and open; the shadow side reads but never goes black.

THE ATMOSPHERE — CRITICAL, clean air: no haze, no fog, no steam, no dust, no visible light beams. Depth comes from focus falloff and from foreground, midground and background planes moving past each other with real parallax.

THE CAMERA — CRITICAL: every move is slow, deliberate and designed: a dolly or slider on track, level horizon, no tilt of the horizon, no shake, no handheld float. Each move eases in from rest and eases out, at a constant gentle speed in between. The foreground element in each shot passes close to the lens so it slides across the frame faster than the room behind it, which gives every shot its depth.

World Plate: four real Oregon bathrooms, each a working residential room, seen in different phases of a build. An older craftsman bathroom (shots 1, 2 and 5: opened, waterproofed and finished), a mid-century ranch bathroom (shot 3, tile going on) and a modern Eugene bathroom (shot 4, the finished glass mosaic niche). Large-format warm-grey porcelain walls, honed pale stone ledges, brushed nickel and chrome fittings, fir window casing, clear glass screens. Every frame shows at least one bathroom fixture: a shower valve, a drain, a tub spout or a shower head.

SHOT 1 — 0.0 to 2.8s. OPENED WALL TO STUDS, SLOW SLIDE RIGHT. Camera at 0.9 metres height, low three-quarter from the doorway, slider moving slowly to screen-right. Foreground: a plain aluminium level resting across the bottom plate, lower right, and the dark wood door casing soft at the left edge, both sliding past faster than the wall. Midground: bare fir studs and copper supply lines. Background: the brass shower valve body, centre-left at about 40% across. Ends with the valve body at about 45% across.

SHOT 2 — 2.8 to 5.6s. MEMBRANE OVER THE MORTAR BED, LOW PUSH-IN. Match cut on the brass valve: the same valve, now framed by grey waterproofing membrane on the wall, opens at about 45% across. Camera at 0.4 metres height, low over the shower floor, a slow push toward the round stainless drain, which sits sharp in the lower-left foreground. Grey sheet membrane with plain taped seams runs diagonally through the midground. Ends with the round drain at the lower centre.

SHOT 3 — 5.6 to 8.6s. PORCELAIN BEING SET, SLOW TRACK RIGHT. Match cut on the circle: the round chrome shower valve trim opens at the lower centre, in the place of the drain. Camera at 1.2 metres height, eye-level three-quarter, a slow lateral track to screen-right. Foreground: a notched trowel resting on a plain unlabelled bucket and a stack of porcelain tiles, right of frame, sliding past. Midground: half-set grey porcelain with fresh thinset ridges. Background: the tub spout and valve trim. Ends with the grid of grout lines filling the centre of frame.

SHOT 4 — 8.6 to 11.4s. GLASS MOSAIC NICHE, SLOW PUSH-IN. Match cut on the tile grid: the grout grid of a finished porcelain wall fills the frame in the same position, with a recessed niche at its centre. Camera at 1.1 metres height, long lens, a very slow push-in. Foreground: a chrome valve handle, out of focus, lower left. Midground: the niche at centre, filled with hand-cut glass mosaic in sea-green, deep blue and clear glass, translucent and glowing softly in the north light. Shallow depth of field. Ends with the niche filling the right half of frame.

SHOT 5 — 11.4 to 15.0s. THE FINISHED SHOWER, SLOW PULL BACK THAT SETTLES. Match cut on the niche: the glass mosaic niche of the finished craftsman shower opens in the same place, close. Camera at 1.5 metres height, a slow dolly back that reveals the whole walk-in shower, then eases to rest and holds for the final 0.8 seconds on the composition of the reference image: window with fir and moss left of centre, glass mosaic niche right of centre, rain shower head at top centre, valve lower right, the clear glass screen edge soft in the right foreground.

Last Frame: the finished walk-in shower in the craftsman bathroom, held still, matching the reference image for shot 5 exactly in framing and light.

Sound Bed: diegetic only. Faint room tone of an empty bathroom, distant wind in conifers beyond the window. No music, no voice.

Camera & Capture Realism: wide-latitude cinema capture, rectilinear lenses: 28mm in shot 1, 40mm in shot 2, 50mm in shot 3, 135mm in shot 4, 35mm in shot 5. Track-mounted dolly and slider moves only, level horizon throughout. Fine 35mm colour-negative grain, 24 frames per second, 180-degree shutter. Grade: warm-grey porcelain, pale honed stone, fir casing, brushed nickel and chrome; blacks hold detail, highlights roll off gently on the window, the mosaic glass blooms softly where it catches the light. Real materials: porcelain with its fired surface and fine grout lines, thinset with a wet sheen, copper with tarnish at its bends, brushed nickel with real grain, clear glass with a faint green edge. No CGI look, no plastic surfaces, no AI smoothness, no handheld shake, no text, no graphics.
```

## Owner rulings (2026-12-02)

- No text of any kind: no fonts, titles, animated text or graphics, and no printed labels on objects. Strictly the rooms and the phases.
- Match cuts between shots are welcome.
- Camera moves are slow, level dolly and slider moves with foreground parallax (replaces the handheld float of the first draft of this plan).

## Negative list

- No people, hands, arms, faces, silhouettes, or reflections of people, in any shot.
- No on-screen text, captions, titles, logos, watermarks, or timecode.
- No haze, fog, steam, smoke, dust, or light beams.
- No slow motion, ramping, or speed change.
- No lamp light, no visible fixtures, no sun patches, no hard shadows.
- No kitchen, no bedroom, no non-bathroom scenes.
- No plastic or doll-gloss surfaces; no commercial over-saturation.
- No stabilized, gimbal-smooth, or locked-off camera (except the final 0.3 seconds of shot 5, where the camera holds).
- No Seedance- or Higgsfield-specific names in the prompt body.

## Reference stills

| Shot | Still | Job id |
|---|---|---|
| 1 | `apps/website_marketing/public/images/site/home/video-refs/s1-stud-wall.webp` | `hero-video-s1-stud-wall` |
| 2 | `apps/website_marketing/public/images/site/home/video-refs/s2-membrane.webp` | `hero-video-s2-membrane` |
| 3 | `apps/website_marketing/public/images/site/home/video-refs/s3-tile-set.webp` | `hero-video-s3-tile-set` |
| 4 | `apps/website_marketing/public/images/site/home/video-refs/s4-niche-detail.webp` | `hero-video-s4-niche-detail` |
| 5 | `apps/website_marketing/public/images/site/home/video-refs/s5-finished-shower.webp` | `hero-video-s5-finished-shower` |
