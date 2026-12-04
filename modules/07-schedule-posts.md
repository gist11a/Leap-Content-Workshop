# Module 7 · Schedule your posts (about 35 minutes)

**They get:** today's videos scheduled on their own TikTok, Instagram and YouTube, each platform with a different
hook, and a Shopee Video file and caption ready for their phone.
**Files touched:** `posts/schedule.json`, `posts/posted.json`, `videos/<id>/video.json` (`status`, `posts`, `audio`),
`brand/brand.json` (`branded_content`), `progress.json`, `<HQ>/CLAUDE.md`; for a held video, its `footage/`, `work/`
and `exports/`.
**Helpers and Opus calls:** worker (Sonnet, `helpers/worker.md`) fills one scheduler at a time in Claude's browser,
and re-renders a held video after a voice swap; runner (Haiku, `helpers/runner.md`) checks the files, files voice
notes and does the updates and refresh. **No director (Opus) calls.**
**Gate at the end:** `module8`.

Follow START.md's rules: short messages, lettered menus, one question at a time, no tech words.
The recipe is `<HQ>/automations/schedule-posts.md`. Read it now and follow it; this module adds only the talking.
Platform know-how: `<HQ>/knowledge/platforms.md` §2–5 and §7 (read only those). Worth saying when it fits: post at a
human pace (2–3 a day per account at most); business accounts on TikTok can't use trending songs, which is why our
videos carry their own music.
**The owner presses Schedule.** The worker fills the form and stops. Never press Schedule, Post or Publish for them.

---

## Step 1 · Open the module (one message)

Card:
```
MODULE 7 OF 9 · SCHEDULE YOUR POSTS
──────────────────────────────────
YOU GET: your videos booked to go out, on every platform
```

Say, short:
- "Your videos are made. Now let's book them in, like booking a table: pick the day and time, and they go out by
  themselves."
- "Each platform gets a different opening line. Hook A on TikTok, B on Instagram, C on YouTube. In a few days your
  numbers tell us which opening line works best."
- "My helper fills in every form. **You** pick the video file and press Schedule. Nothing goes out without you."
- "Reply YES when you're ready."

## Step 2 · Check what's ready (runner, quietly)

