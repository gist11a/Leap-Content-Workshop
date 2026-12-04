# Recipe: Green-screen video (you on the green screen + HyperFrames animations)

The owner films themselves holding their product in front of the **workshop green screen**. Claude removes the green
(FFmpeg), then builds an animated scene around them in HyperFrames: brand-colour background, a big word behind their
head, product photo cards, the price tag, ticks for claims, captions, ending on the proof with the call to action.

- **helpers:** director (Opus) defines it with the other storyboards (Module 3); runner (Haiku) samples the green,
  keys the takes and makes check frames; worker (Sonnet) builds and renders the composition.
- **Video id:** `<date>_green-screen_<product>`. `video_type` "green-screen". Folder `videos/<id>/` as usual.
- Only for videos whose `storyboard.approved` is true. Never render in full without it.

## 1. The storyboard (before filming)
The director writes the storyboard from the video's `had` block like any other (`automations/storyboard-preview.md`
§1): 7 shots, one per beat of `knowledge/hook-angle-direction.md` §5, each with its `beat`, plus `scene` (what moves
behind and around them) and `position` (`left`, `centre`, `right`: where they stand in the frame, so cards can fill
the other side). How the 7 beats look here:
1. **HOOK** — they say the hook to camera; the hook's key word lands huge *behind* their head (hooks B and C get
   their own word).
2. **PROBLEM** — 2–3 short words or icons pop beside them: the problem in the buyer's words. No product yet.
3. **WHY** — the angle drawn beside them: a simple animated diagram, arrow or icon of the cause.
4. **HOW** — the build-up or the mistake drawn step by step on the empty side (a close-up clip on a card also works).
5. **STAKES** — what it costs if ignored: one big number or word (numbers only from `products.json` or the owner).
6. **FIX** — they lift the product; its photo card slides in on the empty side, ticks build one by one (only
   `claims_allowed`), the price tag pops (only from `products.json`).
7. **PROOF** — their proof shot (the `had.proof` clip filmed for real, on a big card beside them, never cut) or the
   product test done live in take 2. The call to action (logo, "Shop now", where to buy) goes on screen over the
   proof, with them still in frame. The video ends on the proof, not the pack.

**Frames (the animatic, `automations/animated-styles.md` §4):** before filming, the worker builds the draft scene
with a grey **"you stand here" silhouette** (an inline SVG shape in their `position`), the big word, the WHY/HOW
drawings and the product cards, and snapshots each shot's mid-point → `storyboard/frame-<NN>.png` (`frames_from`
"animatic"). After the slot, the real cut-out replaces the silhouette in the same draft and the frames are
snapshotted again (Module 5). No AI pictures.

**The slot:** at the workshop each owner has a green-screen slot number (on their name card). Save it in
`green_screen.slot` and put it on the filming card.

**Watch for green in the product or clothes.** If the product, its pack or their outfit is green, say so at
storyboard time: green parts will disappear. Options: film the product shots on a table away from the screen (as
B-roll the scene shows on a card), swap the outfit, or use the AI cut-out instead (§3, step 6).

## 2. Filming at the green-screen station (the card the owner takes)
```
GREEN SCREEN · <title>                       slot <n> · about 5 minutes
──────────────────────────────────
Stand 1–1.5 big steps in front of the green, not touching it. Feet on the tape mark.
Phone upright, at eye level, 1.5 m away, back camera. 1080p 30 fps. Tap your face to lock focus.
The green must fill the whole picture behind you, edge to edge.
No green clothes, nothing shiny. Hair tied back if it's very wispy.
Take 1  Hooks: say hook A, B and C, each twice, looking into the lens.
Take 2  The whole script in one go. Product out of sight; lift it to chest height at the fix line, label to camera.
Take 3  The product alone, held still close to the lens, slowly turned (5 s).
Stand on your <position> side.  2 seconds of quiet before and after each take.
```
The station lead (floor team) films for them on their phone if they like. Files go into DROP FOOTAGE HERE like any
other recording. The footage-inbox recipe sees the green and files them under this video.

