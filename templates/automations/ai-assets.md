# Recipe: AI images and B-roll with ChatGPT or Gemini (in Claude's browser)

- **helper:** worker (Sonnet), in Claude's browser, on the owner's own ChatGPT or Gemini account (they sign in).
- The worker writes the prompt, types it and presses Generate/Send itself, only for the images the job lists, with the
  owner watching. It never buys credits, changes plans or settings.
- Saves into `videos/<id>/ai/` and records every prompt in `videos/<id>/ai/prompts.json`
  (`{"file", "tool", "prompt", "made_at", "used_in_shot"}`).

## What to make
- **Not storyboard frames:** storyboards use real animated frames (`automations/animated-styles.md` §4).
- **B-roll stills and short clips** for animated mixes and paper-cut mixes (or a cut-away in real footage): hands using the product, the product in a real setting, a
  problem moment (mess, clutter, tired parent), close-ups.
- **Thumbnails / covers:** one per video with space at the top for the hook text.
- **Green-screen background plates** (optional): one 9:16 image of a setting to stand the owner in (their kitchen
  style, a bright studio, a shop counter), with empty space where they stand. No people in it. Realistic place →
  `ai_label` true on that video.

## Prompt rules
- Always attach the real product photo from `brand/product-photos/` and say "keep the product exactly as in the
  photo: shape, colour, logo". If the tool changes the product, don't use that image. Claude's browser can't pick files:
  the worker stops at the attach button and replies `READY_FOR_FILE <photo path>`; the owner picks the photo in the file
  window; then the worker carries on.
- Describe the setting from `brand/brand.json` (market, audience, home type): e.g. "a Malaysian condo kitchen, morning
  window light".
- Vertical 9:16 (or square), photographic (for a paper-cut mix: "a flat paper cut-out, white border, plain background"), no text in the image (text is added in HyperFrames).
- **No real people's likeness**, no celebrities, no competitor products or logos.
- An AI-made person may appear in B-roll, never presenting a first-hand review. If a realistic AI
  person or scene ends up in a finished video, set `ai_label` true on the video.

## Steps
1. Worker opens chatgpt.com or gemini.google.com (the owner's pick). Signed out → `SIGNED_OUT`; puzzle → `VERIFY`.
2. Start one new chat for the job and have the owner attach the product photo once (as above). Then for each image,
   in that same chat: type the prompt, press Generate/Send, wait until it finishes,
   then download it. Move the download into `videos/<id>/ai/` (if the file can't be moved by Claude, ask the owner to
   drag it from Downloads into that folder). Name: `ai-<shot or use>-<NN>.png`.
3. Look at each result: the product unchanged? no extra text? right setting? Redo at most once.
4. Update `prompts.json` and `video.json` → `ai_assets`. Tell the owner what was made, in one line each.
- Keep to about 6 images per video on the day; the owner's ChatGPT or Gemini plan has its own limits.
