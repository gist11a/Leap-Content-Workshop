# Module 9 · Automate it + finale (about 45 minutes)

**They get:** one daily routine that files their footage, reads their results, gets new posts ready and (on Mondays)
plans next week; an optional morning summary in their Gmail drafts; their weekly rhythm on one page; and a clear
picture of everything they built today.
**Files touched:** `automations.json`, `brand/brand.json` (`morning_email`, `owner_email`), `MY-ROUTINE.md` (new),
`progress.json`, `<HQ>/CLAUDE.md`. One scheduled task in their Claude app: `content-daily-routine`.
**Helpers and Opus calls:** none from this chat beyond the runner (Haiku, `helpers/runner.md`) for the refresh. The
routine itself uses the helpers its recipes name. **No director (Opus) calls today**; the weekly plan calls the
director later, on Mondays.
**Gate at the end:** the end of the day. **Only say the day is finished at the end of Step 8.**

Follow START.md's rules: short messages, lettered menus, one question at a time, no tech words.
Read `<HQ>/automations/daily-routine.md` now. The scheduling steps are in `<HQ>/CLAUDE.md` → "How to schedule an
automation". Follow them exactly.

---

## Step 1 · Open the module (one message)

Card:
```
MODULE 9 OF 9 · AUTOMATE IT
──────────────────────────────────
YOU GET: a content routine that runs every morning, without you
```

Say, short:
- "Right now I only work when you ask. Let's change that."
- "Claude has a built-in alarm clock. Every morning it opens a fresh Claude that does your routine: files new
  recordings, reads your results, gets finished videos ready to book, and on Mondays plans next week, starting
  from what worked."
- "Then it leaves you a five-line summary on your dashboard."
- "Reply YES when you're ready."

## Step 2 · What it needs (say plainly, then pause)

- "**Your laptop on, with Claude open, and my browser open.** The alarm clock lives on your laptop. If it's closed at
  that time, the routine runs the next time you open Claude."
- "**My browser stays signed in** to TikTok Studio, Business Suite, YouTube Studio and Kalodata. If a site signs you
  out or shows an 'are you human' check, I can't do those: the routine skips that part and puts a **red alert** on
  your dashboard."
- "**Kalodata has limits.** On Mondays I only read a few pages, slowly, so your account stays safe."
- "**It never posts.** Booking posts needs you at the laptop: when videos are ready, the summary says 'say **schedule
  my posts**'."
- "**It never spends your ElevenLabs credits** (or your ChatGPT pictures). It gets things ready and asks you, like
  today. Your green-screen takes it spots by the green and files them for you."
- "Reply YES and we'll pick the time."

## Step 3 · When (two menus)

1. "What time should your morning summary be ready?"
   ```
   A) 8:00am
   B) 9:00am ★
   C) 10:00am
   D) Another time — tell me
   ```
   The routine takes about 15 minutes (Mondays up to 40), so **start it 20 minutes before** the time they pick
   (ready by 9:00 → starts 8:40). Tell them: "I'll start at 8:40 so it's ready by 9:00." If they pick a time before
   they usually open the laptop: "Pick a time when the laptop is usually on."
2. "Which days?"
   ```
   A) Every day ★ (your posts go out on weekends too)
   B) Monday to Friday
   C) Something else — tell me
   ```

## Step 4 · Morning summary by email (optional)

1. "Want the summary in your Gmail too? I'll put it in your **drafts**, so you can read it on your phone. I never
   send it."
   ```
   A) Yes, as a Gmail draft
   B) No, the dashboard is enough ★
   ```
2. A → check Gmail is connected in their Claude (a Gmail draft tool is available). Use `brand.json` → `owner_email`,
   or ask for it and save it. Set `morning_email` true. Not connected: "Gmail isn't connected, so I'll skip this. You
   can connect it later in Settings → Connectors and tell me 'turn on my morning email'." Leave it false.

## Step 5 · Set the alarm

1. Follow "How to schedule an automation" in `<HQ>/CLAUDE.md` for `daily-routine`:
   - `taskId` `content-daily-routine`, `title` "Content · Daily routine", `description` "Files footage, reads
     results, gets posts ready to book; Mondays: next week's plan. Never posts."
   - `cronExpression` from Step 3, local time: start 8:40 every day → `40 8 * * *`; weekdays → `40 8 * * 1-5`.
   - The prompt from CLAUDE.md with every `<…>` filled in (the full folder location, never `~`).
