# The edit standard (read before every build, every type)

Why this exists: AI edits look like everyone else's ("AI slop") when they have no taste file, no real cut pass, no
pacing numbers, default kinetic text, synthetic-sounding effects and no review. Every video in Content HQ follows the
rules below, on top of the 7 beats (`knowledge/hook-angle-direction.md`) and the look of its type
(`automations/animated-styles.md`). Sources: a study of creators who edit with Claude + HyperFrames (the "taste
book", the cut pass, numeric pacing, easing, library sound, storyboard first, a line-review pass, safe zones).

## 1. The taste book (`brand/tastebook.md`): read it first
Written once in Module 2 (worker, `automations/tastebook.md`) from the 3–5 references the owner picked and the videos
they love, then updated by the weekly learnings. **Inspired by them, never a copy.** It fixes, in numbers:
- **Cut length** (default 1.8 s; from the references' `cuts_per_10s`), when to punch in (on the key word, the
  number, the punchline), the longest any shot may sit still (3 s; the proof is the only exception).
- **Captions:** case, size, position (default: the lower-middle band, about y 880–1050 of 1920), how many words at
  a time (2–3), which words get the brand colour (the problem word, the number, the product name), one caption
  style for the whole video, in two versions: on photos and footage, white with a dark outline; on light animated
  backgrounds, ink with a white outline. Brand colours too light to read as text on the background (e.g. a bright
  amber on near-white) get a darker text version in the taste book. Centred on the safe area (about x 510), no two-line wraps (2 words, or smaller).
- **Type system:** one headline font + one body font from `brand.json` → `fonts`, three sizes at most (a fourth,
  small one only for a label like "SAMPLE"; a hero number in a hook may go to 240–300 px). Only the weights HyperFrames bundles resolve by name (e.g. Inter 400,
  700, 900); any other font or weight needs its file in `assets/fonts/`.
- **Colour roles:** background, text, accent, the "problem" colour, the "fix" colour (used only for the fix and the
  product, so badges and icons elsewhere are ink or accent); one colour treatment for all footage.
- **Transitions:** at most two kinds per video (e.g. a whip and a punch-in), always on a beat change.
- **Music and sound:** tempo and mood, and a sound for **every kind of move**: word slam, sticker or counter, step
  card or stamp, product slide, price tag, tick, the call-to-action band, and a riser that **ends on** the cut into
  the proof (paper rustle for paper-cut).
- **Hook style:** what the first frame shows and how the first words arrive.
No taste book yet (an older Content HQ)? Write one now (§1 recipe) before building anything.

## 2. One story, one look (consistency)
- **One story:** the hook asks the question the proof answers. Each beat earns the next (problem → why → how →
  stakes → fix → proof). Nothing on screen that isn't part of the story.
- **One persona and one voice** across the whole video: the same person, hands, paper figure or narrator; the same
  voice from start to end.
- **One product look:** the same cut-out, angle and colour every time it appears; never a different pack.
- **One type system, one caption style, one colour treatment, one icon style** (all from the taste book). **One
  text style on screen at a time:** labels and chips must not repeat what the captions are saying; a list counter
  (1/3, 2/3, 3/3) and two short claim ticks on the FIX (from `claims_allowed`) are fine. Footage
  from different places gets the same grade (`npx hyperframes media-treatment --capabilities`, then one preset for
  every clip).
- Three videos on one angle share the same proof and the same brand look: they must look like one brand.

## 2b. Composition (animated and photo scenes)
- **Fill the frame.** The safe zone is for text and key details only: pictures, shapes, scenery and backgrounds fill
  the whole 1080×1920 frame and bleed off its edges, including the bottom third under the apps' buttons. The main
  element of each scene is big (about 50–60% of the frame height), centred around y 800–1000. Never a half-empty
  frame of plain background; a background texture stays faint (10–20%) and matches the subject (tile lines for
  floors, not a sci-fi grid).
- Numbers agree everywhere: what the voice says, the caption and any counter show the same number, and every number
  has a source (`products.json`, the owner, or plain arithmetic said on screen).
- A counter's first frame already shows a strong number (it's the cover); count up to it, or start near it.

## 2c. Craft (what makes it look premium, not "AI slop")
- **Real imagery people connect with:** a real product, real hands, a real room, a real moment from the buyer's day;
  graphics add meaning on top. Never icons or clip art as the main subject.
- **Depth, light, texture:** layers with parallax, soft shadows and gradients, a little grain; no flat shapes on an
  empty page.
