# Module 5 · Make the videos (about 75 minutes)

**They get:** all three videos built: the ones made from filming (real-footage, green-screen) finished (hook A, plus
B and C where the allowance allows), and the no-filming ones (ugc, animated-mix, paper-cut) built to a first version
that Module 6 finishes and renders. Run only the steps for the directions they picked (each `video.json` →
`video_type`): Steps 2–3 if anything was filmed, Step 4 for real-footage, Step 5 for green-screen, Step 6 once per
no-filming video.
**Files touched:** `videos/<id>/` for all three (`footage/`, `storyboard/`, `work/`, `audio/`, `exports/`,
`video.json` incl. `green_screen` and `audio`), `brand/brand.json` (`elevenlabs.credits_used`), `approvals.json`,
`runs.json`, `progress.json` (bonus `hook-lab`), `<HQ>/CLAUDE.md`.
Recipes (read them now): **`knowledge/edit-standard.md` and `brand/tastebook.md` (the quality bar for every build)**,
`automations/footage-inbox.md`, `automations/make-video.md`, `automations/animated-styles.md` (the motion layer,
mimic, house style, paper-cut, UGC style), `automations/green-screen.md` (only if picked),
`automations/voice-and-sound.md` with `knowledge/elevenlabs.md`, and the frame table in
`automations/storyboard-preview.md` step 2. **The basis:** `knowledge/hook-angle-direction.md` §5 (the 7 beats and
the edit checklist, also at the top of `automations/make-video.md`).
**Helpers and Opus calls:** runner (Haiku) for filing, frames, transcripts, green-screen keying, audio downloads and
export checks; worker (Sonnet) for every HyperFrames build and render; ElevenLabs tools you call yourself (START §3).
**No director call in this module**: the storyboards were approved in Module 3.
**Gate at the end:** `module6`.

Follow START.md's rules all the way through: short messages, lettered menus, one question at a time, no tech words.
This is the longest module of the day (1:35 to 2:50). Order: file (if anything was filmed) → real-footage →
green-screen → each no-filming video's first version → hook variants. With no filming at all, go straight to Step 6. Every build starts from the video's Module 3 animatic in `work/`. **Never two renders at once** (the laptop gets slow); one worker builds at a time.
Runner jobs that don't render (filing, keying, transcripts) may run alongside. Never show raw output: describe it.
**Every ElevenLabs generation is priced first and needs a YES** (`knowledge/elevenlabs.md` §3).
**The edit checklist applies to all three videos** (make-video, top): word-by-word captions · a close-up or graphic
on WHY and HOW · a sound effect or sticker every few seconds · an on-screen timer or numbers when the proof is timed
· **end on the proof, not the pack** (the call to action sits on the proof shot) · export every hook version ·
**nothing plain**: the motion layer on every beat (`animated-styles.md` §1). **And the edit standard**: the cut pass
before graphics, the taste book's pacing and look, library sounds on the cuts, the review pass (runner reads the edit
list: keep / cut / move) and a score of 9+ (`video.json` → `quality`) before any still is shown to the owner.
Every snapshot check compares the stills with the storyboard **and its beats**: no product before FIX, the proof
last and whole (one real take, never cut or sped up).

---

## Step 1 · Open the module (one message)

`progress.json` → `current` 5. Read the three `video.json` files (ids from `<HQ>/CLAUDE.md` or `videos/`). Card:
```
MODULE 5 OF 9 · MAKE THE VIDEOS
──────────────────────────────────
YOU GET: your videos, previewed and then made
```

Say, short:
- "Welcome back! Now we turn this morning's plans and your lunch filming into real videos."
- "Same habit as before lunch: I show you still pictures first. Only after your YES do I make the real video."
- Say what happens to their three, by type: filmed videos finish now ("your real takes, with animations on top"),
  videos made from photos get their first version now and their finishing touches in the next module.
- "All three tell the same idea in three ways, and all three end on your proof shot."
- "Reply YES when you're ready."

## Step 2 · File the footage (runner)