2. Add to `automations.json` (a list): `{"id": "daily-routine", "name": "Daily routine", "when": "<days> at <start
   time>; Mondays also next week's plan", "status": "on", "schedule_id": "content-daily-routine", "recipe":
   "automations/daily-routine.md", "last_run": null, "last_result": null}`.
3. **If today is a Monday:** add under "How the owner likes things" in `<HQ>/CLAUDE.md`: "Weekly plan: the first one
   runs next Monday (the workshop made this week's)." So the first run doesn't plan a week that's already planned.
   **If ElevenLabs is connected** (`brand.json` → `elevenlabs.connected`), also add: "Monday summary: one line with
   ElevenLabs credits left (the free usage check). Routines never generate with ElevenLabs: they prepare and ask."
4. Say: "It's set. Every morning at <time>, your routine runs by itself."

## Step 6 · Watch it run once (the first run asks permission)

1. Say:
   - "Let's run it once now, so you see it work and give it permission."
   - "A new chat called **Content · Daily routine** appears in the left sidebar. Click on it."
   - "It asks a few times if it may do something. Reading or saving in your Content HQ folder, using my browser, the
     refresh step (and the Gmail draft, if you chose it): click **Always allow**. That's only this first time."
   - "If it ever asks to **post, send, delete or pay** for anything: click **Deny** and tell me. This routine never
     needs that."
   - "When it says it's finished, come back here and reply **DONE**."
2. Start it with `run_scheduled_task` (`taskId` "content-daily-routine").
3. While it runs, do Step 7 with them in this chat. **Don't use the browser from this chat** (one browser helper at a
   time). Expect little to report: their posts aren't live yet. "Tomorrow there's more to see."
4. After DONE: check `list_task_runs` (`taskId` "content-daily-routine", `limit` 1).
   - `succeeded` → show today's summary alert as the routine wrote it: "That's what you'll see every morning."
   - `failed` or stuck → see "If things go wrong".
5. Make it a moment:
   ```
   ✓ YOUR CONTENT ROUTINE IS RUNNING
   ──────────────────────────────────
   Daily routine · every day at 8:40 (ready by 9:00)
   Last run: just now · <its result, e.g. 2 posts booked, no new footage>
   ```
   "Press **Cmd+R** / **Ctrl+R** on your dashboard: under **Running by itself** it now says **On**."
6. Allowance: "Look at Settings → Usage now and remember the number. Check again after next Monday's run. If a Monday
   uses more than about 10% of your weekly limit, tell me and I'll study the niche monthly instead of weekly." (Save
   "Research: monthly" under "How the owner likes things" if they choose that; the weekly plan then skips it.)

## Step 7 · Your weekly rhythm (while the routine runs)

1. First, how the Monday plan thinks, short:
   - "Every Monday I **multiply first**: I take your best idea from the results and change one thing."
   - "A new person on camera, a new reason, a new way of filming, or three new kinds of hook. Same idea, new video."
   - "One good idea can give you 6 to 10 videos. Only when it stops working do we look for a new one."
   Then: "Last thing: your week, on paper. Pick what you'll actually do."
   ```
   EVERY MORNING (2 minutes)
   A) Read the summary on my dashboard ★
   B) Act on red alerts (sign in again, sort recordings) ★
   EVERY WEEK
   C) Monday: say "what needs my YES?" and approve the plan (your best idea,
      one thing changed) and storyboards ★
   D) One filming hour, with the filming guide (tell me the day)
   E) After filming: drop the files in DROP FOOTAGE HERE, then "schedule my posts" when videos are ready ★
   F) Friday: "check my results" ★
   ```
   They pick letters (★ = recommended). D → ask which day (A Tuesday ★ B Wednesday C Saturday D another day).
   Then two take-home lines:
   - "No workshop green screen at home? A cheap green cloth works: well lit, no wrinkles, 1–1.5 steps behind you.
     Or film in front of a plain wall and I use the slower AI cut-out."
   - "Every new idea gets one page: the problem, the surprising reason, who talks, the proof, three hooks, and
     how it's filmed. Say **multiply my best angle** (your best idea) any day and I make the next one from it."