- **A camera with intent:** it pushes, pans or travels through one world; scenes connect with match cuts.
- **Secondary motion:** overshoot and settle, follow-through, objects reacting to each other.
- **Look frame first:** the hook scene is finished and checked against this list before the rest is built.

## 3. The hook (0–2 s)
- The first frame is already a hook: the problem or the proof on screen, plus the hook words, readable as a cover.
- No logo intro, no fade from black, no "hi guys". The words land in the first 0.5 s. At most two moves in the first
  second (e.g. the word slam and a punch-in); a sticker comes after 1 s.
- **Cut straight after the spoken hook** to the problem shot: no pause.
- Hooks A, B, C change only these first 2 seconds (`hook_variants`), each from a different family.

## 4. The cut pass (footage only: before any graphics)
1. `npx hyperframes transcribe … --model small` (word timestamps). Pick the best take of each line (clearest,
   fewest stumbles); note the take in `video.json` → `footage`.
2. Cut silences over 0.35 s, stutters, false starts, repeated lines and "ummm"; keep breaths short. A jump cut on a
   talking shot gets a small punch-in (1.0 → 1.08) so it reads as intentional.
3. Talking parts may run at 1.1× (never above 1.2×, never the proof).
4. Only then add the motion layer, captions and sound.

## 5. Pacing (numbers)
- **The voice sets the timing.** Shot lengths follow the voice (word timestamps), not the storyboard's estimates;
  the proof holds whole after the last word (music only), and `video.json` → `seconds` and shot `duration`s are
  updated to the cut.
- A visual change every 1.5–3 s (the taste book's number, default 1.8 s): a cut, a punch-in, a new word card, a
  sticker or a move all count. A beat longer than the cut length gets an inner cut or a punch-in. Nothing sits still
  longer than 3 s, except the proof.
- Photos: crop no further than about 1.3× on a photo under 1080 px wide (it goes soft); ask for bigger photos, or
  use the whole photo with a slow drift instead. A landscape or small photo in the portrait frame: the photo sharp
  across the middle, a blurred, darkened copy of itself filling the frame behind it, and (for floors and tables) a
  soft mirrored reflection under it, so the frame stays full without a soft over-crop.
- One colour treatment: if `npx hyperframes media-treatment` is too heavy for stills, bake one grade into every photo
  with FFmpeg: first neutralise each photo's colour cast (balance its average R, G and B with `colorchannelmixer`),
  then the same grade for all (`eq=contrast=1.05:saturation=1.08,colortemperature=6500`). Photos taken in different
  light still drift apart without the first step.
- Drawn props over photos (drops, films, prints, stains) need the photo's light: a shadow, a highlight and a little
  translucency, or they read as stickers.
- Photos drift from a base scale of about 1.08 (so no edge shows); a punch-in on the key word or number goes up to
  about 1.20. Total 15–45 s (`seconds`), under 60 s always.
- The FIX beat is short (one line); the PROOF runs whole.

## 6. Motion (easing, not templates)
- Entrances ease out (0.25–0.45 s, e.g. `power3.out`); exits ease in (0.2–0.3 s); never linear, except timers,
  tickers and counters. Overshoot (`back.out`) only for stickers and the product card.
- Words: animate the important word, not every word. Stagger 60–120 ms if a line builds word by word.
- At most one big effect per second. Avoid the default "every word bounces" kinetic-text look.
- Registry blocks (`npx hyperframes catalog`, `add`) always restyled to the taste book's fonts and colours.

## 7. Sound (library first, placed on the cut)
- Voice first, to about −14 LUFS: `ffmpeg -i <voice> -af loudnorm=I=-14:TP=-1.5:LRA=11 <voice-14.wav>`
  (`npx hyperframes normalize-audio` is true-peak limited and may stop short); music 18–22 dB under the voice
  (louder only where nobody speaks).
- Sound effects from a library (Openverse, CC0 only: `curl -sG "https://api.openverse.org/v1/audio/"
  --data-urlencode "q=whoosh" -d license=cc0 -d page_size=10`), saved to `brand/sfx/` and reused; ElevenLabs
  effects only when the library has nothing that fits (priced first). One sound per move, placed on the frame the
  move lands, peaks matched to about −14 dBFS (library files vary a lot: level each one first, never boost a quiet
  one by +20 dB). Two or three takes of the sounds used most (pop, click), so repeats don't sound mechanical.
- A whoosh lands **on** its cut or move, not before it; only a riser runs up to the cut and ends on it.
- **Final mix:** about −14 LUFS integrated for the whole video, measured on the render itself (`ffmpeg -i <export>
  -af ebur128 -f null - 2>&1 | grep -A1 Integrated`; to measure a part, put `-ss` before `-i`). The renderer can mix
  2–3 dB louder than the parts suggest, and `hyperframes audio` ignores `data-volume`, so always measure the MP4. If
  it's louder than −13, turn the music and effects down (or the voice's `data-volume`), then render again.
