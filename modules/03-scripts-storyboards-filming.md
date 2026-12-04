# Module 3 · Scripts, storyboards + your filming guide (about 35 minutes)

**They get:** a storyboard preview for each of today's three videos, approved by them, a script for each, and a
filming list to use at lunch and at their green-screen slot.
**Files touched:** `videos/<id>/video.json` (storyboard, hooks, `green_screen.slot`), `videos/<id>/storyboard/`,
`videos/<id>/ai/` (+ `prompts.json`), `videos/<id>/script.md`, `approvals.json`, `progress.json`, `<HQ>/CLAUDE.md`.
**Recipes:** `<HQ>/automations/storyboard-preview.md`, `<HQ>/automations/ai-assets.md` and
`<HQ>/automations/green-screen.md` §1–2. Read them now.
**Helpers and Opus calls:** **director (Opus) once**, for all three storyboards · worker (Sonnet) draws the guide
frames in ChatGPT or Gemini, then writes the scripts · runner (Haiku) copies product photos into frames, refreshes.
**Gate at the end:** `module4`, then lunch (they film).

Follow START.md's rules all the way through: short messages, lettered menus, one question at a time, no tech words.
This module is tight on time: start helpers in the background and keep talking while they work.
The three videos are the ones Module 2 made (`videos/*/video.json` with `status` "idea"). Call them by their titles.

---

## Step 1 · Open the module (one message)

`progress.json` → `current` 3. Card:
```
MODULE 3 OF 9 · SCRIPTS, STORYBOARDS + FILMING GUIDE
──────────────────────────────────
YOU GET: three storyboards you approve, and a list to film at lunch
```
Say, short:
- "Before anything is filmed or made, you see a **storyboard**: one picture per shot, the words, the timing."
- "Like a film director's plan. Change a shot here and it costs nothing. Change it after filming and it costs an hour."
- "Nothing is made in full until you say YES to its storyboard."
- "Reply YES when you're ready."

## Step 2 · Director call: three storyboards in one go (Opus, the only one this module)

Say: "My senior helper is drawing up all three storyboards now. About two minutes."
**Director (Opus)**, `helpers/director.md` + the job = the text of `automations/storyboard-preview.md` **step 1, for
all three videos in this one call** (ids: `<the three ids>`), with these additions:
> - real-footage: shots one person films in 10 minutes in one place, following `brand.json` → `on_camera` (hands
>   only or product only if that's what they chose). `frames_from` "ai". If a guide frame shows a person, set
>   `character.note` "AI-made guide only; <who films> films it".
> - product-edit: shots built from their product photos (`brand/products.json` → `photos`), their own B-roll clips
>   and words on screen. `frames_from` "snapshot". Name the photo each shot uses in `frame_prompt`.
> - green-screen: 5–7 shots, each with `scene` and `position` (`automations/green-screen.md` §1). Filmed in 3 takes
>   in a 5-minute slot: the hooks, the whole script holding the product, the product alone. `frames_from`
>   "snapshot". If the product, its pack or their usual outfit is green, say so in `notes`.
> - `product_refs`: up to 3 paths from the product's `photos`. Three `hook_variants` (A keeps Module 2's hook).

Then set each `status` "storyboard", refresh, and tell them one line per video: shots, seconds, the hook.

## Step 3 · Draw the frames (two helpers at once, then the page)

**Real-footage · AI guide frames.** First, one menu:
"For your filming video, I'd like to draw a guide picture for each shot, using **your** ChatGPT or Gemini. About
6 pictures from your plan's allowance. Which one, and is that OK?"
```
A) ChatGPT ★
B) Gemini
C) Skip the pictures, the words are enough
D) Something else — tell me
```
- A or B is their YES to about 6 images. Check they're signed in (open the site with `navigate`; signed out →
  they sign in themselves, reply DONE).
- **Worker (Sonnet)** in the background, `helpers/worker.md` + the job: follow `automations/ai-assets.md` →
  "Storyboard frames" for `<real-footage id>`: one image per shot from its `frame_prompt`, **6 at most** (if there
  are more shots, skip the last ones; the page shows their words). The owner attaches the main product photo once,
  at the start of one ChatGPT/Gemini chat; every frame is asked for in that same chat. 9:16 or
  square, no text in the image. A guide person may be AI-made. Save in `videos/<id>/ai/`, record `prompts.json`,
  then copy each into `videos/<id>/storyboard/frame-<NN>.png` and set that shot's `frame`. The worker may press
  Generate, only for these images. It never buys credits or changes settings.
