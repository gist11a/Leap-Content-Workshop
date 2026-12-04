# The Hook · Angle · Direction template (the basis of every video)

Every video in Content HQ is planned on this one template **before** any reference is looked at for style. References
(Kalodata, TikTok, Instagram, YouTube) prove what already sells and show how it's filmed; this template decides **what
we say and why**. One page, decided in this order, never skipped:

```
PROBLEM    the buyer's pain, in their words              "My floor is sticky again an hour after mopping"
ANGLE      the one surprising reason or belief           "It's the dirty mop water, not the floor"
ANGLE TYPE which kind of idea it is (§3)                  myth-buster
PERSONA    who talks, to whom                             a tired mum, talking to camera in her kitchen
PROOF      what the camera shows that proves it           a white cloth wiped after mopping: grey, then clean
HOOKS      3 openings, each from a different family (§2)  only the first 2 seconds change
DIRECTION  the format and how it's made (§4)             talk to camera · green screen · UGC style · animated · paper-cut
SCRIPT     the 7 beats (§5)                               problem first, product last, the proof is the ad
```

Rules:
1. **Problem first, product last.** The product appears at the FIX beat, never in the first 4 seconds.
2. **One angle per video.** Two reasons to care = two videos.
3. **The proof is the ad.** Every video has one proof shot filmed for real, one take, never cut and never faked.
   It comes from the owner (`brand/products.json`, `claims_allowed`); no proof → pick another angle.
4. **Hooks change, the body doesn't.** Hooks A, B, C are three openings on the same body, each from a different hook
   family, so results show which family wins for this brand.
5. **Then multiply (§6):** change ONE thing (persona, angle or direction) and it's a new video.

Sources this template is built from (ideas, not copied text): a DTC brand's "45 ads in 2 days" playbook
(scrape → decide problem/angle/persona/proof → 7-beat script → 4 hooks → shot list → edit checklist → multiply),
hook-type lists such as *50 Hooks for Professional Content Creating* (Scribd), and Equinet Academy's
*50 content ideas for content marketing*.

## 1. Decide (problem · angle · persona · proof)
- **Problem:** from `brand.json` → `audience.pains`, product reviews, chat questions, Kalodata comments read on
  screen. Write it the way a buyer would say it, one sentence, no brand words.
- **Angle:** the insight that makes the problem new: a cause they didn't know, a mistake they're making, a cost they
  didn't count, a faster way. Test: would the viewer say "oh, I didn't know that"? If not, sharpen it.
- **Persona:** who's on camera (`brand.json` → `on_camera`) and who they speak to. Same script, new persona = new video.
- **Proof:** one shot that shows the angle is true: a before/after, a test (the cloth, the timer, the water glass), a
  close-up, a real result. Prices, ratings and numbers only from `products.json` with `checked_on`.

## 2. Hook families (pick 3 different ones for A, B, C)
Each is a fill-in formula. Fill it from the PROBLEM and ANGLE; say it in under 2 seconds; show the proof or the problem
in the first frame; put the same words on screen.

| # | Family (id in brackets) | Formula (fill the brackets) | What it does |
|---|---|---|---|
| 1 | Call-out (`call-out`) | "If your [thing] looks like this, [consequence]." | Picks out the viewer who has the problem |
| 2 | Question (`question`) | "Why does your [thing] still [problem] after [effort]?" | Opens a gap they want closed |
| 3 | Shocking fact (`shocking-fact`) | "[Surprising truth about the problem]." | A belief broken in one line |
| 4 | Intriguing (`intriguing`) | "Nobody tells you this about [topic]…" | Curiosity: the answer is held back |
| 5 | Mistake (`mistake`) | "Stop [common habit]. Here's why." | Fear of doing it wrong |
| 6 | Myth-buster (`myth-buster`) | "[Common belief]? Not true." | Corrects what they think they know |
| 7 | Proof-first (`proof-first`) | Shows the result/test with no words, then "This is [problem] after [effort]." | Eyes before ears |
| 8 | Before → after (`before-after`) | "From [bad state] to [good state] in [time]." | A transformation they want |
| 9 | Comparison (`comparison`) | "[Usual way] vs [new way]: watch this." | Side by side, no thinking needed |
| 10 | Number / list (`number`) | "[3] signs your [thing] is [problem]." | Promises a short, finished list |
| 11 | POV / relatable (`pov`) | "POV: you just [did the effort] and [problem] again." | "That's me" |
| 12 | Story / confession (`story`) | "I [did the wrong thing] for [time] until [moment]." | A person, a turn, a result |
| 13 | Stakes (`stakes`) | "If you can [notice it], [others] can too." | Makes ignoring it cost something |
| 14 | Price / value (`price`) | "This costs [less than X a day] and [result]." | Removes the money worry (price from `products.json`) |
| 15 | Challenge / test (`challenge`) | "Let's test it: [usual way] vs [product] for [time]." | A live experiment they watch to the end |

Never: fake urgency ("only today!") unless true, "No.1"/medical claims without proof, a hook the body doesn't pay off.

