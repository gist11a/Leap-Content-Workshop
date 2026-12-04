# Module 6 · AI images and B-roll (about 35 minutes)

**They get:** 3–4 AI B-roll pictures of their real product in a real-looking setting, a cover for each video, and
their no-filming videos finished (ugc, animated-mix, paper-cut: whichever they picked, one to three of them; hook A
each, plus B and C if there's room). Storyboards never use AI pictures; these are B-roll inside the finished video.
**Files touched:** `videos/<no-filming id>/ai/` (images + `prompts.json`), `videos/<id>/exports/<id>_cover.png` for
each video, each no-filming video's `work/`, `exports/` and `video.json` (`ai_assets`, `ai_label`, `exports`, `status`),
`approvals.json`, `progress.json`, `<HQ>/CLAUDE.md`; the green-screen video's `ai/`, `work/` and `exports/` only if
it gets an AI background.
Recipe (read it now): `automations/ai-assets.md`. Then `automations/make-video.md` steps 1–6 for the finish, with
`knowledge/edit-standard.md` and `brand/tastebook.md` (review pass and score before each YES).
**Helpers and Opus calls:** worker (Sonnet) in Claude's browser for the images; worker (Sonnet) for HyperFrames;
runner (Haiku) for moving files, export checks and the refresh step. **No director call in this module.**
**Gate at the end:** `module7`.

Follow START.md's rules all the way through: short messages, lettered menus, one question at a time, no tech words.
Generating images spends their ChatGPT or Gemini allowance: **show the list and get a YES first** (START §6.1).
The owner watches every image being made. Keep to about 7 images in all today.

---

## Step 1 · Open the module (one message)

`progress.json` → `current` 6. Card:
```
MODULE 6 OF 9 · AI IMAGES AND B-ROLL
──────────────────────────────────
YOU GET: AI pictures of your real product, and your photo-made videos finished
```

Say, short:
- "B-roll means the extra shots in between: your product on a kitchen counter, hands using it, a messy table before."
- "We make them with ChatGPT or Gemini, using a real photo of your product, so the product stays exactly yours."
- "I type the instructions and press Generate. You watch every picture and say if it's right."
- "Reply YES when you're ready."

## Step 2 · Pick the picture maker (two quick menus)

1. "Which one do you use? You signed in to it before the workshop."
   ```
   A) ChatGPT ★ (if that's the one you used this morning)
   B) Gemini
   C) Neither is signed in — I'll sign in now
   ```
   Mark ★ on the one they signed in to before the workshop (`setup-check.json` → `signed_in`). C → "Press Cmd+Shift+B (Mac) or
   Ctrl+Shift+B (Windows) to show my browser, open chatgpt.com or gemini.google.com and sign in. I never type your
   password. Reply DONE."
2. "Does your plan make short AI videos too? (ChatGPT and Gemini paid plans sometimes do.)"
   ```
   A) Yes, I've made videos with it
   B) No, or not sure ★
   ```
   B → pictures only. A → one short clip is offered in Step 3.

## Step 3 · The list, and your YES

Read each no-filming video's `video.json` (`notes` and the shots marked `AI-BROLL` in Module 5), `brand/brand.json` (market,
audience, setting) and `brand/products.json`. Write the prompts yourself (ai-assets "Prompt rules"): the real product
photo attached, "keep the product exactly as in the photo: shape, colour, logo", a Malaysian (or Singapore) home
setting, vertical 9:16, photographic (for a paper-cut mix: "a flat paper cut-out with a white border, plain
background", so it sits in the paper world), **no text in the image**, no real people's likeness, no competitor products.

Show the list in plain words, EXAMPLE:
```
PICTURES TO MAKE (on your ChatGPT)
──────────────────────────────────
B-roll for "Clean MAX in 30 seconds"
1  Shot 02 · the stain on a white sofa, before
2  Shot 03 · Clean MAX on a condo kitchen counter, morning light
3  Shot 04 · hands spraying it on a cushion, close-up
4  Shot 05 · the clean sofa, a calm living room
Covers (your hook words get added on top later)
5  Clean MAX review · the product on a table, space at the top
6  Clean MAX in 30 seconds · same idea, different room
Green-screen background (optional)
7  A bright condo kitchen to stand you in, nobody in it, space in the middle
That's 7 pictures from your ChatGPT plan. YES?
```
- Covers show the product and setting only: no AI-made person on the cover of a real person's video. The
  green-screen video needs no AI cover: its cover is a still of them in their scene (Step 6).
- Picture 7 is optional (ai-assets "Green-screen background plates": a 9:16 setting, no people, room to stand in).
  Before the list, ask: "Your green-screen video: keep the brand-colour background, or stand in a real-looking
  room?" (A) Keep the brand colours ★ B) A real-looking room C) Something else — tell me). Only B puts picture 7 on
  the list. A realistic room → `ai_label` true on the green-screen video.
- If Step 2 was A, add: "8 (optional) · a 5-second clip of hands using it. Videos use more of your plan." Only on YES.
- Add an approval `{"id": "G1", "topic": "ai-images", "what": "<n> AI pictures on <tool>", "video_id":
  "<no-filming id(s)>", "status": "waiting"}`; YES → "approved". Changes → fix the list, ask again.

## Step 4 · Make the pictures, with them watching (worker, in Claude's browser)

Say: "Watch my browser. I'll make them one by one. When a file window opens, I'll tell you which photo to pick."

ONE worker job (`helpers/worker.md` + this job): follow `automations/ai-assets.md` steps 1–4 for the approved list.
> - Open `<chatgpt.com or gemini.google.com>`. Signed out → `SIGNED_OUT`; puzzle → `VERIFY`. Stop either way.
> - **Attaching the product photo:** click the attach / upload button. A file window opens: don't work around it.
>   Reply to the producer with the exact photo to pick (`brand/product-photos/<file>`) and wait. The owner picks it.
>   Within one chat, attach once and reuse it for the next pictures if the tool keeps it.
> - Type each prompt, press Generate/Send, wait until it's done, download it, move it into
>   `videos/<id>/ai/ai-<shot or cover>-<NN>.png` (covers: `ai-cover-<video short name>.png` in that video's own `ai/`).
>   Can't move a download → ask the producer to have the owner drag it from Downloads.
> - Check each result with a small screenshot: product unchanged (shape, colour, logo)? no text or fake labels? right
>   setting? Redo at most once, then skip it and say why.
> - Update each `prompts.json` and `video.json` → `ai_assets` (`file`, `tool`, `used_in_shot`).
> - Never buy credits, change plans or settings. Stop at any "limit reached" and say so.

When the worker asks for the file window, tell the owner in one line, e.g.: "A window just opened. Go to Content HQ →
brand → product-photos and pick **cleanmax-front.jpg**."
As each picture lands, say one line about it ("Shot 03: on the counter, morning light. Product looks right.").
If one looks wrong to them: "Tell me what's off." One redo, then move on.

**Truth check (you, after the batch):** a realistic AI person or scene in a finished video or its cover → set
`ai_label` true on that video. (AI B-roll of only the product, with no realistic person or scene, doesn't need it.)
Say: "These are AI-made, so when we post, I'll switch on the AI label. Platforms ask for that, and buyers trust it."

## Step 5 · Finish the no-filming videos (worker, HyperFrames, one at a time)

Say: "Now the pictures go into your <UGC-style / animated / paper-cut> video, moving like the rest of it. Same habit:
frames first." (Several no-filming videos: this step once per video, one render at a time.)

Worker job (`helpers/worker.md` + the `/hyperframes` skills):
> In `videos/<id>/work/`, replace every `AI-BROLL shot <n>` placeholder with its picture from `ai/` (or, with no AI
> picture, a product photo crop) in the video's own style (UGC style: full screen with handheld drift and punch-ins;
> animated: a slow push-in or pan with the video's entrances; paper-cut: a white
> paper edge, a soft shadow and the stop-motion jitter), the shot's `on_screen` text on top inside the middle 80%. A clip from
> Step 4, if any, goes where the storyboard fits it best. `npx hyperframes check "videos/<id>/work" --json`, fix every error.
> Review pass and score (`knowledge/edit-standard.md` §9–10, 9+). Snapshot every shot's mid-point into
> `storyboard/frame-<NN>.png` (`frames_from` "animatic"). **Don't render.** Reply with the score and the three stills
> that show the hook, an AI shot and the last shot (the proof).

Refresh. "Press Cmd+R / Ctrl+R on your storyboard page and pick <title>, or play it in your editor (it
updates by itself). This is how it looks. Make it?"
```
A) YES, make it ★
B) Change something — tell me (a picture, a word, the order)
```
B → one round on the same worker (a picture swap may need one more image: ask YES first).
On YES: `status` "edited"; the worker renders hook A (make-video step 2) and writes `exports/captions.txt`
(make-video step 5, with the AI-label note if `ai_label` is true, and the music credit if any).
**Green-screen background (only if picture 7 was made):** after that render, the same worker puts the picture in as
the green-screen scene's background (green-screen §4, track 0, slow drift), snapshots shot 01 for a YES, renders hook A
again and updates its caption's AI-label note; its B and C in `exports` get `"stale": true` until re-rendered. Its B and C wait for tonight ("render my hook variants").
Hook variants B and C: ask the usage question as in Module 5 Step 7 (A under 70% ★ / B past 70%). Under 70% → render
B and C; add `hook-lab` to `bonus` if not there yet.

## Step 6 · Covers with the hook words (worker, after the renders finish)

A render runs its own browser and is heavy, so start this only when Step 5's renders are done (never two at once).
Worker job:
> For each of the three videos: `npx hyperframes init "videos/<id>/work/cover" --skip-skills --resolution portrait
> --non-interactive`, then a 1080×1920 still in that project (HyperFrames: the `ai-cover-*.png`
> as background, or for the green-screen video a still of its scene with them in it, hook A's `on_screen` words in
> the top third, brand fonts and colours, readable on a phone).
> `npx hyperframes snapshot "videos/<id>/work/cover" --no-end --at 0.5 --output "videos/<id>/work/cover/snap"`; copy the PNG to
> `videos/<id>/exports/<id>_cover.png`. Reply with the three paths.

Open the three covers for them (Mac `open`; Windows `explorer.exe "$(cygpath -w "<file>")"`). "Your covers. If a
platform lets us choose a cover, we use these." (A) Good ★ B) Change the words on one — tell me)

## Step 7 · Check, then watch

1. Runner: check the no-filming videos' exports (and the green-screen's new hook A, if any) (make-video step 4); update
   `video.json` → `exports`, `status` "rendered".
   Add a line to `runs.json`. Refresh.
