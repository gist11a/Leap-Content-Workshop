# Module 4 · Your video tools (about 25 minutes)

**They get:** working video tools on their own laptop, a 5-second brand sting (their logo or name, colours and
tagline) made and checked the way every video today is made, and the habit "preview first, then make".
**Files touched:** `videos/_brand-sting/` (new: `work/`, `preview/`, the MP4 and a demo frame), `setup-check.json`
(only if a fix is needed), `brand/brand.json` (`elevenlabs`; `music_beds` only with the optional music step),
`brand/voice-sample.mp3`, `progress.json`, `<HQ>/CLAUDE.md`.
**Recipe:** `<HQ>/automations/voice-and-sound.md` §1 (rules: `<HQ>/knowledge/elevenlabs.md`). Read both now.
**Helpers and Opus calls:** runner (Haiku) for the tool check and the FFmpeg demo; worker (Sonnet) for the sting and
the optional music search; ElevenLabs tools you call yourself, in this chat. **No director call in this module.**
**Gate at the end:** lunch (they film), then `module5`.

Follow START.md's rules all the way through: short messages, lettered menus, one question at a time, no tech words.
This module sits right before lunch (12:10 to 12:35). Keep it moving: the sting is the hands-on bit, and the voice
step happens while it builds. If the clock is tight, skip the whoosh (Step 6) and the music (Step 7) and say they can
happen after lunch.

---

## Step 1 · Open the module (one message)

Update `progress.json` → `current` 4. Card:
```
MODULE 4 OF 9 · YOUR VIDEO TOOLS
──────────────────────────────────
YOU GET: your video studio, tested with a 5-second brand sting
```

Say, short:
- "Before lunch, let's open your video studio. It lives on this laptop, and it's free."
- "We'll test it with a tiny video: your brand name, your colours, your tagline. Five seconds."
- "You'll see how every video today gets made: first a few still pictures to check, then the real video."
- "Reply YES when you're ready."

## Step 2 · Check the tools (runner, while you talk)

Start ONE runner job (`helpers/runner.md` + this job):
> 1. Read `<HQ>/setup-check.json` if it exists (note `ffmpeg`, `hyperframes_doctor_ok`, `test_render_ok`,
>    `transcribe_ok`).
> 2. Run `npx --yes hyperframes doctor --json` from `<HQ>`. It always exits 0: read each check. Only **Node.js**,
>    **FFmpeg**, **FFprobe** and **Chrome** matter today. Docker and voice tools may fail: ignore them.
> 3. Chrome missing → `npx hyperframes browser ensure`, then doctor again. FFmpeg missing → stop and say so (installing
>    needs the owner; SETUP.md §2).
> 4. Run `ffmpeg -hide_banner -encoders | grep libvpx-vp9`: a line back = FFmpeg can make see-through video (the
>    green-screen video needs it).
> 5. Reply: each of the five checks ok / not ok, and what you fixed.

While it runs, explain the four tools in plain words (one message):
```
YOUR VIDEO STUDIO
──────────────────────────────────
FFmpeg       the cutting table: trims clips, pulls out still photos, checks every file
HyperFrames  builds each video like a web page, shows still pictures first, then makes the MP4
Openverse    a free library of music and images that brands are allowed to use
ElevenLabs   AI voices and sound effects, on your own free account (10,000 credits a month)
```
- "Openverse is free, but only some of it is allowed for a business. I only take music marked free for business
  use, and I write the artist's name in your caption when the licence asks for it."

When the runner replies:
- All five ok → "Your studio works." Go to Step 3.
- See-through video not ok → set `setup-check.json` → `vp9_ok` false and wave a trainer over before lunch: the green-screen
  video needs it in Module 5.
- FFmpeg missing → run SETUP.md §2 for FFmpeg with them (they press the installer buttons), or "Let's wave a trainer
  over" and still do Step 3's questions meanwhile.
- If anything was fixed, update `setup-check.json` (`hyperframes_doctor_ok` true, a line in `notes`).

## Step 3 · Shape the sting (two quick menus)

Read `brand/brand.json` (`brand_name`, `colours`, `fonts`, `logo`, `positioning`, `tone`) and `brand/voice.md`.