- A whoosh file's loudest moment comes a little after its start: start it so its **peak** lands on the cut (check
  with `hyperframes audio`).
- Check: `npx hyperframes audio --dir "videos/<id>/work"` (where sounds land, loudness, silence); a sound that
  misses its cut by more than 2 frames gets moved.

## 8. Safe zones and real visuals
- Text and faces inside the safe area: not in the top 15%, the bottom 35% or the right-hand 15% of a 1080×1920 frame
  (roughly x 120–900, y 290–1250; the apps' buttons and captions sit outside it). `npx hyperframes check --json
  2>/dev/null` warns with the real TikTok/Reels/Shorts boxes: fix every safe-zone warning. Below about y 840 TikTok's
  clear band ends near x 780, so captions sit in x 120–780. Things enter the safe box from below or by scaling,
  not sliding in from the right edge (the checker flags mid-entrance frames).
- Text stays readable on any photo: captions fully opaque from their first frame, and a soft dark plate or gradient
  (35–45%, the same everywhere) behind the caption band where the photo is busy.
- No third-party brand names or logos readable in a photo (a bucket's maker, a shop sign): crop or blur them
  (`ffmpeg -i in.jpg -filter_complex "[0]crop=w:h:x:y,gblur=sigma=12[b];[0][b]overlay=x:y" out.jpg`; `boxblur`
  fails on small areas).
- The product's own pack text counts as a claim: check it against `claims_allowed` before posting.
- Real visuals only: real product photos and clips, real numbers from `products.json`. Never fake app screens,
  fake notifications, fake reviews or a fake customer. A phone-style screen (notes, checklist, chat) is written as
  the brand or the owner, never as a buyer.

## 9. The review pass (before the owner sees it)
1. The worker writes the **edit list**: one line per shot, caption and effect (time, what, why).
2. A **runner (Haiku)** reads it line by line against the taste book, the 7 beats and this standard (and looks at
   the stills against the craft bar, §2c: would a brand post this, or is it icons on a page?) and marks each
   line `keep`, `cut` or `move` with a reason (e.g. "cut: second sticker in one second", "move: product appears
   before FIX").
3. The worker applies the marks, then `npx hyperframes check "videos/<id>/work" --json 2>/dev/null` (the progress
   lines go to stderr), the snapshots (one still per shot; a shot with an inner cut uses its main look), and
   `npx hyperframes audio --dir "videos/<id>/work"` to confirm each sound lands on its move.

## 10. The score (worker, before asking for a YES)
Score 1 point each; under 9 → fix first, then show:
1. Hook words land in 0.5 s and the first frame works as a cover.
2. Cut right after the hook; no dead air anywhere (footage).
3. A visual change at least every 3 s.
4. One story: the proof answers the hook.
5. One type system, caption style and colour treatment (taste book).
6. Easing on every move; no more than one big effect a second.
7. A library sound on every move, landing on the cut; voice clear over music.
8. Everything inside the safe zones.
9. No product before FIX; the proof is real, whole and last, with the call to action on it.
10. Premium and connectable (§2c): real imagery, depth, light and texture, a moving camera; this brand's taste
    book, not a template or icons on a page.
Write the score and any misses into `video.json` → `quality`.

## 11. Changes in plain words
The owner can say any of these (or their own words); apply them to the whole video, then snapshot again:
| They say | Change |
|---|---|
| "make the hook bigger" | hook words 1.3× size, a punch-in on frame 1, the whoosh louder |
| "faster" | cut length −0.3 s, talking parts to 1.15×, shorter holds |
| "calmer" | cut length +0.5 s, softer easing, fewer stickers, music quieter |
| "more premium" | fewer colours, more space, slower eases, no stickers, a thin serif headline if `brand.json` has one |
| "more fun" | stickers and pops on the beats, brighter accent, bouncier easing on the product card |
| "moody" / "brighter" | one colour treatment across all clips, darker or lighter |
| "more like R003" | re-measure that reference into the taste book's numbers for this video only |
Several looks are cheap: for a big doubt, make two versions of the first 5 seconds and let them pick.
