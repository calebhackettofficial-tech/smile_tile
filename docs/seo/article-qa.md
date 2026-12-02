# Article QA: content/articles (10 guides), 2026-12-02

Method: every external link curl-checked (HEAD then GET, UA Mozilla/5.0). Bot-blocked links (403)
re-checked with WebFetch or a web search; a claim is kept only when the source text supports it.
Voice scan: no banned words, no exclamation marks, no "In this article", "Whether you're",
"Conclusion" or "Final thoughts" headings. `npx tsc --noEmit -p .` and `npx eslint content/articles`
both exit 0. `curl` to localhost:3300/blog/<slug> returns 200 for all 10.

## Titles (post title, used for H1 and metadata; rendered <title> adds " | Smile Tile")

Raw title must be 52 characters or less so the rendered title stays under 65. Shortened seven.

| Slug | Final title | Chars | Change |
|---|---|---|---|
| bathroom-remodel-cost-lane-county | Bathroom Remodel Cost in Lane County, Oregon | 44 | none |
| bathroom-remodel-permit-oregon | Bathroom Remodel Permits in Oregon: When Needed | 47 | was "Do You Need a Permit to Remodel a Bathroom in Oregon?" |
| curbless-shower-guide | Curbless Shower Guide: Drains, Slope and Floors | 47 | was 59 |
| epoxy-vs-cement-grout | Epoxy vs Cement Grout for Showers: Which to Choose | 50 | none |
| glass-mosaic-tile-showers | Glass Mosaic Tile Showers: Design, Install and Care | 51 | none |
| how-long-does-a-bathroom-remodel-take | How Long a Bathroom Remodel Takes, Phase by Phase | 49 | was 62 |
| shower-bench-ideas | Shower Bench Ideas: Built-In, Floating and Corner | 49 | was 58 |
| shower-niche-guide | Shower Niche Guide: Sizes and Placement | 39 | was 54 |
| shower-waterproofing-explained | Shower Waterproofing: Membranes and Flood Tests | 47 | was 63 |
| tub-to-shower-conversion-cost | Tub to Shower Conversion Cost: Ranges and Drivers | 49 | was 58 |

Metadata note: `content/pages/blog.ts` has no separate metaTitle field, so H1 and <title> share one
value. The shortened titles still read well as H1s, so no metaTitle was added.

## Per article

Body word counts are approximate (prose strings in the body block, headings included).

| Slug | Body words | External links checked | Fixes |
|---|---|---|---|
| bathroom-remodel-cost-lane-county | 1242 | 6 (Cost vs Value Pacific, This Old House, Point2Homes, City-Stats, NWS Eugene normals, Eugene eBuild) | Removed unverifiable Homewyse, Journal of Light Construction, Springfield/Cottage Grove median years, Creswell phone. Added the verified Oakridge 1959 median. Replaced the Creswell permit claim with the county list. |
| bathroom-remodel-permit-oregon | 1154 | 16 | Rewrote the Lane County office list to match the county jurisdiction list (verified). Corrected Eugene address (dropped unverified suite and phone). Corrected the ORS 701.010 subsections and the BCD exempt-work list against the BCD page. Removed the Gresham link and its unsourced claim. Added a "Questions to ask" section (no new facts). |
| curbless-shower-guide | 1401 | 9 | Removed Schluter recess claim (403, unverified), DG Floors price, Angi slope and 4-inch tile claims, Springfield 1976, Coburg 1875, joist-cut depth claim, Angi roll-in link. Kept Fine Homebuilding figures (verified: 1/2 in underlayment, 7/8 in tray, $1,000 savings, L/360, 1/4 in per ft). Stated the OPSC 1,024 sq in / 30 in circle rule as the 2017 amendments, with a note to confirm the edition in force. Fixed a broken paragraph object found during rewrite. |
| epoxy-vs-cement-grout | 1119 | 7 | Removed Sika, JLC, EWEB hardness figure (16 CaCO3, unverified), NWS 91% humidity (unverified), Litokol "one hour" glow claim (contradicted by sources). Mapei epoxy claims rephrased to the wording the Mapei article supports ("essentially impervious", "most robust grout category"). Glow additive facts corrected (Litokol Night Vision for Starlike EVO; Laticrete Dazzle is an additive). Standards cited as ANSI A118.6, A118.7, A118.3, A108.6. Spelling set to US. |
| glass-mosaic-tile-showers | 1159 | 4 | Removed EWEB 16 figure, JLC Kerdi claim, "about an hour" glow claim, Creswell permit claim. Laticrete and Litokol described as additives. JLC mortar-bed slope link kept (1/4 in per ft verified). |
| how-long-does-a-bathroom-remodel-take | 1152 | 3 | Summary now uses Modernize (verified: six to 12 weeks design to walkthrough, three to six weeks active construction). Durations labelled as planning ranges, not quotes. Removed Cottage Grove Thursday hours and Creswell "set inspection days" (unverified). Removed Springfield address detail not in the source (kept 225 Fifth Street, verified). |
| shower-bench-ideas | 1130 | 4 | Fixed the NWS link label (Eugene, not Portland). Renamed Ceramic Tile Education Foundation to Ceramic Tile Foundation. Verified against Access Board chapter 6: seat 17 to 19 in, depth 15 to 16 in, within 3 in of entry, 250 lb load, grab bars 33 to 36 in. ANSI A108.01 quote verified on the CTF page. |
| shower-niche-guide | 1157 | 6 | Summary changed from "works best at 12 by 12 or larger" to "a common niche is 12 by 12" (FHB says "I often build"). Removed JLC attributions (403, unverified) and Schluter product list (unverified). The FHB "niche above a vanity" example was verified and kept. Added a framing check paragraph (no new facts). |
| shower-waterproofing-explained | 1286 | 3 | Removed ASTM D5957 test-duration numbers (not verified). Cure time now "check the data sheet" instead of an unsourced 24 hours. ANSI A118.10 kept (standard rating for bonded membranes). |
| tub-to-shower-conversion-cost | 1262 | 6 | Summary replaced "$1,500 to $8,000" (unsourced) with Fixr: average $4,000, most between $1,200 and $10,000 (verified). Removed Angi, HomeAdvisor, Best Company and Block Renovation figures (403 or not in source). Tiers mapped to This Old House walk-in ranges (verified). OPSC claim softened as above. CCB claims match the CCB page (license number on bids and cards; written contract over $2,000). |

