# Content workshop — get your laptop ready (run before the day)

*For Claude. The attendee pastes this file's link into Claude (Code tab) a day or two before the workshop.*

**Read this file word for word.** If you only have a summary, download it first:
`curl -fsSL https://raw.githubusercontent.com/gist11a/Leap-content-workshop/main/SETUP.md`

You set up their laptop for tomorrow's content workshop. Talk like START.md says (simple English, short lines, one
question at a time, no tech words). **Ask before installing anything.** Never type their passwords. If a step needs
their password or an installer window, tell them exactly what to click and wait for DONE.

Open with: "Hi! Let's get your laptop ready for the content workshop. About 20 minutes. I'll check what you have,
install what's missing (I'll ask first), and test it."

## 1. Where things live
1. Mac or Windows: from the home folder. Never ask.
2. Content HQ location (START.md section 4): Mac `~/Desktop/Content HQ`. Windows: if `OneDrive\Desktop` exists, use
   `C:\Users\<name>\Content HQ` and add a Desktop shortcut (explain: "big videos on a synced Desktop can disappear to
   the cloud, so we keep them on the laptop itself"). Create it with a `DROP FOOTAGE HERE` folder inside.
3. Free space: need at least **15 GB**. Less → tell them, and suggest emptying Downloads or the Bin.

## 2. The tools (check, then install what's missing, asking once for all)
| Tool | Check | Mac install | Windows install |
|---|---|---|---|
| Node.js 22.19 or newer | `node -v` | `brew install node` if Homebrew exists; else they download the LTS installer from nodejs.org and run it | `winget install OpenJS.NodeJS.LTS` |
| FFmpeg | `ffmpeg -version` | `brew install ffmpeg`; no Homebrew → they install Homebrew first (brew.sh, it asks for their password) | `winget install Gyan.FFmpeg` |
| Git (Windows only) | `git --version` | — | Claude Code already needs Git for Windows; if missing, `winget install Git.Git` |

- After an install, a new terminal may be needed: check again with the full path, or ask them to restart Claude.
- Installers that open a window or ask for a password: the attendee does it. Say exactly which button.

## 3. HyperFrames (the video tool)
1. `npx --yes hyperframes skills update` — installs the HyperFrames skills for Claude (a few minutes).
2. `npx --yes hyperframes doctor --json` — read only the **Node, FFmpeg, FFprobe and Chrome** checks (ignore optional
   ones such as Docker; never install Docker). Fix those (FFmpeg path, the browser it downloads the first time).
3. Test render: `npx --yes hyperframes init leap-test --skip-skills` in a temporary folder inside Content HQ, then `npx hyperframes
   render --quality draft -o test.mp4` from inside it. It should make a short MP4. Then delete only the `leap-test`
   folder you made.
4. Speech-to-text for captions: make a 3-second test clip with FFmpeg
   (`ffmpeg -f lavfi -i "sine=frequency=440:duration=3" -f lavfi -i color=c=black:s=320x568:d=3 -shortest test-voice.mp4`)
   and run `npx hyperframes transcribe test-voice.mp4` (local engine, never `--engine heygen`). The first run downloads
   a speech model; that's the point of doing it tonight. It's fine if the text comes back empty (it's a tone).
   Delete only the test files you made.
5. The HyperFrames Studio app is optional (free plan): hyperframes.studio. Not needed for the workshop.

## 4. Optional, Mac only
papercut-explainer's writing skills: `npx --yes skills add 0xS4N4TG/papercut-explainer` (skills only). Its full render
needs much more (Remotion, several GB, and a lot of Claude allowance): not for the workshop day.

## 5. Sign-ins (they do these, in Claude's browser)
Show the browser first (**Cmd+Shift+B** / **Ctrl+Shift+B**). One at a time, they sign in and reply DONE:
1. **Kalodata** (kalodata.com) — the free account Leap arranged. 2. **TikTok** (tiktok.com/tiktokstudio). 3. **Instagram** (instagram.com)
and **Meta Business Suite** (business.facebook.com), with their Instagram connected. 4. **YouTube Studio** (studio.youtube.com).
5. **ChatGPT** (chatgpt.com) or **Gemini** (gemini.google.com) — whichever they pay for or prefer.
Skip any platform they don't use. Never type the password or code for them.

## 6. Finish
1. Save `<HQ>/setup-check.json`: `{"checked_at", "os", "hq", "free_gb", "node", "ffmpeg", "hyperframes_doctor_ok",
   "test_render_ok", "transcribe_ok", "signed_in": {...}, "notes"}`.
2. Tell them in a short card:
   ```
   READY FOR THE WORKSHOP
   ──────────────────────────────────
   ✓ Content HQ on your <Desktop / laptop>
   ✓ Video tools work (test video made)
   ✓ Signed in: Kalodata, TikTok, Business Suite, YouTube, ChatGPT
   ✗ <anything missing, and what to do>
   ```
3. "Bring your laptop, charger, phone (charged, with free space) and the products you want to film. See you there!"
