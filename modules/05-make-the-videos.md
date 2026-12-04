# Module 5 · Make the videos (about 75 minutes)

**They get:** their real-footage video and their paper-cut video finished (hook A, plus B and C where the allowance
allows), and a first version of their product-edit video that Module 6 finishes with AI B-roll.
**Files touched:** `videos/<id>/` for all three (`footage/`, `storyboard/`, `work/`, `exports/`, `video.json`),
`approvals.json`, `runs.json`, `progress.json` (bonus `hook-lab`), `<HQ>/CLAUDE.md`.
Recipes (read them now): `automations/footage-inbox.md`, `automations/make-video.md`, and the frame table in
`automations/storyboard-preview.md` step 2.
**Helpers and Opus calls:** runner (Haiku) for filing, frames, transcripts and export checks; worker (Sonnet) for every
HyperFrames build and render. **No director call in this module**: the storyboards were approved in Module 3.
**Gate at the end:** `module6`.

Follow START.md's rules all the way through: short messages, lettered menus, one question at a time, no tech words.
This is the longest module of the day (1:35 to 2:50). Order: file → real-footage → paper-cut → product-edit first
version → hook variants. **Never two renders at once** (the laptop gets slow). Never show raw output: describe it.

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
- "Two videos finish now. The third gets its AI pictures in the next module."
- "Reply YES when you're ready."

## Step 2 · File the footage (runner)

Follow `automations/footage-inbox.md`. Notes for today:
- Match files to the three videos and shots by the order on the filming guide. **Ask once**, as the recipe shows,
  EXAMPLE:
  ```
  1 IMG_4411.mov → Clean MAX review, shot 01 (hook)
  2 IMG_4412.mov → Clean MAX review, shot 02
  3 IMG_4415.mov → Clean MAX product video, close-up
  4 IMG_4419.m4a → Paper-cut explainer, voice line
  Right? YES, or tell me the number to fix.
  ```
- Product B-roll clips go to the **product-edit** video, each to the shot it fits best (or `broll` if none fits).
- The paper-cut's voice line goes to the **paper-cut** video. It may be a voice memo (m4a, mp3, wav): tell the runner
  to file those too (the recipe lists video files only). No voice line → fine: on-screen text only.
- Status: real-footage "recorded" when every shot has a take; product-edit and paper-cut "recorded" once their clips
  or voice line are filed (or straight away if they need none).
- Runner reports a take as not vertical, under 2 s or over 2 GB → tell the owner in one line and ask:
  ```
  A) Use it anyway (I'll crop it to phone shape) ★
  B) I'll film it again now (2 minutes)
  ```
- **No files in the drop folder yet?** Ask: "Still on your phone?" and help them move them (AirDrop, cable, Google
  Drive). Meanwhile start Step 5 (paper-cut needs no filming).

## Step 3 · Your real takes, shot by shot (runner)

Runner job: storyboard frames from footage (storyboard-preview step 2, first row). For each shot of the
real-footage video, grab a still from its take at about one third of the take's length:
`ffmpeg -ss <t> -i "<take>" -frames:v 1 -vf "scale=720:-2" "videos/<id>/storyboard/frame-<NN>.jpg"`. Set
`storyboard.frames_from` "footage" and each shot's `frame`. Then the refresh step.

Open `dashboard/storyboard.html#<id>` for them (Mac `open`, Windows `explorer.exe "$(cygpath -w "<file>")"`; if it
was open already: "Press Cmd+R / Ctrl+R"). Say: "Your real takes, shot by shot. Right takes?"
```
A) Yes, those are the right ones ★
B) Shot <n> should use another take — tell me which
```
B → runner swaps the take and that one frame only.

## Step 4 · Make the real-footage video (runner, then worker)

Follow `automations/make-video.md`, type 1. Say: "Now I write down every word you said, so the captions match your
voice. Then my helper edits. About 10 minutes."
1. **Runner:** `npx hyperframes transcribe "<take>"` for every take (local engine, never `--engine heygen`); save next
   to each take.
