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
- **Captions:** case, size, position, how many words at a time (2–4), which words get the brand colour (the problem
  word, the number, the product name), one caption style for the whole video.
- **Type system:** one headline font + one body font from `brand.json` → `fonts`, three sizes at most.
- **Colour roles:** background, text, accent, the "problem" colour, the "fix" colour; one colour treatment for all
  footage.
- **Transitions:** at most two kinds per video (e.g. a whip and a punch-in), always on a beat change.
- **Music and sound:** tempo and mood, which sound goes on which kind of move (whoosh on a word slam, pop on a
  sticker, click on a step card, paper rustle for paper-cut).
- **Hook style:** what the first frame shows and how the first words arrive.
No taste book yet (an older Content HQ)? Write one now (§1 recipe) before building anything.

## 2. One story, one look (consistency)
- **One story:** the hook asks the question the proof answers. Each beat earns the next (problem → why → how →
  stakes → fix → proof). Nothing on screen that isn't part of the story.
- **One persona and one voice** across the whole video: the same person, hands, paper figure or narrator; the same
  voice from start to end.
- **One product look:** the same cut-out, angle and colour every time it appears; never a different pack.
- **One type system, one caption style, one colour treatment, one icon style** (all from the taste book). Footage
  from different places gets the same grade (`npx hyperframes media-treatment --capabilities`, then one preset for
  every clip).
- Three videos on one angle share the same proof and the same brand look: they must look like one brand.

## 3. The hook (0–2 s)
- The first frame is already a hook: the problem or the proof on screen, plus the hook words, readable as a cover.
- No logo intro, no fade from black, no "hi guys". The words land in the first 0.5 s.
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
- A visual change every 1.5–3 s (the taste book's number, default 1.8 s): a cut, a punch-in, a new word card, a
  sticker or a move. Nothing sits still longer than 3 s, except the proof.
- Punch in (1.0 → 1.15) on the key word or number. Total 15–45 s (`seconds`), under 60 s always.
- The FIX beat is short (one line); the PROOF runs whole.

## 6. Motion (easing, not templates)
- Entrances ease out (0.25–0.45 s, e.g. `power3.out`); exits ease in (0.2–0.3 s); never linear, except timers,
  tickers and counters. Overshoot (`back.out`) only for stickers and the product card.
- Words: animate the important word, not every word. Stagger 60–120 ms if a line builds word by word.
- At most one big effect per second. Avoid the default "every word bounces" kinetic-text look.
- Registry blocks (`npx hyperframes catalog`, `add`) always restyled to the taste book's fonts and colours.

## 7. Sound (library first, placed on the cut)
- Voice first: `npx hyperframes normalize-audio` the voice to about −14 LUFS; music 18–22 dB under the voice
  (louder only where nobody speaks).
- Sound effects from a library (Openverse, CC0 only: `curl -sG "https://api.openverse.org/v1/audio/"
  --data-urlencode "q=whoosh" -d license=cc0 -d page_size=10`), saved to `brand/sfx/` and reused; ElevenLabs
  effects only when the library has nothing that fits (priced first). One sound per move, placed on the frame the
  move lands, at −12 to −18 dB.
- Check: `npx hyperframes audio --dir "videos/<id>/work"` (where sounds land, loudness, silence); a sound that
  misses its cut by more than 2 frames gets moved.

## 8. Safe zones and real visuals
- Text and faces inside the safe area: not in the top 10%, the bottom 22% or the right-hand 15% (the apps'
  buttons and captions sit there).
- Real visuals only: real product photos and clips, real numbers from `products.json`. Never fake app screens,
  fake notifications, fake reviews or a fake customer. A phone-style screen (notes, checklist, chat) is written as
  the brand or the owner, never as a buyer.

## 9. The review pass (before the owner sees it)
1. The worker writes the **edit list**: one line per shot, caption and effect (time, what, why).
2. A **runner (Haiku)** reads it line by line against the taste book, the 7 beats and this standard and marks each
   line `keep`, `cut` or `move` with a reason (e.g. "cut: second sticker in one second", "move: product appears
   before FIX").
3. The worker applies the marks, then `npx hyperframes check "videos/<id>/work" --json` and the snapshots.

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
10. Looks like this brand's taste book, not a template.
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
