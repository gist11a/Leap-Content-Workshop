# Content workshop — get your laptop ready (run before the day)

*For Claude. The attendee pastes this file's link into Claude (Code tab) a day or two before the workshop.*

**Read this file word for word.** If you only have a summary, download it first:
`curl -fsSL https://raw.githubusercontent.com/gist11a/Leap-Content-Workshop/main/SETUP.md`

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
   render --quality draft -o test.mp4` from inside it. It should make a short MP4. Test the editor on it (step 6),
   then delete only the `leap-test` folder you made.
4. Speech-to-text for captions: make a 3-second test clip with FFmpeg
   (`ffmpeg -f lavfi -i "sine=frequency=440:duration=3" -f lavfi -i color=c=black:s=320x568:d=3 -shortest test-voice.mp4`)
   and run `npx hyperframes transcribe test-voice.mp4 --model small` (local engine, never `--engine heygen`; `small` is
   the model that hears Malay and Chinese too). The first run downloads
   a speech model; that's the point of doing it tonight. It's fine if the text comes back empty (it's a tone).
   Delete only the test files you made.
4b. Cut-out check (product cut-outs for the storyboards): `ffmpeg -f lavfi -i "testsrc2=s=400x400" -frames:v 1 test-photo.png`,
   then `npx hyperframes remove-background test-photo.png -o test-cut.png`. The first run downloads a model (about
   170 MB): that's the point of doing it tonight, not on the venue Wi-Fi. Delete only the test files you made.
5. Green-screen check (for the green-screen video): `ffmpeg -hide_banner -encoders | grep libvpx-vp9` must print a
   line (it removes the green and keeps the see-through part). Missing → the FFmpeg install is too small: install the
   full build (Windows `winget install Gyan.FFmpeg`; Mac `brew reinstall ffmpeg`) after asking.
6. The editor: `npx hyperframes preview "leap-test" --background --port 3199 --no-open --json`, then
   `curl -s -o /dev/null -w "%{http_code}" http://127.0.0.1:3199/` must print `200`; open the `studioUrl` it printed
   once to see the timeline, then `npx hyperframes preview "leap-test" --stop`. This free editor comes with
   HyperFrames; every video opens in it on the day. The HyperFrames desktop app (hyperframes.studio) is optional and
   not needed.

## 4. Optional, Mac only
papercut-explainer's writing skills: `npx --yes skills add 0xS4N4TG/papercut-explainer` (skills only). Its full render
needs much more (Remotion, several GB, and a lot of Claude allowance): not for the workshop day.

## 5. Sign-ins (they do these, in Claude's browser)
Show the browser first (**Cmd+Shift+B** / **Ctrl+Shift+B**). One at a time, they sign in and reply DONE:
1. **Kalodata** (kalodata.com) — the free account Leap arranged. 2. **TikTok** (tiktok.com/tiktokstudio). 3. **Instagram** (instagram.com)
and **Meta Business Suite** (business.facebook.com), with their Instagram connected. 4. **YouTube Studio** (studio.youtube.com).
5. **ChatGPT** (chatgpt.com) or **Gemini** (gemini.google.com) — whichever they pay for or prefer.
Skip any platform they don't use. Never type the password or code for them.

## 5b. ElevenLabs (voice and sound effects, free credits)
Claude can't add a connector: they do it in Claude's settings, you guide them one step at a time.
1. Free account: they open **elevenlabs.io** in their normal browser and sign up (Google sign-in is fine). Free plan,
   no card. Never type their password or code.
2. Connect it: Claude → **Settings → Connectors → Browse connectors** → search **ElevenLabs** → **Connect** → sign
   in → **Authorize**.
3. Connectors load when a session starts, so first finish §6 here with `"elevenlabs": "pending"`. Then they start a
   **new** Code session in Content HQ and paste: "Check my ElevenLabs connection for the Leap workshop: call the usage
   tool once and save plan and credits_left into setup-check.json → elevenlabs." That session reports plan and
   credits left. Not visible → "+ → Connectors" in the chat box, switch ElevenLabs on.
4. Don't generate anything tonight: the credits are for the day. The saved shape: `"elevenlabs": {"connected",
   "plan", "credits_left"}` in `setup-check.json`.
Skipped or not working → fine: on the day their own voice and Openverse sounds do the job.

## 6. Finish
1. Save `<HQ>/setup-check.json`: `{"checked_at", "os", "hq", "free_gb", "node", "ffmpeg", "hyperframes_doctor_ok",
   "test_render_ok", "studio_ok", "transcribe_ok", "remove_bg_ok", "vp9_ok", "signed_in": {...}, "elevenlabs": {...}, "notes"}`.
2. Tell them in a short card:
   ```
   READY FOR THE WORKSHOP
   ──────────────────────────────────
   ✓ Content HQ on your <Desktop / laptop>
   ✓ Video tools work (test video made)
   ✓ Signed in: Kalodata, TikTok, Business Suite, YouTube, ChatGPT
   ✓ ElevenLabs connected: 10,000 free credits
   ✗ <anything missing, and what to do>
   ```
3. "Bring your laptop, charger, phone (charged, with free space) and the products you want to film. **Wear something
   that isn't green**: you'll film on a green screen, and green clothes disappear. See you there!"
