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
   Suite, YouTube Studio and ChatGPT or Gemini in Claude's browser, then through connecting their free **ElevenLabs**
   account (Settings → Connectors → ElevenLabs).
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
| 10:30 | **2 · References + content calendar** | The Hook · Angle · Direction template; references from Kalodata, TikTok, Instagram and YouTube labelled in its words; an angle bank (problem, angle, persona, proof, 3 hooks); a 2-week calendar built by multiplying angles; a taste book (cut length, captions, type, colours, sounds) from their picked references; today's 3 videos = one angle × three directions **they choose** from five (real footage, green screen, UGC style, animated, paper-cut) |
| 11:20 | Break | |
| 11:35 | **3 · Scripts, storyboards + filming guide** | A storyboard preview per video drawn as a HyperFrames animatic (real animated frames, no AI pictures; optional moving preview), approved; filming cards only for videos that need filming (or just a 10-second proof) |
| 12:10 | **4 · Your video tools** | HyperFrames + FFmpeg checked, ElevenLabs connected + a brand voice picked, a 5-second brand sting made (preview first, then rendered), Openverse rules |
| 12:35 | Lunch | **They film** what their cards ask for (real footage, the green screen as a queue, or only a 10-second proof; many film nothing); everything goes in `DROP FOOTAGE HERE` |
| 1:35 | **5 · Make the videos** | Only the steps for their picks: footage filed; real-footage (cut pass, motion layer) and green-screen videos made; each no-filming video (UGC style, animated mimic/house, paper-cut) built with a voice; every build: taste book, review pass, a quality score of 9+ before their YES; hook variants |
| 2:50 | Break | |
| 3:05 | **6 · AI images and B-roll** | ChatGPT or Gemini in Claude's browser: B-roll and covers with the real product; the no-filming videos finished |
| 3:40 | **7 · Schedule your posts** | Claude fills TikTok Studio, Meta Business Suite and YouTube Studio; the owner picks the file and presses Schedule |
| 4:15 | **8 · Track what works** | A baseline from their recent posts, first learnings, the results section |
| 4:45 | **9 · Automate it + finale** | One daily routine (footage, results, posts to schedule; Mondays: research + next week's plan + storyboards), weekly rhythm, finale |
| 5:30 | Close | |

## Design decisions (owner, December 2026)
- **Claude Pro, mixed Mac and Windows.** Every core module works on both. Heavy tools are optional extras.
- **Hook · Angle · Direction is the basis** (December 2026). Every video is planned on one template
  (`templates/knowledge/hook-angle-direction.md`): problem, angle, persona, proof, three hooks from 15 hook families,
  direction, a 7-beat script (hook, problem, why, how, stakes, fix, proof), an edit checklist, then "multiply" (change
  one thing, get a new video). Built from a DTC brand's "45 ads in 2 days" playbook, hook-type lists (50 Hooks for
  Professional Content Creating) and Equinet Academy's 50 content ideas, written in our own words. References from
  Kalodata and the platforms are the evidence, not the plan. Today's three videos are one angle in three directions.
- **Model split:** the chat runs on **Sonnet 5.5**. **Opus** (the "director" helper) only sets direction and definition:
  brand profile, calendar, storyboards, learnings (at most one call in Modules 1, 2, 3 and 8). **Sonnet** workers do
  browser work, scripts and HyperFrames; **Haiku** runners file footage, grab frames, transcribe and refresh.
- **Preview before anything is made:** every video gets a storyboard preview (`dashboard/storyboard.html#<id>`) from
  real animated frames: a HyperFrames animatic of the draft (snapshots, plus an optional draft render), then footage
  stills. Never AI pictures. Nothing renders in full until
  the owner says YES.
