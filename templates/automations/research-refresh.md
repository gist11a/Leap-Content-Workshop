# Recipe: Research references (Kalodata, TikTok, Instagram, YouTube)

- **id:** `research-refresh` · **helper:** worker (Sonnet), one browser job at a time · **changes:** only
  `research/` in Content HQ. Never likes, follows, comments, saves, downloads or exports.
- Runs: in Module 2 (with the owner watching), and weekly in the routine.
- **Limits per run:** Kalodata at most **12 page views**, at least 5 seconds apart, no exports, no bulk downloads;
  TikTok, Instagram, YouTube at most **10 videos each**. Stop at any limit, "upgrade" wall, sign-in or puzzle check.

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
> For each platform in `<platforms>` (signed in by the owner): search `<words>` (TikTok search, Instagram Reels search,
> YouTube search filtered to Shorts). Pick up to 10 videos per platform that are **product videos a small brand could
> remake**: real people, a phone, a kitchen or a desk, clear product, many views for the account's size. Open each
> one, watch the first seconds (one screenshot at `scale: 0.4` of the first frame is allowed), read the caption and
> numbers. For each, write a reference entry (shape in `research/references.json` → `notes`): `platform`, `link`,
> `account`, `found_via`, `views`/`likes`/`comments`/`shares` as shown, `seconds`, `video_type`, `hook` (first words,
> first frame, on-screen text), `angle`, `direction` (camera, setting, pacing, cuts per 10 s, captions, music),
> `structure` (the beats), `why_it_works`, `recreate_score` 1–5, `recreate_notes` (what this brand needs to remake
> the structure) and `status` "new". Add Kalodata videos too, marked `found_via` "kalodata".
> Never download, never save the video, never copy the caption into anything we post. Ids continue from the highest `R`.
> Save into `research/references.json` (append, keep the rest).

## 4. Finish (you)
- Don't duplicate: skip a link already in the library.
- Tell the owner in 3 lines: how many references, the 3 strongest (type · hook · why), anything that stopped a site.
- Add a line to `runs.json`; update `automations.json` if it's there; refresh the dashboard.
