# Recipe: Schedule posts (TikTok Studio, Meta Business Suite, YouTube Studio)

- **helper:** worker (Sonnet), in Claude's browser, signed in by the owner. **The owner presses Schedule.**
- Reads `posts/schedule.json` items with status `ready`; rules in `knowledge/platforms.md` §2–4.

## 0. Licence check (you, before anything else)
For each rendered video: any `video.json` → `audio` entry with `"source": "elevenlabs"` and `"commercial_ok": false`
(not `replaced`) → **held**: don't plan it. Tell the owner and give the menu in `knowledge/elevenlabs.md` §5.
Music from Openverse: the licence and credit must be in `music_credit`.

## 1. Plan the slots (you, the chat)
For each rendered video (`status` "rendered"): pick the variant and time per platform from `calendar/calendar.json`
(or `brand.json` → `best_times`). Spread the hook variants: A on TikTok, B on Instagram, C on YouTube (so results show
which hook works). At most 2–3 posts a day per account. Write each as `{"video_id", "variant", "platform", "when",
"caption", "status": "ready"}` in `posts/schedule.json`. Show the list; the owner says YES.

## 2. Fill each scheduler (worker job, one platform at a time)
> For each `ready` post on `<platform>`:
> 1. Open the scheduler: TikTok → tiktok.com/tiktokstudio/upload · Instagram → business.facebook.com (Planner / Create
>    reel) · YouTube → studio.youtube.com (Create → Upload videos).
> 2. **The file:** stop at the page's upload / select-file button and reply `READY_FOR_FILE <platform>
>    videos/<id>/exports/<id>_<variant>.mp4`. You can't pick files and you don't try to work around the file window.
>    (The producer tells the owner which file to pick, then sends you, or a fresh worker, step 3.)
> 3. Once the upload shows, fill the caption from `exports/captions.txt`, the cover (if the platform lets you upload a cover and
>    `exports/<id>_cover.png` exists, reply `READY_FOR_FILE` for it; otherwise pick the frame with the hook text), and the
>    settings: AI-generated / Altered content **on** if the video's `ai_label` is true; branded content / paid
>    partnership only if `brand.json` → `branded_content` is true; comments on.
> 4. Choose **Schedule** and set the date and time. **Stop there.** Reply "FILLED <platform> <video_id>" so the owner
>    can check the preview and press Schedule.
> Never press Post, Publish or Schedule yourself. Never change account settings.

## 3. Confirm
After the owner presses Schedule: status "scheduled", `scheduled_at`; the video's `status` "scheduled"; add
`{"video_id", "variant", "platform", "posted_at": "<when>", "link": null, "ai_label"}` to `posts/posted.json`
(the link is filled by the analytics check after it goes live). Bonus badge **First Post** the first time.
Refresh the dashboard.
