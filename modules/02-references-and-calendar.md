# Module 2 · References + your content calendar (about 50 minutes)

**They get:** a library of videos that already sell in their niche (studied, never copied), a two-week content
calendar, and today's three video ideas.
**Files touched:** `research/kalodata/<today>.json`, `research/references.json`, `calendar/calendar.json`,
`videos/<id>/video.json` (three new), `runs.json`, `progress.json`, `<HQ>/CLAUDE.md`.
**Recipe:** `<HQ>/automations/research-refresh.md`. Read it now.
**Helpers and Opus calls:** worker (Sonnet) does the research in Claude's browser, one job at a time · runner
(Haiku) refreshes · **director (Opus) once**, for the calendar and today's three ideas.
**Gate at the end:** a short break, then `module3`.

Follow START.md's rules all the way through: short messages, lettered menus, one question at a time, no tech words.
Safety for this module (START §6.5): references are **studied, never copied**. No downloads, no reposts, no copied
words or audio. The helper never likes, follows, comments or saves.

---

## Step 1 · Open the module (one message)

`progress.json` → `current` 2. Card:
```
MODULE 2 OF 9 · REFERENCES + CONTENT CALENDAR
──────────────────────────────────
YOU GET: what sells in your niche, and two weeks of video ideas
```
Say, short:
- "The fastest way to good videos: study what already sells in your niche, then make **our own** version."
- "My helper will look at top products and videos on Kalodata, TikTok, Instagram and YouTube, and take notes."
- "Then my senior helper plans your next two weeks, and today's three videos."
- "Reply YES when you're ready."

## Step 2 · How we read a video: four labels (one message, then pause)

Say:
- "Every video we study gets four labels. They're how we copy the **idea**, never the video."
```
VIDEO TYPE   what kind it is: a review, a demo, a before-and-after, an unboxing
HOOK         the first 2 seconds: first words, first picture, the text on screen
ANGLE        the reason to care: saves time, saves money, looks good, solves a mess
DIRECTION    how it's made: camera, place, pace, cuts, captions, music
```
EXAMPLE, one reference read with the labels:
```
TikTok · @kemas.rumah · 1.2M views                                    (EXAMPLE)
Type: problem-solution      Hook: "Stop mopping twice." + dirty floor close-up
Angle: saves time           Direction: phone, condo kitchen, fast cuts, word-by-word captions
```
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
- "If a puzzle or sign-in pops up, it stops and I'll ask you. About 15 minutes."

Run `automations/research-refresh.md` steps 2 and 3 as **one worker (Sonnet) job**, `helpers/worker.md` + both job
texts from the recipe with `<market>`, `<words>`, `<platforms>` filled in. Add: "Give every new entry `status`
"new". Ids start at R001 if the library is empty."
- Run it in the background so you can keep talking. While it runs, keep it light: one or two lines on what the
  four labels mean for **their** product ("For a mop, before-and-after is a strong type: the floor shows the result").
- `SIGNED_OUT <site>` or `VERIFY <site>` → the owner fixes it in the browser, reply DONE; send the worker again
  for the **unfinished part only**.
- Kalodata says "limit reached" or "upgrade" → stop Kalodata, keep what was read, carry on with the apps.
- Running long (past 20 minutes) or the allowance bar past about 70% → tell the worker to stop at 6 videos a platform.

Then do the recipe's step 4 (no duplicates, a line in `runs.json`, refresh).

## Step 6 · The strongest references (card, then they pick)

Show the best 6–8 from `references.json`, highest `recreate_score` first, numbered. Numbers exactly as read; missing
= "not shown". One line each:
```
STRONGEST REFERENCES
──────────────────────────────────                                   (EXAMPLE)
1  TikTok · demo · "Stop mopping twice" · fast proof on a real floor · 5/5
2  Kalodata · UGC review · "I was so tired of…" · honest mum, phone selfie · 5/5
3  Instagram · before-after · split screen, no words · result says it all · 4/5
4  YouTube · tutorial · "3 mop mistakes" · teaches, then shows the fix · 4/5
```
"Which ones would you like to make your own version of? Pick 3 to 5, e.g. **1 2 4**. Any you dislike? Say
'skip 3'." (They can say "show me 1" → give the link; they watch it themselves in their normal browser.)
- Picked → `status` "picked". Skipped → `status` "skip". Small edits: do them yourself, then refresh.

## Step 7 · The library on the dashboard

Open the dashboard in their normal browser: Mac `open "<HQ>/dashboard/index.html"`; Windows
`explorer.exe "<HQ in Windows form>\dashboard\index.html"`.
Say: "This is your dashboard. Scroll to **Reference library**: everything we studied, with the four labels.
It grows every week by itself once we set up your routine in Module 9."

## Step 8 · Director call: your calendar + today's three videos (Opus, the only one this module)

