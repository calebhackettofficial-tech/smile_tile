# City pages QA (12 Lane County towns)

Checked 2026-12-02 against apps/website_marketing/content/cities/*.ts. Link checks used curl with UA Mozilla/5.0, following redirects. Where curl was blocked or inconclusive, WebSearch and WebFetch were used.

## Key corrections

- Florence: the file said Lane County issues permits inside city limits. Lane County's jurisdiction list (column "Inside City Limits") names the City of Florence. Lane County covers only the urban growth boundary area. Fixed. The city's own permit page was not found. The cityofflorenceco.gov result is Florence, Colorado and was not used.
- Westfir: Westfir is about 4 miles west of Oakridge (Wikipedia), not north. Fixed in the intro and FAQ.
- Cottage Grove: the Building Department URL and the 2022 Consumer Confidence Report PDF both return 404. The search results give 541-942-5501 for permit questions and 541-942-3340 for a different desk, so only 541-942-5501 is used. The Thursday-afternoon closure is not confirmed and was removed. The 2022 hardness figure (9 mg/L) has no live source and was removed.
- Creswell: the Wikipedia article does not mention a railroad, a historic survey, or the Civic Improvement Club building. It gives the post office as 1872, not 1873. Those claims were removed and the date changed to 1872.
- Lowell: the city water page and building page both return 404, and so does the 2006 water master plan. The water-source claim and the gallons-per-day figure were removed. Permit office is City Hall, 107 E. Third St., 541-937-2157 (Secretary of State listing). The censusdepth source is unreachable and its pre-1970 figure was removed.
- Coburg: the planning permit page returns 403 to bots. The permit href now points to the Lane County jurisdiction list, which confirms the city issues permits inside city limits. The unverified city phone was removed.
- Licensed and bonded: removed from every meta description. Only the CCB number is stated.
- Unsupported generic claims (housing-stock features, "most" and "usual" claims) were removed or softened in Eugene, Lowell, Cottage Grove, Oakridge, Coburg and Westfir.
- Westfir snow record: removed. The Extreme Weather Watch figure is Oakridge data, not Westfir.

## Per city

### Coburg (coburg-or.ts)
- Links: coburgoregon.gov water page is bot-blocked (403). Wikipedia, NRIS and the NWS normals PDF return 200.
- Fixes: intro rewritten, permit text and href changed (see above), "walls framed for something else" generalisation removed, water sentence softened, metaDescription trimmed to 149 characters.
- Open: the Coburg water claims (two wells, Alluvium, chlorination) come from a search note, not a page I could read. Confirm before publish.

### Cottage Grove (cottage-grove-or.ts)
- Links: building-department page and 2022 CCR PDF return 404 (removed). cottagegroveor.gov home is 200. Water-quality pages return 404 to curl.
- Fixes: permit office is Community Development, 400 E. Main St., 541-942-5501, via ePermitting. Hardness and Row River claims removed. Intro now says third-largest town served (census figures).
- Open: a live hardness figure needs the current CCR, which curl could not reach.

### Creswell (creswell-or.ts)
- Links: thrillshare building page 200, OHA monitoring form 200, Wikipedia 200. The scholarsbank survey link was removed (connection failed).
- Fixes: railroad, historic survey and Civic Improvement Club claims removed. Post office date changed to 1872.

### Dunes City (dunes-city-or.ts)
- Links: dunescity.gov/city-permits 200, OSTI 200, TapWaterData 200, Westlake history 200.
- Fixes: phone removed (not on the permit page). "Not a full-service city" and the 82877 Spruce St. address confirmed. Corrosion claim tied to the OSTI study.

### Eugene (eugene-or.ts)
- Links: EWEB 2024 summary 200, eBuild FAQ 200, NeighborhoodScout 200 (added for the pre-1940 and 1940-1969 shares). Point2Homes is bot-blocked (403).
- Fixes: Whiteaker and Blair Boulevard claim removed (no source for build years). Bathroom-feature generalisation removed.

### Florence (florence-or.ts)
- Links: CoCoRaHS 200, WeatherSpark 202 (accepted), OSTI 200. Point2Homes is bot-blocked (403).
- Fixes: permit authority corrected. County satellite office details verified on the county page: every other Thursday 9:30 to 12, by appointment, Planner on Duty 541-682-3577. Groundwater wording removed from the water FAQ.
- Open: City of Florence permit page not located. Replace the href when found.

### Junction City (junction-city-or.ts)
- Links: QuickFacts is bot-blocked (403). City-Stats, mapsof, NWS normals, ClimateBook, NeighborhoodScout and Wikipedia return 200.
- Fixes: permit office is the Planning & Building Office at 1171 Elm Street (address confirmed by search). Authority from the Lane County list. Intro rewritten. Phone omitted because search returned two numbers (541-998-4763 and 541-998-3125).
- Open: city building-permit page not found.

### Lowell (lowell-or.ts)
- Links: lowelloregon.gov water and building pages return 404 (removed). Eugene Cascades Lowell page is bot-blocked (403). Wikipedia, City-Stats and the city home page return 200.
- Fixes: water source and capacity claim removed, pre-1970 share removed (censusdepth unreachable), two unsupported sentences removed. Permit office added: City Hall, 107 E. Third St., 541-937-2157.

### Oakridge (oakridge-or.ts)
- Links: citypopulation, City-Stats, US Trip Planner and Wikipedia return 200. Extreme Weather Watch is bot-blocked (403). Blog link replaced with Wikipedia (which carries the Mountain Biking Capital motto). RecallCheck removed.
- Fixes: groundwater system figures removed (RecallCheck blocked, figures not verified). Permit href is the Lane County list. Walk-in shower work no longer invents a niche; the completed job (projects.ts) has a window, hex mosaic floor and tiled curb. "Most houses" changed to "the median house".
- Open: city permit page and phone not found.

### Springfield (springfield-or.ts)
- Links: City-Stats, Springfield permit page, City timeline, Dorris Ranch Wikipedia and NWS normals return 200. QuickFacts is bot-blocked (403). Neilsberg (403) removed.
- Fixes: permit office confirmed on the city page: Development Center, 225 Fifth St., 541-726-3753, counter Tue to Fri 8 to 12 and 1 to 4. Humidity claim moved to the ClimateBook source, which it came from.
- Note: the Springfield intro and Eugene intro both cite population from QuickFacts, which is bot-blocked. The figure itself is the census figure in the research notes.

### Veneta (veneta-or.ts)
- Links: venetaoregon.gov building page, history page and CCR page return 200. mapsof, Wikipedia and City-Stats return 200. NeighborhoodScout return 200.
- Fixes: permit office and phone verified on the city page (88184 8th Street, 541-935-2191). 4 a.m. humidity line removed (it was a Eugene figure, not Veneta).

### Westfir (westfir-or.ts)
- Links: Wikipedia, City-Stats, NPS and TripCheck return 200.
- Fixes: direction corrected to about 4 miles west of Oakridge. Office Bridge line now cites the mill purpose from Wikipedia (built 1944 to serve the Westfir Lumber Company mill). Trail-use sentence removed.
- Permit office is Lane County Building Safety (Lane County list, Westfir inside city limits = Lane County). Href 200.

## Open before publish

- Bot-blocked (403) to curl, not confirmed dead: census.gov (Junction City, Springfield), coburgoregon.gov water, eugenecascadescoast.org (Lowell), extremeweatherwatch.com (Oakridge), point2homes.com (Eugene, Florence).
- Florence city permit page not found.
- Oakridge city permit page and phone not found.
- Cottage Grove hardness figure needs a live CCR.
- Coburg water claims need a readable source.

## Uniqueness

First sentences of intros and localContext paragraphs differ across all 12 cities. The shared Eugene climate figures (41 inches, December 7.21) now appear only where Eugene is the reference station. The 4 a.m. humidity line now appears only in Junction City.

## Checks

- Metadata: every metaTitle is 40 to 47 characters (suffix brings it to at most 59). Every metaDescription is 122 to 152 characters.
- Banned words: none in the 12 files.
- npx tsc --noEmit -p . (apps/website_marketing): no errors in content/cities. One error remains in content/pages/city-images.ts (line 83, index-signature access to hero). That file is not in my scope and was modified by another agent during this run. Not touched.
- curl 200 on http://localhost:3300/locations/<slug> for all 12 slugs.
