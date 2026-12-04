# Module 2 · References + your content calendar (about 50 minutes)

**They get:** the Hook · Angle · Direction way of planning a video, a library of videos that already sell in their
niche (studied, never copied), their first 3–5 angles, a two-week content calendar built from those angles, and
today's three videos: one angle, made three ways they choose, and a taste book that sets the quality bar.
**Files touched:** `research/kalodata/<today>.json`, `research/references.json`, `research/angle-bank.json`,
`brand/brand.json` (`audience.pains`, new words only; `loves`, `sfx`), `brand/tastebook.md`, `brand/sfx/`,
`calendar/calendar.json`, `videos/<id>/video.json` (three new),
`runs.json`, `progress.json`, `<HQ>/CLAUDE.md`.
**Read now:** `<HQ>/knowledge/hook-angle-direction.md` (the template: the basis of every plan; this module points to
it, never repeats it) and the recipe `<HQ>/automations/research-refresh.md`.
**Helpers and Opus calls:** worker (Sonnet) does the research in Claude's browser, one job at a time · runner
(Haiku) refreshes and fetches the sound pack · worker (Sonnet) writes the taste book in the background ·
**director (Opus) once**, for the angle bank, the calendar and today's three videos.
**Gate at the end:** a short break, then `module3`.

Follow START.md's rules all the way through: short messages, lettered menus, one question at a time, no tech words.
To the owner, a "hook family" is "a kind of hook" and an "angle" is "the idea" or "the reason to care".
Safety for this module (START §6.5): references are **studied, never copied**. No downloads, no reposts, no copied
words or audio. The helper never likes, follows, comments or saves.

---

## Step 1 · Open the module (one message)

`progress.json` → `current` 2. Card:
```
MODULE 2 OF 9 · REFERENCES + CONTENT CALENDAR
──────────────────────────────────
YOU GET: your best video ideas, proof they sell, and two weeks of posts
```
Say, short:
- "Good videos start with one thing: a problem your buyer has, and a surprising reason behind it."
- "We plan every video on one simple page. Then my helper checks what already sells in your niche, as evidence."
- "Then my senior helper plans your next two weeks, and today's three videos."
- "Reply YES when you're ready."

## Step 2 · How we plan a video: Hook · Angle · Direction (one message, then pause)

Say:
- "Every video we make is planned on this one page, in this order."
```
HOOK · ANGLE · DIRECTION
──────────────────────────────────
PROBLEM    what your buyer is fed up with, in their words
ANGLE      the surprising reason behind it
PERSONA    who talks, and to whom
PROOF      the one shot that shows it's true
HOOK       the first 2 seconds (we write 3, each a different kind)
DIRECTION  how it's made: real footage, green screen, UGC style, animated or paper-cut
```
EXAMPLE, one idea planned on the page:
```
ONE IDEA, PLANNED                                                     (EXAMPLE)
Problem    "My floor is sticky again an hour after mopping."
Angle      It's the dirty mop water, not the floor.            (myth-buster)
Persona    a tired mum, talking to camera in her kitchen
Proof      a white cloth wiped after mopping: grey. After Clean MAX: clean.
Hooks      A "Still mopping with the same bucket water?"        (question)
           B "Lantai melekit? Bukan salah lantai."              (myth-buster)
           C the grey cloth, no words, "This is after mopping."  (proof first)
Direction  talk to camera + close-ups of the cloth
```
Then the rules, short:
- "Problem first, product last. Clean MAX only shows up near the end."
- "One idea per video. Two reasons to care means two videos."
- "The proof is the ad. One real shot, filmed in one take, never faked."
- "Hooks A, B and C change only the first 2 seconds. The rest of the video is the same."
- "The videos we study are our evidence: which kinds of hook and which ideas already sell in your niche."

"Reply YES and we'll check you're signed in."

## Step 3 · Signed in? (the owner looks, you open the pages)

1. `mcp__Claude_Browser__tabs_context`. Not open → "Press **Cmd+Shift+B** (Mac) or **Ctrl+Shift+B** (Windows)."
2. Read `setup-check.json` → `signed_in` and `brand.json` → `platforms`. Only the platforms they use, plus Kalodata.
3. For each site, `navigate` (one tab), then ask: "Do you see your account, or a sign-in button?"
   kalodata.com · tiktok.com · instagram.com · youtube.com. (Business Suite from the setup is not enough for
   Instagram search: they need instagram.com itself.)
   ```
   A) I'm signed in
   B) It wants me to sign in
   C) There's a puzzle or "are you human" check
   D) Something else — tell me
   ```
   B or C → "Please do that yourself in my browser. I never type passwords or solve those. Reply DONE."
