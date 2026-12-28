# Daily blog posts

The Smile Tile site gets a new blog post every day (or on the days set in `config.json`), written ahead
of time in weekly batches that a person approves. It keeps running after the site is handed off, as long
as someone keeps approving batches. If nobody approves, posting simply stops; nothing unapproved ever
goes out.

## How it works

1. **Weekly batch** (`.github/workflows/autoblog-write.yml`, Wednesdays). Claude takes the next topics
   from `plan.json`, researches each one on the web, and writes a post that follows `writing-rules.md`.
   A script checks every post (length, links, banned claims, duplicates). The batch arrives as one pull
   request labelled `autoblog`. No new batch is written while one is still open, or while two weeks of
   approved posts are already waiting.
2. **Your review.** Open the pull request, read the posts under **Files changed**, edit any file in place
   (pencil icon) or delete one, then **merge**. Merging is the approval. The checks run again on your edits.
3. **Daily release** (`.github/workflows/autoblog-publish.yml`, 7 AM Pacific). The oldest approved post that
   is not yet on the site is published to Sanity as an ordinary blog post. The site shows it within about
   a minute; no Vercel rebuild is needed.

After a post is live, change it in the Studio, or take it down at `/post` like any other post. A post taken
down is never sent again.

## Files

| File | What it is |
| --- | --- |
| `config.json` | Posts per week, publishing days, model, length limits, byline. |
| `plan.json` | Topic plan, used top to bottom. Add, edit or reorder rows freely. Claude adds rows when it runs low. |
| `writing-rules.md` | Voice and rules sent with every post. Edit it to change how posts read. |
| `posts/*.md` | Posts waiting to go out, and the record of those already sent. |

A post file starts with fields between `---` lines. `photo` is either a real job photo already in Sanity
(`sanity:image-...`) or a site image path; swap it for any file under
`apps/website_marketing/public/images/site/`. Add `publishOn: "2027-02-14"` to hold a post until a date.

## Switching it on (launch day)

1. Site is live on its real domain and indexable.
2. Repository secrets (Settings > Secrets and variables > Actions):
   - `ANTHROPIC_API_KEY`: a Claude API key from platform.claude.com, from an account with billing.
   - `SANITY_API_WRITE_TOKEN`: a Sanity token with Editor rights (sanity.io/manage, project `jnj7nnn4`, API > Tokens).
3. Settings > Actions > General: allow GitHub Actions to create pull requests.
4. Deploy the site once with this branch's code, so posts show the guide author's name, and deploy the
   Studio (`npm run deploy` in `apps/studio`) so the new byline field shows there.
5. Run **Blog posts, weekly batch** by hand from the Actions tab, review and merge the pull request.
6. Run **Blog posts, daily release** by hand with dry run ticked, and check the post it names.
7. Add the repository variable `AUTOBLOG_ENABLED` = `true`. From then on both run on their own.

To pause, set `AUTOBLOG_ENABLED` to anything else. To slow down, change `postsPerWeek` and `publishDays`.

## Costs

About $0.40 per post on Claude Opus 5.6 with web research, so roughly $12 a month at one post a day
(each pull request states what its batch cost). GitHub Actions is free for this public repository.
Sanity and Vercel usage stay well inside their free plans.

## Handoff

Everything lives in this repository, Sanity and GitHub Actions. The person who approves batches needs write
access to the repository. The API key's account pays for writing.
