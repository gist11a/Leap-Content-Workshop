# Module 3 · Scripts, storyboards + your filming guide (about 35 minutes)

**They get:** a storyboard preview for each of today's three videos, approved by them, a script for each, and a
filming list to use at lunch and at their green-screen slot.
**Files touched:** `videos/<id>/video.json` (storyboard, hooks, `green_screen.slot`, `mimic`), `videos/<id>/storyboard/`,
`videos/<id>/work/` (the draft animatics), `videos/<id>/script.md`, `approvals.json`, `progress.json`, `<HQ>/CLAUDE.md`.
**Recipes:** `<HQ>/automations/storyboard-preview.md`, `<HQ>/automations/animated-styles.md` (§1 motion layer, §2
mimic, §3 paper-cut, §4 the animatic) and `<HQ>/automations/green-screen.md` §1–2. Read them now. **The basis:** `<HQ>/knowledge/hook-angle-direction.md`
(§2 hook families, §5 the 7 beats). Every storyboard is built from its video's `had` block, not from a reference.
**Helpers and Opus calls:** **director (Opus) once**, for all three storyboards · worker (Sonnet) builds the three
draft animatics and snapshots their frames, then writes the scripts · runner (Haiku) cuts out product photos, refreshes.
**No AI pictures in storyboards:** every frame is a real animated frame (HyperFrames snapshot) or, later, a footage still.
**Gate at the end:** `module4`, then lunch (they film).

Follow START.md's rules all the way through: short messages, lettered menus, one question at a time, no tech words.
This module is tight on time: start helpers in the background and keep talking while they work.
The three videos are the ones Module 2 made (`videos/*/video.json` with `status` "idea"). Call them by their titles.
They are **one angle × three directions** (real-footage, green-screen and a no-footage one: animated-mix or
paper-cut; or hands-demo, animated-mix and paper-cut if nobody is on camera): the same `had` block (problem,
angle, persona, proof) in three formats, each with hooks A/B/C from three different hook families.

---

## Step 1 · Open the module (one message)

`progress.json` → `current` 3. Card:
```
MODULE 3 OF 9 · SCRIPTS, STORYBOARDS + FILMING GUIDE
──────────────────────────────────
YOU GET: three storyboards you approve, and a list to film at lunch
```
Say, short:
- "Before anything is filmed or made, you see a **storyboard**: one moving frame per shot, the words, the timing."
- "Like a film director's plan. Change a shot here and it costs nothing. Change it after filming and it costs an hour."
- "Nothing is made in full until you say YES to its storyboard."
- "Reply YES when you're ready."

## Step 2 · Director call: three storyboards in one go (Opus, the only one this module)