Follow `automations/footage-inbox.md`. Notes for today:
- Match files to the three videos and shots by the order on the filming guide. **Ask once**, as the recipe shows,
  EXAMPLE:
  ```
  1 IMG_4411.mov → Clean MAX review, shot 01 (hook)
  2 IMG_4412.mov → Clean MAX review, shot 02
  3 IMG_4414.mov → Clean MAX review, shot 07 (proof: used by all three)
  4 IMG_4415.mov → Clean MAX animated mix, close-up (in a phone frame)
  5 IMG_4420.mov → Clean MAX green screen, take 1 (hooks A, B, C)
  6 IMG_4421.mov → Clean MAX green screen, take 2 (whole script)
  7 IMG_4422.mov → Clean MAX green screen, take 3 (product alone)
  Right? YES, or tell me the number to fix.
  ```
- Product B-roll clips go to the **no-filming** videos (ugc, animated-mix, paper-cut), each to the shot it fits best
  (full screen in ugc; a phone frame or torn-paper window in the others), or `broll` if none fits.
- **The proof take** (the ★ take on the filming card) is filed with the real-footage video's PROOF shot, or (no
  real-footage video) with the first video's; the others use it from there (never copied into a trimmed version).
- **Green-screen takes** (green in the top corners, footage-inbox step 2) go to the **green-screen** video, in the
  station's order: hooks, whole script, product alone. A voice note (m4a, mp3, wav) goes where the owner says,
  usually a no-filming video (Step 6).
- Status: real-footage "recorded" when every shot has a take; green-screen "recorded" once its takes are keyed
  (Step 5); no-filming videos "recorded" straight away (they need no takes).
- **Green screen not done yet?** It runs as a queue until this module ends: "Go when it's free; we carry on
  meanwhile." Their takes get filed when they're back.
- Runner reports a take as not vertical, under 2 s or over 2 GB → tell the owner in one line and ask:
  ```
  A) Use it anyway (I'll crop it to phone shape) ★
  B) I'll film it again now (2 minutes)
  ```
- **No files in the drop folder yet?** Ask: "Still on your phone?" and help them move them (AirDrop, cable, Google
  Drive). Meanwhile start Step 6 (no-filming videos need only their photos).

## Step 3 · Your real takes, shot by shot (runner)

Runner job: storyboard frames from footage (storyboard-preview step 2, first row). For each shot of the
real-footage video, grab a still from its take at about one third of the take's length:
`ffmpeg -ss <t> -i "<take>" -frames:v 1 -vf "scale=720:-2" "videos/<id>/storyboard/frame-<NN>.jpg"`. Set
`storyboard.frames_from` "footage" and each shot's `frame`. Then the refresh step.

Open `dashboard/storyboard.html` for them (Mac `open`, Windows `explorer.exe "$(cygpath -w "<file>")"`; if it
was open already: "Press Cmd+R / Ctrl+R") and say "pick <title>". Then: "Your real takes, shot by shot. Right takes?"
```
A) Yes, those are the right ones ★
B) Shot <n> should use another take — tell me which
```
B → runner swaps the take and that one frame only.

## Step 4 · Make the real-footage video (runner, then worker)

Follow `automations/make-video.md`, type 1. Say: "Now I write down every word you said, so the captions match your
voice. Then my helper edits. About 10 minutes."
1. **Runner:** for every take, one at a time: `npx hyperframes transcribe "<take>" --model small -d "videos/<id>/work"`
   (local engine, never `--engine heygen`; `small` hears Malay, Chinese and English, the default `.en` model only
   English). It writes `transcript.json` into that folder: move it to `videos/<id>/footage/take-<NN>.transcript.json`
   before the next take.
