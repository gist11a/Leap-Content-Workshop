# Recipe: Video styles (the motion layer, mimic or house-style animation, paper-cut, UGC style, the storyboard animatic)

Every video Content HQ makes is animated. **Footage never goes out plain**, and **a video doesn't need footage**:
not everyone wants to be on camera, and not every idea needs filming.
- **helper:** worker (Sonnet) with the `/hyperframes` skills (`hyperframes-animation`, `hyperframes-registry`,
  `hyperframes-creative`, `media-use`); runner (Haiku) for cut-outs, frames and checks.
- Every `work/` project is open in the editor, HyperFrames Studio (`automations/open-in-studio.md`).
- Built on `knowledge/hook-angle-direction.md` (the 7 beats, the edit checklist), **`knowledge/edit-standard.md` (the
  taste book, cut pass, pacing, easing, sound, review pass and score: read it first)** and `automations/make-video.md`.

## The five directions (`video_type`): the owner picks any three
| `video_type` | Needs filming? | What it looks like | Good for |
|---|---|---|---|
| `real-footage` | Their takes (a face, or only hands and the product) | The takes cut to the beats, with the motion layer (§1) on top | Talk to camera, skits, demos, interviews |
| `green-screen` | A short turn at the venue's green screen | Their cut-out inside an animated scene (`automations/green-screen.md`) | Explainers |
| `ugc` | **No** | **UGC style:** a phone-native, creator-made feel from their product photos, quick cuts, native captions and a voice (§6) | Reviews-style tips, "things I wish I knew", POV, checklists |
| `animated-mix` | **No** | **Fully animated:** a winning reference's rhythm (`look` "mimic", §2) or the brand's own motion-graphics house style (`look` "house", §2b) | Explainers, numbers, comparisons, myth-busters |
| `paper-cut` | **No** | **Paper-cut mix:** cut-paper product and people, torn-paper reveals, stop-motion (§3) | Stories, how-tos, "why it happens" |

Two videos may share a direction only with a different look (e.g. `animated-mix` mimic + `animated-mix` house).

**Every no-filming look meets the craft bar in §2b** (real imagery people connect with, depth, light and texture, a
moving camera, secondary motion). Simple icons on a plain background are a draft, never a finished video.

**Mixes are welcome.** Any real clip (the proof take, hands-and-product B-roll, a voice note) can sit inside an
`animated-mix` or `paper-cut` shot: in a phone frame, a polaroid, a torn-paper window, a split screen. The proof
always stays real: a real clip or a real photo of a real result, whole, never drawn or faked.

## 1. The motion layer (every video with footage)
No plain cuts from one take to the next. Each beat gets motion, and every motion gets a sound:
| Beat | Motion (pick one or two) |
|---|---|
| HOOK | Words slam in one by one (scale 120% → 100%), a punch-in on the first frame (1.0 → 1.15), a whoosh |
| PROBLEM | The problem circled or crossed out, a quick shake or zoom, a red tint, a "❌" sticker |
| WHY | An animated arrow or diagram drawn on beside the speaker, a picture-in-picture close-up, icons popping in |
| HOW | A split screen or step cards (1, 2, 3) sliding in, a magnifier on the detail, a progress line |
| STAKES | A number counting up ("RM 30 a month"), a timer, a warning sticker |
| FIX | The product card slides in with its name and price (price only from `brand/products.json`), a sparkle, a pop |
| PROOF | A running timer or count true to the take, a before/after wipe, ticks drawn on, the call to action bouncing in |
- Throughout: word-by-word captions with the key word in a brand colour; a transition at every beat change (whip,
  zoom-through, light leak, paper wipe); a gentle push-in on talking shots so the frame never sits still.
- Ready-made pieces first: `npx hyperframes catalog` and `npx hyperframes add <block>` (captions, titles, callouts,
  transitions, stickers, lower thirds, counters) from the HyperFrames registry, restyled in the brand's colours and
  fonts. Hand-build only what the registry doesn't have.
