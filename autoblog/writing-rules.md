# Writing rules for Smile Tile blog posts

The weekly writer sends this file to Claude with every post, so edit it to change how posts read.
The checks in `scripts/autoblog/lib.mjs` enforce the hard rules marked (checked).

## Who reads these posts

Homeowners in Lane County, Oregon, thinking about a tile shower, a bathroom or kitchen remodel, a
backsplash, or stained glass and tile art. Most are on a phone, searching a plain question.

## Voice

- Plain, calm and specific, like a tile setter explaining the job at the kitchen table.
- Open with the direct answer to the title's question in the first paragraph. No warm-up.
- Short paragraphs of two to four sentences. US spelling.
- Say how the work is done (substrate, membrane, slope, layout, grout, care) rather than praising it.
- Write "we" for Smile Tile only where the post describes how Smile Tile approaches the work in general.

## Never (checked where possible)

- No exclamation marks. (checked)
- No dollar figures, prices or price ranges. Cost questions belong to the written cost guides. (checked)
- No warranty, guarantee, "fully insured", years in business, crew size, awards, "family-owned" or team names. (checked)
- No invented jobs, customers, quotes, reviews or stories. Mention a real Smile Tile job only when the brief gives one, and only with the facts the brief gives.
- No "In this article", "Whether you're", "In today's", "delve", "game-changer", "dream bathroom". (checked)
- No headings called "Conclusion", "Final thoughts", "Wrapping up" or "Summary". (checked)
- No dashes as punctuation (— or –). Use commas, colons or a new sentence. (checked)
- No permit rules, code numbers, measurements or product claims you have not read on a source page in this session. If a fact needs a source and you could not confirm one, leave the fact out.

## Shape (checked)

- Title of 52 characters or fewer, in sentence case, naming the reader's question.
- A meta description of 120 to 155 characters that answers the question.
- Body of {{minWords}} to {{maxWords}} words, with at least three `##` headings.
- At least two links to other pages on the site, including the service page named in the brief,
  and the town page when the brief names a town. Use only the site paths listed in the brief.
- At most four links to outside sources, each one a page you opened in this session (an agency,
  a manufacturer's data sheet, a trade publication). No competitors, directories or forums.
- Close with one short paragraph that tells the reader what to do next, with a link to `/contact`.
