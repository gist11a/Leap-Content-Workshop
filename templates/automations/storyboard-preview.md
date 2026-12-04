# Recipe: Storyboard preview (before anything is made in full)

Every video gets a preview first: key frames per shot, the character and product, a shot list, a creator profile and
content metadata, shown on `dashboard/storyboard.html#<video-id>`. **Nothing is filmed, generated or rendered in full
until the owner says YES to it.** Frames are real animated frames (HyperFrames snapshots or footage stills), never AI pictures. Changing one shot redraws only that frame.

## 1. Define it (director, Opus — one call per video, or one call for up to 3 videos)
Job for the director (`helpers/director.md`): read `knowledge/hook-angle-direction.md`, the video's `had` block and
`hook_variants` in `videos/<id>/video.json`, its angle in `research/angle-bank.json` (by `had.angle_id`),
`brand/brand.json`, `brand/voice.md`, `brand/products.json`, the chosen references in `research/references.json` (by
id; for how it's filmed, not what's said) and `analytics/learnings.md`; write the `storyboard` block, `hook_variants`
(3), `angle`, `seconds` and `title` into `videos/<id>/video.json` (shape: `tools/video.template.json`).
- **The `had` block is the basis.** If it's empty (a video made outside Module 2), fill it first from the angle bank
  (problem, angle, angle_type, persona, proof), then storyboard it. No proof the owner can film → pick another angle.
- **Shots follow the 7 beats** (template §5): 7–9 shots, 15–45 seconds in all, in beat order, each with its `beat`
  (hook, problem, why, how, stakes, fix, proof; HOW may take two shots). Seconds scaled from the §5 table.
- **Problem first, product last:** the product appears only from the FIX shot on, never in the first 4 seconds.
- **The last shot is the PROOF** (`had.proof`): filmed for real, one take, never cut, never faked. Its `action` says
  "one real take, never cut"; the call to action goes on screen over the proof, not on a pack shot after it.
- **Hooks:** `hook_variants` A, B, C keep the families already chosen (each different). The director may sharpen
  `first_words` and `on_screen`, never change a `family` (none chosen yet? pick three different families from §2,
  using the angle bank's hook ideas and `analytics/learnings.md`). Shot 01 (`beat` hook) uses hook A; its first frame shows the
  problem or the proof, with the same words on screen.
- Videos made from one angle in different directions share the same `had` and proof; only the format changes.
- Each shot: `n`, `beat`, `duration`, `framing` (selfie MCU, MS, OTS, ECU, top-down…), `camera` (which phone camera, handheld
  or propped), `action`, `say` (the spoken line, in the brand's voice and language mix), `on_screen` (text on screen),
  `frame_prompt` (one sentence: what the frame shows), `motion` (one line: what moves, from
  `automations/animated-styles.md` §1), `frame` (`storyboard/frame-<NN>.png`).
  Green-screen videos also get `scene` (what moves behind and around them) and `position` (left / centre / right).
- `metadata`: `palette` (5–10 hex colours from the brand and the setting), `tags` (5–7 mood words), `platform`,
  `format`, `capture_device`, `lighting`, `typography`, `tone`, `creator`, `location`, `aspect_ratio` "9:16", `time_of_day`.
- `creator_profile`: `persona` (one line) and 3–4 `notes` on delivery and framing.
- Prices, ratings, review counts on screen: only from `brand/products.json`, with its `checked_on` date.

Then set `status` "storyboard", refresh, and tell the owner: "Your preview is ready. Open your dashboard → Pipeline →
<title>." (Or open `dashboard/storyboard.html` for them: Mac `open`, Windows `explorer.exe`.)

## 2. Draw the frames (real animated frames, never AI pictures)
Storyboard frames are **HyperFrames snapshots of a quick draft in the video's own style** (the animatic,
`automations/animated-styles.md` §4) or stills from real footage. No ChatGPT or Gemini pictures in storyboards.
| Video type | Frames come from | Who |
|---|---|---|
| `real-footage` **before filming** | Animatic: the motion layer, words on screen, product photos, a grey "you here" silhouette and a grey box for each take | worker (Sonnet): build the draft in `work/`, `npx hyperframes snapshot "videos/<id>/work" --no-end --at <mid-point of each shot>`, copy to `storyboard/frame-<NN>.png` |
| `real-footage` **after filming** | Stills from their takes at each shot's time (fast), then the same animatic with the real takes in it | runner (Haiku): `ffmpeg -ss <t> -i "<take>" -frames:v 1 -vf "scale=720:-2" "videos/<id>/storyboard/frame-<NN>.jpg"`; worker re-snapshots once the edit is built |
| `green-screen` | Animatic of the scene with a grey "you stand here" silhouette; after the slot, the same scene with their real cut-out (`automations/green-screen.md` §1, §4) | worker (Sonnet), as above |
| `animated-mix` | Animatic in the mimicked style with their product cut-outs (`animated-styles.md` §2) | worker (Sonnet), as above |
| `paper-cut` | Animatic in paper: product cut-outs, paper figures, torn paper (`animated-styles.md` §3) | worker (Sonnet), as above |

- One worker job builds all the animatics of a batch, one after another (never two renders or snapshots at once).
  Set `storyboard.frames_from` "animatic" (or "footage"), each shot's `frame` and its `motion` (one line).
- **Moving preview (optional):** `npx hyperframes render "videos/<id>/work" --sdr --quality draft -o "videos/<id>/storyboard/preview.mp4"`,
  then `storyboard.preview`. A rough draft for the owner to watch; skip it when time or the laptop is short.
- On camera: `character.refs` only real photos of whoever films (or none, with a note: "hands only", "nobody on
  camera"). Never an AI-made person.
- The product reference: up to 3 photos from `brand/product-photos/`.
- If a frame can't be made yet, leave it: the page shows the `frame_prompt` words instead.

## 3. Show it and ask
1. Refresh, then show the board link and a 3-line summary: shots and length, the three hooks (each a different
   kind of opening), and the proof shot.
2. Add an approval: `{"id": "S<n>", "topic": "storyboard", "what": "Storyboard for <title> (<shots> shots, <s> s)",
   "video_id": "<id>", "status": "waiting"}`.
3. They answer:
   - **YES** → `storyboard.approved` true, `approved_at` now, `status` "approved", approval "approved". Then (and only
     then) film or make it in full.
   - **"change shot 04: …"** → the director only if it changes the angle, the proof or the beats; otherwise edit that
     shot yourself (same `beat`; the product stays at FIX, the proof stays last and uncut), redraw only frame 04,
     refresh, ask again.
   - **NO** → `status` back to "idea", note why in `notes`.

## 4. Cost rules
- At most one director call per video for the first version; small changes don't need the director.
- Footage stills and HyperFrames snapshots cost almost nothing and use no image credits. A draft preview render takes
  a minute or two of the laptop's time, no allowance.
- Never start a full render or a video generation from this recipe.
