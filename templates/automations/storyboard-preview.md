# Recipe: Storyboard preview (before anything is made in full)

Every video gets a preview first: key frames per shot, the character and product, a shot list, a creator profile and
content metadata, shown on `dashboard/storyboard.html#<video-id>`. **Nothing is filmed, generated or rendered in full
until the owner says YES to it.** Changing one shot redraws only that frame.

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
  `frame_prompt` (one sentence: what the preview still shows), `frame` (`storyboard/frame-<NN>.jpg`).
  Green-screen videos also get `scene` (what moves behind and around them) and `position` (left / centre / right).
- `metadata`: `palette` (5–10 hex colours from the brand and the setting), `tags` (5–7 mood words), `platform`,
  `format`, `capture_device`, `lighting`, `typography`, `tone`, `creator`, `location`, `aspect_ratio` "9:16", `time_of_day`.
- `creator_profile`: `persona` (one line) and 3–4 `notes` on delivery and framing.
- Prices, ratings, review counts on screen: only from `brand/products.json`, with its `checked_on` date.

Then set `status` "storyboard", refresh, and tell the owner: "Your preview is ready. Open your dashboard → Pipeline →
<title>." (Or open `dashboard/storyboard.html` for them: Mac `open`, Windows `explorer.exe`.)

## 2. Draw the frames (cheapest source for the video type)
| Video type | Frames come from | Who |
|---|---|---|
| `real-footage` **after filming** | Stills from their takes at each shot's time, `on_screen` text shown by the page | runner (Haiku): `ffmpeg -ss <t> -i "<take>" -frames:v 1 -vf "scale=720:-2" "videos/<id>/storyboard/frame-<NN>.jpg"` |
| `product-edit` | First their product photos as stand-ins (`frames_from` "photos"); HyperFrames snapshots replace them once the draft exists | chat copies photos; then the worker, as for green-screen |
| `green-screen` | Words only until filming (workshop day); then HyperFrames still frames of the scene with their real cut-out. On later videos, a draft scene with a grey "you stand here" silhouette first (`automations/green-screen.md` §1) | worker (Sonnet): build the composition in `work/`, then `npx hyperframes snapshot --at <mid-point of each shot>`; copy the PNGs to `storyboard/frame-<NN>.png` |
| **Filming guide** (before they film) | One still per shot from ChatGPT or Gemini in Claude's browser, using their product photos as reference | worker (Sonnet), Module 6 rules: one image per shot, square or 9:16, the real product, no text in the image |

- The character reference: `storyboard/ref-01…04.jpg` (front, side, back, close-up) only if the owner wants an
  AI-made guide character; otherwise use a photo of whoever films, or leave it empty with a note.
- The product reference: up to 3 photos from `brand/product-photos/`.
- If a frame can't be made (site limit, puzzle check, no footage yet), leave it: the page shows the `frame_prompt` instead.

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
- Frames from footage and HyperFrames snapshots cost almost nothing; AI frames cost one image each on their own
  ChatGPT or Gemini account.
- Never start a full render or a video generation from this recipe.