1. "A brand sting is the 5-second signature at the end of your videos. Which tagline?" Write three short taglines
   from their positioning and voice (no claims beyond `claims_allowed`), EXAMPLE for a baby-care brand:
   ```
   A) Gentle care, every day ★
   B) Made for little ones
   C) Clean, soft, simple
   D) My own — I'll type it
   E) No tagline, just my name
   ```
   (Or just say YES and I'll use sensible defaults.)
2. Only if `logo` is null and no logo file is in `brand/`: "Do you have a logo file?"
   ```
   A) Yes — I'll drag it into DROP FOOTAGE HERE
   B) No, use my brand name in nice letters ★
   ```
   A → when it appears, copy it (yourself, one file) to `brand/logo.<ext>` and set `logo`.

## Step 4 · Make the sting: preview first (worker, in the background)

Say: "My helper is building it now. First you'll see four still pictures. About 3 minutes. Meanwhile, let's pick
your brand voice."

Start ONE worker job, in the background (`helpers/worker.md` + this job, using the `/hyperframes` skills):
> Make a 5-second brand sting in `<HQ>/videos/_brand-sting/work/`.
> 1. `npx hyperframes init "<HQ>/videos/_brand-sting/work" --skip-skills --resolution portrait --non-interactive`
>    (1080×1920, 30 fps, 5 s).
> 2. Content: the logo `<brand.logo>` (or the brand name `<brand_name>` set in `<fonts.headline or a clean bold
>    font>`), the tagline "<tagline>" (or none), colours `<colours>`. One clear move: the name or logo arrives
>    (0–1.5 s), the tagline follows (1.5–3 s), both hold still and readable (3–5 s). Everything inside the middle 80%.
>    No music, no sound.
> 3. `npx hyperframes lint "<HQ>/videos/_brand-sting/work"`, then `npx hyperframes check "<HQ>/videos/_brand-sting/work" --json`;
>    fix every error.
> 4. `npx hyperframes snapshot "<HQ>/videos/_brand-sting/work" --no-end --at 0.5,1.5,3,4.5 --output "<HQ>/videos/_brand-sting/preview"`. Look at each PNG:
>    text readable, colours right, nothing cut off. Fix and snapshot again if not.
> 5. Stop and reply with the four PNG paths. **Do not make the MP4 yet.**

Go straight to Step 5. When the worker replies, finish the voice question you're on, then Step 6.

## Step 5 · Your brand voice (ElevenLabs, while the sting builds)

Follow `automations/voice-and-sound.md` §1. You call the ElevenLabs tools yourself; every generation is priced first
(`estimate_only`) and needs their YES.
1. **Connected?** `account_get_usage` (free). It works → save plan, credits and reset date to `brand.json` →
   `elevenlabs` (`connected` true). Say: "Your ElevenLabs is connected: <left> of 10,000 credits this month."
   Not there → "ElevenLabs isn't in this chat yet. To add it: Settings → Connectors → Browse → ElevenLabs → Connect,
   then start a new session."
   ```
   A) Skip it for today ★
   B) I'll connect it at lunch
   C) Something else — tell me
   ```
   Then go to Step 6. Never ask for an API key.
2. **Versions:** "How many versions of each voice line should I make? More versions, more credits."
   `A) One ★` · `B) Two` · `C) Something else — tell me`. Save as `elevenlabs.takes`.
3. **Pick a voice:** `creative_list_voices` with their `languages`, 2–3 words from `tone` and `use_cases`
   advertisement / social media (never the "famous" category). Show 3 as a lettered
   menu (name + one plain line each), last option `Something else — tell me`.
4. **One sample:** price their tagline on `eleven_flash_v2_5` with that voice, `generations_count` 1 (about 30–60
   credits). "One sample of
   your tagline: about <n> of your <left> credits. OK?" On YES, make it and save it **right away** (the link expires)
   with curl to `brand/voice-sample.mp3`; open it for them. They like it → save `voice_id` / `voice_name`. Not →
   the next voice, another ~50 credits (say so). Two samples at most today.

## Step 6 · Check the stills, then make the video

Open the four stills for them (Mac `open "<png>"`; Windows Git Bash
`explorer.exe "$(cygpath -w "<png>")"`) and say:
- "These are four moments from your sting, before the video is made. This is the preview habit: we check stills
  first, because they're quick, and only then make the real video."
- "Happy with it?"
  ```
  A) Yes, make the video ★
  B) Change something — tell me (colour, words, bigger, smaller)
  ```
- B → send the change to the same worker (continue it, don't start a new one), new snapshots, ask again. Two rounds
  at most; then "Good enough for a test. We can polish it any time."
- A, and ElevenLabs is connected and the clock is before 12:25 → offer one sound (optional):
  price a 1-second whoosh (`duration_seconds` 1, about 40 credits), then
  "A whoosh as your name lands? About 40 of your credits." `A) Yes ★` · `B) No sound` · `C) Something else — tell me`.
  YES → make it (`automations/voice-and-sound.md` §3), save it right away with curl to
  `videos/_brand-sting/sfx-whoosh.mp3`, and the worker adds it at 0 s.
- Then the worker runs `npx hyperframes render "<HQ>/videos/_brand-sting/work" --sdr --quality draft -o "<HQ>/videos/_brand-sting/brand-sting_draft.mp4"`,
  checks the file isn't empty, and replies with its `ffprobe` length, width and height (for Step 7's check line). Then open the MP4 in their normal video player (same open command).
- Say: "That's your first video, made on your own laptop. 'Draft' means quick quality, for checking. The real
  videos after lunch get the full quality."
- **Your editor (2 minutes).** Runner: `automations/open-in-studio.md` §2 for `videos/_brand-sting/work` on port
  3100 (save `setup-check.json` → `studio`), and §3 for the three storyboard drafts in case one isn't running. Open
  the sting's editor link in their browser. Say, one line at a time:
  - "This is your video editor, HyperFrames Studio. Free, on your laptop, no account. Press play."
  - "The bars at the bottom are the timeline: each bar is one piece of the video. Drag an end to make it shorter."
  - "Click your tagline in the picture, and change a word on the right. It saves by itself."
  - "Every video today opens here: your storyboard page has an **Edit in HyperFrames Studio** button on each one.
    Change anything you like; I keep your changes. Or click something and tell me **change this to …**."
  They changed something → "Want me to make the sting again with your change?" (A) Yes ★ B) Later). A → the worker
  renders the draft again (same command) and you open it.