## 3. Remove the green (runner, Haiku)
For each take in `videos/<id>/footage/`:
1. **Sample the green** from the top-left corner (1 second in):
   `ffmpeg -v error -ss 1 -i "<take>" -frames:v 1 -vf "crop=iw/10:ih/10:0:0,scale=1:1" -f rawvideo -pix_fmt rgb24 - | od -An -tx1 | tr -d ' \n'`
   → 6 hex digits, e.g. `16c23a`. Not greenish (the corner isn't screen)? Try the top-right corner
   (`crop=iw/10:ih/10:iw*0.9:0`). Save as `green_screen.key_colour`.
2. **Key it** to a see-through video, sound kept (seconds, not minutes):
   `ffmpeg -y -i "<take>" -vf "chromakey=0x<hex>:0.12:0.06,despill=type=green,format=yuva420p" -c:v libvpx-vp9 -pix_fmt yuva420p -auto-alt-ref 0 -b:v 4M -deadline realtime -cpu-used 8 -row-mt 1 -c:a libopus "videos/<id>/work/cutout-<NN>.webm"`
   (`0.12` = similarity, `0.06` = blend; save both in `green_screen`.)
3. **Check frames** over magenta, at 20%, 50% and 80% of the take:
   `ffmpeg -y -c:v libvpx-vp9 -ss <t> -i "videos/<id>/work/cutout-<NN>.webm" -f lavfi -i "color=c=magenta:s=1080x1920" -filter_complex "[1][0]overlay=shortest=1,scale=540:-2" -frames:v 1 "videos/<id>/work/keycheck-<NN>-<k>.jpg"`
   (the `-c:v libvpx-vp9` **before** `-i` matters: it keeps the see-through part.)
4. **Look at the check frames** (you, the chat): magenta all around, person whole.
   - Green fringe or green patches left → similarity up by 0.02 (max 0.25), key again.
   - Holes in the person, hair or product → similarity down by 0.02 (min 0.06), key again.
   - Shadows on the screen stay grey-green → blend up to 0.1.
   At most 3 tries, then step 6.
5. Not 1080×1920 or sideways? Check the rotation tag first (`footage-inbox.md` step 3): a ±90 tag is already upright
   for FFmpeg. Only a take with no tag and width > height gets `transpose=1`; then `scale=1080:-2` before `chromakey`.
6. **Fallback, the AI cut-out** (no clean green, green product, or a take filmed elsewhere):
   `npx hyperframes remove-background "<take>" -o "videos/<id>/work/cutout-<NN>.webm"`. First run downloads about
   170 MB, and it's slow (about 2 frames a second): a 30-second take takes 5–8 minutes. Ask first; run it in the
   background. It can flicker on held products, so prefer the green key whenever it works.
7. Transcript for captions: `npx hyperframes transcribe "<take>" --model small -d "videos/<id>/work"` (local engine,
   never heygen); move `transcript.json` to `footage/take-<NN>.transcript.json` before the next take.
8. Write `green_screen` in `video.json` (method, key colour, similarity, blend, cutouts) and set `status` "recorded" if
   it wasn't yet. Refresh.

## 4. Build the scene (worker, Sonnet, with the `/hyperframes` skills)
One portrait composition (1080×1920, 30 fps) in `videos/<id>/work/`, in this layer order (`data-track-index`):
| Track | What | Notes |
|---|---|---|
| 0 | Background scene | Brand colours (`brand.json` → `colours`), slow drift, gradient or shapes. Or an AI background plate from Module 6 (then `ai_label` true if it looks like a real place). |
| 1 | Big words behind them | The hook word, huge, half hidden by their head is fine (30–55% covered). |
| 2 | **Them**: `<video class="clip" src="cutout-02.webm" data-has-audio="true" data-layout-allow-occlusion …>` | Their voice comes from this clip. Scale so the head sits 25–35% from the top. Move or punch in on beats by animating a wrapper `<div>`, never the clip's opacity. |
| 3 | Product cards, price tag, ticks | Product photos from `brand/product-photos/`; price only from `products.json` with `checked_on`. On the empty side. |
| 4 | Captions | Word-by-word from the transcript, inside the safe zone: not in the bottom 20% or the right-hand 15% (the apps' buttons). |
| 5 | Sound | Sound effects and a music bed if any (`video.json` → `audio`), music quiet under the voice. |

- Use the HyperFrames registry for ready blocks (titles, kinetic type, price tags, transitions) before hand-building.
- Hooks B and C: separate cutouts from take 1, cut in as the first shot.
- `npx hyperframes check` must pass (fix contrast warnings: darker text or a backing shape).
- A background plate made later (Module 6) means one more render of hook A (and B, C if they exist) with it.
- Then follow `automations/make-video.md` from step 1 (snapshots → owner YES → render A, B, C → checks → captions).

## 5. Allowance
One green-screen video on the day. Keying is cheap; the HyperFrames build is the worker's biggest job. If the usage
bar is past about 70%: render hook A only.