2. Open each new `_A.mp4` in their normal player. "Your real product, with AI help for the in-between shots."
3. "Anything to change before we post?" (A) Looks good ★ B) Change something — tell me). A change = one worker round
   and a new render of that file only.

## Step 8 · Close the module

1. `progress.json`: `done["6"] = "<now>"` (and `hook-lab` if earned now). Run the refresh step.
2. Update `<HQ>/CLAUDE.md`: "Where we are: Module 6 done · next: module7 (schedule posts)". Under "How the owner likes
   things": which picture maker they use, and anything they said about the AI look ("prefers brighter rooms").
3. Say:
   - "Done: three finished videos, each with a cover, ready to post."
   - Value line: "A product photoshoot in a styled home usually takes a day and a studio. This took twenty minutes."
   - Progress card:
     ```
     YOUR DAY   ■■■■■■□□□   6 of 9
     BADGE UNLOCKED: ART DEPARTMENT
     ```
     "🏅 **Art Department** unlocked. Your progress page just lit up."
   - "Quick check: Settings → Usage. If the bar is past about 70%, tell me."
   - Gate: "That's 6 of 9 done. Next: we put your videos on the calendar of TikTok, Instagram and YouTube. Type
     **module7** when you're ready."

## If things go wrong

- **More than one no-filming video and short on time** (past 3:35, or the Usage bar past about 70%): finish and render
  the first one now; the others render tonight with "make my videos" (their first versions are already approved
  in frames, so it's one render each).

- **The tool changed the product** (wrong colour, extra logo, different shape): don't use it. One redo with "keep the
  product exactly as in the photo"; still wrong → swap that shot for a real product photo with a slow push-in.
- **Text or fake labels in the picture:** redo once with "no text, no letters, no labels"; else crop it out.
- **"Limit reached" on their plan:** stop. Use what's made; empty AI shots get their product photos instead. "Your
  plan refills later. Say **make my AI pictures** tomorrow to swap them in."
- **Signed out or a puzzle check:** the worker stops. The owner signs in or solves it; then carry on from the next
  picture.
- **The download goes somewhere odd:** ask them to open Downloads and drag the newest picture into the video's `ai`
  folder (open that folder for them first).
- **They want a person in the B-roll:** fine for hands or a person from behind in a home scene, marked with the AI
  label. Never an AI person talking to camera as a customer, and never on a real person's video as if it were them.
- **Short on time (past 3:35):** render hook A only, skip the covers and the green-screen background swap. "Say
  **make my covers** later."
