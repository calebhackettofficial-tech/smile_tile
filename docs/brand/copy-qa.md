# Copy QA: services, contact, projects, about

Scope: `apps/website_marketing/content/services/*.ts` (5 files), `content/pages/contact.ts`,
`content/pages/projects.ts`, `content/pages/about.ts`. Copy strings only; structure and image fields
unchanged.

## Sources used

- `brand/company_info.txt`: services list, general contracting, bathroom and kitchen remodeling, NAP, CCB #250535, Lane County cities.
- `https://smiletile541.com/` (fetched 2026-12-02): "Licensed & Bonded CCB#250535", the tagline "Shower Tile Specialist / Tile / Glass Artist / General Contractor", the Lane County towns, the "free estimate" call to action.
- `docs/assets/projects.md`: photo captions and caveats.

## Claim checks

| Claim | Result |
|---|---|
| Years in business, founding year, headcount, team names | None present. Confirmed none in the owned files. |
| Warranties, insurance, awards, prices, "family-owned" | None present. |
| "Licensed and bonded" (about, Credentials) | Kept. Sourced from the old-site homepage. |
| CCB licence wording | Kept. Matches `lib/site.ts`. |
| "One crew" (about metadata, mission, How we work) | Removed. Crew count is not sourced. |
| "Kitchen remodels are a smaller part of the work" (kitchen intro) | Removed. Not sourced. |
| "Never a surprise" (kitchen FAQ) | Removed. Promise language. |
| "Text" as a contact channel (contact intro) | Removed. Not sourced; phone and form only. |
| "Send a few photos" (projects and about prefooter) | Replaced. No photo-upload path is confirmed. |
| "Real jobs, photographed on site" (projects intro) | Replaced. Owner has not confirmed the old-site picks as Smile Tile jobs (see open items). |
| Eugene in metaTitles (bathroom, kitchen) | Changed to "Lane County, Oregon". Lane County is the stated service area; Creswell is the base. |

## Changes by file

### services/backsplash-installation.ts
- FAQ "How long does a backsplash take?": answer reordered so it opens with the direct answer ("A simple run on a sound wall moves quickly.").
- Process "Design and tile selection": "Samples are held against the counter and checked under the kitchen’s light." Replaces the sample sentence that repeated across pages.
- FAQ "Can a backsplash include glass art?": "The drawing is shown on the wall and approved before any glass is cut." Replaces "Designs are shared for approval before glass is cut", which duplicated the mosaic page.
- Feature "Water-damage repair": "Rotted wood is replaced, and the wall is dried before tile goes on." Replaces "Damaged wood is replaced…", which matched the custom showers page.

### services/bathroom-remodeling.ts
- metaTitle: "Bathroom Remodeling in Lane County, Oregon" (was Eugene, OR).
- Process "Set and grout": "Tile goes up to the marked layout, then the joints are grouted…" (duplicate phrasing removed).
- Process "Walkthrough": "…show the fixtures, and close out any open item." (near-duplicate of the other four pages removed).
- FAQ "Do I need a permit…": "We check the permit list against the scope before work starts." (wording varied across pages).
- FAQ "What if the subfloor or studs are damaged?": answer now opens with the answer ("Damaged framing is repaired or replaced before the walls close.").
- FAQ "Can one contract cover the whole remodel?": "Yes. Smile Tile also does general contracting, so a bathroom remodel can run under one contract." Then "Call with the scope, and we will say what we carry ourselves." (exact sentence repeated on the kitchen page removed).
- Feature "Fixtures and glass" (materials): "…are picked with the people who use the room in mind." (shared phrase with custom showers removed).

### services/custom-tile-showers.ts
- Feature "Water-damage repair": "Soft or rotted wood behind the shower is cut out to sound material and replaced before the wall closes." (replaces repair wording that matched the other pages).
- Process "Design and tile selection": "Tile is not ordered until its samples have been checked on the wall."
- Process "Waterproof and flood test": "A membrane goes on the walls and pan, with seams and corners sealed. The pan holds water for a set period with the drain plugged, and any leak shows before tile is set.".
- Process "Set and grout": "Tile goes up to the marked layout. Once the thinset cures, grout goes in, and the joints are sealed where required."
- Process "Demo and repair": "Damaged wood is cut back, and the wall is dried before the next step."
- Materials "Porcelain and ceramic tile": "Porcelain is dense and suits shower floors."
- Materials "Membrane and cement board": "Cement board forms the shower walls and pan, with a membrane chosen for the substrate." (was a near-copy of the bathroom page).
- FAQ "What decides how long a shower job takes?": "…The first visit gives a schedule." (the duplicated "once we have seen what is behind" clause removed).
- FAQ "Can a curbless shower go into an older house?": "…the threshold height is set with the next room."
- FAQ "Will shower glass hold up to daily use?": now opens with "Yes, when the hardware is chosen with the glass."
- FAQ "Do I need a permit for a custom tile shower?": "Moving pipe inside a wall needs a plumbing permit" (wording matched the bathroom page).