4. One line at the end: "All set: Kalodata, TikTok, Instagram, YouTube."
   Kalodata won't sign in at all → carry on without it; a trainer can help at the break.

## Step 4 · Search words (menu)

From `brand.json` and `products.json`, pick 3–5 search words as the recipe's step 1 says (the category in English and
Malay, and Chinese if they use it, plus one pain word). Show them:
"I'll search for: **mop**, **mop lantai**, **lantai melekit**, **floor cleaning hack**. OK?" (EXAMPLE)
```
A) Yes ★
B) Add a word — tell me
C) Change them — tell me
```

## Step 5 · The research run (they watch)

Say first, plainly, then go:
- "My helper is going now. Watch my browser: it moves at a person's pace, on purpose."
- "It reads **at most 12 pages** on Kalodata and **10 videos** on each app, with pauses between. That keeps your
  accounts safe and your Kalodata within its free limits."
- "It labels every video on our page: the problem, the idea, the kind of hook, the proof, the format."
- "If a puzzle or sign-in pops up, it stops and I'll ask you. About 15 minutes."

Run `automations/research-refresh.md` steps 2 and 3 as **one worker (Sonnet) job**, `helpers/worker.md` + both job
texts from the recipe with `<market>`, `<words>`, `<platforms>` filled in. Add: "Give every new entry `status`
"new". Ids start at R001 if the library is empty."
- Run it in the background so you can keep talking. While it runs, keep it light: one or two lines on which kinds
  of hook might suit **their** product ("For a mop, a proof-first hook is strong: the dirty cloth says it all").
- `SIGNED_OUT <site>` or `VERIFY <site>` → the owner fixes it in the browser, reply DONE; send the worker again
  for the **unfinished part only**.
- Kalodata says "limit reached" or "upgrade" → stop Kalodata, keep what was read, carry on with the apps.
- Running long (past 20 minutes) or the allowance bar past about 70% → tell the worker to stop at 6 videos a platform.

Then the recipe's step 4 (runner, Haiku: the covers for the library) and step 5 (no duplicates, a line in
`runs.json`, refresh). The angle bank is still empty, so
there are no angle suggestions yet: the director writes the first angles in Step 9.

## Step 6 · What already wins, and the strongest references (card, then they pick)

Count `hook.family`, `angle_type` and `direction.format` across `references.json`, then show the best 6–8 references,
highest `recreate_score` first, numbered. Numbers exactly as read; missing = "not shown". One line each:
```
WHAT ALREADY WINS IN YOUR NICHE                                       (EXAMPLE)
──────────────────────────────────
Kinds of hook   proof first (3) · mistake (2) · question (2)
Ideas           demo (3) · mistake (2) · before-after (2)
Formats         talk to camera (4) · animated mix (3) · green screen (1)

STRONGEST REFERENCES
1  TikTok · mistake hook · "Stop mopping twice" · demo · talk to camera · 5/5
2  Kalodata · story hook · "I was so tired of…" · story · talk to camera · 5/5
3  Instagram · proof first · split screen, no words · before-after · animated mix · 4/5
4  YouTube · number hook · "3 mop mistakes" · how-to · talk to camera · 4/5
```
"Which ones would you like to make your own version of? Pick 3 to 5, e.g. **1 2 4**. Any you dislike? Say
'skip 3'." (They can say "show me 1" → give the link; they watch it themselves in their normal browser.)
- Picked → `status` "picked". Skipped → `status` "skip". Small edits: do them yourself, then refresh.
- One more, optional: "Any videos you **love** (from your get-ready list)? Paste up to 3 links, or say no." Save them
  to `brand.json` → `loves`.
- Then, in the background, start the **taste book** (worker, Sonnet, `<HQ>/automations/tastebook.md`, with the
  sound pack as its runner step). Say: "My helper is writing your **taste book**: how your videos should cut, move,
  look and sound, learned from the videos you picked. Every video today follows it." Carry on; it takes about 3 minutes.

## Step 7 · Your reference library (its own page)