## Link status (final)

All links below were checked. "200" is a direct curl result. "Verified text" means the page content
was read with WebFetch or confirmed in a search snippet from that page.

| Link | Status | Notes |
|---|---|---|
| oregon.gov/bcd/lbdd/Pages/oregon-permits.aspx | 200 | Verified text (expiry, exempt work, moved drains) |
| oregonlegislature.gov ORS 701 | 200 | Verified (701.010 subsections 4 to 7) |
| oregon.gov/ccb/Pages/contractor-tools.aspx | 200 | Verified ($2,000 written contract, license number on cards and bids) |
| lanecountyor.gov jurisdictional boundaries | 200 | Verified (list of which office per city) |
| lanecountyor.gov florence_office | 200 | Verified (every other Thursday, 250 Hwy 101) |
| springfield-or.gov building permits | 200 | Verified (225 5th St, 541-726-3753) |
| venetaoregon.gov/176/Building | 200 | Verified (88184 8th St, 541-935-2191, Cottage Grove contract) |
| dunescity.gov/city-permits | 200 | Verified (not full-service city, ePermitting, City Hall address) |
| creswellcityor.sites.thrillshare.com | 200 | Page exists; content not readable, claim kept to "publishes its own building page" |
| pdd.eugene-or.gov EBuild FAQ | 405 HEAD, 200 GET | Verified (trade permits, no plan review, 99 West 10th) |
| cottagegroveor.gov building department | 404 | Dead; link removed, no Cottage Grove link remains |
| coburgoregon.gov permits | 403 | Blocked; link removed from permit list, Coburg named only under the county list |
| weather.gov Eugene 2020Normals PDF | 200 | Unreadable as PDF; annual 40.83 and December 7.21 confirmed by NWS search snippet |
| weather.gov ClimateBookEugene pg61.pdf | 200 | 40.83 in and 7.21 in confirmed by NWS search snippet |
| point2homes Eugene demographics | 403 | Blocked; Eugene median 1980 confirmed by search snippet from that page |
| city-stats.com Oakridge housing | 200 | Verified (median 1959) |
| thisoldhouse walk-in shower cost | 200 | Verified (ranges, updated 10/07/2026, tile and backer board prices) |
| jlconline cost-vs-value 2025 pacific | 403 | Verified via WebFetch (midrange bath: $27,710 job, $25,217 resale, 91%) |
| jlconline mortar-bed-shower-floors | 403 | Verified via WebFetch (1/4 in per ft subfloor slope) |
| jlconline other niche, leak, Kerdi pages | 403 | Not cited after removal of unverified attributions |
| finehomebuilding curbless build-up | 200 | Verified (1/2 in underlayment, 7/8 in tray, $1,000, L/360, 1/4 in per ft) |
| finehomebuilding shower niche | 200 | Verified (12 x 12, 14 in tall, 1/8 in over 3 in, 3/4 to 1 in larger) |
| ceramictilefoundation.org slope | 200 | Verified (ANSI A108.01 quote, pre-slope, 1/4 in per 12 in) |
| access-board.gov/ada | 200 | ADA home page; 60-inch turning circle not read on this page (standard 304) |
| access-board.gov chapter-6-bathing-rooms | 000 then WebFetch OK | Verified (seat, depth, 250 lb, grab bars) |
| fixr.com bathtub-to-shower | 200 | Verified ($4,000 average, $1,200 to $10,000) |
| modernize.com bathroom-remodel timeline | 200 | Verified (six to 12 weeks, three to six active) |
| laticrete.com spectralock-dazzle | 200 | Verified (additive, glow for epoxy or pre-mixed grout) |
| archiexpo.com Litokol Night Vision | 403 | Search snippet confirms additive for Starlike EVO; "one hour" claim removed |
| schluter.com niche instructions | 200 curl, 403 WebFetch | Not verified in text; claim generalized, link kept as manufacturer instructions |
| eweb.org | 200 | Used as the utility report source (no hardness figures cited) |
| mapei.com specifying grouts | 403 | Search snippet from the page supports the epoxy wording used |
| angi.com (2 links), homeadvisor.com | 403 | Claims removed; no Angi or HomeAdvisor figures remain |
| sika.com grout guide PDF | 200 | Unreadable; claims removed |
| greshamoregon.gov permit FAQ | 200 | Claim removed; link removed |
| access-board.gov/ada (ADA Standards) | 200 | See above |

## Open items

- The 60-inch turning circle (curbless guide) is cited to the ADA page. The number is standard 304;
  the page text read was truncated before section 304. Confirm before launch.
- Creswell and Cottage Grove permit offices: the Lane County list and the city pages disagree. The
  permit article says so and tells the reader to call first. The owner should confirm with the cities.
- Two 403 sources (JLC, Mapei) were checked by WebFetch and search snippets rather than full curl.