2. **Worker job** (`helpers/worker.md` + `/hyperframes` skills), one batch:
   > Build the real-footage video `<id>` in `videos/<id>/work/` from its takes, transcripts, `script.md` and storyboard,
   > following `automations/make-video.md` (the beats and the edit checklist). Start from the Module 3 animatic in
   > `work/`: the takes replace the grey boxes and silhouettes, and **the motion layer stays on top of every beat**
   > (`automations/animated-styles.md` §1: words slamming in, punch-ins, arrows and diagrams on WHY/HOW, counters,
   > the product card at FIX, a transition at every beat change, a sound on every move). Never plain footage. Best take per shot, beat order, hook
   > first, trim silences and retakes, jump cuts; the product only from the FIX shot on. Word-by-word captions
   > from the transcripts, checked against `script.md` (fix words the transcript got wrong, keep their language mix).
   > A punch-in, close-up or drawn graphic on the WHY and HOW shots. A sound effect or sticker every few seconds
   > (sounds already in `audio`, or free CC0 ones). Brand colours and fonts from `brand/brand.json`. **End on the
   > proof take, whole and uncut** (an on-screen timer or count if the proof is timed), with the call to action and
   > the price (only from `brand/products.json`) on screen over it, in the brand sting's look
   > (`videos/_brand-sting/work/`); no pack shot or end card after it. Music: the first of `brand.json` →
   > `music_beds` if any, quiet under the voice; else none. Hook A from `hook_variants`.
   > Then `npx hyperframes check "videos/<id>/work" --json` (fix every error) and `npx hyperframes snapshot "videos/<id>/work" --no-end --at <each shot's
   > mid-point> --output "videos/<id>/storyboard/check"`. Compare each still with the storyboard frame and its
   > `beat` (same framing, text inside the middle 80%, product clear, no product before FIX, the proof last). Fix and
   > snapshot again if needed. **Don't render.** Reply with the three stills that show the hook, the FIX and the proof
   > with its call to action.

   **While this worker builds:** if the green-screen takes are filed, start Step 5's keying runner now (it isn't a
   render, so it can run alongside).
3. Open those three stills for them, and the video's editor link (`video.json` → `studio.url`; not loading →
   `automations/open-in-studio.md` §3). Say: "This is how it looks: the opening, your product, and your proof at the
   end. Press play in your editor to watch it move; change anything there if you like. Make it?"
   ```
   A) YES, make it ★
   B) Change something — tell me (a caption, a cut, the last shot)
   ```
   B → continue the same worker with the change, new stills, ask again. They changed it in the editor → open-in-studio
   §4 (check, snapshot the changed shots) before the render.
4. On YES: `status` "edited". Continue the same worker: render hook A (make-video step 2,
   `npx hyperframes render "videos/<id>/work" --sdr --quality looks -o "videos/<id>/exports/<id>_A.mp4"`), then write `exports/captions.txt`
   (make-video step 5: one caption per platform, the music credit if the licence asks, the AI-label note if `ai_label`).
5. While it renders (a few minutes), say: "Making the full video now. Meanwhile, let's look at your green-screen
   takes." Do Step 5 items 1–3 (keying and checks need no worker; skip any already started in Step 4); start the green-screen worker only after this
   render has finished.

## Step 5 · Make the green-screen video (runner, then worker)

Follow `automations/green-screen.md` §3–4, then `automations/make-video.md` from step 1. Say: "Your green-screen
video is the animated one: you, cut out, with your brand world moving behind you. First my helper takes the green
away."
1. **Runner job** (`helpers/runner.md` + green-screen §3 steps 5, 1–3, 7, 8: turn or scale first, then key), all takes in one batch: sample the
   green, key each take to a see-through video with its sound, make the magenta check frames, transcribe, write
   `green_screen` in `video.json`. Reply with the check-frame paths.
2. **You look at the check frames** (green-screen §3 step 4): magenta all around, person and product whole. Fringe
   or holes → the runner keys again with the new similarity (or blend). After 3 tries, ask before the AI cut-out
   (§3 step 6): "A slower way: about 5–8 minutes per take, in the background. OK?"
3. Open one good check frame for them (Mac `open`; Windows `explorer.exe "$(cygpath -w "<file>")"`). Say: "This pink
   is where your new background goes. Is all of you there: hair, hands, the product?" (A) Yes, all there ★
   B) Something's missing — tell me what C) Something else — tell me). B → one more key try for that part
   (similarity down 0.02).
