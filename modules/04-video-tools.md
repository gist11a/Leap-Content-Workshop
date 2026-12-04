# Module 4 · Your video tools (about 25 minutes)

**They get:** working video tools on their own laptop, a 5-second brand sting (their logo or name, colours and
tagline) made and checked the way every video today is made, and the habit "preview first, then make".
**Files touched:** `videos/_brand-sting/` (new: `work/`, `preview/`, the MP4 and a demo frame), `setup-check.json`
(only if a fix is needed), `brand/brand.json` (`music_beds`, only with the optional music step), `progress.json`,
`<HQ>/CLAUDE.md`.
**Helpers and Opus calls:** runner (Haiku) for the tool check and the FFmpeg demo; worker (Sonnet) for the sting and
the optional music search. **No director call in this module.**
**Gate at the end:** lunch (they film), then `module5`.

Follow START.md's rules all the way through: short messages, lettered menus, one question at a time, no tech words.
This module sits right before lunch (12:10 to 12:35). Keep it moving: the sting is the hands-on bit, everything else
is short. If the clock is tight, skip Step 5 (music) and say it can happen after lunch.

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
> 4. Reply: each of the four checks ok / not ok, and what you fixed.

While it runs, explain the three tools in plain words (one message):
```
YOUR VIDEO STUDIO
──────────────────────────────────
FFmpeg       the cutting table: trims clips, pulls out still photos, checks every file
HyperFrames  builds each video like a web page, shows still pictures first, then makes the MP4
Openverse    a free library of music and images that brands are allowed to use
```
- "Openverse is free, but only some of it is allowed for a business. I only take music marked free for business
  use, and I write the artist's name in your caption when the licence asks for it."

When the runner replies:
- All four ok → "Your studio works." Go to Step 3.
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

## Step 4 · Make the sting: preview first, then the video (worker)

Say: "My helper is building it now. First you'll see four still pictures. About 3 minutes."

Start ONE worker job (`helpers/worker.md` + this job, using the `/hyperframes` skills):
> Make a 5-second brand sting in `<HQ>/videos/_brand-sting/work/`.
> 1. `npx hyperframes init "<HQ>/videos/_brand-sting/work" --skip-skills --resolution portrait --non-interactive`
>    (1080×1920, 30 fps, 5 s).
> 2. Content: the logo `<brand.logo>` (or the brand name `<brand_name>` set in `<fonts.headline or a clean bold
>    font>`), the tagline "<tagline>" (or none), colours `<colours>`. One clear move: the name or logo arrives
>    (0–1.5 s), the tagline follows (1.5–3 s), both hold still and readable (3–5 s). Everything inside the middle 80%.
>    No music, no sound.
> 3. `npx hyperframes lint`, then `npx hyperframes check --json`; fix every error.
> 4. `npx hyperframes snapshot --at 0.5,1.5,3,4.5 --output "<HQ>/videos/_brand-sting/preview"`. Look at each PNG:
>    text readable, colours right, nothing cut off. Fix and snapshot again if not.
> 5. Stop and reply with the four PNG paths. **Do not make the MP4 yet.**

When it replies, open the four stills for them (Mac `open "<png>"`; Windows Git Bash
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
- A → the worker runs `npx hyperframes render --quality draft -o "<HQ>/videos/_brand-sting/brand-sting_draft.mp4"`
  and checks the file isn't empty. Then open the MP4 in their normal video player (same open command).
- Say: "That's your first video, made on your own laptop. 'Draft' means quick quality, for checking. The real
  videos after lunch get the full quality."

## Step 5 · The checking demo, and a music bed (optional)

1. **FFmpeg demo (runner, 1 minute).** Runner job: `ffprobe` the draft MP4 (length, width, height) and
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
   > Search Openverse's free audio catalogue for a music bed: `curl -s "https://api.openverse.org/v1/audio/?q=<2-3
   > mood words from brand tone, e.g. calm acoustic>&license=cc0,by,by-sa&page_size=20"`. Keep only results whose
   > `license` is cc0, by or by-sa (never nc or nd), 30–180 s long. Pick the best 3. Reply with title, artist,
   > licence, length, and each one's `foreign_landing_url`. Don't download anything yet.

   Show the three as a menu (A/B/C + "None of these"). "Open the link to listen; it plays on the Openverse page."
   On their pick, ask once: "I'll save '<title>' by <artist> (<licence>) from Openverse into your brand folder.
   YES?" After YES, the worker downloads that one file's `url` to `brand/music/<short-name>.<ext>` and adds to
   `brand/brand.json` a new field `music_beds` (a list): `{"file", "title", "by", "licence", "source"
   (the landing page), "credit" (Openverse's `attribution` text), "mood", "saved_on"}`.
   Say: "Saved. When a video uses it, I put the credit line in the caption, as the licence asks."
3. **Extras for later (say it, don't install anything):**
   - "Three extras exist for after today. Honest costs:"
   - "**Full paper-cut explainer** (Mac only): beautiful, but heavy on the laptop and on your Claude allowance."
   - "**Collage B-roll**: needs a paid Gemini developer account and another AI tool (Codex). Extra monthly cost."
   - "**ReelMimic**: copies a reference's pacing into a new video, but takes 1 to 3.5 hours per video."
   - "Today's tools already make all three of your videos. Ask your trainer if you want one later."

## Step 6 · Close the module (and lunch)

1. `progress.json`: `done["4"] = "<now>"`. Run the refresh step (`bash "<HQ>/tools/refresh-dashboard.sh" "<HQ>"`,
   quietly, via the runner or yourself).
2. Update `<HQ>/CLAUDE.md`: "Where we are: Module 4 done · next: lunch (filming), then module5". Under "The brand":
   "Brand sting: videos/_brand-sting (tagline '<tagline>')" and the music bed if saved.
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
- **They want the full paper-cut explainer now:** "It's a great one for this week. Today it would use most of your
  allowance before your three videos are made."