2. **Worker job** (`helpers/worker.md` + `/hyperframes` skills), one batch:
   > Build the real-footage video `<id>` in `videos/<id>/work/` from its takes, transcripts, `script.md` and storyboard.
   > Best take per shot, storyboard order, hook first, trim silences and retakes, jump cuts. Word-by-word captions
   > from the transcripts, checked against `script.md` (fix words the transcript got wrong, keep their language mix).
   > Brand colours and fonts from `brand/brand.json`. End card: the product, and its price only from
   > `brand/products.json`, in the brand sting's look (`videos/_brand-sting/work/`). Music: the first of
   > `brand.json` → `music_beds` if any, quiet under the voice; else none. Hook A from `hook_variants`.
   > Then `npx hyperframes check --json` (fix every error) and `npx hyperframes snapshot --at <each shot's
   > mid-point> --output "videos/<id>/storyboard/check"`. Compare each still with the storyboard frame (same framing,
   > text inside the middle 80%, product clear). Fix and snapshot again if needed. **Don't render.** Reply with the
   > three stills that show the hook, the middle and the end card.
3. Open those three stills for them. Say: "This is how it looks. Make it?"
   ```
   A) YES, make it ★
   B) Change something — tell me (a caption, a cut, the end card)
   ```
   B → continue the same worker with the change, new stills, ask again.
4. On YES: `status` "edited". Continue the same worker: render hook A (make-video step 2,
   `npx hyperframes render --quality looks -o "videos/<id>/exports/<id>_A.mp4"`), then write `exports/captions.txt`
   (make-video step 5: one caption per platform, the music credit if the licence asks, the AI-label note if `ai_label`).
5. While it renders (a few minutes), say: "Making the full video now. Meanwhile, let me tell you about your
   paper-cut." Give Step 5's opening line; start the paper-cut worker only after this render has finished.

## Step 5 · Make the paper-cut video (worker)

Follow `automations/make-video.md`, type 3. Say: "Your paper-cut is the animated one: paper shapes, a taped headline,
torn captions. Its storyboard pictures come from the video itself."
1. If a voice line was filed: runner transcribes it first.
2. **Worker job**, one batch:
   > Build the paper-cut video `<id>` in `videos/<id>/work/` from `script.md` and the storyboard: layered paper
   > shapes, a taped headline, word-by-word torn captions, the product photo from `brand/product-photos/` as a paper
   > cut-out (try `npx hyperframes remove-background` on it; if that fails, place the photo on a torn paper card).
   > Stop-motion steps, CSS paper textures and shadows, brand colours. Voice: the filed voice line with captions from
   > its transcript, or on-screen text only. Music: first `music_beds` entry if any. End card in the brand sting's
   > look; price only from `brand/products.json`. Hook A.
   > `npx hyperframes check --json`, fix every error. Then `npx hyperframes snapshot --at <each shot's mid-point>
   > --output "videos/<id>/storyboard/snap"` and copy each PNG to `videos/<id>/storyboard/frame-<NN>.png`; set each
   > shot's `frame` to it and `storyboard.frames_from` "snapshot". **Don't render.** Reply with the frame list.
3. Refresh. "Press Cmd+R / Ctrl+R on your storyboard page and pick the paper-cut video. Those pictures are your
   real video now, not a sketch. Make it?" (A) YES, make it ★ B) Change shot <n>: … — tell me)
4. On YES: `status` "edited"; continue the worker: render hook A to `exports/<id>_A.mp4`, then `captions.txt`.

## Step 6 · A first version of the product-edit (worker)

Say: "Your product video gets AI pictures in the next module. Let's build what we can now, so it only needs those."

