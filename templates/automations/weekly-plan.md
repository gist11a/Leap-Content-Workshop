# Recipe: Weekly plan (learnings → next week's calendar → storyboards)

- **id:** `weekly-plan` · runs Mondays (or "make next week's plan").
- Helpers: worker (Sonnet) for the research refresh, **director (Opus) twice at most**, runner for file updates.

1. **Fresh numbers:** run `automations/analytics-check.md` if it hasn't run today.
2. **Fresh references (light):** `automations/research-refresh.md` with half the limits (Kalodata 6 pages, 5 videos a
   platform). Skip if the owner said research is monthly.
3. **Director call 1 — learnings + calendar:** read `analytics/` (last 4 weeks), `posts/posted.json`, `research/
   references.json` (new and picked), `brand/brand.json`. Update `analytics/learnings.md` (what works, what doesn't,
   try next week — with numbers), and add next week to `calendar/calendar.json` (`posts_per_week` posts, mixing the
   types that work with one test).
4. **Director call 2 — storyboards (optional):** for up to 3 of next week's posts, create `videos/<id>/video.json`
   with the storyboard (as `automations/storyboard-preview.md` step 1). Frames from snapshots or footage come later.
5. Add one approval: "Next week's plan: <n> posts (<types>). Storyboards ready for <titles>." The owner approves in the
   dashboard or says "what needs my YES?".
6. Finish: `runs.json`, `automations.json`, refresh. Never schedule or post from this recipe.
