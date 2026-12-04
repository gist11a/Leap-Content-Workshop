# Recipe: Every video open in the editor (HyperFrames Studio)

Every video Content HQ makes is a HyperFrames project in `videos/<id>/work/`, and **every one is open in HyperFrames
Studio**, the free editor that comes with the HyperFrames tools. It runs on this laptop and opens in the browser,
with no account and no upload. In it the owner can play the video, drag and trim clips on the timeline, change words,
colours and timing, swap a picture, and export.
- **helper:** runner (Haiku) opens, checks and reopens editors; the worker builds and edits videos. Nothing here
  publishes anything.
- Not the desktop app (hyperframes.studio, `npx hyperframes open`): that one is optional and isn't needed. It can't
  edit a project while its editor page is running.

## 1. When a video gets its editor
As soon as its `work/` folder holds a project:
- the brand sting (Module 4);
- each storyboard animatic (Module 3), opened quietly so the storyboard page's **Edit in HyperFrames Studio** button
  works;
- after every build or change (Modules 5 and 6, "change …"). The editor reloads by itself when files change, so an
  open editor needs nothing more.

## 2. Open it
1. **Port:** the brand sting uses **3100**. Each video keeps its own port for good: the next free one from **3101**
   that no other `video.json` → `studio.port` uses. Save it before starting the editor.
2. Start it, in the background:
   `npx hyperframes preview "videos/<id>/work" --background --port <port> --no-open --json`
   (the brand sting: `"videos/_brand-sting/work"` and port 3100). Read `result.studioUrl` from the reply, e.g.
   `http://127.0.0.1:3101/#project/work`. The URL must keep its `#project/work` ending.
   - "Port in use" → take the next free port, save it, start again.
   - It says it's already running → fine; use the URL from `npx hyperframes preview "videos/<id>/work" --status`.
3. **Check it answers:** `curl -s -o /dev/null -w "%{http_code}" "http://127.0.0.1:<port>/"` must print `200`.
4. Save in `video.json` → `studio`: `{"port", "url" (the studioUrl), "opened_at"}` (the brand sting:
   `setup-check.json` → `studio`). Refresh the dashboard.
5. When the owner should look now, open the URL in their normal browser (Mac `open "<url>"`; Windows
   `explorer.exe "<url>"`). Otherwise leave it: the storyboard page links to it.

## 3. Reopen it (after a restart, a sleep, or a link that doesn't load)
"Open my videos in the editor" or "open <title> in the editor": for each video with a `work/` folder (or just that
one), `npx hyperframes preview "videos/<id>/work" --status`. Not running → §2 step 2 on the **same port** from
`video.json`, then §2 step 3. The links on the dashboard keep working because the port never changes.

## 4. The owner edits, Claude keeps the edits
- Studio saves straight into `work/`. **Before Claude changes a video again, read the current files** and build on
  them; never rebuild from scratch over the owner's edits. If a change would undo one of theirs, ask first.
- **"Change this":** the owner clicks something in the editor and says "change this to …". Read what they clicked:
  `npx hyperframes preview "videos/<id>/work" --context --json --context-fields selection`. `no-selection` → "Click
  it in the editor first, then tell me again." Edit only that element (its `data-hf-id` or selector).
- After their edits, before a render: `npx hyperframes check "videos/<id>/work" --json`, snapshot the shots that changed, and check the
  edit checklist (`automations/make-video.md`). If an edit breaks a rule (the product before FIX, the proof cut or
  covered, text outside the middle 80%), say so once, in one line. It's their video: their call.

## 5. Rendering
- Claude renders with `automations/make-video.md` step 2 into `exports/`, from the same `work/` folder, so the
  owner's edits are in the file.
- The owner may also press **Export** in the editor. Its file lands in `work/renders/`: the runner copies it into
  `exports/` with the variant name, runs the export checks (make-video step 4) and updates `video.json` → `exports`.
- Never two renders at once (an open editor is light; a render is not).

## 6. Closing editors
- The laptop is slow → "close the editors": `npx hyperframes preview "videos/<id>/work" --stop` for each one, or
  `npx hyperframes preview --kill-all` (it stops every editor on the laptop). Reopen any time (§3).
- Editors also stop when the laptop restarts. Nothing is lost: the video is in `work/`.