## Step 7 · The checking demo, and a music bed (optional)

1. **FFmpeg demo (1 minute; skip past 12:25).** The render worker already replied with length, width and height. Runner job:
   `ffmpeg -ss 2.5 -i "<HQ>/videos/_brand-sting/brand-sting_draft.mp4" -frames:v 1 -vf "scale=720:-2"
   "<HQ>/videos/_brand-sting/frame-demo.jpg"`. Open the JPG for them. Say: "I just pulled one moment out as a photo,
   and checked the size: 1080 by 1920, phone-shaped, 5 seconds. I do this check on every video before it goes out."
2. **Music bed (optional, skip if the clock is past 12:30).** "Want me to find one free music track that fits your
   brand mood? We'd use it under your product videos."
   ```
   A) Yes, find me one ★
   B) Not now
   ```
   A → worker job (no browser needed):
   > Search Openverse's free audio catalogue for a music bed: `curl -sG "https://api.openverse.org/v1/audio/" --data-urlencode
   > "q=<2-3 mood words from brand tone, e.g. calm acoustic>" -d "license=cc0,by,by-sa" -d category=music -d page_size=20`. Keep only results whose
   > `license` is cc0, by or by-sa (never nc or nd), 30–180 s long (`duration` is in milliseconds). Pick the best 3. Reply with title, artist,
   > licence, length, and each one's `foreign_landing_url`. Don't download anything yet.

   Show the three as a menu (A/B/C + "None of these"). "Open the link to listen; it plays on the Openverse page."
   On their pick, ask once: "I'll save '<title>' by <artist> (<licence>) from Openverse into your brand folder.
   YES?" After YES, the worker downloads that one file's `url` to `brand/music/<short-name>.<ext>` and adds to
   `brand/brand.json` a new field `music_beds` (a list): `{"file", "title", "by", "licence", "source"
   (the landing page), "credit" (Openverse's `attribution` text), "mood", "saved_on"}`.
   Say: "Saved. When a video uses it, I put the credit line in the caption, as the licence asks."
3. **Extras for later (say it, don't install anything; skip past 12:30, it's in their trainer's notes):**
   - "Three extras exist for after today. Honest costs:"
   - "**Paper-cut explainer** (the papercut-explainer extra, Mac only): the heavy, film-like version of today's
     paper-cut mix. Beautiful, but heavy on the laptop and on your Claude allowance."
   - "**Collage B-roll**: needs a paid Gemini developer account and another AI tool (Codex). Extra monthly cost."
   - "**ReelMimic**: the deep version of today's mimic: copies a reference's pacing in detail, but takes 1 to 3.5
     hours per video. (HyperFrames' own copy-a-video tools are part of its paid Pro plan.)"
   - "Today's tools already make all five styles: real footage with animations, green screen, UGC style, fully
     animated (mimic or your house style) and the paper-cut mix. Ask your trainer if you want an extra later."

## Step 8 · Close the module (and lunch)

1. `progress.json`: `done["4"] = "<now>"`. Run the refresh step (`bash "<HQ>/tools/refresh-dashboard.sh" "<HQ>"`,
   quietly, via the runner or yourself).
2. Update `<HQ>/CLAUDE.md`: "Where we are: Module 4 done · next: lunch (filming), then module5". Under "The brand":
   "Brand sting: videos/_brand-sting (tagline '<tagline>')", the
   brand voice if picked, "<voice_name> (ElevenLabs)", and the music bed if saved.
3. Say:
   - "Done: your video studio works, and you made your first video on it."
   - Value line: "A brand sting is usually a paid job for a designer. Yours took five minutes."
   - Progress card:
     ```
     YOUR DAY   ■■■■□□□□□   4 of 9
     BADGE UNLOCKED: STUDIO OPEN
     ```
     "🏅 **Studio Open** unlocked. Your progress page just lit up."
   - "Quick check: Settings → Usage. If the bar is past about 70%, tell me. Lunch gives it time to recover."
   - **Lunch and filming** (one message, make it clear):
     - "Now lunch, and filming. Open your filming guide from this morning on your phone, or look at it on the
       dashboard."
     - "Film every take on the list: vertical, wipe the lens, window light, quiet room, three tries of the hook line."
     - Green-screen video picked: "Go to the green screen when it's free; the station lead can film it for you."
     - Nothing to film: "Just your 10-second proof, if your cards show one. Your videos are made from your photos."
     - "Then drag every file from your phone into **DROP FOOTAGE HERE** in your Content HQ. Any names are fine."
     - "Phone to laptop: AirDrop (iPhone to Mac), or a cable, or Google Drive / WhatsApp to yourself. Ask a trainer
       if it's slow."
   - Gate: "That's 4 of 9 done. Enjoy lunch! When you're back and the files are in the folder, type **module5**."

## If things go wrong

- **Doctor says Chrome won't start:** runner runs `npx hyperframes browser ensure`, then doctor again. Still failing
  → wave a trainer over; meanwhile do Step 3's questions so nothing is lost.
- **The first HyperFrames run is slow** (it downloads its browser the first time): "First time only, about two
  minutes." Don't start a second job meanwhile.
- **The sting looks wrong on screen** (letters cut off, colours off): one more worker round with the exact fix; the
  stills show it before the video is made, so nothing is wasted.
- **The MP4 won't open:** Mac: right-click → Open With → QuickTime Player. Windows: right-click → Open with →
  Media Player or Films & TV.
- **Windows: "npx is not recognised":** Node isn't found by the app. Close and reopen Claude; if still missing, run
  SETUP.md §2 for Node or wave a trainer over.
- **Openverse finds nothing good or is busy:** skip it. "We'll find music later, or use the sound from your own clips."
- **ElevenLabs is connected but its tools aren't in this chat:** ask them to check **+ → Connectors** in the chat box
  and switch ElevenLabs on, or start a new session. Still not → skip; their own voice or words on screen do the job.
- **They want the papercut-explainer extra now:** "It's a great one for after today. Now it would use most of your
  allowance before your three videos are made."
