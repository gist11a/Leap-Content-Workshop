# Recipe: Write the taste book (`brand/tastebook.md`)

- **When:** Module 2 (after the owner picks references), and again when the owner says "update my taste" or the
  weekly learnings find a look that wins. **helper:** worker (Sonnet), no browser needed. Rules: `knowledge/edit-standard.md` §1.
- **Reads:** `research/references.json` (the `picked` ones first, then the highest `recreate_score`; 3–5 in all),
  `brand/brand.json` (colours, fonts, tone, `loves`: links to videos they love, if any), `analytics/learnings.md`.
  No downloads, no new browsing: only what research already wrote (`direction`: pacing, `cuts_per_10s`, captions,
  music; `hook.first_frame`; `structure`).

## Steps
1. From each reference, note: cuts per 10 s, how the hook arrives, caption style, music, transitions, how the product
   appears, what moves on screen. Mark each `measured` (written in research) or `guessed`.
2. Turn them into the brand's own rules, in numbers, in this shape (keep it under 60 lines):
```
# Taste book · <brand_name> · <date>
Inspired by: R003, R007, R011 (never copied: no words, music, footage, faces or logos)
Cut length: 1.8 s (references: 5–6 cuts per 10 s) · punch-in on: the number, the problem word · max still: 3 s
Layout: captions in the lower-middle band (y 880–1050 of 1920) · labels top-left inside the safe zone
Hook: problem on screen in frame 1 · words slam in by 0.4 s · cut right after the line
Captions: 2–3 words · bold sans · white with a dark outline · brand-colour word: the problem, the number, the product
Type: headline <font, bundled weight> · body <font, bundled weight> · sizes 96 / 64 / 44
Colours: background <hex> · text <hex> · accent <hex> · problem <red-ish hex> · fix <hex>
Footage look: warm, bright, slightly punchy (one treatment for every clip)
Transitions: whip on beat changes · punch-in inside a beat (no others)
Music: upbeat acoustic, 100–120 bpm, quiet under the voice
Sounds: whoosh = word slam + product slide · pop = sticker/counter · click = stamp/step card · ding = price tag ·
  soft tick = ticks · pop = CTA band · riser ends on the cut into the proof · paper = paper-cut moves
Product: always the front of the pack, same cut-out, slides in from the right at FIX
Per type: real footage <notes> · green screen <notes> · UGC <notes> · paper-cut <notes>
  · animated: photo-led per animated-styles §2b (the brand's photos and real moments, depth, light, grain, one
    camera language); never "flat icons on a plain background"
```
3. Save `brand/tastebook.md`. In `brand.json` → `notes` nothing changes; in `<HQ>/CLAUDE.md` add one line under "The
   brand": "Taste book: brand/tastebook.md".
4. **Sound pack** (runner, Haiku, same time): from Openverse audio, CC0 only, one each of whoosh, pop, click, ding,
   soft riser and (if a paper-cut video is planned) paper rustle: `curl -sG "https://api.openverse.org/v1/audio/"
   --data-urlencode "q=<word>" -d license=cc0 -d source=freesound -d page_size=20`: only results whose title says
   that sound (never a speech recording or a word being spoken), under 3 s, two takes each of pop and click,
   downloaded to `brand/sfx/<word>[-2].<ext>` and levelled to about −14 dBFS peak
   (`ffmpeg -i in -af "volume=<gain>dB" out` after `volumedetect`); list them in `brand.json` → `sfx` as
   `{file, title, by, licence: "CC0", source}`. Skip any that fail; the video still works without it.
5. Reply in 4 lines: the cut length, the hook style, the caption style, and which references it came from.