Runner job: for every video with `status` "rendered", list the files in `videos/<id>/exports/` (`<id>_A.mp4`, `_B`,
`_C`) and check `exports/captions.txt` exists. Reply with the list.
- A video with only hook A: A goes on every platform (that's fine; say so later in the plan).
- A video not rendered yet (Module 5 or 6 ran out of time): leave it out. "That one goes out later. Say **schedule
  my posts** once it's made."
- No captions file: give the worker a small job to write it (`automations/make-video.md` step 5), then go on.

**Then the licence check (you, the recipe's §0), before any planning.** A video with an ElevenLabs file made on the
free plan (`audio` entry `"source": "elevenlabs"`, `"commercial_ok": false`, not `replaced`) is **held**: it stays out
of the plan. Expect this if they're on the free plan and picked the ElevenLabs voice (or sounds, or the clean-up) in
Module 5. Say it in two plain lines, EXAMPLE: "Clean MAX in 30s has an ElevenLabs voice from the free plan. The free
plan isn't licensed for shop posts, so that one waits until we swap the voice." Then the menu from
`knowledge/elevenlabs.md` §5:
```
A) Record the line yourself (2 minutes), and I'll swap it in and render again ★
B) Words on screen only: I'll take the voice out and render again
C) You upgrade ElevenLabs yourself (Starter or above) and I make the line again (new credits)
D) Keep it for practice, don't post it
E) Something else — tell me
```
- **A** → show the line from `script.md`: "Read it into your phone's voice recorder and drop it in DROP FOOTAGE
  HERE." Runner files it to that video's `footage/`, transcribes it, adds an `audio` entry (`kind` "own-voice",
  `source` "owner", `commercial_ok` true). Worker swaps it in for the ElevenLabs voice, fixes the captions, re-renders
  the variants going out today (one at a time) and drops "Voice: ElevenLabs" from `captions.txt`. Runner checks the
  files. Mark the old entry `"replaced": true`; `status` back to "rendered". Then schedule it with the others.
- **B** → same, without a voice: words on screen carry the line.
- **C** → they upgrade on elevenlabs.io themselves; never do it for them. Check `account_get_usage` again; only a paid
  plan counts. Then `voice-and-sound.md` §2 (price, YES), re-render, old entry `replaced`. Too long for today → "Say
  **schedule my posts** once it's made."
- **D** → leave it out; note "practice only" in its `notes`.
- Held only for **sound effects or a cleaned take**: offer the swap instead (★: their original take's sound, and free
  CC0 sounds or none), then re-render as in A.
While a held video re-renders, start the plan and the schedulers with the others (the render doesn't use the browser).

## Step 3 · Two quick questions

1. "Where should these go?" (pre-tick from `brand/brand.json` → `platforms`; only show the ones they have.)
   ```
   A) TikTok, Instagram and YouTube ★
   B) TikTok and Instagram only
   C) TikTok only
   D) Something else — tell me
   ```
2. "Did another brand or person **pay** you for any of these posts?"
   ```
   A) No, these are all our own products ★
   B) Yes — tell me which video
   ```
   Save `branded_content` (false / true, and which video in `notes`) in `brand/brand.json`. Say: "Then I'll leave the
   'paid partnership' switch off. On TikTok I'll mark it as **your brand**, which is the honest label for your own
   products." (B → the paid-partnership switch goes on for that video on every platform.)

## Step 4 · Plan the slots, then YES

Follow the recipe's step 1. Times from `calendar/calendar.json` (or `brand.json` → `best_times`), one video per
calendar day, all its platforms that day. At most 2–3 posts a day per account. Write every slot to
`posts/schedule.json` with `status` "ready". The caption for each post is that platform's caption from
`exports/captions.txt`; make sure its first line matches the hook variant going there. The credit "Voice: ElevenLabs"
appears only when that video's ElevenLabs file has `commercial_ok` true (make-video step 5).

Show the plan as one card (EXAMPLE):
```
YOUR POSTING PLAN
──────────────────────────────────
Thu 10 Dec · 8:00pm   Clean MAX review    TikTok A · Instagram B · YouTube C
Sat 12 Dec · 12:30pm  Clean MAX in 30s    TikTok A · Instagram B · YouTube C
Mon 14 Dec · 8:00pm   Why bottles smell   TikTok A · Instagram B · YouTube C
AI label: on for "Clean MAX in 30s" (it has AI-made scenes)
```
"Reply YES to book these, or tell me what to move."

Then ask how much to do now (it's the end of the day and every upload takes a few minutes):
```
A) All of them now, about 25 minutes ★
B) Just the first video on every platform now; the rest later with "schedule my posts"
```
(If their Usage bar was past about 70% at Module 6, make B the ★.)

## Step 5 · Fill the schedulers, one platform at a time

Order: **TikTok Studio, then Meta Business Suite (Instagram), then YouTube Studio.** One worker per platform, for all
that platform's posts. Before it starts: "Show my browser: **Cmd+Shift+B** (Mac) or **Ctrl+Shift+B** (Windows), so you
can watch."

The worker job = the recipe's step 2 for `<platform>`, plus:
- **The file window:** when the page asks for the video, stop and reply `PICK_FILE <file>`. Don't try to get round the
  file window.
- **Labels:** AI-generated / AI info / Altered content **on** if the video's `ai_label` is true. TikTok Content disclosure → "Your brand"; paid partnership only if `branded_content`
  says so for this video. Comments on.
- YouTube: title = the hook line (under 100 characters), description = the YouTube caption.
- If the date or time isn't accepted (too soon, too far ahead), pick the nearest one it allows and say so.
- Stop on the Schedule screen with the date set. Reply `FILLED <platform> <video_id> <variant> <date time>`.

**Handing over to the owner, each post:**
1. On `PICK_FILE`: say "Your turn. Click **Select file** in my browser and open: **Content HQ → videos →
   <folder> → exports → <file>**. Or drag that file onto the upload box. Reply DONE." Then continue the **same**
   worker (send it a message) so it fills the rest. If you can't continue it, start a fresh worker for the rest of
   that post (it costs a little more).
2. On `FILLED`: say "Everything's filled in. Check the preview: the video, the words, the date. If it looks right,
   **you** press **Schedule**. Reply DONE when you have."
3. On DONE: the recipe's step 3 (runner can batch these at the end of each platform): `status` "scheduled",
   `scheduled_at`, add to `posts/posted.json`, the video's `status` "scheduled".
4. Next post on the same platform with the same worker; then the next platform.

**The first time they press Schedule** (make it a moment): add `"first-post"` to `progress.json` → `bonus`, refresh,
then:
```
✓ YOUR FIRST POST IS BOOKED
──────────────────────────────────
Clean MAX review · TikTok · Thu 10 Dec, 8:00pm
```
"🏅 **First Post** unlocked. That's your brand on air, made and booked by you and me in one day."

If `SIGNED_OUT <site>`: "TikTok wants you to sign in again. Please sign in in my browser and reply DONE." Then start
again from that post. If `VERIFY <site>`: "There's an 'are you human' check. That one's yours: please do it and reply
DONE." Never try it.

## Step 6 · Shopee Video (only if `brand.json` → `platforms.shopee_video` is set)

Say: "Shopee Video has no booking page on the laptop. You post it from the Shopee app on your phone. I'll get it
ready."
1. Pick the strongest video for Shopee (the real-footage one, hook A, unless they prefer another). Write a short
   Shopee caption from its TikTok caption: no hashtag walls, no claim that isn't in `brand/products.json`. Add a
   `schedule.json` item with `platform` "shopee_video", `status` "ready".
2. Card:
   ```
   READY FOR SHOPEE VIDEO
   ──────────────────────────────────
   File: Content HQ → videos → <folder> → exports → <file>
   Caption: <caption>
   Tag: <product name> (tag it in the app)
   ```
3. "To get it on your phone: AirDrop (Mac and iPhone), or send it to yourself on WhatsApp or Google Drive. Then
   Shopee app → Me → Shopee Video → upload, paste the caption, tag the product, post." They post it themselves, when
   they like. When they tell you it's up, set that item `posted` and add it to `posts/posted.json`.

## Step 7 · Close the module

1. Runner: `progress.json` → `done["7"]` = now; make sure `posts/schedule.json`, `posts/posted.json` and every
   scheduled video's `status` match what the owner pressed. Refresh the dashboard.
2. If "schedule my posts" isn't under "Things the owner may say" in `<HQ>/CLAUDE.md`, add: **"schedule my posts"** →
   `automations/schedule-posts.md` (the owner must be at the laptop to pick files and press Schedule).
3. Update `<HQ>/CLAUDE.md`: "Where we are: Module 7 done · next: module8". Under "How the owner likes things": their
   platforms, the paid-partnership answer, and anything left to schedule ("2 posts left: say 'schedule my posts'").
4. Say:
   - "Done: <n> posts booked, on <platforms>. Press **Cmd+R** / **Ctrl+R** on your dashboard: they're in your
     calendar now."
   - Value line: "That's an hour of a social media manager's uploading, done while you watched."
   - Progress card:
     ```
     YOUR DAY   ■■■■■■■□□   7 of 9
     BADGE UNLOCKED: ON AIR
     ```
     "🏅 **On Air** unlocked. Your progress page just lit up."
   - "Quick check: Settings → Usage. If the bar is past about 70%, tell me."
   - Gate: "That's 7 of 9 done. Next: how to tell which videos work. Type **module8** when you're ready."

## If things go wrong

- **The upload box won't take the file:** check it's the `.mp4` from `exports/` (not a storyboard picture). Still
  stuck? Runner checks the file (9:16, under 500 MB, `knowledge/platforms.md` §1). Too big → the worker renders it
  again smaller, or skip that platform for now.
- **The file window opened behind the browser:** "Look in your taskbar or Dock for an open window called Open or
  Select file."
- **Meta Business Suite doesn't show Instagram:** their Instagram isn't a professional account linked to the Facebook
  page. Don't fix settings for them: "Let's skip Instagram today. Your trainer can link it in 5 minutes." Schedule the
  others.
- **They pressed Post instead of Schedule:** that's fine, it's live now. Mark it `posted` with today's time.
- **They want to change a booked time:** they change it in that platform's page themselves (the worker may open the
  page and point at it), then you update `schedule.json`.
- **Running out of time:** finish the platform you're on, set the rest to `ready`, and say "Say **schedule my posts**
  tomorrow and we'll finish them in ten minutes."
- **A platform asks to confirm it's you, or for a code:** the owner does it. Never type a code.
- **"Just post the ElevenLabs version":** say once, kindly, that the free plan only allows non-shop use with credit,
  and give the menu again. Never mark a free-plan file as OK or remove its record (`knowledge/elevenlabs.md` §5).
- **The voice note sounds noisy or is cut off:** one more recording (2 minutes); or words on screen (B).
