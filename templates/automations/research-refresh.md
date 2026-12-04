# Recipe: Research references (Kalodata, TikTok, Instagram, YouTube)

- **id:** `research-refresh` · **helper:** worker (Sonnet), one browser job at a time · **changes:** only
  `research/` in Content HQ (including `research/thumbs/`). Never likes, follows, comments, saves, downloads or exports.
- Runs: in Module 2 (with the owner watching), and weekly in the routine.
- **Limits per run:** Kalodata at most **12 page views**, at least 5 seconds apart, no exports, no bulk downloads;
  TikTok, Instagram, YouTube at most **10 videos each**. Stop at any limit, "upgrade" wall, sign-in or puzzle check.
- **What references are for:** evidence for the Hook · Angle · Direction template
  (`knowledge/hook-angle-direction.md`): which hook families, angle types and formats already win in this niche, and
  how they're filmed. Every reference is labelled in the template's words, so the library and the angle bank speak
  the same language. References never replace the template.

## 1. Get ready (you, the chat)
Read `brand/brand.json` (`what_we_sell`, `audience`, `market`, `platforms`) and `brand/products.json` (names). Pick
3–5 search words: the product category in English and Malay (and Chinese if the brand uses it), plus one pain word.

## 2. Kalodata (worker job 1)
> Open https://www.kalodata.com in Claude's browser. If it asks to sign in → `SIGNED_OUT kalodata`. Pick the market
> `<market>` if there's a country switch. Using the search words `<words>`:
> 1. **Products:** the top products for the category (sorted by sales, last 7 or 30 days). Collect up to 10:
>    `name` (60 characters), `price`, `sales` and `revenue` as shown, `shop`.
> 2. **Videos:** the top videos for those products or the category. Collect up to 15: `link` (if shown), `account`,
>    `views`, `sales` or `revenue` attributed as shown, `posted`, `seconds`, and what the video *is* from its title,
>    cover and any text shown (one line).
> 3. **Creators** (only if pages are left): up to 5 creators in the niche with followers and sales as shown.
> At most 12 page views in all, 5+ seconds apart. Never press Export, Download, Add to favourites or anything paid.
> Save to `research/kalodata/<today>.json` as `{"read_at", "source_pages", "market", "words", "products": [...],
> "videos": [...], "creators": [...], "note"}`.

## 3. TikTok, Instagram, YouTube Shorts (worker job 2, one platform after another)
> First read `knowledge/hook-angle-direction.md` §2–5 (hook families, angle types, formats, the 7 beats). Use only
> its names, written as the slugs in `research/angle-bank.json` → `notes` (e.g. `proof-first`, `myth-buster`,
> `talk-to-camera`).
> For each platform in `<platforms>` (signed in by the owner): search `<words>` (TikTok search, Instagram Reels search,
> YouTube search filtered to Shorts). Pick up to 10 videos per platform that are **product videos a small brand could
> remake**: real people, a phone, a kitchen or a desk, clear product, many views for the account's size. Open each
> one, watch the first seconds (one screenshot at `scale: 0.4` of the first frame is allowed), read the caption and
> numbers. For each, write a reference entry (shape in `research/references.json` → `notes`): `platform`, `link`,
> `account`, `found_via`, `views`/`likes`/`comments`/`shares` as shown, `seconds`, `video_type`, and in the
> template's words:
> - `hook`: `family` (one of the 15; the closest one if it mixes two), `first_words`, `first_frame`, `on_screen_text`
> - `problem` (the buyer's pain it opens on, in plain words; null if there isn't one), `angle` (the reason or belief
>   it uses), `angle_type` (one of the template's types)
> - `proof`: the shot that proves the claim (a test, a before/after, a close-up), or null if it only tells
> - `direction`: `format` (talk-to-camera, skit, interview, hands-demo, green-screen, animated-mix for motion-graphics
>   videos with no presenter, paper-cut), `camera`, `setting`,
>   `pacing`, `cuts_per_10s`, `captions`, `music`
> - `structure`: the beats in order, named with the 7 beats where they fit (hook, problem, why, how, stakes, fix,
>   proof)
> - `why_it_works`, `recreate_score` 1–5, `recreate_notes` (what this brand needs to remake the structure, including
>   a proof it could film) and `status` "new".
> Add Kalodata videos too, marked `found_via` "kalodata", labelled as far as the title, cover and text shown allow
> (unknown = null; never guess numbers).
> Never download, never save the video, never copy the caption into anything we post. Ids continue from the highest `R`.
> Save into `research/references.json` (append, keep the rest).

## 4. Thumbnails (runner job, after the worker; no browser)
> For each reference in `research/references.json` without a `thumb`, save its **cover image only** (never the video)
> to `research/thumbs/<id>.jpg`, 360 px wide:
> - TikTok: `curl -sG "https://www.tiktok.com/oembed" --data-urlencode "url=<link>"` → `thumbnail_url`.
> - YouTube: `curl -sG "https://www.youtube.com/oembed" --data-urlencode "url=<link>" -d format=json` → `thumbnail_url`.
> - Instagram and others: the page's `og:image` if a plain `curl -sL "<link>"` shows one; else skip it.
> Download with `curl -sL "<image url>" -o thumb.tmp`, then `ffmpeg -y -v error -i thumb.tmp -vf "scale=360:-2"
> "research/thumbs/<id>.jpg"`; delete `thumb.tmp`. Set `thumb` to `research/thumbs/<id>.jpg`. Skip any that fail (the
> library shows the hook words instead). At most one request a second. Reply with how many were saved.
The thumbnails stay on the laptop for study, like a scrapbook: never posted, never used in a video.

## 5. Finish (you)
- Don't duplicate: skip a link already in the library.
- Tell the owner in 3 lines: how many references, what wins most (the top 2–3 kinds of hook, ideas and formats, with
  counts), the 3 strongest (hook family · angle type · why), and anything that stopped a site.
- **Suggest angles (suggestions only; the director decides):** if `research/angle-bank.json` already has angles and
  a new reference shows a problem or angle the bank doesn't have yet, add at most 2 entries there with `status`
  "new": `product`, `problem`, `angle`, `angle_type`, `directions`, `reference_ids`, `hooks` only if the reference
  makes the family obvious, `proofs` only from `brand.json` → `claims_allowed` and `products.json` (no proof → don't
  suggest it), `videos` [], and `result_note` "Suggested by research on <today>; not decided yet". Ids continue from
  the highest `A`. The weekly plan's director keeps, sharpens or retires them. Skip this when the bank is empty
  (Module 2: the director writes the first angles right after).
- Add a line to `runs.json`; update `automations.json` if it's there; refresh the dashboard. Point the owner to the
  library: "Open your dashboard → References" (`dashboard/references.html`: thumbnails, filters, hook bank, angle bank).
