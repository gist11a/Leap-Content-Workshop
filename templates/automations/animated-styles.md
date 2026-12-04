# Recipe: Animated styles (the motion layer, the mimic animated mix, the paper-cut mix, the storyboard animatic)

Every video Content HQ makes is animated. **Footage never goes out plain**, and **a video doesn't need footage**:
not everyone wants to be on camera, and not every idea needs filming.
- **helper:** worker (Sonnet) with the `/hyperframes` skills (`hyperframes-animation`, `hyperframes-registry`,
  `hyperframes-creative`, `media-use`); runner (Haiku) for cut-outs, frames and checks.
- Every `work/` project is open in the editor, HyperFrames Studio (`automations/open-in-studio.md`).
- Built on `knowledge/hook-angle-direction.md` (the 7 beats, the edit checklist) and `automations/make-video.md`.

## The four directions (`video_type`)
| `video_type` | Needs footage? | What it looks like | Good for |
|---|---|---|---|
| `real-footage` | Their takes (a face, or only hands and the product) | The takes cut to the beats, with the motion layer (§1) on top | Talk to camera, skits, demos, interviews |
| `green-screen` | A 5-minute slot at the venue | Their cut-out inside an animated scene (`automations/green-screen.md`) | Explainers |
| `animated-mix` | **No** | **Mimic:** a winning reference's rhythm and look (§2) with their product photos, moving words, icons, charts and a voice | Anyone, and brands where nobody wants to be on camera |
| `paper-cut` | **No** | **Paper-cut mix:** cut-paper product and people, torn-paper reveals, stop-motion (§3) | Stories, how-tos, myth-busters, "why it happens" |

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

## 2. Mimic animated mix (`animated-mix`)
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
- Every beat has motion; nothing sits still longer than about 2 seconds.
- No product before the FIX shot; the last shot is the real proof, whole, with the call to action on it.
- Text readable on a phone, inside the middle 80%; no copied words, music, logos or faces from the reference.
- `npx hyperframes check "videos/<id>/work" --json` clean; snapshots compared with the storyboard frames and their beats.