4. **Noisy hall?** (The transcript missed many words, or they say it was loud at the station.) If ElevenLabs is
   connected, price the voice isolator (`voice-and-sound.md` §4, about 500 credits per 30 seconds): "ElevenLabs can
   clean your voice: about <n> of your <left> credits."
   (A) Keep my sound as it is ★ B) Clean it C) Something else — tell me; ★ on B if their plan is paid.)
   B → you run it; the runner saves `footage/take-<NN>-clean.mp3` at once and adds it to `audio` (`kind` "isolated").
5. **Sound effects** (only if ElevenLabs is connected): 2–4 from the storyboard (whoosh as the big word lands, pop for
   the price, ding for the ticks), each with a set length (`voice-and-sound.md` §3). The other beats get stickers or
   free sounds, so something happens every few seconds. "A few sound effects make it feel
   finished: 4 sounds, about 160 of your <left> credits." (A) Make the pack ★ B) No sound effects C) Something else — tell me) A → you make them in the video's flow; the runner saves each at once (`audio/sfx-<name>.mp3`) and
   adds it to `audio` (`kind` "sfx"). Never generate again to "retry": check the status.
6. **Worker job** (`helpers/worker.md` + `/hyperframes` skills), one batch:
   > Build the green-screen video `<id>` in `videos/<id>/work/` per `automations/green-screen.md` §4, starting from the
   > Module 3 animatic there (the cut-out replaces the grey silhouette): the layers in
   > order (background in brand colours, the big hook word behind the head, the cut-out from `work/cutout-02.webm`
   > with its own voice (or the cleaned take, if `audio` has one), product cards, price only from
   > `brand/products.json`, ticks only from `claims_allowed`, captions from the transcript checked against
   > `script.md`, the sound effects and first `music_beds` entry in `audio`/`brand/music`, music quiet under the
   > voice). Shots in beat order per green-screen §1: the WHY and HOW drawn beside them, product cards only from FIX,
   > a sound effect or sticker every few seconds. Hook A from take 1's cut-out. **End on the proof**: the proof take
   > (from the real-footage video's footage, whole, a timer if it's timed) on a big card beside them, or their live
   > test in take 2, with the call to action over it in the brand sting's look; no pack shot after it.
   > `npx hyperframes check "videos/<id>/work" --json`, fix every error. Then `npx hyperframes snapshot "videos/<id>/work" --no-end --at <each shot's mid-point> --output "videos/<id>/storyboard/snap"`
   > and copy each PNG to `videos/<id>/storyboard/frame-<NN>.png`; set each shot's `frame` to it and
   > `storyboard.frames_from` "footage". Check each frame against its `beat`. **Don't render.** Reply with the
   > frame list.
7. Refresh. "Press Cmd+R / Ctrl+R on your storyboard page and pick the green-screen video. That's really you in
   there now, not a sketch. Press **Edit in HyperFrames Studio** to play it. Make it?" (A) YES, make it ★ B) Change
   shot <n>: … — tell me)
8. On YES: `status` "edited"; continue the worker: render hook A to `exports/<id>_A.mp4`, then `captions.txt`
   (make-video step 5).

## Step 6 · First versions of the no-filming videos: UGC style, animated or paper-cut (worker, one at a time)

Say: "Your <UGC-style / animated / paper-cut> video is made from your photos, no filming needed. Let's build it now;
next module adds a few finishing pictures if you want them." (Several no-filming videos: build them one after
another, one worker job each.)

First the voice, **once for all of them** (skip if no storyboard has `say` lines): "Who should read the words in
these videos?"
```
A) Your own voice: record the line as a voice note now (1 minute) ★
B) An ElevenLabs voice: your brand voice from this morning
C) Words on screen only
D) Something else — tell me
```
(Show B only if ElevenLabs is connected.)
- **A** → show the `say` lines from `script.md`: "Read this slowly into your phone's voice recorder and drop it in
  DROP FOOTAGE HERE." Runner files it to this video's `footage/`, transcribes it, adds it to `audio` (`kind`
  "own-voice", `source` "owner").
- **B** → `voice-and-sound.md` §2 with their brand voice from Module 4: price it, "That's about <n> of your <left> ElevenLabs credits. OK?", YES, make it, the runner saves it
  at once, `audio` entry as in §2.
- **C** → words on screen only; nothing to file.

