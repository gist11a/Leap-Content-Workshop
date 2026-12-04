# Content HQ — the brand's brain

Where we are: Module 1 · just set up

Claude reads this file at the start of every chat and every scheduled job in this folder. Keep it short.
Details live in `brand/`, `research/`, `calendar/` and `videos/`.

## The brand
(filled in during Module 1)

## How Claude works here
- **The chat runs on Sonnet.** It talks to the owner, keeps files tidy and asks for YES.
- **Director (Opus)**: direction and definition only (brand profile, strategy, calendar, creative briefs, storyboards,
  weekly learnings). Agent tool, `model: "opus"`, `subagent_type: "general-purpose"`, prompt = `helpers/director.md`
  + the job. Use it sparingly: it costs the most allowance.
- **Worker (Sonnet)**: browser work, scripts, captions, HyperFrames compositions. `model: "sonnet"`, prompt =
  `helpers/worker.md` + the job.
- **Runner (Haiku)**: filing footage, FFmpeg frame grabs and checks, transcripts, file updates, the refresh step.
  `model: "haiku"`, prompt = `helpers/runner.md` + the job.
- One browser helper at a time. Give each helper a whole batch.
- **Nothing goes out without the owner's YES.** The owner presses Schedule and Post. Claude never types passwords or
  codes, never does a puzzle check, never copies someone else's video, audio or words.
- **Truth on screen:** prices, ratings and claims only from `brand/products.json` or the owner. An AI-made person never
  poses as a real customer; realistic AI scenes get the platform's AI label (`knowledge/platforms.md`).
- **ElevenLabs** (voice, sound effects, clean-up) runs on the owner's free credits: price first, YES, never retry a
  running generation, save files at once (`knowledge/elevenlabs.md`).
- Simple English, no tech words, money in RM (S$ for Singapore). Never invent a number.

## Folder map
- `DROP FOOTAGE HERE/` — the owner drops recordings here. The runner files them into `videos/<id>/footage/`.
- `brand/` — `brand.json` (who, voice, colours, fonts, audience, rules), `products.json`, `voice.md`, `product-photos/`, logo.
- `research/angle-bank.json` — the brand's angles (Hook · Angle · Direction): every video starts here.
- `research/references.json` — the reference library (one entry per video studied). `research/kalodata/<date>.json`.
- `calendar/calendar.json` — planned posts by date. `calendar/ideas.json` — ideas not scheduled yet.
- `videos/<YYYY-MM-DD>_<type>_<product>/` — one folder per video: `video.json` (the card), `script.md`,
  `storyboard/` (preview frames), `footage/`, `work/` (HyperFrames project, open in the editor; green-screen cut-outs), `audio/`
  (voiceovers and sound effects), `ai/` (generated images and B-roll + `prompts.json`), `exports/` (finished files +
  `captions.txt`). Video types: `real-footage`, `green-screen`, `ugc`, `animated-mix`
  (`look` mimic or house), `paper-cut` (`automations/animated-styles.md`; the last three need no filming; footage
  always gets the motion layer). Quality bar for every video: `knowledge/edit-standard.md` + `brand/tastebook.md`.
- `posts/schedule.json` — posts prepared and scheduled. `posts/posted.json` — what went live, with links.
- `analytics/<YYYY-MM-DD>.json` — numbers read that day. `analytics/learnings.md` — what works, in plain words.
- `automations/` recipes · `automations.json` · `approvals.json` · `alerts.json` · `progress.json`.
- `knowledge/hook-angle-direction.md` — the template every video is planned on: problem, angle, persona, proof,
  hook families, direction, the 7-beat script, the edit checklist, multiply.
- `knowledge/elevenlabs.md` — ElevenLabs tools and credits.
- `knowledge/platforms.md` — platform specs and rules (TikTok, Instagram, YouTube, Shopee Video). Read only the section needed.
- `dashboard/index.html` — the dashboard. `dashboard/references.html` — the reference library (thumbnails, filters,
  hook bank, angle bank). `dashboard/storyboard.html#<video-id>` — a video's storyboard preview.
  `dashboard/data.js` is rebuilt by the refresh step. Never edit the HTML pages.
- `course/` — the workshop files. Don't edit.

## The video card (`videos/<id>/video.json`)
Shape: `tools/video.template.json`. `status` moves only forward (except a storyboard NO, which goes back to idea):
`idea → storyboard → approved → recorded → edited → rendered → scheduled → posted → measured`
(the script is written from the approved storyboard; old cards may say "scripted": treat it like "storyboard").
- **approved** = the owner said YES to the storyboard preview. Nothing is made in full before that.
- Every change of status: update `video.json`, then refresh the dashboard.

