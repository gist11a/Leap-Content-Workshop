# Recipe: Check results (TikTok Studio, Instagram insights, YouTube Studio)

- **id:** `analytics-check` · **helper:** worker (Sonnet), browser, read only · runner (Haiku) for the file updates.
- Reads only the brand's own analytics pages, signed in by the owner. Never changes a post.

## 1. Read (worker job, one platform after another)
> For each platform in `brand.json` → `platforms` that has posts in `posts/posted.json` from the last 30 days:
> open its analytics (TikTok Studio → Analytics / Posts; Business Suite → Insights → Content; YouTube Studio →
> Content → Shorts). For each of our posts (match by date and caption start), collect: `link`, `views`, `likes`,
> `comments`, `shares`, `saves` (if shown), `avg_watch_s`, `full_watch_pct` (TikTok "watched full video", YouTube
> "% viewed" or "stayed to watch"), `followers_gained`. Numbers as shown, `null` if missing.
> Save into `analytics/<today>.json` as `{"read_at", "source_pages", "posts": [{"video_id", "variant", "platform",
> "posted_at", "link", "video_type", ...numbers}]}`. **If today's file exists, add to it**: replace only rows with the
> same `link` (or the same video_id + variant + platform), keep every other row (e.g. the Module 8 baseline).
> Also `hook_rate_pct` where the platform shows how many kept watching past the first seconds (YouTube "stayed to
> watch"; Instagram 100 − skip rate; TikTok only if a 3-second figure is shown), else `null`.

## 2. Update (runner)
Fill missing `link`s in `posts/posted.json`; set each video's `results` (latest numbers per platform) and `status`
"measured" for posts older than 3 days. Refresh the dashboard.

## 3. Tell the owner (you)
Three lines: the best post (and why it probably worked: type, hook, angle), the weakest, and one thing to try. Only
compare posts of the same age (numbers settle after 2–3 days).