- Taste rules: at most one big effect per second; text inside the middle 80% (clear of the app's buttons); the face
  and the product never covered; the proof never cut, sped up or covered (the call to action sits on a band over it).

## 2. Mimic animated mix (`animated-mix`, `look` "mimic")
"Mimic" = copy a winning video's **grammar**, never its content.
1. **Pick the reference:** the owner's pick from the reference library ("Mimic this" on `dashboard/references.html`),
   or the highest `recreate_score` reference whose angle type fits the video's `had`. Write `video.json` → `mimic`:
   `reference_id`, and `grammar` measured from what you saw (first seconds, cover, the reference's `direction`):
   `shot_lengths`, `title_entrance` (how words come in and leave), `transitions`, `palette_roles`, `type_scale`,
   `captions`, `music_tempo`, `sfx`, plus `measured` vs `guessed` notes. One line in `notes` if anything is a guess.
2. **Never copied:** their footage, voice, music, face, logo, words, characters or exact layout. The words come from
   this video's script; the look comes from `brand/brand.json`.
3. **Materials:** product photos with the background removed (`npx hyperframes remove-background <photo>`, local and
   fast on stills; save as `brand/product-photos/cutouts/<name>.png`), moving words, icons, simple charts, Openverse images, AI
   B-roll from Module 6 (only with the owner's YES), their real clips (§ mixes), a voice (their own, an ElevenLabs
   brand voice, or words only).
4. **Build** with HyperFrames (free, local): the `/hyperframes` skills, "From a reference" (`references/look.md`):
   match the shot lengths and entrances from `mimic.grammar`, then the 7 beats and the edit checklist.
   `npx hyperframes snapshot "videos/<id>/work" --no-end --at <t,…>` and compare the rhythm with the reference's notes.
   HyperFrames' own `reverse-any-video` and `style-sampling` are **Pro (paid) features**: never start them; only if
   the owner already pays for HyperFrames Pro and asks.

## 2b. House-style animation (`animated-mix`, `look` "house")
No reference needed: the brand's own look from the taste book. **The bar is a premium brand ad, not an explainer
made of icons.** Flat line icons on a plain page look cheap and nobody connects with them. Every scene must look like
a real moment in the buyer's life, made beautiful by motion design.
- **Real life first (connectable):** each scene is built on a real image of a relatable moment: their product photo
  and cut-out, their own photos (kitchen, floor, hands, packaging), CC0 scene photos from Openverse, or AI B-roll from
  Module 6 (only with the owner's YES). People appear as photo cut-outs of the owner or their hands, or as rich
  illustrated characters with faces and expressions; never stick figures, clip art or emoji as the main subject,
  and never an AI person posing as a customer. Motion graphics go **on top of** the real image: highlights, arrows,
  callouts, a magnified detail, a diagram drawn over the photo, numbers that count up beside it.
- **Craft (every scene):**
  - **Depth:** three layers or more (background, subject, foreground detail) with parallax as the camera moves.
  - **Light and material:** soft gradients, real shadows under objects, a subtle grain or paper texture; no flat
    single-colour shapes on an empty page. Product and props look solid (highlight, shadow, reflection).
  - **A moving camera:** push, pan, orbit or a continuous journey through one world (`/hyperframes-keyframes`;
    blueprints `camera-journey`, `spatial-pan-stations`, `zoom-out-workspace-reveal`), and match cuts or
    velocity-matched transitions between scenes, not a slide-show of separate pages.
  - **Secondary motion:** things overshoot and settle, follow through, react to each other (the foot lands and the
    tile flexes, dust lifts when the mop passes); staggers of 60–120 ms; nothing moves linearly.
  - **Type with weight:** the hook and the numbers are big, set in the taste book's headline font, animated with the
    `kinetic-type-beats` blueprint, not a default fade.
  - **Fill the frame** (`edit-standard.md` §2b): images and scenery bleed to every edge; only text stays in the
    safe zone.
- **How the worker builds it (in this order):**
  1. Read `/hyperframes-creative` (`references/visual-styles.md`, `design-spec.md`, `motion-principles.md`) and write
     a short design spec in `work/DESIGN.md`: the palette roles, the textures, the light direction, the camera plan,
     and which image each scene stands on.
  2. Pick a blueprint per scene from `/hyperframes-animation` (`blueprints-index.md`) and use its techniques (CSS 3D
     transforms, clip-path reveals, SVG path drawing over photos, motion paths); search `npx hyperframes catalog`
     for 3D, transition and chart blocks before hand-building, and restyle what you add.
  3. **Look frame first:** build the hook scene fully, snapshot it and compare it with the craft bar above and with
     a premium reference from the library. If it reads as "icons on a page", redo it before building the rest.
  4. Then the other scenes, keeping the same world, light and camera.
- **Story shape:** a number or a question in the hook over a real problem image ("RM 30 a month on mop pads?"),
  the problem as a real moment, the WHY drawn over the photo (a magnified detail, a cutaway), the HOW as 2–3 steps
  on real images, STAKES as a counter beside the consequence, the product hero shot at FIX (cut-out with real
  shadow and light, name, price from `products.json`), the real proof with the call to action.
- **Consistency:** one world, one light, one camera language, the same product cut-out throughout, one transition
  family (`edit-standard.md` §2).

## 3. Paper-cut mix (`paper-cut`)
A handmade, cut-paper world built in HyperFrames (no extra software).
- **Look:** a paper background (a warm off-white with a soft grain made in CSS/SVG noise), every element a cut-out
  with a 6–10 px white border and a soft shadow, torn-paper edges (an SVG mask), tape strips, handwritten labels,
  hand-drawn arrows and circles. Colours from `brand/brand.json`, slightly muted like printed paper.
- **The product:** their real photo, background removed (§2 step 3), with a white sticker edge. People: a photo
  cut-out of the owner if they want to appear, or simple paper figures (shapes and a face drawn with two dots);
  never an AI-made "real" person.
- **Motion:** stop-motion at 12 steps a second (GSAP `steps()` or times snapped to 1/12 s), a small random tilt
  (±2°) on each step, pieces pushed in from the edges as if by hand, torn-paper wipes between beats, a paper rustle
  or scissor snip for every move (`automations/voice-and-sound.md` §3, or free CC0 sounds).
- **Words:** a voice (best: their own voice note; or the ElevenLabs brand voice) with word-by-word captions on paper
  strips. The optional `papercut-explainer` writing skills (if installed) may draft the narration; the video itself
  is always built in HyperFrames (never that project's own heavy renderer on the day).
- **Proof:** the real proof clip or photo inside a torn-paper window or a polaroid, whole, with the call to action on
  a paper tag.

## 4. The storyboard animatic (preview frames for every video, no AI images)
Storyboards are drawn from **real animated frames**, never from AI-made pictures:
1. The worker builds a quick **draft** in the video's own style in `videos/<id>/work/`: the beats, the words on
   screen, the motion layer, product photos and cut-outs, the brand colours. Where a person will be, a grey
   silhouette with "you here" (or the paper figure, for paper-cut); where footage will go, a grey box with the shot's
   `framing` in words. No full render, no voice yet.
2. `npx hyperframes check "videos/<id>/work" --json` (fix errors), then `npx hyperframes snapshot "videos/<id>/work" --no-end --at <mid-point of each shot>` and copy
   the PNGs to `videos/<id>/storyboard/frame-<NN>.png`; set each shot's `frame`, and `storyboard.frames_from`
   "animatic". (Still `frame-00-at-…` is shot 01: `helpers/worker.md` → Running HyperFrames.)
3. **Open it in the editor:** `automations/open-in-studio.md` §2 (quietly, no browser tab): save `video.json` →
   `studio`, so the storyboard page's **Edit in HyperFrames Studio** button opens this draft on the timeline.
4. **Moving preview** (optional, if the laptop has time): `npx hyperframes render "videos/<id>/work"
   --sdr --quality draft -o "videos/<id>/storyboard/preview.mp4"` and set `storyboard.preview` "storyboard/preview.mp4". The storyboard page
   plays it, and tapping a shot jumps to it. It's a rough draft, not the video: no YES needed, nothing published.
5. **After filming** (real-footage, green-screen): the real takes or cut-outs replace the silhouettes in the same
   draft; snapshot again (`frames_from` "footage"). Before that, footage stills alone are fine as frames
   (`automations/storyboard-preview.md` step 2).
6. Each shot also gets `motion`: one line saying what moves ("words slam in, punch-in, whoosh").

## 5. Checks (before the owner sees it)
- The review pass and the score in `knowledge/edit-standard.md` §9–10 (score 9 or more), then these:
- Every beat has motion; nothing sits still longer than about 2 seconds.
- No product before the FIX shot; the last shot is the real proof, whole, with the call to action on it.
- Text readable on a phone, inside the middle 80%; no copied words, music, logos or faces from the reference.
- `npx hyperframes check "videos/<id>/work" --json` clean; snapshots compared with the storyboard frames and their beats.

## 6. UGC style (`ugc`): looks made by a creator on a phone, needs no filming
The feel of a creator's own phone video, built in HyperFrames from what the owner already has. Honest: it is the
brand talking (the owner's voice or the brand voice), never a fake customer and never an AI person posing as one.
- **Formats** (pick one per video, in the taste book's look): POV text over the product ("POV: you finally fixed your
  sticky floor"), "things I wish I knew" list, the owner's checklist on a phone-notes style screen, "3 mistakes"
  with crossed-out photos, "how I use it" step cards, a reply-to-a-question card (the question rewritten, never a
  real buyer's name or photo).
- **Pictures:** their product photos and cut-outs with fast handheld-style moves (small random drift and 1.0 → 1.08
  punch-ins, never a slow Ken Burns), close-up crops of the label and texture, any real phone clips they have
  (hands, the product in use), AI B-roll from Module 6 only with the owner's YES.
- **Text:** native-looking captions (the app's style: bold sans, white with a dark outline, 2–3 words at a time,
  centre-safe), one hook line on screen from frame 1, a progress feel (1/3, 2/3, 3/3) for lists.
- **Pace:** quicker than other types: a cut every 1.2–1.8 s, no transition effects beyond hard cuts and punch-ins
  (that's what makes it feel native), one or two sounds per beat from the sound pack.
- **Voice:** their own voice note (best), the ElevenLabs brand voice, or text only with music.
- **Proof:** the real proof clip or photo, full screen, last, with the call to action as a native-style caption.
- **The fix shot is a product moment:** the product big (about 50–55% of the frame height), lower-centre, with a soft
  shadow, the price tag and two ticks from `claims_allowed` above it; the voice captions move to the top band for
  this shot so everything fits the safe area (about 660–780 px wide).
- **One text style:** a list counter (1/3) plus the captions; no extra labels that repeat the captions.
