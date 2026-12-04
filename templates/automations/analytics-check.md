# Recipe: Check results (TikTok Studio, Instagram insights, YouTube Studio)

- **id:** `analytics-check` · **helper:** worker (Sonnet), browser, read only · runner (Haiku) for the file updates.
- Reads only the brand's own analytics pages, signed in by the owner. Never changes a post.

## 1. Read (worker job, one platform after another)
> For each platform in `brand.json` → `platforms` that has posts in `posts/posted.json` from the last 30 days:
> open its analytics (TikTok Studio → Analytics / Posts; Business Suite → Insights → Content; YouTube Studio →
> Content → Shorts). For each of our posts (match by date and caption start), collect: `link`, `views`, `likes`,
> `comments`, `shares`, `saves` (if shown), `avg_watch_s`, `full_watch_pct` (TikTok "watched full video", YouTube
> "% viewed"), `followers_gained`. Numbers as shown, `null` if missing.
> Save into `analytics/<today>.json` as `{"read_at", "source_pages", "posts": [{"video_id", "variant", "platform",
> "posted_at", "link", "video_type", "hook_family", "angle_id", "angle_type", "direction", ...numbers}]}`.
> **Label every row in the template's words** (`knowledge/hook-angle-direction.md`): for our own videos, copy them
> from `videos/<id>/video.json` (`hook_family` = that variant's `family` in `hook_variants`; `angle_id` and
> `angle_type` from `had`; `video_type` from video.json; `direction` = the §4 format id it was made in, else `null`). For posts without a `video_id`, label `hook_family` (§2),
> `angle_type` (§3) and `direction` (§4 format) from the cover, first words and caption where you can tell; `null`
> where you can't. Never guess a number. **If today's file exists, add to it**: replace only rows with the
> same `link` (or the same video_id + variant + platform), keep every other row (e.g. the Module 8 baseline).
> Also `hook_rate_pct` where the platform shows how many kept watching past the first seconds (YouTube "stayed to
> watch"; Instagram 100 − skip rate; TikTok only if a 3-second figure is shown), else `null`.

## 2. Update (runner)
Fill missing `link`s in `posts/posted.json`; set each video's `results` (latest numbers per platform and variant)
and `status` "measured" for posts older than 3 days. Refresh the dashboard.

## 3. Tell the owner (you)
Three lines, in the template's words: the best post (its hook family, angle type and direction), the weakest, and
one thing to try. When hooks A/B/C of one video are old enough, say which **hook family won the first 2 seconds**
(hook rate) and which **direction kept people to the end** (watched full). Only compare posts of the same age (numbers
settle after 2–3 days). Never estimate a missing number: "not shown".

## 4. Learnings (director, only in Module 8 and the weekly plan)
The director reads the results **by hook family, angle type and direction** and writes `analytics/learnings.md`
(what works, what doesn't, try next week, each line with its numbers). The same call updates
`research/angle-bank.json` → each angle's `status` (`testing` while its posts are under 3 days old or too few;
`winner` when it beats the brand's usual numbers on same-age posts; `retired` when it lost twice) and `result_note`,
and names **the angle to multiply next** (template §6). This daily check never changes the angle bank.