Worker job, one batch:
> Build a first version of the `<ugc | animated-mix | paper-cut>` video `<id>` in `videos/<id>/work/`, starting from
> its Module 3 animatic, per `automations/animated-styles.md` (§6 UGC style in its `ugc_format`; §2 mimic: the rhythm
> in `mimic.grammar`; §2b house style; §3 paper-cut: the paper look and stop-motion), `knowledge/edit-standard.md`
> and `brand/tastebook.md` (cut length, captions, type, colours, transitions, the sound pack in `brand/sfx/`), the
> craft bar (§2b: write `work/DESIGN.md`, a blueprint per scene, the hook as a look frame checked before the rest;
> real images people connect with, depth, light and texture, a moving camera, secondary motion), and
> make-video's edit checklist, shots in beat order: product cut-outs from
> `brand/product-photos/cutouts/` only from the FIX shot on, any clips in `videos/<id>/footage/` inside a phone
> frame, polaroid or torn-paper window, moving words from the storyboard, a diagram or close-up on WHY and HOW,
> registry blocks for titles and transitions (restyled in the brand's look), a sound on every move, the voice from
> `video.json` → `audio` (if any) with word-by-word captions from its transcript (on-screen words if there's no
> voice), the first `music_beds` entry if any (quiet under a voice). **The last shot is the proof take** (from the
> real-footage video's footage, whole and uncut, a timer if it's timed), with the call to action over it in the
> brand sting's look; no pack shot after it. Never copy the mimicked reference's words, music, footage, logo or
> faces. Shots where an AI B-roll picture would help (a problem scene, a setting): a brand-colour placeholder with
> the shot's `on_screen` text and a code comment `AI-BROLL shot <n>`. `npx hyperframes check "videos/<id>/work" --json`, fix every
> error. Write the edit list, get the runner's review pass (edit-standard §9), apply it, score it (§10, 9+). Snapshot
> every shot's mid-point into `storyboard/frame-<NN>.png`. **Don't render.** Reply with the score, which shots are
> done and which have an AI B-roll placeholder.

Note in `video.json` → `notes`: "First version built; AI B-roll for shots <n…> in Module 6." Leave `status`
"recorded". Refresh. Say: "Done for now: <x> of <y> shots are ready. Press Cmd+R / Ctrl+R on your storyboard page,
or **Edit in HyperFrames Studio** to see them move."

## Step 7 · Hook variants B and C (bonus: Hook Lab)

Ask first: "Quick check: Settings → Usage. Where's the bar?"
```
A) Under 70% — make the extra hooks ★
B) Past 70% — skip them for now
```
- B → "We keep it light. Later you can say **render my hook variants**." Go to Step 8.
- A → "Same video, two other openings. When you post, each platform gets a different one, so we learn which opening
  works best." For the real-footage video (and the green-screen too if time is before 2:40): continue a worker with
  make-video step 3 (only the first shot's words and on-screen text change, each from its own hook `family`, e.g. a
  myth-buster for B and a proof-first opening for C; green-screen hooks B and C use their own cut-outs from take 1;
  render `_B.mp4` and `_C.mp4`, one after the other). Say: "Each opening is a different kind of hook: we'll see which kind
  your buyers stop for." When all three files exist for a video,
  add `hook-lab` to `progress.json` → `bonus`:
  "🏅 Bonus: **Hook Lab** unlocked: three openings for one video."

## Step 8 · Check, then watch (runner)

1. Runner job, all exports at once (make-video step 4): 9:16, 1080×1920, sound present (unless on-screen text only),
   length matches the storyboard ±2 s, under 500 MB, and a still from the last 2 seconds of each. You look at those
   stills: each video ends on the proof with the call to action, not a pack shot. Problems → one worker fix round,
   then check again.
2. Update each `video.json`: `exports` (`variant`, `file`, `seconds`, `family`), `status` "rendered", `music_credit` if music was
   used; check every ElevenLabs file is in `audio`. Add a line to `runs.json`.
   Refresh. If ElevenLabs was used: `voice-and-sound.md` §5 (usage check, one line: "Used about <n> credits. About
   <left> left this month.").
3. Open each finished `_A.mp4` in their normal video player (Mac `open`; Windows `explorer.exe` with the Windows path).
   Say: "Have a watch. These are yours: finished, on your laptop, ready to post."
   Then: "Anything you'd change before we post them? Change it in your editor, or tell me." (A) Looks good ★
   B) Change something — tell me). A change = one worker round (or their own edit, checked as open-in-studio §4) and
   a new render of that file only.

