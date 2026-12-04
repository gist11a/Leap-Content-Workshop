# Recipe: Make a video (after its storyboard is approved)

- **helper:** worker (Sonnet) for the HyperFrames build; runner (Haiku) for transcripts, frame checks and exports.
- **Only for videos whose `storyboard.approved` is true.** Never start a full render without it.
- Build in `videos/<id>/work/`; finished files go to `videos/<id>/exports/`.

## The three video types
1. **real-footage** — their own takes, edited: best moments in storyboard order, hook first, jump cuts, word-by-word
   captions, brand colours, an end card with the product (and price only from `brand/products.json`).
   Runner: `npx hyperframes transcribe "<take>"` (local engine) for each take. Worker: build the composition from the
   takes and the transcript with the `/hyperframes` skills; trim silences and retakes.
2. **product-edit** — product photos and clips + AI B-roll from Module 6 + text overlays + a music bed. Worker builds it
   with HyperFrames (registry blocks for titles and transitions).
3. **paper-cut** — a short animated explainer in a cut-paper look: layered paper shapes, a taped headline, word-by-word
   torn captions, the product photo as a paper cut-out. Worker builds it in HyperFrames (CSS paper textures, shadows,
   stop-motion steps); the script and storyboard may come from papercut-explainer's writing skills if installed.
   (The full papercut-explainer render is Mac-only and heavy: optional, after the workshop.)

## Steps
1. **Draft and check before the full render:** worker builds the draft, then `npx hyperframes snapshot --at <each
   shot's mid-point>` and compares each PNG with the storyboard frame (same framing, text readable inside the middle
   80%, product clear). Fix, then snapshot again. Show the owner 3 of the snapshots: "This is how it looks. Make it?" On YES, set `status` "edited".
2. **Render the main version (hook A):** `npx hyperframes render --quality looks -o "videos/<id>/exports/<id>_A.mp4"`.
3. **Hook variants B and C:** same video, only the first shot's words and on-screen text change. Render each the same
   way (`_B.mp4`, `_C.mp4`). Bonus badge **Hook Lab** when all three exist.
4. **Runner checks each export:** 9:16, 1080×1920, sound present (unless the type is silent), length matches the
   storyboard ±2 s, under 500 MB. Report problems.
5. **Captions file:** worker writes `exports/captions.txt` with one caption **per variant** (A, B, C), each starting with
   that variant's hook line, + 3–5 hashtags; the music credit if a licence asks for one; the AI-label note if `ai_label`
   is true. (Default posting: A on TikTok, B on Instagram, C on YouTube, so each caption matches its video's first line.)
6. Update `video.json`: `exports` (`variant`, `file`, `seconds`), `status` "rendered". Refresh.

## Allowance
One video per type on the day. If the usage bar is past about 70%, render hook A only; B and C can render later
("render my hook variants").