- Say: "You can watch it in my browser. If a puzzle pops up, it's yours." `VERIFY` / `SIGNED_OUT` → they fix it,
  send the worker again for the frames still missing.
- These are guide pictures only: they don't appear in the finished video, so `ai_label` stays false.

**Product-edit · their photos.** At the same time, **runner (Haiku)**, `helpers/runner.md` + the job:
> For `<product-edit id>`: for each shot whose `frame_prompt` names a photo from `brand/product-photos/`, copy that
> photo to `videos/<id>/storyboard/frame-<NN>.jpg` and set the shot's `frame`. Shots with no photo stay as they are.
> Never move or delete the originals. Then refresh the dashboard.

**Green-screen · words for now.** Its frames appear in Module 5, when the scene is built around their real cut-out.
Say: "Your green-screen video shows the words for each shot for now. Its pictures appear after lunch, with you in
them." If the director flagged green in the product or outfit, tell them now (see "If things go wrong").

## Step 4 · Show the storyboards and get a YES per video

1. Refresh, then open the storyboard page in their normal browser: Mac `open "<HQ>/dashboard/storyboard.html"`;
   Windows `explorer.exe "<HQ in Windows form>\dashboard\storyboard.html"`. It lists the three videos.
2. Add three approvals to `approvals.json`: S1, S2, S3, as the recipe's step 3.2 says.
3. Teach it, short:
   - "Click a video. Each card is one shot: the picture, the words to say, the text on screen, how long."
   - "On the right: three hook ideas, and who's on camera."
   - "Happy? Say **YES to the storyboard** (or press the copy button on the page and paste it here)."
   - "Want a change? Say **change shot 04: …**, e.g. 'change shot 04: show the refill pack, not the box'."
4. Start with the product-edit and green-screen (their pages are ready first), then the real-footage one when the
   worker is done. Press **Cmd+R / Ctrl+R** on the page after each change.
5. Their answers, as the recipe's step 3.3 says:
   - **YES** → `storyboard.approved` true, `approved_at`, `status` "approved", approval "approved". "✓ Approved."
   - **change shot NN** → edit that shot yourself (no second director call this module), redraw only that frame:
     a product photo swap by you; a new AI picture only after "That's one more picture from your ChatGPT. OK?";
     refresh, ask again.
   - **NO** → `status` "idea", note why. Offer: "Want me to redo it from another reference you picked?" Rewrite it
     yourself from that reference, then show it again. Keep it to one redo; time is short.

## Step 5 · Scripts (worker, one job for all three)

Once all three have a YES (two is fine if one was parked), and the frames worker has finished:
**Worker (Sonnet)**, `helpers/worker.md` + the job:
> For each approved video in `<ids>`, write `videos/<id>/script.md` from its storyboard and `brand/voice.md`:
> the title and length; the three hooks (A, B, C) as first words + on-screen text; then shot by shot: seconds,
> what we see, **what to say** (short, natural, easy to say in one breath, in their language mix), text on screen;
> the call to action. Green-screen is shot by shot too: they speak to camera. Then a **Filming guide** section:
> each take (what, where, how long, which camera; green-screen: its 3 takes from `automations/green-screen.md` §2),
> and a product B-roll list (close-up, hands, in use, 5 seconds each). No claim or number that isn't in
> `brand/products.json` or `claims_allowed`.

Writing the script doesn't move the status (it stays "approved"). Refresh when done.

## Step 6 · Your filming guide (a card per video, then the phone settings)