## 3. Angle types (what kind of idea the video is)
Short-form versions of the classic content-idea types (the first column is the id stored in files). Mix them across the calendar.

| Type | The video is… |
|---|---|
| problem-solution | the problem, why it happens, the fix |
| how-to | 3 steps to do it right, product in step 2 or 3 |
| myth-buster | a common belief, why it's wrong, the truth |
| mistake | what they're doing wrong, what it costs, the fix |
| reasons-why | 3 reasons [buyers] switch to [product type] |
| comparison | the usual way vs this, side by side |
| demo | the proof run live, start to finish |
| before-after | the change, with the steps between |
| story | a customer or owner story: problem, turning point, result (real, with permission) |
| behind-the-scenes | how it's made, packed or chosen; why the owner started |
| faq | answers one real question from comments or chat |
| opinion | the owner's honest take on a habit in the niche |
| trend | a festival, payday, school term or weather moment tied to the problem |
| offer | a deal, bundle or launch (at most 1 in 5 posts; price from `products.json`) |

## 4. Direction (format and how it's made)
| Format id: what it is | Video type | Needs footage? | Notes |
|---|---|---|---|
| `talk-to-camera`: talk to camera + close-ups | `real-footage` | yes | the persona says the beats; proof filmed in one take; motion layer on top |
| `skit`: a table scene or two roles | `real-footage` | yes | two people or two roles; same beats; motion layer on top |
| `interview`: street-interview style | `real-footage` | yes | a question to friends or staff (real people, with permission) |
| `hands-demo`: only hands and the product | `real-footage` | yes, no face | for owners who don't want to be on camera |
| `green-screen`: explainer on the green screen | `green-screen` | yes | persona on the green screen; the WHY/HOW drawn beside them |
| `ugc`: UGC style, made from photos | `ugc` | **no** | a creator-made phone feel: POV, lists, checklists, quick cuts, native captions, an honest brand voice |
| `animated-mix`: mimic a winning reference | `animated-mix` (`look` mimic) | **no** | its rhythm and look, with their product cut-outs, moving words, icons, a voice |
| `motion-graphics`: the brand's house style | `animated-mix` (`look` house) | **no** | number-led hook, diagrams, counters, the product card, all in the brand's look |
| `paper-cut`: cut-paper stop-motion | `paper-cut` | **no** | product cut-outs, paper figures, torn-paper reveals, a voice |

How each one looks and moves: `automations/animated-styles.md`; the quality bar for all of them:
`knowledge/edit-standard.md`. **Every direction is animated:** footage always gets
the motion layer (words slamming in, punch-ins, arrows and diagrams on WHY/HOW, counters, the product card at FIX).
Real clips can sit inside an animated-mix or paper-cut shot; the proof is always real.

Direction also fixes: camera (front/back, handheld/propped), setting, pacing (a cut or a move every 1–2 s), captions
(word by word), sound (voice first, music quiet, a sound on every move), and the edit checklist (§5).

## 5. The 7-beat script (scale the seconds to 15–45 s)
| Beat | Share of time (24 s example) | Job |
|---|---|---|
| 1 HOOK | 0–2 s | one of §2, matching the first frame |
| 2 PROBLEM | 2–4 s | name the problem plainly |
| 3 WHY | 4–8 s | the angle: why it happens |
| 4 HOW | 8–14 s | how it builds up / what they're doing wrong (show it: close-up, drawing, demo) |
| 5 STAKES | 14–19 s | what it costs if ignored |
| 6 FIX | 19–22 s | the product, how it's used, one line |
| 7 PROOF | 22–24 s | the proof shot, then the call to action on it |

Edit checklist (every video): word-by-word captions · a close-up or graphic when the WHY/HOW is explained · a sound
effect or sticker every few seconds to hold attention · on-screen timer or numbers when the proof is timed · **end on
the proof, not the pack** · export every hook version.

## 6. Multiply: change one thing, get a new video
From one decided angle:
- **New persona:** same script, a different person (a dad, a student, a couple, staff).
- **New angle:** same problem, a different reason or moment (morning, before guests, after a party).
- **New direction:** same angle, another format (talk to camera → green screen → UGC style → animated → paper-cut).
- **New hooks:** 3 more families on the same body.
One angle → 6–10 videos. The weekly plan multiplies last week's winner before inventing anything new.

## 7. How it's stored
- `research/angle-bank.json` → the brand's decided angles (shape in its `notes`): problem, angle, angle_type,
  personas, proofs, hook ideas per family, reference_ids that show it working, status.
- Every `videos/<id>/video.json` → `had`: `{problem, angle, angle_type, persona, proof, angle_id, multiply_from,
  changed}` and each `hook_variants[]` item has a `family`.
- References get labelled in the same words: `hook.family`, `angle_type`, `direction.format`, so the library shows
  which families and angle types already win in this niche.
- `analytics/learnings.md` records results **by hook family, angle type and direction**, so the next plan picks winners.
