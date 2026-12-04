# Recipe: Voice and sound with ElevenLabs

- **id:** `voice-and-sound` · **who:** you, the chat (connector tools aren't always available to helpers); the runner
  (Haiku) saves the files with curl and converts them with FFmpeg · **changes:** `videos/<id>/audio/`, `video.json`
  → `audio`, `brand/brand.json` → `elevenlabs`.
- Rules, credits and the licence: `knowledge/elevenlabs.md`. Read it first. Every generation: price → YES → make.
- No ElevenLabs connected? Every job below has a free fallback: their own voice (a voice note in the drop folder),
  sound effects from Openverse (CC0 only), or words on screen.

## 1. Connect check and brand voice (Module 4, once)
1. `account_get_usage` → save plan, credits used, limit and reset date to `brand.json` → `elevenlabs`.
2. Ask, one menu: "How many versions of each voice line should I make? More takes, more credits."
   `A) One ★  B) Two`. Save as `elevenlabs.takes`.
3. `creative_list_voices` with their languages and 2–3 tone words from `brand.json` → `tone`. Show 3 voices as a
   lettered menu (name + one-line description). They can listen on the connector's player if it shows one.
4. One sample: their tagline (or the first hook) on `eleven_flash_v2_5` with the chosen voice: about 30–60 credits.
   Price, YES, make, save as `brand/voice-sample.mp3`. They like it → save `voice_id` / `voice_name`. Not → next
   voice from the menu (each sample is another ~50 credits; say so).
5. Optional, only if they ask: **design their own voice** (`creative_design_voice`): they describe it in their own
   words and give a 100+ character line to judge it by. Price first. Never "sounds like <real person>".

## 2. A voiceover for a video
1. The line(s) come from `videos/<id>/script.md` (the `say` lines, or the voice line). Count characters, pick
   the model (`eleven_v4` for the final, `eleven_flash_v2_5` for a draft or guide track), price it.
2. On YES: one flow for the video (`creative_create_flow`, keep `flow_id` in `video.json` → `elevenlabs_flow`),
   `creative_generate_speech`, then `creative_get_flow_run_status` until done. Never call generate twice.
3. Takes > 1: they pick one. Save it **right away** (links expire in ~2 h):
   `curl -fsSL -o "videos/<id>/audio/vo-01.mp3" "<link>"`.
4. Add to `video.json` → `audio`: `{"file": "audio/vo-01.mp3", "kind": "voiceover", "source": "elevenlabs",
   "voice": "<voice_name>", "model": "<model>", "plan": "<plan>", "credits": <n>, "commercial_ok": <plan != free>,
   "made_on": "<date>"}`.
5. On the free plan, say: "This voice is perfect to practise with and as a guide. For a shop post, the free plan
   isn't licensed, so before we schedule I'll ask you to record the line yourself or pick another option."

## 3. Sound effects (a small pack per video)
- Plan 2–4 sounds from the storyboard: a whoosh for the hook word, a pop for the price tag, a soft ding for the
  checklist, a riser for the end card. **Always set `duration_seconds`** (0.5–2 s = 20–80 credits each).
- Price the whole pack in one line ("4 sounds, about 160 credits"), YES, make them in the video's flow, save each
  (`audio/sfx-whoosh.mp3` …), add each to `audio` (`"kind": "sfx"`).
- Free fallback: Openverse audio, CC0 only (`knowledge/platforms.md` music rules), or no sound effects.

## 4. Clean a noisy recording (Voice Isolator)
For a take with fan, aircon or crowd noise (the venue!): price it (1,000 credits a minute; a 30-second take ≈ 500),
YES, run the isolator on the take's audio, save `footage/take-<NN>-clean.mp3`, and in the composition use the clean
audio with the original picture. Record it in `audio` (`"kind": "isolated"`). It changes only the sound, not the
words, but it still counts as ElevenLabs output for the licence check.

## 5. Before scheduling: the licence check
For each video: if any `audio` entry has `"source": "elevenlabs"` and `"commercial_ok": false` → held. Use the
menu in `knowledge/elevenlabs.md` §5. After a swap (their own voice, or words on screen), render again, mark the old
entry `"replaced": true`, and the video goes back to "rendered".

## 6. Finish
Re-check `account_get_usage` after a batch; update `brand.json` → `elevenlabs.credits_used`. Tell them in one line:
"Used about 520 credits. About 9,100 left this month, resets <date>." Add a line to `runs.json`.
