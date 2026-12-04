# Recipe: File the footage (drop folder → the right video)

- **id:** `footage-inbox` · **helper:** runner (Haiku) · **changes:** only files inside Content HQ. Never deletes.
- Runs: when the owner says "file my footage", at the start of Module 5, and in the daily routine.

1. List the files in `DROP FOOTAGE HERE/` (videos mp4, mov, m4v, webm; voice notes m4a, mp3, wav, aac; photos jpg,
   jpeg, png, heic; skip `.keep`). None → say so and stop.
2. Decide where each goes (you, the chat): if the owner said which video or shot, use it. Otherwise match by order to
   the approved videos waiting for footage (`status` "approved" or "recorded"), shot by shot as in their storyboard,
   and **ask once** with a short numbered list ("1 IMG_4411.mov → Clean MAX review, shot 01 · YES?").
   Unknown files go to `videos/_unsorted/`.
   **Green-screen takes:** a video whose top corners are green (sample: `automations/green-screen.md` §3 step 1) goes to
   the green-screen video. Take order there: hooks, whole script, product alone.
3. Runner job (`helpers/runner.md` → "File the drop folder"), with the list: move, rename to `take-<NN>-shot<SS>.<ext>`,
   read length and size with ffprobe, add to each `video.json` → `footage`, set `status` "recorded" when the owner says
   filming for that video is done (or every shot that needs footage has a take; B-roll and voice-only videos count
   when their clips or voice note are in). Report anything not vertical, under 2 s or over 2 GB. Vertical = `ffprobe -v error -select_streams v:0 -show_entries
   stream=width,height:stream_side_data=rotation -of json "<file>"` shows height > width, or a rotation of ±90 (phones
   often store upright video as 1920×1080 plus a rotation tag; FFmpeg turns those itself, so never add `transpose`).
4. Refresh the dashboard. Tell the owner in one line: "Filed 5 recordings: Clean MAX review has every shot now."
5. Finish: add a line to `runs.json`, update `last_run` / `last_result` in `automations.json` if it's there.
