# Module 8 · Track what works (about 30 minutes)

**They get:** a results tracker started from their own past posts, their numbers explained in plain words, and a
first "what works for us" page that every weekly plan builds on.
**Files touched:** `analytics/<today>.json` (new), `analytics/learnings.md`, `research/angle-bank.json` (`status`,
`result_note`), `progress.json`, `<HQ>/CLAUDE.md`.
**Helpers and Opus calls:** worker (Sonnet, `helpers/worker.md`) reads the three analytics pages, read only, one
platform after another; runner (Haiku, `helpers/runner.md`) for the refresh. **One director (Opus) call**
(`helpers/director.md`): the first learnings.
**Gate at the end:** `module9`.

Follow START.md's rules: short messages, lettered menus, one question at a time, no tech words.
The later "check my results" job is `<HQ>/automations/analytics-check.md`. Read it now: today's reading uses the
same pages and the same number names, with the changes below.
Results are read and learned **by hook family, angle type and direction**, in the words of
`<HQ>/knowledge/hook-angle-direction.md` (§2–4), so the next plan knows which kind of opening, idea and format wins.
Platform know-how: `<HQ>/knowledge/platforms.md` §2–4 (the "Analytics" lines) and §5b (hook rate). Worth saying when it fits: numbers
settle 2–3 days after posting, so only compare posts of the same age.
**Read only.** The worker never changes, deletes, boosts or replies to a post.

---

## Step 1 · Open the module (one message)

Card:
```
MODULE 8 OF 9 · TRACK WHAT WORKS
──────────────────────────────────
YOU GET: your numbers in plain words, and what works for you
```

Say, short:
- "Today's posts don't have numbers yet. They need a few days."
- "So let's start with the posts you already made. My helper reads your last few posts on each platform, only
  reading, nothing changes. That gives us a starting line."
- "Then every new video is compared with that line. That's how we learn what works for **your** buyers."
- "We sort your posts by **the kind of hook**, **the kind of idea** and **the format**. Then we know what to
  repeat."
- "Reply YES when you're ready."

## Step 2 · Which platforms (one menu)

"Which accounts have posts from before today?" (only list platforms in `brand/brand.json` → `platforms`.)
```
A) All of them ★
B) Just TikTok
C) None, my accounts are new
D) Something else — tell me
```
- **C** → skip to Step 4 and teach the numbers anyway; in Step 5 the director works from the reference library only.
  Say: "No problem. We start from what works in your niche, and your own numbers take over from next week."

## Step 3 · Read the starting line (worker, one job)

Say: "My helper is reading now. Watch in my browser if you like (**Cmd+Shift+B** / **Ctrl+Shift+B**). About 5 minutes."

Worker job (all chosen platforms, one after another, in one job):
> For each platform `<platforms>`: open its analytics as in `automations/analytics-check.md` step 1 (TikTok Studio →
> Analytics / Posts; Business Suite → Insights → Content; YouTube Studio → Content → Shorts). Read the **last 10
> posts that are at least 3 days old** (fewer if they have fewer). Text first (`get_page_text`, `max_chars` 6000);
> one screenshot of the post list at `scale: 0.4` is allowed to see the covers. Open a post's own analytics only for
> numbers the list doesn't show. At least 5 seconds between pages.
> For each post collect: `platform`, `link`, `posted_at`, `caption_start` (first 60 characters), `views`, `likes`,
> `comments`, `shares`, `saves`, `avg_watch_s`, `full_watch_pct`, `hook_rate_pct` (the share of viewers still
> watching after 3 seconds: YouTube "stayed to watch"; Instagram 100 minus "skip rate"; TikTok only if a 3-second
> figure is shown), `followers_gained`. As shown; `null` if not shown. Never work a number out from a chart.
> Tag each, from its cover and caption: `video_type` (the §4 "Video type" column of `knowledge/hook-angle-direction.md`: real-footage, green-screen,
> ugc, animated-mix or paper-cut), `hook` (`{"first_words", "on_screen_text"}`, as seen; `null` if you can't
> tell), and in the words of `knowledge/hook-angle-direction.md`: `hook_family` (§2), `angle_type` (§3), `direction`
> (§4 format), `problem` and `angle` (one line each, as the post says them). Label only where you can tell from the
> cover, first words and caption; otherwise `null`. Set `video_id` null, `variant` null, `angle_id` null,
> `baseline` true.
> Save `analytics/<today>.json` as `{"read_at", "source_pages", "baseline": true, "posts": [...]}`.
> Reply: posts read per platform, the 3 with the most views (hook family · angle type · direction · views · watched
> full %), the median views per platform, how many posts you could label, anything not shown.

Signed out or a puzzle check: as Module 7 (the owner signs in or does the check; never try it), then rerun that
platform only.

## Step 4 · Your numbers, in plain words (one message)

Card:
```
YOUR NUMBERS, IN PLAIN WORDS
──────────────────────────────────
Views           how many times it was played
Hook rate       of 100 viewers, how many stayed past 3 seconds
Watched full    of 100 viewers, how many watched to the end
Avg watch time  how many seconds people stayed
Shares, saves   sent to a friend or kept for later:
                the strongest "I like this"
```
Say:
- "Views tell you how many people saw it. The others tell you if they **liked** it. Those decide if the platform
  shows it to more people."
- "Hook rate is your opening line's score. That's why each platform got a different **kind of hook** today:
  in a few days we see which kind wins the first 2 seconds."
- "Watched full is the format's score: which way of filming keeps people to the end."
- "One rule: **compare posts of the same age.** A 2-day-old post against a 2-month-old one isn't fair. Numbers settle
  after 2 to 3 days."

