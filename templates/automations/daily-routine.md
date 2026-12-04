# Recipe: Daily routine (morning)

- **id:** `daily-routine` · the only daily scheduled task after Module 9 (task `content-daily-routine`).
- Each part runs in its own fresh helper so this run stays small. One browser helper at a time.

1. **Footage:** if `DROP FOOTAGE HERE/` has files, follow `automations/footage-inbox.md`, but don't ask: files that
   can't be matched go to `videos/_unsorted/` and become an approval ("3 recordings to sort").
2. **Results:** `automations/analytics-check.md` (worker, then runner), only if a post is 3–14 days old and wasn't
   read in the last 2 days; otherwise skip it (it saves browser time and allowance).
3. **Ready to schedule:** videos with `status` "rendered" and no `ready` post → plan slots as in
   `automations/schedule-posts.md` step 1 and add one approval "3 posts ready to schedule. Say 'schedule my posts'." (unless one is already waiting)
   Never fill a scheduler in a scheduled run: that needs the owner at the laptop.
4. **On Mondays:** also run `automations/weekly-plan.md`, except on the day the routine was set up (its first run is
   always the light one).
   Mondays also: if ElevenLabs is connected, its free usage check → one summary line "ElevenLabs: <left> credits left,
   resets <date>" and update `brand.json` → `elevenlabs`. Never generate anything in a scheduled run.
   Green-screen takes in the drop folder are filed like any footage (`footage-inbox.md`); keying waits for the owner.
5. **Summary:** an `info` alert dated today with 3–5 lines: yesterday's best post, posts going out today, what needs
   the owner (approvals, footage to sort, storyboards to approve, "N videos ready to make: say 'make my videos'"). If `brand.json` has `morning_email` true and Gmail is
   connected, also a Gmail **draft** to the owner. Never send.
6. Finish: `runs.json`, `automations.json` (`last_run`, `last_result`), refresh.

If a site is signed out or shows a puzzle check: skip that part, add one urgent alert naming the site, carry on with the
rest.