Worker job, one batch:
> Build a first version of the product-edit video `<id>` in `videos/<id>/work/`, per make-video type 2: product
> photos from `brand/product-photos/` and the B-roll clips in `videos/<id>/footage/`, text overlays from the
> storyboard, registry blocks for titles and transitions, the first `music_beds` entry if any, end card in the brand
> sting's look. Shots that need AI B-roll: leave a plain brand-colour placeholder with the shot's `on_screen` text and
> a code comment `AI-BROLL shot <n>`. `npx hyperframes check --json`, fix every error. Snapshot the built shots'
> mid-points into `storyboard/frame-<NN>.png` (only those shots; leave the others' frames as they are). **Don't
> render.** Reply with which shots are done and which wait for AI B-roll.

Note in `video.json` → `notes`: "First version built; AI B-roll for shots <n…> in Module 6." Leave `status`
"recorded". Refresh. Say: "Done for now: <x> of <y> shots are ready. The rest get their AI pictures next module."

## Step 7 · Hook variants B and C (bonus: Hook Lab)

Ask first: "Quick check: Settings → Usage. Where's the bar?"
```
A) Under 70% — make the extra hooks ★
B) Past 70% — skip them for now
```
- B → "We keep it light. Later you can say **render my hook variants**." Go to Step 8.
- A → "Same video, two other openings. When you post, each platform gets a different one, so we learn which opening
  works best." For the real-footage video (and the paper-cut too if time is before 2:40): continue a worker with
  make-video step 3 (only the first shot's words and on-screen text change; render `_B.mp4` and `_C.mp4`, one after
  the other). When all three files exist for a video, add `hook-lab` to `progress.json` → `bonus`:
  "🏅 Bonus: **Hook Lab** unlocked: three openings for one video."

## Step 8 · Check, then watch (runner)

1. Runner job, all exports at once (make-video step 4): 9:16, 1080×1920, sound present (unless on-screen text only),
   length matches the storyboard ±2 s, under 500 MB. Problems → one worker fix round, then check again.
2. Update each `video.json`: `exports` (`variant`, `file`, `seconds`), `status` "rendered", `music_credit` if music was
   used. Add a line to `runs.json`. Refresh.
3. Open each finished `_A.mp4` in their normal video player (Mac `open`; Windows `explorer.exe` with the Windows path).
   Say: "Have a watch. These are yours: finished, on your laptop, ready to post."
   Then: "Anything you'd change before we post them?" (A) Looks good ★ B) Change something — tell me). A change =
   one worker round and a new render of that file only.

## Step 9 · Close the module

1. `progress.json`: `done["5"] = "<now>"` (and `hook-lab` if earned). Run the refresh step.
2. Update `<HQ>/CLAUDE.md`: "Where we are: Module 5 done · next: module6 (AI B-roll for <product-edit title>)".
3. Say:
   - "Done: <n> finished videos (<list of titles>), and your product video is ready for its AI pictures."
   - Value line: "That's two to three days of an editor's time, done in an afternoon, in your own voice."
   - Progress card:
     ```
     YOUR DAY   ■■■■■□□□□   5 of 9
     BADGE UNLOCKED: FIRST CUT
     ```
     "🏅 **First Cut** unlocked. Your progress page just lit up."
   - "Quick check: Settings → Usage. If the bar is past about 70%, tell me."
   - Gate: "That's 5 of 9 done. Short break now! After the break: AI pictures for your product video. Type
     **module6** when you're back."

## If things go wrong

- **A take is sideways or landscape:** the worker crops it to 9:16 around the person or product; if the crop loses the
  product, ask them to re-film that shot (2 minutes) or skip it.
- **The captions are wrong** (Malay or Chinese words heard badly): the worker fixes them from `script.md`; then show
  the hook still and ask "Spelling right?". They name the word; one fix round.
- **Transcribe fails or is very slow:** run `npx hyperframes doctor --json` (runner). Still failing → build the
  captions from `script.md` timed to the takes, and say so.
- **A render fails or stops:** runner runs doctor; worker runs `npx hyperframes check --json` and renders again
  with `--quality draft` to test. Two failures → wave a trainer over and carry on with the next video.
- **The laptop is very slow:** never two renders at once; close other apps; render with `--quality draft` today and
  the full quality tonight ("render my videos in full quality").
- **They don't like a finished video:** ask what, in one line. A small change = one worker round + re-render of that
  file. "Start again" = back to the storyboard (Module 3's recipe), after the workshop.
- **The allowance runs high mid-module:** finish hook A of what's in progress, skip variants, and leave the
  paper-cut render for the evening ("make my paper-cut video").
- **Footage went to the wrong video:** the runner moves it (never deletes) and updates both `video.json` files.