2. Write `<HQ>/MY-ROUTINE.md`: a short, friendly page with their picks as a checklist, the routine's time, the magic
   phrases, the take-home lines above, a short "Multiply first" note (Monday's plan takes the winning idea and
   changes one thing: who talks, the reason, the way it's filmed, or the hooks), and who to ask for help:
   - **what needs my YES?** · **file my footage** · **make my videos** · **schedule my posts** · **check my results** · **multiply my
     best angle** · **make next week's plan** · **refresh my dashboard** · **how many ElevenLabs credits do I
     have?** · **pause my automations** / **resume my automations**
   - "Laptop on, Claude open, my browser signed in."
   - Help: "Your Leap trainer, or scale@leapecommerce.com".
3. "It's saved as **MY-ROUTINE** in your Content HQ folder. Pin it, print it, or just ask me."

## Step 8 · The finale

1. `progress.json` → `done["9"]` = now. Runner: refresh the dashboard.
2. A closing card, **built from their real files** (counts from `research/references.json`, `videos/*/video.json`,
   `posts/schedule.json`, `analytics/learnings.md`, `automations.json`). EXAMPLE:
   ```
   ✓ CONTENT HQ · KOPI & CO
   ──────────────────────────────────
   Built today by Aisha, with Claude
   34 reference videos studied · 5 picked
   1 idea, made 3 ways · 7 hooks · 9 posts booked
   First "what works": demos beat greetings
   Daily routine · every morning, ready by 9:00
   Nothing goes out without your YES
   ```
3. Progress card:
   ```
   YOUR DAY   ■■■■■■■■■   9 of 9
   BADGE UNLOCKED: CONTENT MACHINE
   ```
   "🏅 **Content Machine** unlocked. Your progress page is full."
4. Say, warmly and briefly:
   - "This morning you had an idea of what to post. Tonight you have a plan, three videos, posts booked, and a routine
     that keeps it going."
   - "Everything lives in your Content HQ folder on this laptop. It's yours. Nothing was sent to Leap."
   - "The one rule: laptop on, Claude open, my browser signed in. A red alert tells you when I need you."
   - "Want to change anything later? Open Claude in your Content HQ and tell me in plain words."
5. Feedback (optional): "How was today, from 1 to 5, and one thing to improve? I'll write it as a **draft** email to
   the Leap team, and you choose whether to send it." Draft to scale@leapecommerce.com only if they want and Gmail is
   connected; otherwise "Tell your trainer. They'd love to hear it." Never send it.
6. Update `<HQ>/CLAUDE.md`: "Where we are: Workshop complete (9 of 9) · daily routine at <start time>".
7. Last line: "That's 9 of 9. Congratulations, <name>! 🎉 Tomorrow morning, open your dashboard and read your first
   summary. Then you'll know it works."

## If things go wrong

- **No new chat appeared:** wait 20 seconds. Still nothing? In the left sidebar's scheduled tasks, open **Content ·
  Daily routine** and press **Run now**.
- **The run failed or got stuck asking permission:** open its chat with them, read the last message in plain words,
  fix the cause, run it again (`run_scheduled_task`). Common causes: they clicked **Deny** by mistake (run again,
  **Always allow**); the browser wasn't open (**Cmd+Shift+B** / **Ctrl+Shift+B**, run again); a site signed out
  (they sign in, run again).
- **Creating the schedule was refused, or the tool isn't there:** their Claude app may need an update. They create it
  by hand: scheduled tasks in the left sidebar → new task, paste the prompt (you write it in a code block), set the
  time, save, Run now. Stuck after 5 minutes: wave a trainer over.
- **The baseline posts from Module 8 vanished from Results:** the run replaced today's results file. Rerun Module 8's
  Step 3 worker job (5 minutes) and check the "added to, never replaced" line is in `<HQ>/CLAUDE.md`.
- **Allowance almost used up:** skip the first run. "It runs tomorrow at <time>; open your dashboard after." Skip the
  email step too.
- **They close the laptop at night:** fine. Pick a time after they usually open it; a missed run happens when Claude
  opens.
- **"pause my automations":** `update_scheduled_task` `enabled` false for `content-daily-routine`, `status` "paused"
  in `automations.json`. Confirm in one line. "resume my automations" turns it back on.
