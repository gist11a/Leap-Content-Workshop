# Recipe: Make a video (after its storyboard is approved)

- **helper:** worker (Sonnet) for the HyperFrames build; runner (Haiku) for transcripts, frame checks and exports.
- **Only for videos whose `storyboard.approved` is true.** Never start a full render without it.
- Build in `videos/<id>/work/`; finished files go to `videos/<id>/exports/`.
- **Quality bar: `knowledge/edit-standard.md`** (the taste book `brand/tastebook.md`, the cut pass, pacing numbers,
  easing, library sound on the cut, safe zones, the review pass and the score). Read both before building.
- **Every video is open in the editor** (HyperFrames Studio, `automations/open-in-studio.md`): the owner can change
  anything there, and Claude builds on their edits, never over them.
- **Built on the Hook · Angle · Direction template** (`knowledge/hook-angle-direction.md`): the shots follow the
  storyboard's beats (hook, problem, why, how, stakes, fix, proof). The product only from the FIX shot on; the last
  shot is the PROOF, kept whole (one real take, never cut, never sped up).

## The edit checklist (every video, every type)
1. **Word-by-word captions**, inside the safe zone, checked against `script.md`.
2. **A close-up or a graphic on WHY and HOW** (a punch-in, a drawn arrow or diagram, a close-up clip).
3. **A sound effect or sticker every few seconds** (whoosh, pop, ding, an emoji sticker) to hold attention; sound
   effects from `video.json` → `audio` or free CC0 ones (`automations/voice-and-sound.md` §3).
4. **On-screen timer or numbers when the proof is timed** (a running clock, "0:10", a count), true to the take.
5. **End on the proof, not the pack:** the call to action goes on screen over the proof shot; no product pack shot
   or end card after it. The brand's look (logo, colours, "Shop now") sits on the proof.
6. **Export every hook version** (A, B, C), each opening with its own hook family.

7. **Nothing plain:** the motion layer on every beat (`automations/animated-styles.md` §1), a transition at every
   beat change, and a sound on every motion.

## The five video types (directions)
1. **real-footage** — their own takes (a face, or only hands and the product), cut to the beats, hook first, jump
   cuts, **with the motion layer on top** (animated-styles §1): words slamming in, punch-ins, arrows and diagrams on
   WHY/HOW, step cards, counters, the product card with its price at FIX (price only from `brand/products.json`),
   ending on the proof take with the call to action over it.
   Runner: `npx hyperframes transcribe "<take>" --model small -d "videos/<id>/work"` (local engine) for each take, moving
   each `transcript.json` to `footage/take-<NN>.transcript.json` before the next. Worker: **the cut pass first**
   (`edit-standard.md` §4: best take, silences over 0.35 s, stutters and false starts out, cut straight after the
   hook), then the composition with the `/hyperframes` skills.
2. **green-screen** — the owner on the workshop green screen, holding the product, with an animated HyperFrames scene
   around them (big word behind their head, the WHY/HOW drawn beside them, product cards at FIX, price tag, ticks,
   captions, the proof on a card with the call to action). Keying and the scene build: `automations/green-screen.md`.
3. **ugc** (no filming) — UGC style: a phone-native, creator-made feel from their product photos, quick cuts, native
   captions, an honest brand voice (never a fake customer): `automations/animated-styles.md` §6 (`ugc_format`).
4. **animated-mix** (no filming) — fully animated: `look` "mimic" copies a winning reference's rhythm
   (`video.json` → `mimic`, animated-styles §2) or `look` "house" uses the brand's own motion-graphics style
   (animated-styles §2b); product cut-outs, moving words, icons, charts, any real clips they have, AI B-roll from
   Module 6 if approved, and a voice.
5. **paper-cut** (no filming) — a cut-paper world: product cut-outs with white edges, paper figures or a photo
   cut-out of the owner, torn-paper reveals, stop-motion, paper sounds, a voice with captions on paper strips:
   `automations/animated-styles.md` §3.
- Mixes: a real clip can sit inside a ugc, animated-mix or paper-cut shot (phone frame, polaroid, torn-paper window); the
  proof is always a real clip or a real photo, whole.
- Voiceovers and sound effects (optional): `automations/voice-and-sound.md` (ElevenLabs, free credits, priced first). Every audio file goes in `video.json` → `audio`.

## Steps
1. **Draft and check before the full render:** worker builds the draft, then `npx hyperframes snapshot "videos/<id>/work" --no-end --at <each
   shot's mid-point>` and compares each PNG with the storyboard frame (same framing, text readable inside the middle
   80%, product clear, the shot's `motion` there) **and with its beat**: no product before the FIX shot; WHY/HOW have a close-up or graphic;
   the last snapshot is the proof with the call to action on it (not a pack shot). Go through the edit checklist,
   then the **review pass** (runner, Haiku: every line of the edit list keep / cut / move, `edit-standard.md` §9)
   and the **score** (§10, 9 or more, saved in `video.json` → `quality`). A draft or test render changes nothing:
   `status` moves to "edited" only on the owner's YES and to "rendered" after the real export (step 6).
   Fix, then snapshot again. Make sure the video's editor is open (`automations/open-in-studio.md` §2; it reloads by
   itself). Show the owner 3 of the snapshots and the editor link: "This is how it looks. Play it or change anything
   in your editor. Make it?" On YES, set `status` "edited". If they edited in the editor first: open-in-studio §4
   (check, snapshot the changed shots) before the render.
2. **Render the main version (hook A):** `npx hyperframes render "videos/<id>/work" --sdr --quality looks -o "videos/<id>/exports/<id>_A.mp4"`.
3. **Hook variants B and C:** same video, only the first shot's words and on-screen text change, each from its own
   `family` in `hook_variants` (e.g. A call-out, B question, C proof-first: a proof-first hook opens on the proof
   footage with no words, then its line). The body stays the same, so results compare the families fairly. Render
   each the same way (`_B.mp4`, `_C.mp4`). Bonus badge **Hook Lab** when all three exist.
4. **Runner checks each export:** 9:16, 1080×1920, sound present (unless the type is silent), length matches the
   storyboard ±2 s, under 500 MB. Report problems.
5. **Captions file:** worker writes `exports/captions.txt` with one caption **per variant** (A, B, C), each starting with
   that variant's hook line, + 3–5 hashtags; the music credit if a licence asks for one; "Voice: ElevenLabs" if an
   ElevenLabs file is in it; the AI-label note if `ai_label`
   is true. (Default posting: A on TikTok, B on Instagram, C on YouTube, so each caption matches its video's first line.)
6. Update `video.json`: `exports` (`variant`, `file`, `seconds`, and the hook's `family`), `status` "rendered". Refresh.

## Allowance
Three videos on the day (one angle, three directions). If the usage bar is past about 70%, render hook A only; B and C can render later
("render my hook variants").