### services/kitchen-remodeling.ts
- metaTitle: "Kitchen Remodeling in Lane County, Oregon" (was Eugene, OR).
- Intro: rewritten. Removed "kitchen remodels are a smaller part of the work" (not sourced). Now: "Smile Tile does kitchen remodeling as general contracting as well as tile."
- Feature "Backsplashes": removed the outlet sentence (duplicated the backsplash page).
- Feature "Backsplash art": "One panel of glass or mosaic can sit above the range as the room’s focal point."
- Process "Layout and selections": "Floor and wall samples are laid out on site before anything is ordered."
- Process "Set and grout": "Floor and wall tile are set to the marked layout…" (duplicate phrasing removed).
- Process "Walkthrough": "…go over the care each surface needs before the job is closed out."
- Materials "Underlayment, thinset and grout": "Thinset holds the tile on that base…" (repeated "polymer-modified thinset" wording removed).
- FAQ "Can Smile Tile handle a full kitchen remodel?": "Yes." now opens the answer. Closing sentence: "Send the scope and we will say which parts Smile Tile does itself."
- FAQ "Do I need a permit to change a kitchen?": "We check the scope against the permit list and tell you before work starts."
- FAQ "How is the rest of the house kept clear…?": "Those dates are fixed with the owner first." (removed "so the kitchen is never a surprise").

### services/mosaic-and-glass-tile-art.ts
- FAQ question changed: "Who handles the wiring for a lit panel?" → "Is power planned for a lit panel?". The old question was not answered in the copy.
- FAQ answer: opens "Yes. Power is planned during framing…". Electrical scope is not stated as Smile Tile's own work (see open items).

### pages/contact.ts
- Intro: "Send the form, or call ${phone}." ("or text" removed).

### pages/about.ts
- Metadata description: "One crew," removed.
- Mission: "We work across Lane County." (was "…from one crew").
- How we work item 1: title "One crew" → "Demolition to finish". Description: "Demolition, framing, tile and grout are planned as one job, starting from the first visit."
- Prefooter heading: "Planning a shower or bath? Tell us about the room." (was "Send a few photos and we’ll take it from there").

### pages/projects.ts
- Intro: "Photos of Smile Tile work, with the materials in each." (was "Real jobs, photographed on site").
- Prefooter heading: same change as about.
- work-13 caption: "Two corner shelves in a glass corner shower, with marble-look wall tile." (was "Two tile corner shelves", which overclaimed the shelf material; `projects.md` does not say the shelves are tile).
- work-13 alt text: "…two corner shelves" (matches caption).
- Caveats checked, no change needed: work-04 caption does not say lit glass; work-13 does not say custom; work-01 and work-12 remain excluded; work-02 used, work-03 held back as a near-duplicate.

## Voice and style checks

- No exclamation marks in owned files.
- Banned words (elevate, transform, dream, stunning, seamless, oasis) not present.
- Hedging and meta copy reviewed; the remaining "We" and "Smile Tile" references are plain.
- Service FAQs: 4 per page (within 4-6). Each FAQ's first sentence now answers its question.
- Process steps 5-6 per page; features 6-7; materials 4 per page.
- `relatedArticles`: all slugs exist in `lib/routes.ts` ARTICLE_SLUGS (checked each one).
- Duplicates across the five service pages: no duplicated full sentences remain (process step titles repeat by design). Shared 8-word runs reduced from 11 to 1, and the last one is resolved by the custom showers change above.

## Links

- `https://search.ccb.state.or.us/search/` (about, Credentials): `curl -sIL` with Mozilla/5.0 returns 200. No other external links in the owned files.

## Verification

- `npx tsc --noEmit -p .` in `apps/website_marketing`: exit 0.
- Dev server (http://localhost:3300), HTTP 200: `/services/backsplash-installation`, `/services/bathroom-remodeling`, `/services/custom-tile-showers`, `/services/kitchen-remodeling`, `/services/mosaic-and-glass-tile-art`, `/contact`, `/projects`, `/about`.

## Open items for the owner

1. Process and method steps (flood test, samples held to the wall, walkthroughs, "one job" from first visit) describe standard tile practice. They are not in `company_info.txt`. Confirm they match how Smile Tile works before launch.
2. Old-site photos (`work-*`): `docs/assets/projects.md` says the owner must confirm each is a Smile Tile job before any "real work" caption. The captions are now generic, but the page intro still needs the owner's yes.
3. Kitchen: `company_info.txt` lists kitchen remodeling, but the only kitchen work shown on the old site is backsplashes. Kitchen tile floors are described in the kitchen page. Confirm the scope.
4. Lit glass panels and LED runs: who does the electrical work (Smile Tile or a licensed electrician) is not in the sources. The copy now says a permit applies; it does not say who wires it.
5. Glass and grout product claims ("tempered safety glass", "glow-in-the-dark grout" behaviour) are generic product facts. Confirm the materials the crew actually uses.
6. Work-12 (travertine glass shower) and work-01 (niche glass bench) stay excluded until the owner confirms the glass panel is Smile Tile's own and the shower is complete.

## Project brief form (/contact), added 2026-12-02

Copy: apps/website_marketing/content/pages/project-brief.ts. Confirm with the client:
1. "What happens next": call to talk it through, then a visit to see the room and measure, then a written scope.
   Is that their real process?
2. Investment ranges (under $15k, $15–30k, $30–60k, over $60k): do these bands suit their work?
3. "Email first" as a contact option: do they want to offer it?

## Triple check, 2026-12-02 (fixed and open)

Fixed: /mosaic/process now states visibly that its images illustrate each step; the lit-panel FAQ says a
licensed electrician makes any connection to household wiring; "small crew, one job at a time" and
"Licensed and bonded" removed (not in client facts); a generated cover no longer says "in a Lane County home";
privacy page lists the new project-brief fields; contact and case-study descriptions shortened.
Open for the client: confirm the case-study step narratives (docs/projects/case-study-questions.md), whether
Smile Tile is bonded (wording can return once confirmed), and crew size if they want it stated.