- **Content HQ folder** with one drop folder for footage; Claude files and renames everything, never deletes.
- **Kalodata:** attendees' free accounts, browser only, with the owner watching, at most 12 pages a run.
- **Posting:** native schedulers; Claude fills the form, the owner picks the file and presses Schedule.
- **ChatGPT / Gemini:** in Claude's browser on the owner's account; Claude writes the prompt and may press Generate.
- **No OpusClip.** Real-footage edits are HyperFrames + FFmpeg; captions from local speech-to-text.
- **Video types (directions):** `real-footage` and `green-screen` (footage, always with the motion layer on top), and
  three that need no filming: `ugc` (UGC style: a creator-made phone feel from product photos, quick cuts, native
  captions, an honest brand voice), `animated-mix` (fully animated: "mimic" a winning reference's rhythm, or the
  brand's "house" motion-graphics style) and `paper-cut` (cut-paper stop-motion). Recipe:
  `templates/automations/animated-styles.md`. Today's three = one angle × **any three directions the owner picks**
  (Module 2 suggests a mix from what they can film; "swap video 2 to UGC style" changes one until it's made).
- **Quality bar:** `templates/knowledge/edit-standard.md` (from a study of creators editing with Claude +
  HyperFrames): a taste book per brand (`automations/tastebook.md`, written in Module 2 from picked references), a
  cut pass before graphics, pacing numbers (a change every 1.5–3 s, cut right after the hook), easing and one type
  system, CC0 library sounds placed on the cut, safe zones, a line-by-line review pass by a second helper, and a
  10-point score (9+ before the owner sees it); plain-word changes ("faster", "more premium").
- **Reference library page:** `dashboard/references.html`: thumbnails (cover images saved via oEmbed, 360 px),
  filters (platform, format, hook family, angle type, status), search, sort, a hook bank and the angle bank,
  "Mimic this" / "Add this hook" copy buttons.
  The green screen is at the venue: FFmpeg removes the green (`chromakey` → see-through VP9 WebM, seconds per take),
  HyperFrames builds the scene around the cut-out. Fallback: `npx hyperframes remove-background` (slow, ~2 fps).
- **ElevenLabs:** attendees' own free accounts (10,000 credits/month) through Claude's connector (OAuth, no keys).
  Used for a brand voice, voiceovers, short sound effects and cleaning noisy takes; every generation priced first and
  approved.

## Tools (and what they cost)
| Tool | Role | Cost / limits |
|---|---|---|
| HyperFrames (HeyGen, Apache-2.0) | Builds and renders every video; `snapshot` makes the preview frames; `transcribe` makes captions; `preview` opens every video in HyperFrames Studio, the editor | Free, local. Node 22.19+ and FFmpeg |
| FFmpeg | Frames, checks, cuts | Free |
| Openverse | Music and images | Free; only CC0 / CC BY / CC BY-SA, credit when asked |
| ChatGPT or Gemini | AI images (and video if their plan has it) | Their own plan's limits |
| Kalodata | Niche research | Free accounts via the partnership; page limits per run |
| ElevenLabs (connector) | Brand voice, voiceovers, sound effects, voice clean-up | Free: 10,000 credits/month. Day uses ~1,200 |
| papercut-explainer | Writing skills for the paper-cut style (optional; the paper-cut mix itself is built in HyperFrames) | Its own full render is macOS-only, several GB, and its README estimates ~$14–19 of Claude usage per reel: after the workshop |
| gbro-collage-broll | Collage B-roll (optional) | Built for Codex; needs a paid Gemini API key |
| ReelMimic | Deep style cloning (optional; today's mimic is done in plain HyperFrames) | 1–3.5 hours per 30–60 s video on the user's Claude plan |
| HyperFrames Pro | `reverse-any-video`, `style-sampling` (copy a video / a series style) | Paid plan: never started in the course |

## The Content HQ each attendee builds
```
Content HQ/
  DROP FOOTAGE HERE/      ← the only folder they touch
  CLAUDE.md               ← the brand's brain
  brand/                  brand.json · products.json · voice.md · product-photos/
  research/               angle-bank.json · references.json · thumbs/ · kalodata/<date>.json
  calendar/               calendar.json · ideas.json
  videos/<date>_<type>_<product>/
      video.json · script.md · storyboard/ · footage/ · work/ · audio/ · ai/ · exports/
  posts/                  schedule.json · posted.json
  analytics/              <date>.json · learnings.md
  automations/  helpers/  knowledge/  tools/
  dashboard/              index.html · references.html · storyboard.html · progress.html (open from the folder)
  course/                 this repo, downloaded
```

## Test before the day (not yet tried on real laptops)
1. **Windows:** SETUP end to end (winget installs, Git Bash paths, `npx hyperframes doctor`, a render, `transcribe`).
2. **OneDrive Desktops:** Content HQ in the user folder with a Desktop shortcut; renders and footage work there.
3. **Claude's browser:** where ChatGPT/Gemini downloads land, and whether Claude can move them; uploading the product
   photo into ChatGPT/Gemini; whether scheduler file windows need the owner (assumed yes).
4. **Kalodata:** the free account's real page limits; which pages show videos and creators; any puzzle checks.
5. **HyperFrames on a mid-range Windows laptop:** render time for a 30-second 1080×1920 video; `snapshot` speed.
6. **Green screen:** light it evenly (two soft lights on the screen, one on the person), tape a floor mark 1–1.5 m in
   front; film a test take on a mid-range Android and an iPhone and key it with `templates/automations/green-screen.md`
   §3. Time one turn (aim: 5 minutes). It runs as a queue: no slot numbers.
7. **ElevenLabs:** a fresh free account → directory connector → visible in a new Code-tab session; one voiceover and
   one sound effect; that the download links save with curl; real credit use against the table.
8. **Allowance:** one attendee's full day on Pro (Sonnet chat + the listed Opus calls) to see where the 5-hour limit lands.

## Room progress (trainer only)
See which module every attendee is on, live, on your own laptop. Attendees' Claude sends one small update (first name,
brand, module numbers) each time a module starts or finishes; nothing goes to the cloud.
1. On the trainer laptop, on the room's Wi-Fi: `node trainer/room-receiver.js --code K7Q2` (any 4 letters; add
   `--log room-log.jsonl` to keep a record; `--demo` fills it with marked EXAMPLE rows to try it out).
2. It prints a **room line** such as `room 192.168.1.20:8765 K7Q2`: put it on the big screen before Module 1. Claude
   asks for it in Module 1, Step 1.3.
3. Open `http://localhost:8765` on the trainer laptop. Only that laptop can open the dashboard; attendees can only send.
   Rows sort behind first (a module whose time is over isn't finished), then quiet (no update for 20 minutes).
   To preview another time of day: `http://localhost:8765/?at=11:00`.
4. **Test the venue Wi-Fi the day before:** from another laptop, `curl -m 3 http://<room ip>:8765/ping` must print `ok`.
   No answer = the Wi-Fi keeps laptops apart (client isolation): bring a travel router or use a phone hotspot that
   everyone joins. If it fails on the day, nothing breaks: reports are skipped quietly.

## Green-screen station (trainer notes)
- One **station lead** from the floor team runs it all day, as a simple queue from lunch (12:35) to the end of Module 5.
  Only attendees who picked the green-screen video come (expect fewer than half); about 5 minutes each. Long queue →
  the 2:50 break, or Claude swaps that video to a no-filming direction.
- Kit: the green screen, two soft lights for the screen, one for the person, a tripod with a phone clamp, tape mark,
  a small table for the product, a "QUIET · FILMING" sign.
- The card Claude gives each attendee says what to film (3 takes). The station lead can film on the attendee's phone.
- Common problems: green clothes or green product (film product shots on the table; or the AI cut-out), wrinkles and
  shadows on the screen (stretch it, light it), standing too close (green spill on shoulders).

## Hosting
GitHub Pages from `main` (root): `index.html` redirects to `pages/prerequisites.html`. Embed that page in Framer with
an Embed block (URL). Progress on the get-ready page is saved in the visitor's browser.