## Step 9 · Close the module

1. `progress.json`: `done["5"] = "<now>"` (and `hook-lab` if earned). Run the refresh step.
2. Update `<HQ>/CLAUDE.md`: "Where we are: Module 5 done · next: module6 (AI B-roll and covers; finish <no-filming titles>)".
3. Say:
   - "Done: <n> finished videos (<titles>), and <n> built from your photos (<titles>) waiting for their finishing
     touches." (Say only the parts that apply.)
   - Value line: "That's two to three days of an editor's time, done in an afternoon, in your own voice."
   - Progress card:
     ```
     YOUR DAY   ■■■■■□□□□   5 of 9
     BADGE UNLOCKED: FIRST CUT
     ```
     "🏅 **First Cut** unlocked. Your progress page just lit up."
   - "Quick check: Settings → Usage. If the bar is past about 70%, tell me."
   - Gate: "That's 5 of 9 done. Short break now! After the break: AI pictures to finish your photo-made videos, and covers. Type
     **module6** when you're back."

## If things go wrong

- **An editor link doesn't load:** `automations/open-in-studio.md` §3 (reopen on the same port). The laptop is slow →
  "close the editors" (§6) and reopen later; nothing is lost.

- **A take is sideways or landscape:** the worker crops it to 9:16 around the person or product; if the crop loses the
  product, ask them to re-film that shot (2 minutes) or skip it.
- **The captions are wrong** (Malay or Chinese words heard badly): the worker fixes them from `script.md`; then show
  the hook still and ask "Spelling right?". They name the word; one fix round.
- **Transcribe fails or is very slow:** run `npx hyperframes doctor --json` (runner). Still failing → build the
  captions from `script.md` timed to the takes, and say so.
- **A render fails or stops:** runner runs doctor; worker runs `npx hyperframes check "videos/<id>/work" --json` and renders again
  with `--quality draft` to test. Two failures → wave a trainer over and carry on with the next video.
- **The laptop is very slow:** never two renders at once; close other apps; render with `--quality draft` today and
  the full quality tonight ("render my videos in full quality").
- **They don't like a finished video:** ask what, in one line. A small change = one worker round + re-render of that
  file. "Start again" = back to the storyboard (Module 3's recipe), after the workshop.
- **The allowance runs high mid-module:** finish hook A of what's in progress, skip variants, and leave the
  green-screen render for the evening ("make my green-screen video").
- **The proof take is long or has a stumble:** trim only before it starts and after it ends; never cut inside it or
  speed it up. A stumble that hides the result → use their other proof take, or ask to film it again (2 minutes).
- **No proof take came back:** end on the FIX shot today with no proof claim, note it in `notes`, and say: "Film the
  proof tonight and I'll add it." (one worker round and a new render).
- **Footage went to the wrong video:** the runner moves it (never deletes) and updates both `video.json` files.
- **Bad key (green fringe, holes) after 3 tries:** the AI cut-out (green-screen §3 step 6; ask first, it runs in the
  background). Meanwhile build a no-filming video.
- **The product or their outfit is green** and vanishes: show the product alone (take 3) on a card beside them, or
  use the AI cut-out for that take. Say which, in one line.
- **They never made it to the green screen:** the next break, or film the takes against a plain wall and use the AI
  cut-out, or swap that video to a no-filming direction ("swap video 2 to UGC style"). Build the no-filming videos
  first.
- **ElevenLabs not connected, or out of credits:** their own voice note or words on screen; no sound effects (or
  free CC0 ones, `voice-and-sound.md` §3); keep a noisy take as it is. Never buy credits or change their plan.
- **A generation seems stuck:** check its status, never generate again (it charges twice). Link expired → fetch that
  generation again, no new charge (`knowledge/elevenlabs.md` §4).