Say: "Now my senior helper plans your next two weeks, and the three videos we make today. About two minutes."
**Director (Opus)**, `helpers/director.md` + the job:
> Read `<HQ>/brand/brand.json`, `<HQ>/brand/voice.md`, `<HQ>/brand/products.json`, `<HQ>/research/references.json`
> (picked first, then the rest; skip `status` "skip") and `<HQ>/analytics/learnings.md`. Nothing else.
> 1. **Calendar:** two weeks starting today in `<HQ>/calendar/calendar.json` (shape in `helpers/director.md`):
>    `posts_per_week` posts a week, on `best_times`, on their `platforms`, mixing the three video types
>    (`real-footage`, `product-edit`, `green-screen`), main products first. Every post names its `reference_ids`,
>    `angle` and `hook_idea` (the exact first words). Respect `on_camera`: if no one appears, real-footage means
>    hands and product only. Green-screen: they talk to camera holding the product while words and graphics
>    pop beside them, so pick a talking-to-camera reference, ideally one with text or graphics beside the person
>    (`automations/green-screen.md` §1).
> 2. **Today's three videos**, one per type, also the first three posts in the calendar (set their `video_id`).
>    For each, create `<HQ>/videos/<id>/video.json` from `<HQ>/tools/video.template.json`, id
>    `<today>_<video_type>_<short_name>`: `title`, `status` "idea", `video_type`, `product`, `platforms`,
>    `reference_ids`, `angle`, `goal`, `seconds` (15–45), `hook_variants` A only (`first_words`, `on_screen`).
>    Leave the storyboard empty: it's made in Module 3. Each must be makeable today by one person with a phone in
>    10 minutes of filming, one 5-minute green-screen slot, product photos and a few AI images.
> Reply in under 8 lines: the plan in plain words, and which reference inspired each of today's videos.

Then refresh the dashboard.

## Step 9 · Show the plan (card → YES)

```
YOUR NEXT TWO WEEKS
──────────────────────────────────                                    (EXAMPLE)
6 posts · Tue, Thu, Sat · 8:30pm · TikTok + Instagram
Mix: 2 real footage · 2 product edits · 2 green-screen

TODAY'S THREE VIDEOS
1 Real footage   "Stop mopping twice"     you + Clean MAX in your kitchen   (from ref 1)
2 Product edit   "RM89 vs a cleaner"      photos + clips, words on screen   (from ref 4)
3 Green screen   "Why floors stay sticky" you + Clean MAX, "STICKY?" behind you  (from ref 2)
```
"Today's green-screen video is the one to make now: the green screen is only here today. After the workshop, a cheap
green cloth or my AI cut-out does the same job."
"Reply YES, or tell me what to change, e.g. 'video 2: use the refill pads instead'."
- Small changes (a product, a day, a time): edit the files yourself, refresh, show the line again.
- They want a different idea altogether: write it yourself from the references they picked; don't call the director again.
- "It's on your dashboard under **Content calendar** and **Pipeline**. Press Cmd+R / Ctrl+R to see it."

## Step 10 · Close the module

1. `progress.json`: `done["2"]` = now. Refresh the dashboard (quietly).
2. `<HQ>/CLAUDE.md`: "Where we are: Module 2 done · next: module3". Under "The brand": one line, "References:
   <n> studied, <n> picked. Calendar from <date>. Today's videos: <three ids>."
3. Say:
   - "Done: you know what sells in your niche, and you have two weeks of ideas."
   - Value line: "That's a day of scrolling and note-taking for a marketing assistant, in under an hour."
   - Progress card: `YOUR DAY   ■■□□□□□□□   2 of 9` · `BADGE UNLOCKED: TREND SPOTTER`, then
     "🏅 **Trend Spotter** unlocked. Your progress page just lit up."
   - "Quick check: Settings → Usage. If the bar is past about 70%, tell me."
   - Gate: "That's 2 of 9 done. Time for a short break! Next: scripts, storyboards and your filming list.
     Type **module3** when you're back."

## If things go wrong

- **Kalodata shows nothing for their market or category:** try the English category word only, or the nearest
  market. Still nothing → "Kalodata is thin for this niche; the apps will do." Carry on.
- **Few results (under 6 references):** fine for today. Pick from what's there. Don't run the research again now.
- **A site keeps asking "are you human":** stop that site for today; never try again in a loop. Note it in `runs.json`.
- **They love a video and ask to download or repost it:** "We never do that. It's someone else's work, and the
  platforms punish it. We'll make our own version, which works better for your shop anyway."
- **They want to use a trending song:** "Business accounts can't use most trending songs. We'll use music that's
  cleared for brands, in Module 4." (`knowledge/platforms.md` §2)
- **The director's plan uses a product or claim they don't have:** fix it yourself in the file, and say so.
- **Running behind:** skip Step 7 (the dashboard tour). The calendar card in Step 9 is the must.