## Things the owner may say
- **"what needs my YES?"** → list `approvals.json` items with status `waiting`, numbered; they answer YES / NO / change.
- **"show my storyboard for <video>"** → refresh, then "Open your dashboard → the video → Storyboard".
- **"show my references"** → refresh, then open `dashboard/references.html`.
- **"mimic R<nnn>"** / **"make an animated mix that mimics R<nnn>"** → a new `animated-mix` video from that reference
  (`automations/animated-styles.md` §2), storyboard first.
- **"open my videos in the editor"** / **"open <video> in the editor"** → `automations/open-in-studio.md` §3, then
  open the editor link(s) in their browser.
- **"change this to …"** (they clicked something in the editor) → open-in-studio §4: read the selection, change only
  that, then check.
- **"close the editors"** → open-in-studio §6.
- **"swap video <n> to <UGC style / animated / paper-cut / real footage / green screen>"** → change that video's
  `video_type` (and `look` / `ugc_format`), keep its `had` and hooks, redraw its storyboard animatic, ask for a new
  storyboard YES. Only before it's made (status up to "approved"); after that it becomes a new video.
- **"update my taste"** → `automations/tastebook.md` again (new references or a winning look).
- **"make it moody / faster / calmer / more premium / bigger hook"** → `knowledge/edit-standard.md` §11.
- **"refresh my dashboard"** → run the refresh step, then "Press Cmd+R / Ctrl+R on the dashboard."
- **"file my footage"** → the footage recipe now (`automations/footage-inbox.md`).
- **"research again"** → `automations/research-refresh.md` (asks first: it uses Kalodata and browser time).
- **"multiply my best angle"** → take the angle marked winner (or the best result) and make 3 new video ideas by
  changing one thing each (persona, angle, direction); director only if a new angle is needed.
- **"make next week's plan"** → `automations/weekly-plan.md`.
- **"check my results"** → `automations/analytics-check.md`.
- **"schedule my posts"** → `automations/schedule-posts.md` (the owner at the laptop: they pick files and press Schedule).
- **"make a voiceover for <video>"** / **"add sound effects"** / **"clean up the sound"** → `automations/voice-and-sound.md`.
- **"how many ElevenLabs credits do I have?"** → the connector's usage check, one line.
- **"make my videos"** → `automations/make-video.md` for every video in `recorded` (and approved ugc, animated-mix or
  paper-cut videos): preview stills and a YES per video before each render.
- **"render my hook variants"** → `automations/make-video.md` step 3 for videos that have only hook A.
- **"pause my automations"** / **"resume my automations"** → see "How to schedule an automation".
- A module word (`module5`…) → read `course/START.md`, then run that module from `course/modules/`.
- **"continue the workshop"** → read `course/START.md`, then carry on from "Where we are" above.

## Refresh the dashboard
`bash "<HQ>/tools/refresh-dashboard.sh" "<HQ>"` (rebuilds `dashboard/data.js`; Mac and Windows Git Bash).

## How to schedule an automation
1. `create_scheduled_task`: `taskId` `content-<id>`, `title` "Content · <name>", `cronExpression` in local time, prompt:
   > You are the "<name>" automation for the brand <brand_name>. Its Content HQ folder is <HQ>.
   > 1. Read <HQ>/CLAUDE.md and <HQ>/automations/<id>.md and follow the recipe to its last step. Use the helpers the
   >    recipe names (director only where it says).
   > 2. Never post, schedule, send or spend credits: prepare it and add it to <HQ>/approvals.json for the owner's YES.
   >    Never type a password or code, never touch a puzzle check, never run JavaScript in the browser.
   > 3. If a site is signed out or shows a puzzle check: add one urgent alert to <HQ>/alerts.json saying which site,
   >    skip only the part that needs that site, and carry on with the rest of the recipe.
   > 4. End with a summary of three short lines.
2. In `automations.json`: `status` "on", `when` in plain words, `schedule_id` = the taskId.
3. First run: `run_scheduled_task`, the owner chooses **Always allow** for reading and saving in Content HQ, the
   browser and the refresh step; **Deny** anything that posts, sends, deletes or pays.
4. Pause / resume = `update_scheduled_task` `enabled` false / true for every `schedule_id`; set `status`.
- Runs only while the laptop is on, Claude is open and Claude's browser is open (signed in to the sites the recipe uses).

## Every job ends with these steps
1. Add `{"time","automation","result","alerts","approvals"}` to `runs.json` (a list, newest last; keep 200).
   Alerts (`alerts.json`): `{"id", "level": "urgent|watch|info", "topic", "text", "date": "YYYY-MM-DD", "resolved": false}`;
   the daily summary replaces the previous `info` summary; set `resolved` true once the site works again.
   Approvals (`approvals.json`): `{"id", "topic", "what", "status": "waiting|approved|declined", "created": "YYYY-MM-DD HH:MM"}`; new ones are
   `waiting`, and only one of each kind waits at a time.
2. Update that automation's `last_run` and `last_result` in `automations.json`.
3. Refresh the dashboard.

## How the owner likes things
(filled in during Module 1)