Open the library in their normal browser: Mac `open "<HQ>/dashboard/references.html"`; Windows
`explorer.exe "<HQ in Windows form>\dashboard\references.html"`.
Say, short:
- "This is your **reference library**: every video we studied, with its cover, views and how easy it is to remake."
- "Filter at the top: by app, by format, by **kind of hook**, by kind of idea. Tap a video to see why it works."
- "**Hook bank**: every opening we found, grouped by kind. **Angle bank**: your ideas, which fill up in a few minutes."
- "See one you'd love to copy the rhythm of? Press **Mimic this** and paste it here: we'll make our own version,
  with your product, in that style."
  (A "Mimic this" line pasted during this module only marks that reference as the one to mimic if they pick
  Animated in Step 8. Don't start a new video now.)
- "It grows every week by itself once we set up your routine in Module 9." (The main dashboard shows the best six.)

## Step 8 · Decide your angles and how your three videos are made (menus)

Draft 4–5 buyer problems yourself, each one sentence in a buyer's words, no brand words, from:
`brand.json` → `audience.pains`, `products.json` (`what_it_is`, `key_benefits`) and the `problem` of the picked
references (then the rest). Say where each came from. Ask:
"These are the problems I think your buyers have. Which are real for **your** buyers? Pick 3 to 5, e.g. **A B D**,
and fix the words if they'd say it differently."
```
YOUR BUYERS' PROBLEMS                                                 (EXAMPLE)
A) "My floor is sticky again an hour after mopping."   (your brand file)
B) "Mopping hurts my back."                            (3 top videos)
C) "The mop smells after a few days."                  (your brand file)
D) "I mop twice and it still looks dirty."             (2 top videos)
E) Something else — tell me in your own words
```
- Keep their words exactly. Add any new problem to `brand.json` → `audience.pains` (keep what's there).
- Fewer than 3 → ask once: "What do buyers ask you most, in chat or reviews?" Their answer is a problem too.
- Then one quick pick: "Which one do buyers bring up the most? Today's three videos are built on it."
  ```
  A) You choose, from what sells in the references ★
  B) <problem A>
  C) <problem B>
  D) Something else — tell me
  ```
  (One option per problem they picked.)
- Then **how each video is made**. Many owners can't film today, and that's fine: three of the five need no
  filming. Work out a suggestion first from `brand.json` → `on_camera` (and what they said in Module 1):
  face on camera → A B D · hands only → A C D · nobody / can't film today → C D E. Say:
  ```
  HOW WE MAKE YOUR THREE VIDEOS · pick any three
  A) Real footage: you, or just your hands, filmed on your phone at lunch, with animations on top
  B) Green screen: you on our green screen, an animated world around you (5 minutes at lunch)
  C) UGC style: looks like a creator made it on a phone, from your photos. No filming
  D) Animated: fully animated, in a winning video's rhythm or in your own brand style. No filming
  E) Paper-cut: a handmade, cut-paper world that moves like stop-motion. No filming
  My suggestion for you: <three letters> ★ (<why, in a few words>)
  ```
  "Reply with three letters, e.g. **C D E**. D can be picked twice (one in a winning video's rhythm, one in your
  brand style). You can still swap any of them later: just say 'swap video 2 to UGC style'."
  Follow-ups, one at a time, only for what they picked:
  - **D:** "Copy the rhythm of a video that already sells, or your own brand style?" `A) The rhythm of a winning
    video ★` (★ only if a picked reference fits; then "Which one? Its number, or I pick the best.") · `B) My own brand
    style`. Save `look` "mimic" (+ `mimic.reference_id`) or "house".
  - **C:** pick the UGC format yourself from the angle type (myth-buster/mistake → "mistakes", how-to → "how I use
    it", faq → "question reply", else "POV" or "wish I knew"); say it in one line, they can change it.
  - **Proof** (only if neither A nor B is picked): "Every video ends on real proof that it works. What can we use?"
    `A) I'll film 10 seconds with just my hands at lunch ★` · `B) I have a real photo or clip; I'll drop it in` ·
    `C) No proof today: we end on the product` (the director then picks an angle that doesn't promise a test).
  Save the picks in one line in `<HQ>/CLAUDE.md` → "The brand": "Today's directions: <list>".

## Step 9 · Director call: angles → calendar → today's three videos (Opus, the only one this module)

Say: "Now my senior helper turns your problems into angles, plans your next two weeks from them, and sets up
today's three videos. About three minutes."
**Director (Opus)**, `helpers/director.md` + the job:
> Read `<HQ>/knowledge/hook-angle-direction.md` (your method), `<HQ>/brand/brand.json`, `<HQ>/brand/voice.md`,
> `<HQ>/brand/products.json`, `<HQ>/research/references.json` (picked first, then the rest; skip `status` "skip"),
> `<HQ>/research/angle-bank.json` and `<HQ>/analytics/learnings.md`. Nothing else.
> The owner confirmed these buyer problems, in their words: `<problems>`. Today's angle: `<their pick, or "you
> choose the strongest">`.
> 1. **Angle bank:** write one angle per confirmed problem (3–5) to `<HQ>/research/angle-bank.json` (shape in its
>    `notes`), ids from A01. Each: `product`, `problem` (the owner's words), `angle`, `angle_type`, `personas`
>    (1–3, within `on_camera`), `proofs` (only shots that `claims_allowed` and `products.json` back up), `hooks`
>    (3, from 3 different families, `first_words` + `on_screen`), `directions`, `reference_ids` (the references
>    whose hook family, angle type or format show it already winning), `videos` [], `status` "new". Mix angle
>    types. No proof for a problem → no angle for it; say so.
> 2. **Calendar:** two weeks starting today in `<HQ>/calendar/calendar.json` (shape in `helpers/director.md`),
>    built FROM the angles by multiplying: `posts_per_week` posts a week, on `best_times`, on their `platforms`.
>    Start from the strongest angle and change ONE thing per post (persona, angle, direction or hooks); bring in
>    the other angles the same way. Every post names `angle_id`, `angle`, `angle_type`, `persona`, `hook_family`,
>    `hook_idea` (the exact first words), `video_type`, `reference_ids`, `multiply_from` and `changed`. Mix the
>    directions (real-footage, green-screen, ugc, animated-mix, paper-cut; lean on the ones they chose today; at
>    least one no-filming video a week); at
>    most 1 post in 5 an offer.
> 3. **Today's three videos = ONE angle (the strongest, or the owner's pick), the three directions the owner chose:**
>    `<e.g. ugc (format pov), animated-mix (look house), paper-cut>`. `real-footage` = talk to camera + close-ups, or
>    hands-demo if nobody appears; `green-screen` = explainer; `ugc` = `ugc_format` `<format>`; `animated-mix` =
>    `look` `<mimic (mimic.reference_id <id>) | house>`; `paper-cut`. Each must look and feel different from the other
>    two (`automations/animated-styles.md`). They are the first three posts in the
>    calendar (set their `video_id`). For each, create `<HQ>/videos/<id>/video.json` from
>    `<HQ>/tools/video.template.json`, id `<today>_<video_type>_<short_name>`: `title`, `status` "idea",
>    `video_type`, `product`, `platforms`, `reference_ids`, `angle`, `goal`, `seconds` (15–45); the `had` block in
>    full (`angle_id`, `problem`, `angle`, `angle_type`, `persona`, `proof`; video 1 `multiply_from` null, videos 2
>    and 3 `multiply_from` video 1's id and `changed` "direction"); `hook_variants` A, B, C, each a different
>    `family`, with `first_words` (under 2 seconds to say) and `on_screen`. The same proof in all three. Add the
>    three ids to that angle's `videos` and set it `status` "testing". Leave the storyboard empty: it's made in
>    Module 3.
> Rules: each video makeable today from what the owner has: 10 minutes of phone filming (only if they picked real
> footage), one 5-minute green-screen turn (only if picked), and product photos, cut-outs and moving graphics (the
> no-filming videos need nothing filmed except the proof: `<their proof answer>`). Every video is animated (`automations/animated-styles.md`): no plain footage. Respect `on_camera`: if no one appears, talk-to-camera becomes hands and
> product with a voice. Green-screen: they talk to camera holding the product while words and graphics pop beside
> them, so pick a talking-to-camera reference, ideally one with text or graphics beside the person
> (`automations/green-screen.md` §1).
> Reply in under 8 lines: the angles in plain words, which one is today's and why, and which references show it working.

Then refresh the dashboard.

## Step 10 · Show the plan (card → YES)

```
YOUR ANGLES                                                           (EXAMPLE)
──────────────────────────────────
A01  Sticky floor → it's the dirty mop water        myth-buster   ★ today
A02  Sore back → the handle is set too low           mistake
A03  Smelly mop → it never dries properly            problem-solution

TODAY'S THREE VIDEOS · one angle (A01), three ways
1 Real footage   you talk to camera in your kitchen + the cloth test
                 Hooks: question · myth-buster · proof first
2 Green screen   you + Clean MAX, "STICKY?" beside you, the cloth test
                 Hooks: shocking fact · mistake · POV
3 Animated       no filming: R003's rhythm with your photos, the cloth test
                 Hooks: before-after · number · call-out
(Each line shows the direction they chose: UGC style, Animated · house style, Paper-cut… as picked.)

YOUR NEXT TWO WEEKS
6 posts · Tue, Thu, Sat · 8:30pm · TikTok + Instagram
Each post changes one thing: a new person, a new reason, or a new format
```
Say:
- "This is **multiply**: one good idea, made three ways. Each video has three hooks, so we learn which kind wins."
- "Every one moves: words pop in, arrows draw, your product slides in. No plain videos."
- If they picked the green screen: "Today's green-screen video is the one to make now: the green screen is only here
  today. After the workshop, a cheap green cloth or my AI cut-out does the same job."
- If they picked no filming at all: "Nothing to film today except your proof. Your videos are made from your photos."
- "Every video follows your **taste book**: it's in your brand folder, and you can say 'update my taste' any time."
- "Reply YES, or tell me what to change, e.g. 'video 2: use the refill pads instead'."
- Small changes (a product, a day, a time, a hook's words): edit the files yourself, refresh, show the line again.
- They want a different idea altogether: switch today's three to another angle from the bank yourself (copy its
  `had` details and hooks into the three cards), or plan a new one on the template from their words. Don't call
  the director again.
- "It's on your dashboard under **Your angle bank**, **Content calendar** and **Pipeline**, and on the **References** page. Press Cmd+R / Ctrl+R to
  see it."

## Step 11 · Close the module

1. `progress.json`: `done["2"]` = now. Refresh the dashboard (quietly).
2. `<HQ>/CLAUDE.md`: "Where we are: Module 2 done · next: module3". Under "The brand": two lines, "Angles: <n> in
   the bank (<ids>); today's angle <id>: <problem> → <angle>." and "References: <n> studied, <n> picked. Calendar
   from <date>. Today's videos: <three ids>." and "Taste book: brand/tastebook.md".
3. Say:
   - "Done: you have your best ideas, proof they sell, and two weeks of posts."
   - Value line: "That's a day of scrolling, note-taking and planning for a marketing assistant, in under an hour."
   - Progress card: `YOUR DAY   ■■□□□□□□□   2 of 9` · `BADGE UNLOCKED: TREND SPOTTER`, then
     "🏅 **Trend Spotter** unlocked. Your progress page just lit up."
   - "Quick check: Settings → Usage. If the bar is past about 70%, tell me."
   - Gate: "That's 2 of 9 done. Time for a short break! Next: scripts, storyboards and your filming list.
     Type **module3** when you're back."

## If things go wrong

- **Kalodata shows nothing for their market or category:** try the English category word only, or the nearest
  market. Still nothing → "Kalodata is thin for this niche; the apps will do." Carry on.
- **Few results (under 6 references):** fine for today. Pick from what's there. Don't run the research again now.
  The angles come from their problems; the references only back them up.
- **A site keeps asking "are you human":** stop that site for today; never try again in a loop. Note it in `runs.json`.
- **No proof for an angle** (nothing in `claims_allowed` or `products.json` can show it on camera): pick another
  angle. Never film a made-up test. Ask: "Can you show this on camera, in one take?" If yes, add it to
  `claims_allowed` in their words.
- **The owner can't name a problem:** use the questions angle. "What do buyers ask in your chat, or say in
  reviews?" One real question becomes the problem, `angle_type` "faq". Still nothing → use the problems the
  references show, and say so.
- **They love a video and ask to download or repost it:** "We never do that. It's someone else's work, and the
  platforms punish it. We'll make our own version, which works better for your shop anyway."
- **They want to use a trending song:** "Business accounts can't use most trending songs. We'll use music that's
  cleared for brands, in Module 4." (`knowledge/platforms.md` §2)
- **The director's plan uses a product or claim they don't have:** fix it yourself in the file, and say so.
- **The taste book worker isn't back by Step 10:** carry on; Module 3 waits for it before drawing the animatics. It
  fails → write a short one yourself from the 3 best references' `direction` notes (`automations/tastebook.md` step 2).
- **Running behind:** skip Step 7 (the library tour) and the "videos you love" question. Step 8 stays (the problems
  menu, and the directions: take the suggestion ★; let the director pick today's angle). The taste book still runs
  in the background. The plan card in Step 10 is the must.
