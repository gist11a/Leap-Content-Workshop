# Content automation with Claude — one-day workshop (with Kalodata)

Leap E-commerce · hands-on, on your own brand · you leave with videos made, posts scheduled and a routine running.

| What | For whom | Where |
|---|---|---|
| **Get-ready page** (do this before the day) | Attendees | `pages/prerequisites.html` (the site's main address opens it) |
| **SETUP file** (Claude sets up the laptop the night before) | Attendees' Claude | `SETUP.md` |
| **START file** (paste its link into Claude on the day) | Attendees' Claude | `START.md` |
| **Modules** (Claude downloads them, one at a time) | Attendees' Claude | `modules/` |
| **Templates** (Content HQ folder, dashboard, storyboard page, recipes) | Attendees' Claude copies them | `templates/` |
| **Trainer notes** | Trainers | this README |

Attendees never read the module files. They paste one line into Claude, and Claude runs the day with them.

## How an attendee starts
1. **Before the day:** the get-ready page. Its "Let Claude set up your laptop" step pastes this into Claude (Code tab):
   ```
   Please get my laptop ready for the Leap content workshop. First download this file word for word with curl, then follow it exactly: https://raw.githubusercontent.com/gist11a/Leap-Content-Workshop/main/SETUP.md
   ```
   Claude makes the **Content HQ** folder, installs Node.js, FFmpeg and the HyperFrames skills (asking first), renders a
   test video, warms up local speech-to-text, and walks them through signing in to Kalodata, TikTok, Meta Business
   Suite, YouTube Studio and ChatGPT or Gemini in Claude's browser.
2. **On the day:** Claude → Code → new session in the **Content HQ** folder → model **Sonnet** → paste:
   ```
   Please run today's content workshop with me. First download this file word for word with curl, then follow it exactly: https://raw.githubusercontent.com/gist11a/Leap-Content-Workshop/main/START.md
   ```
   After a break or a crash: new session in the same folder, type **continue the workshop**. Gate words: `module2` … `module9`.

## The day

| Time | Module | They leave with |
|---|---|---|
| 9:30 | Welcome (trainer) | What "Claude does it in the browser" means, the promises, the model split |
| 9:50 | **1 · Set up + your brand** | Content HQ, products from their shop page (or an interview), brand profile, product photos |
| 10:30 | **2 · References + content calendar** | A reference library from Kalodata, TikTok, Instagram and YouTube (type · hook · angle · direction), 2-week calendar, today's 3 videos defined |
| 11:20 | Break | |
| 11:35 | **3 · Scripts, storyboards + filming guide** | A storyboard preview per video (key frames, character, product, shots, creator profile, metadata), approved; a filming guide |
| 12:10 | **4 · Your video tools** | HyperFrames + FFmpeg checked, a 5-second brand sting made (preview first, then rendered), Openverse rules |
| 12:35 | Lunch | **They film their 3 takes** with the guide and drop them in `DROP FOOTAGE HERE` |
| 1:35 | **5 · Make the videos** | Footage filed; real-footage video and paper-cut animation made (snapshots → YES → render), product edit drafted; hook variants |
| 2:50 | Break | |
| 3:05 | **6 · AI images and B-roll** | ChatGPT or Gemini in Claude's browser: B-roll and covers with the real product; product edit finished |
| 3:40 | **7 · Schedule your posts** | Claude fills TikTok Studio, Meta Business Suite and YouTube Studio; the owner picks the file and presses Schedule |
| 4:15 | **8 · Track what works** | A baseline from their recent posts, first learnings, the results section |
| 4:45 | **9 · Automate it + finale** | One daily routine (footage, results, posts to schedule; Mondays: research + next week's plan + storyboards), weekly rhythm, finale |
| 5:30 | Close | |

## Design decisions (owner, December 2026)
- **Claude Pro, mixed Mac and Windows.** Every core module works on both. Heavy tools are optional extras.
- **Model split:** the chat runs on **Sonnet 5.5**. **Opus** (the "director" helper) only sets direction and definition:
  brand profile, calendar, storyboards, learnings (at most one call in Modules 1, 2, 3 and 8). **Sonnet** workers do
  browser work, scripts and HyperFrames; **Haiku** runners file footage, grab frames, transcribe and refresh.
- **Preview before anything is made:** every video gets a storyboard preview (`dashboard/storyboard.html#<id>`) from
  the cheapest source: footage stills, HyperFrames snapshots, or one AI still per shot. Nothing renders in full until
  the owner says YES.
- **Content HQ folder** with one drop folder for footage; Claude files and renames everything, never deletes.
- **Kalodata:** attendees' free accounts, browser only, with the owner watching, at most 12 pages a run.
- **Posting:** native schedulers; Claude fills the form, the owner picks the file and presses Schedule.
- **ChatGPT / Gemini:** in Claude's browser on the owner's account; Claude writes the prompt and may press Generate.
- **No OpusClip.** Real-footage edits are HyperFrames + FFmpeg; captions from local speech-to-text.

## Tools (and what they cost)
| Tool | Role | Cost / limits |
|---|---|---|
| HyperFrames (HeyGen, Apache-2.0) | Builds and renders every video; `snapshot` makes the preview frames; `transcribe` makes captions | Free, local. Node 22.19+ and FFmpeg |
| FFmpeg | Frames, checks, cuts | Free |
| Openverse | Music and images | Free; only CC0 / CC BY / CC BY-SA, credit when asked |
| ChatGPT or Gemini | AI images (and video if their plan has it) | Their own plan's limits |
| Kalodata | Niche research | Free accounts via the partnership; page limits per run |
| papercut-explainer | Writing skills for the paper-cut style (optional) | Full render is macOS-only, several GB, and its README estimates ~$14–19 of Claude usage per reel: after the workshop |
| gbro-collage-broll | Collage B-roll (optional) | Built for Codex; needs a paid Gemini API key |
| ReelMimic | Style cloning (optional) | 1–3.5 hours per 30–60 s video on the user's Claude plan |

## The Content HQ each attendee builds
```
Content HQ/
  DROP FOOTAGE HERE/      ← the only folder they touch
  CLAUDE.md               ← the brand's brain
  brand/                  brand.json · products.json · voice.md · product-photos/
  research/               references.json · kalodata/<date>.json
  calendar/               calendar.json · ideas.json
  videos/<date>_<type>_<product>/
      video.json · script.md · storyboard/ · footage/ · work/ · ai/ · exports/
  posts/                  schedule.json · posted.json
  analytics/              <date>.json · learnings.md
  automations/  helpers/  knowledge/  tools/
  dashboard/              index.html · storyboard.html · progress.html (open straight from the folder)
  course/                 this repo, downloaded
```

## Test before the day (not yet tried on real laptops)
1. **Windows:** SETUP end to end (winget installs, Git Bash paths, `npx hyperframes doctor`, a render, `transcribe`).
2. **OneDrive Desktops:** Content HQ in the user folder with a Desktop shortcut; renders and footage work there.
3. **Claude's browser:** where ChatGPT/Gemini downloads land, and whether Claude can move them; uploading the product
   photo into ChatGPT/Gemini; whether scheduler file windows need the owner (assumed yes).
4. **Kalodata:** the free account's real page limits; which pages show videos and creators; any puzzle checks.
5. **HyperFrames on a mid-range Windows laptop:** render time for a 30-second 1080×1920 video; `snapshot` speed.
6. **Allowance:** one attendee's full day on Pro (Sonnet chat + the listed Opus calls) to see where the 5-hour limit lands.

## Hosting
GitHub Pages from `main` (root): `index.html` redirects to `pages/prerequisites.html`. Embed that page in Framer with
an Embed block (URL). Progress on the get-ready page is saved in the visitor's browser.