The real-footage card (filmed at lunch), from the script's Filming guide, EXAMPLE:
```
FILM AT LUNCH · STOP MOPPING TWICE (real footage)
──────────────────────────────────                                    (EXAMPLE)
Take 1  Hook: say "Stop mopping twice." to camera   kitchen · 3 s · front camera
        Say it 3 times. Then hooks B and C once each.
Take 2  Pour, one swipe, dry floor                   kitchen floor · 6 s · back camera, low
Take 3  You holding Clean MAX, the RM89 line         by the window · 5 s · front camera
B-roll  Close-up of the pad · hands wringing it · mop in use · the pack   (5 s each)
```
For the green-screen, ask once: "What's your green-screen slot number? It's on your name card." Save it to
`video.json` → `green_screen.slot`. Then its card: the one in `automations/green-screen.md` §2, with their title,
slot, product and side filled in. Shortened EXAMPLE:
```
GREEN SCREEN · WHY FLOORS STAY STICKY        slot 7 · about 5 minutes
──────────────────────────────────                                    (EXAMPLE)
Feet on the tape mark, 1–1.5 big steps in front of the green · phone upright, eye level, back camera
Take 1  Hooks A, B and C, each twice, looking into the lens
Take 2  The whole script in one go, holding Clean MAX at chest height, label to camera
Take 3  Clean MAX alone, held still close to the lens, slowly turned (5 s)
Stand on your left side · 2 seconds of quiet before and after each take
```
Say: "No green clothes: green disappears on screen. Wipe the lens first. The station lead at the green screen can
film it on your phone for you."
For the product-edit: only the B-roll list (any clips they can get; photos already done). Say: "The voice for this
one we choose after lunch: a voice note of your own, a practice AI voice, or words on screen. If you like, record a
voice note of the line at lunch too."

Then the phone settings, once:
```
PHONE SETTINGS
──────────────────────────────────
Hold it upright (vertical) · video at 1080p, 30 fps
Wipe the lens with your shirt first
Face a window for light · a quiet room, fan and aircon off
Film the shots in the order on the card · 2 seconds of quiet before and after each
```
Say:
- "The guide pictures may show an AI-made person. That's only a guide: **a real person films** the video."
- "Take a photo of these cards with your phone, so you have them at lunch."
- "Your scripts are in Content HQ → videos → each video → **script**, if you want to read them through."

## Step 7 · Close the module

1. `progress.json`: `done["3"]` = now. Refresh the dashboard (quietly).
2. `<HQ>/CLAUDE.md`: "Where we are: Module 3 done · next: module4 (they film at lunch; green-screen slot
   <n>)". Under "The brand", today's videos line: "storyboards approved <date>".
3. Say:
   - "Done: three storyboards you approved, three scripts, and your filming list."
   - Value line: "That's a production meeting and a script writer's morning, in half an hour."
   - Progress card: `YOUR DAY   ■■■□□□□□□   3 of 9` · `BADGE UNLOCKED: DIRECTOR'S CUT`, then
     "🏅 **Director's Cut** unlocked. Your progress page just lit up."
   - "Quick check: Settings → Usage. If the bar is past about 70%, tell me."
   - Gate: "That's 3 of 9 done. One short module on your video tools, then lunch. **At lunch, film with this
     list and go to the green screen at your slot, then drag the files into DROP FOOTAGE HERE.** Any names are
     fine; I'll sort them.
     Type **module4** when you're ready."

## If things go wrong

- **ChatGPT or Gemini hits its limit or keeps failing:** stop drawing. The page shows the words for those shots;
  that's enough to film from. Never buy more credits for this.
- **The AI picture changed their product** (wrong colour, wrong logo): redo once; still wrong → drop it, the words do.
- **The picture won't save into the folder:** ask them to drag it from **Downloads** into that video's **ai** folder
  (`automations/ai-assets.md` step 2). Or skip it.
- **They don't like any of the three ideas:** keep the one they like most, redo one from a picked reference yourself,
  and park the third for next week (`calendar/ideas.json`). Two approved videos is fine for today.
- **They're shy on camera:** switch the real-footage shots to hands and voice-over, update `on_camera`, and edit the
  shots yourself. Say: "Lots of top sellers never show a face." The green-screen needs a person: a colleague can
  stand in, or park it for next week (`calendar/ideas.json`).
- **Green product or green clothes:** green parts disappear. Swap the outfit if they can. A green product: film its
  shots on a table away from the screen (the scene shows them on a card), or we use the AI cut-out after lunch
  (slower) (`automations/green-screen.md` §1).
- **They missed their slot:** ask the station lead for the next free slot, or a slot in the afternoon break.
- **They didn't bring the product:** film the real-footage video tonight; they can drop the files in any time.
  The product-edit goes ahead after lunch anyway. Green-screen: hold the pack or a photo of it on their phone; the
  scene shows the real product photos on cards.