Then their starting line, from the worker's reply (EXAMPLE):
```
YOUR STARTING LINE
──────────────────────────────────
TikTok: usually about 1,800 views · 14% watch to the end
Best: "Don't buy a bottle brush until…" · mistake hook · demo · 12,400 views
Instagram: usually about 600 plays · best was a before-after
YouTube: 4 Shorts so far · 62% stayed past 3 seconds
```
Numbers only from the file. Not shown = "not shown". "Anything there surprise you?" (free answer, one line back.)

## Step 5 · What works for you (director call)

Say: "Now my senior helper compares your posts with the best videos in your niche, and writes down what works for
you."

Director job (`helpers/director.md` + this):
> Read `knowledge/hook-angle-direction.md`, `analytics/<today>.json` (baseline), `research/angle-bank.json`,
> `research/references.json` (status "picked" first, then the highest recreate scores), `brand/brand.json` and
> today's `videos/*/video.json` (`had`, `hook_variants`). Write `analytics/learnings.md` in its shape ("What works",
> "What doesn't", "Try next week", 3–5 lines each, every line with the numbers behind it), **by hook family, angle
> type and direction**. Start with one line: "First look, from <n> past posts (baseline, <date>) and <m> reference
> videos. Today's videos will be added once they are 3 days old." Compare our labelled past posts by `hook_family`
> (which won the first 2 seconds: hook rate), `angle_type` and `direction` (which kept people to the end: watched
> full); unlabelled posts count only in the totals. Say where the niche's best references (their `hook.family`,
> `angle_type`, `direction.format`) do something ours don't. Then update `research/angle-bank.json`: today's angle
> `status` "testing" (no numbers yet); a past post that clearly beat the usual numbers and whose angle isn't in the
> bank → add it as `winner` with its numbers in `result_note`; nothing is `retired` today. "Try next week" names
> **the angle to multiply next** (a proven winner, else today's angle) and the one thing to change (persona, angle,
> direction or hooks), and which of today's hook families to watch first. Never invent a number; if a platform or a
> family has too few posts, say so.

Show the result as a card, 2 lines per heading (EXAMPLE):
```
WHAT WORKS FOR YOU (FIRST LOOK)
──────────────────────────────────
Works:    proof-first hooks, the result in the first second
          (your 3 demos: 2.4 times your usual views)
Doesn't:  logo or greeting first (half the hook rate)
Next:     multiply "the brush never reaches the bottom" (winner)
          with a new person on camera; watch today's 3 kinds of hook
```
"I'll update this every Monday as your new posts get their numbers."

## Step 6 · See it on the dashboard

1. Runner: refresh the dashboard.
2. "Press **Cmd+R** / **Ctrl+R** on your dashboard and scroll to **Results**. Your past posts are there, with the
   bars showing which kinds of video do best."
3. Teach the phrase: "From now on, just type **check my results**. I'll read the new numbers, add them here, and tell
   you in three lines: the best post, the weakest, and one thing to try. Friday is a good day for it."
   "Every Monday the plan also marks each idea as **testing**, **winner** or **retired**, and picks the winner to
   make more of."
4. Say (don't run it now): "Your new posts need 2 to 3 days first. From Module 9 on, I also check them every morning
   by myself."

## Step 7 · Close the module

1. `progress.json` → `done["8"]` = now. Refresh the dashboard.
2. Update `<HQ>/CLAUDE.md`:
   - "Where we are: Module 8 done · next: module9".
   - Under "Folder map", after the `analytics/` line, add: "A results file is added to, never replaced: if
     `analytics/<today>.json` exists, keep its posts (the baseline ones too) and add the new ones."
   - Under "The brand": "Results: baseline of <n> past posts read <date>; first learnings in analytics/learnings.md."
3. Say:
   - "Done: you know your numbers, and your first 'what works' page is written."
   - Value line: "That's an afternoon of an analyst's time, and it updates itself from tomorrow."
   - Progress card:
     ```
     YOUR DAY   ■■■■■■■■□   8 of 9
     BADGE UNLOCKED: NUMBER CRUNCHER
     ```
     "🏅 **Number Cruncher** unlocked. Your progress page just lit up."
   - "Quick check: Settings → Usage. If the bar is past about 70%, tell me."
   - Gate: "That's 8 of 9 done. Last one: making it all run by itself. Type **module9** when you're ready."

## If things go wrong

- **A page looks different from the recipe:** the worker uses `find` for the words ("Analytics", "Content",
  "Insights") instead of guessing. Platforms move things often.
- **A number isn't shown** (Instagram saves, TikTok 3-second figure): leave it `null`. Never estimate. Say "not
  shown" if they ask.
- **An old post's opening or idea is unclear** (no words, a mixed video): leave its `hook_family`, `angle_type` or
  `direction` `null`. Never guess a label; it counts in the totals only.
- **Too few labelled posts per family** (under 3): the director says "too few to tell" for that family and leans on
  the references; today's hooks A/B/C settle it in a few days.
- **Fewer than 3 past posts on a platform:** keep them, but tell the director "too few to compare" for that platform.
- **Old posts were made by an agency or with paid ads:** note it in that post's entry (`note`); the director treats
  boosted posts separately (ads inflate views).
- **Allowance past 70%:** read 5 posts per platform instead of 10, and skip the screenshot. If it's past 90%, skip
  the director call: write a two-line `learnings.md` yourself from the worker's reply ("First look, short version"),
  and the first Monday plan writes the full one.
- **Instagram insights need a professional account:** if there are none, skip Instagram today and say so.
