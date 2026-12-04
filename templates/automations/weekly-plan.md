# Recipe: Weekly plan (learnings → multiply the winner → next week's calendar → storyboards)

- **id:** `weekly-plan` · runs Mondays (or "make next week's plan").
- Helpers: worker (Sonnet) for the research refresh, **director (Opus) twice at most**, runner for file updates.
- **Multiply first.** Next week starts from last week's winning angle, hook family and direction
  (`knowledge/hook-angle-direction.md` §6): each new post changes ONE thing. A brand-new angle only fills a slot
  that's left over, or comes in when nothing won.

1. **Fresh numbers:** run `automations/analytics-check.md` if it hasn't run today.
2. **Fresh references (light):** `automations/research-refresh.md` with half the limits (Kalodata 6 pages, 5 videos a
   platform). It may add up to 2 suggested angles to the angle bank (`status` "new"). Skip if the owner said research
   is monthly.
3. **Director call 1: learnings, angle bank, calendar.** Read `knowledge/hook-angle-direction.md`, `analytics/` (last
   4 weeks), `analytics/learnings.md`, `posts/posted.json`, the `had`, `hook_variants` and `results` of the videos
   posted in those 4 weeks (`videos/<id>/video.json`), `research/angle-bank.json`, `research/references.json` (new
   and picked) and `brand/brand.json`. Then:
   - **Learnings:** update `analytics/learnings.md` (what works, what doesn't, try next week, with numbers) **by hook
     family, angle type and direction**, and name the angle, hook family and direction to multiply next.
   - **Angle bank:** set each angle's `status` (`winner`, `testing`, `retired`) with a one-line `result_note` and its
     numbers. Keep, sharpen or retire the research suggestions (`status` "new" with "Suggested by research" in
     `result_note`); a kept one gets proofs and 3 hooks from 3 different families.
   - **Calendar:** add next week to `calendar/calendar.json` (`posts_per_week` posts, shape in `helpers/director.md`),
     filling the slots in this order:
     1. **Multiply the winner:** same angle, change ONE thing per post: a new persona, a new direction (format), new
        hooks from families not tried on it yet, or a new reason or moment for the same problem. Set
        `multiply_from` (the winning video's id) and `changed`.
     2. **The week's one test:** the next-best `testing` angle, again changing one thing, or a hook family the brand
        hasn't tried.
     3. **A new angle only if a slot is left, or nothing won yet** (too few posts or numbers to call a winner): the
        director decides it on the template, adds it to the angle bank (`status` "new"), and it takes the slot.
     Keep the directions in the mix (real-footage, green-screen, ugc, animated-mix, paper-cut; mostly the ones the owner
     can make, see `<HQ>/CLAUDE.md` "Today's directions"; at least one
     no-filming video a week so a busy week still posts), at most 1 post in 5 an offer, and every post naming `angle_id`,
     `angle_type`, `persona`, `hook_family` and `hook_idea`.
4. **Director call 2: storyboards (optional).** For up to 3 of next week's posts, create `videos/<id>/video.json` with
   the storyboard (as `automations/storyboard-preview.md` step 1): `had` copied from the angle plus `multiply_from`
   and `changed`; `hook_variants` A, B, C from 3 different families (for a "hooks" multiply, 3 families not used on
   that body yet); shots follow the **7 beats**, each shot's `beat` set: hook, problem, why, how, stakes, fix, proof.
   Product at the FIX beat, the last shot is the PROOF (one take, never cut, never faked). Add the ids to the
   angle's `videos`. Frames from snapshots or footage come later.
5. Add one approval: "Next week's plan: <n> posts (<types>), multiplied from <winning angle> (<what changes>), <n> new
   angle(s). Storyboards ready for <titles>." The owner approves in the dashboard or says "what needs my YES?".
6. Finish: `runs.json`, `automations.json`, refresh. Never schedule or post from this recipe.