Say: "My senior helper is drawing up all three storyboards now. About two minutes."
**Director (Opus)**, `helpers/director.md` + the job = the text of `automations/storyboard-preview.md` **step 1, for
all three videos in this one call** (ids: `<the three ids>`), with these additions:
> - real-footage: shots one person films in 10 minutes in one place, following `brand.json` → `on_camera` (hands
>   only or product only if that's what they chose). Every shot gets a `motion` line from the motion layer
>   (`automations/animated-styles.md` §1): footage never sits plain. `character.note` says who films.
> - animated-mix: write `mimic` (the reference's grammar, §2) from the picked reference's labels; shots built from
>   their product cut-outs, moving words, icons and charts in that rhythm, no footage except the proof clip. Name
>   the photo each shot uses in `frame_prompt`.
> - paper-cut: the paper world (§3): product cut-outs with white edges, paper figures (or a photo cut-out of the
>   owner, if they appear), torn-paper reveals between beats, a voice; no footage except the proof clip.
> - green-screen: 7 shots, one per beat, each with `scene` and `position` (`automations/green-screen.md` §1). Filmed in 3 takes
>   in a 5-minute slot: the hooks, the whole script (product lifted at the FIX line), the product alone. If the product, its pack or their usual outfit is green, say so in `notes`.
> - `product_refs`: up to 3 paths from the product's `photos`.
> - **Build every storyboard from its `had` block** (`knowledge/hook-angle-direction.md` §5): 7–9 shots in beat
>   order, each with its `beat` (hook, problem, why, how, stakes, fix, proof; HOW may take two shots). Problem first;
>   the product appears **only from the FIX shot on**, never in the first 4 seconds. The **last shot is the PROOF**:
>   the `had.proof`, filmed for real in one take, never cut, never faked; its `action` says "one real take, never
>   cut"; the call to action goes on screen over it. Seconds scaled from the §5 table to `seconds`.
> - The proof is filmed **once at lunch** (with the real-footage takes) and ends all three videos: the animated-mix
>   or paper-cut uses that clip as its last shot (in a phone frame, polaroid or torn-paper window); the green-screen shows it on a big card beside them (or they do the test live
>   in take 2, if it fits at the station).
> - `hook_variants`: keep Module 2's A, B and C and **their families**. You may sharpen the words and the on-screen
>   text; never change a family, and never add a hook the body doesn't pay off.

Then set each `status` "storyboard", refresh, and tell them one line per video: shots, seconds, the hook.
Then one line: "Same angle, three ways: that's how one idea becomes many videos."

## Step 3 · Draw the frames: real animated frames (runner, then one worker)

Say: "Now my helper draws your storyboards as **moving frames**: your words, your product, the animations, exactly
the look of the finished video. No AI pictures. About 10 minutes for all three."
1. **Runner (Haiku)**, `helpers/runner.md` + the job:
   > Cut out the product for the animatics: for up to 3 photos in `brand/product-photos/` (the ones in the three
   > videos' `product_refs`), run `npx hyperframes remove-background "<photo>" -o "brand/product-photos/cutouts/<name>.png"`
   > (local, a few seconds each). Never move or delete the originals. Reply with the cut-out paths.
2. **Worker (Sonnet)** in the background, `helpers/worker.md` + `/hyperframes` skills + the job:
   > For each of `<the three ids>`, one after another, build a quick **animatic** in `videos/<id>/work/` per
   > `automations/animated-styles.md` §4: the beats and timings from the storyboard, the words on screen, each shot's
   > `motion`, the brand colours and fonts, the product cut-outs from `brand/product-photos/cutouts/` (only from the
   > FIX shot on). real-footage: a grey "you here" silhouette (or grey hands) and a grey box where each take goes.
   > green-screen: the scene with a grey "you stand here" silhouette at each shot's `position` (green-screen §1).
   > animated-mix: the mimicked rhythm from `mimic.grammar`. paper-cut: the paper look and stop-motion (§3). The proof
   > shot: a grey box "your proof clip" for now. `npx hyperframes check "videos/<id>/work" --json` (fix errors), then
   > `npx hyperframes snapshot "videos/<id>/work" --no-end --at <mid-point of each shot>`; copy each PNG to `videos/<id>/storyboard/frame-<NN>.png`,
   > set each shot's `frame` and `storyboard.frames_from` "animatic". If time allows, `npx hyperframes render "videos/<id>/work"
   > --sdr --quality draft -o "videos/<id>/storyboard/preview.mp4"` and set `storyboard.preview`. Open each draft in the
   > editor, quietly (`automations/open-in-studio.md` §2 with `--no-open`; ports 3101, 3102, 3103) and save
   > `video.json` → `studio`. Refresh after each video.
   > **No full render, no voice, no AI images.** Reply with the frame paths per video.
   These drafts are reused in Module 5, so the work isn't lost.
3. While it works, keep talking: Step 4's teaching lines, or the filming card (Step 6) for the real-footage video.
   If the worker runs past 12 minutes, show the storyboards with the frames that exist (the rest show their words).

## Step 4 · Show the storyboards and get a YES per video

1. Refresh, then open the storyboard page in their normal browser: Mac `open "<HQ>/dashboard/storyboard.html"`;
   Windows `explorer.exe "<HQ in Windows form>\dashboard\storyboard.html"`. It lists the three videos.
2. Add three approvals to `approvals.json`: S1, S2, S3, as the recipe's step 3.2 says.
3. Teach it, short:
   - "Click a video. Each card is one shot: a real frame of the video, the words to say, the text on screen, how long."
   - "Grey shapes are where you or your footage go. After lunch, the real you replaces them."
   - "On the right: three hook ideas, each a different kind of hook, and who's on camera."
   - "**Edit in HyperFrames Studio** opens this draft in your own video editor. We'll tour it before lunch."
   - "The last shot is the **proof**: the moment that shows it's true. You film it for real, in one go."
   - "Happy? Say **YES to the storyboard** (or press the copy button on the page and paste it here)."
   - "Want a change? Say **change shot 04: …**, e.g. 'change shot 04: show the refill pack, not the box'."
4. Show each video as soon as its frames are in (the worker refreshes after each one); if there's a **Moving
   preview** on the right, press play, or tap a shot to jump to it. Press **Cmd+R / Ctrl+R** on the page after each change.
5. Their answers, as the recipe's step 3.3 says:
   - **YES** → `storyboard.approved` true, `approved_at`, `status` "approved", approval "approved". "✓ Approved."
   - **change shot NN** → edit that shot yourself (no second director call this module), keeping its `beat`. Never
     move the product before the FIX shot or cut the proof; if they ask, say why in one line ("Buyers stay for the
     problem; the product lands better after it."). Redraw only that frame:
     edit the animatic for that shot (you, or the same worker if it's a bigger change; read the files first, in
     case they changed something in the editor), snapshot only that shot, refresh, ask again.
   - **NO** → `status` "idea", note why. Ask what's wrong in one line (the hook, the person, the look). Rewrite it
     yourself from the same `had` block, changing one thing (the persona, or the look of another reference they
     picked), then show it again. Keep it to one redo; time is short.

## Step 5 · Scripts (worker, one job for all three)

Once all three have a YES (two is fine if one was parked), and the frames worker has finished:
**Worker (Sonnet)**, `helpers/worker.md` + the job:
> For each approved video in `<ids>`, write `videos/<id>/script.md` from its storyboard and `brand/voice.md`:
> the title, length and the angle in one line (from `had`); the three hooks (A, B, C) as first words + on-screen
> text, each with its family; then **beat by beat** with seconds (HOOK 0–2 s, PROBLEM 2–4 s, WHY, HOW, STAKES,
> FIX, PROOF: the video's own timings): what we see, **what to say** (short, natural, easy to say in one breath, in
> their language mix), text on screen; the call to action on the PROOF beat. Green-screen is beat by beat too: they
> speak to camera. Then a **Filming guide** section: each take (what, where, how long, which camera; green-screen:
> its 3 takes from `automations/green-screen.md` §2), the **PROOF take marked "one take, don't stop, never cut"**
> (filmed once, used by all three videos), and a product B-roll list (close-up, hands, in use, 5 seconds each).
> No claim or number that isn't in `brand/products.json` or `claims_allowed`.

Writing the script doesn't move the status (it stays "approved"). Refresh when done.

## Step 6 · Your filming guide (a card per video, then the phone settings)

The real-footage card (filmed at lunch), from the script's Filming guide, EXAMPLE:
```
FILM AT LUNCH · WHY FLOORS STAY STICKY (real footage)
──────────────────────────────────                                    (EXAMPLE)
Take 1  HOOK: "Still mopping with the same bucket water?"   kitchen · 2 s · front camera
        Say it 3 times. Then hooks B and C once each.
Take 2  PROBLEM + WHY: sticky foot, the grey mop water   kitchen floor · 8 s · back camera, low
Take 3  FIX: you holding Clean MAX, one swipe             kitchen · 5 s · front camera
Take 4  PROOF: white cloth on the floor, grey, then clean  kitchen floor · 8 s · back camera
        ★ ONE TAKE, DON'T STOP, NEVER CUT. All three videos end on this.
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
Take 2  The whole script in one go. Lift Clean MAX to chest height at the fix line
Take 3  Clean MAX alone, held still close to the lens, slowly turned (5 s)
Stand on your left side · 2 seconds of quiet before and after each take
Proof   your cloth clip from lunch plays on a big card beside you: point at it
```
Say: "No green clothes: green disappears on screen. Wipe the lens first. The station lead at the green screen can
film it on your phone for you."
For the no-footage video (animated-mix or paper-cut): nothing to film. Its last shot is the same proof take from
lunch, and any hands-and-product clips they get are a bonus. Say: "Your third video is made from your photos. The
voice for this one we choose after lunch: a voice note of your own, an ElevenLabs voice, or words on screen. If you like, record a
voice note of the line at lunch too."

Then the phone settings, once:
```
PHONE SETTINGS
──────────────────────────────────
Hold it upright (vertical) · video at 1080p, 30 fps · iPhone: Camera → HDR Video off
Wipe the lens with your shirt first
Face a window for light · a quiet room, fan and aircon off
Film the shots in the order on the card · 2 seconds of quiet before and after each
```
Say:
- "The ★ shot is the proof. It's the most important shot of the day: film it for real, in one go."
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

- **The animatics are slow** (an older laptop, the worker past 12 minutes): show what exists; shots without a frame
  show their words, which is enough to film from. Skip the moving preview. Never start a full render here.
- **A product cut-out looks wrong** (bits of background, a missing corner): use the photo as it is on a white card
  for now; fix the cut-out in Module 5.
- **They don't like any of the three ideas:** keep the one they like most, redo one from a picked reference yourself,
  and park the third for next week (`calendar/ideas.json`). Two approved videos is fine for today.
- **They're shy on camera:** switch the real-footage shots to hands and voice-over (`hands-demo`), update
  `on_camera`, and edit the shots yourself. Say: "Lots of top sellers never show a face." Swap the green-screen for
  the other no-footage look (paper-cut or animated-mix): copy its `had` and hooks into a new card, the director isn't
  needed. Or a colleague stands in at the green screen.
- **Green product or green clothes:** green parts disappear. Swap the outfit if they can. A green product: film its
  shots on a table away from the screen (the scene shows them on a card), or we use the AI cut-out after lunch
  (slower) (`automations/green-screen.md` §1).
- **They missed their slot:** ask the station lead for the next free slot, or a slot in the afternoon break.
- **The proof doesn't show clearly** (the cloth barely changes, bad light): film it once more by a window. Never
  speed it up, cut it or fake it. Still unclear → say so in one line; the videos end on the FIX with no proof claim
  (note it in each `video.json` → `notes`), and the angle goes back to the director next Monday.
- **They didn't bring the product:** film the real-footage video tonight; they can drop the files in any time.
  The no-footage video goes ahead after lunch anyway. Green-screen: hold the pack or a photo of it on their phone; the
  scene shows the real product photos on cards.
