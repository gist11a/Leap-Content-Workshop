# ElevenLabs — voice, sound effects and clean-up (rules for Claude)

The owner connects their own **free ElevenLabs account** to Claude (get-ready page → "ElevenLabs", guide:
`course/pages/elevenlabs.html`). Free = **10,000 credits a month**, reset monthly. Every generation spends their
credits, so it follows START.md safety rule 1: show the cost, wait for YES.

## 1. Which connector they have
| Connector | How they added it | What it can do |
|---|---|---|
| **ElevenLabs** from Claude's connector list (recommended) | Settings → Connectors → Browse → ElevenLabs → Connect | Voices, text to speech, **sound effects**, voice design, voice changer, voice isolator, speech to text, dubbing |
| **ElevenLabs (full)** custom connector | Settings → Connectors → Add custom connector → `https://api.elevenlabs.io/v1/mcp` | All of the above + music, images and video |

Both sign in with OAuth (no API key ever pasted). If ElevenLabs tools aren't in this chat: ask them to check
**+ → Connectors** in the chat box and switch ElevenLabs on, or start a new session. Never ask for an API key.

Check it works with the usage tool (`account_get_usage`): plan, credits used, credit limit, reset date. Save to
`brand/brand.json` → `elevenlabs`: `connected` true, `plan` ("free" / "starter" / …), `credits_limit`,
`credits_used`, `resets_on`, `checked_on`.

## 2. The tools we use (names as the connector shows them)
- **Pick a voice:** `creative_list_voices` with `languages` (ISO codes from `brand.json` → `languages`: `en`, `ms`,
  `zh`…) and the brand's tone words. Save the pick to `elevenlabs.voice_id` / `voice_name`. Never invent a voice id.
- **Voiceover:** `creative_generate_speech` (prompt = the exact line; `model_id` `eleven_v4` by default, or
  `eleven_flash_v2_5` at half the credits for drafts; `generations_count` = `elevenlabs.takes`, default **1**, which the
  owner chose in Module 4). Then `creative_get_flow_run_status` until done.
- **Sound effects:** a Sound Effects node (type `sfx`, model `eleven_text_to_sound_v3`, **always set
  `duration_seconds`**: 0.5–2 s for a whoosh, pop or ding). One flow per video (`creative_create_flow`, reuse its id).
- **Clean a noisy recording:** Voice Isolator node (type `voice-isolator`) on the take's audio.
- **Read the connector's own guide first** for a multi-step job: `creative_get_guide` (free). If a tool name differs
  from this list, follow the connector's guide.
- Every generating tool has **`estimate_only`**: always price first, then ask.

## 3. Credits (free plan: 10,000 a month)
| Job | Credits | Example |
|---|---|---|
| Voiceover, `eleven_v4` / Multilingual v2 / v3 | 1 per character | 30-second line ≈ 400–450 characters ≈ **450** |
| Voiceover, Flash or Turbo v2.5 (drafts) | 0.5 per character | same line ≈ **225** |
| Sound effect with a set length | 40 per second | 1-second whoosh = **40** |
| Sound effect, automatic length | 200 each | avoid: always set the length |
| Voice isolator (clean-up) | 1,000 per minute | 30-second take ≈ **500** |
| Speech to text | 330 per minute | **don't**: local `npx hyperframes transcribe` is free |
| Music (full connector only) | ~900 per minute | free-plan music is non-commercial; use Openverse |
| Dubbing | 2,000–13,500 per minute | **not on the free plan** |
| Voice design (3 previews) | shown by `estimate_only` | only if they want their own brand voice |

**The workshop day's budget:** about **1,200 credits** with one version per line (a voice sample, 1 voiceover, 4 sound
effects, 1 clean-up); at most about **2,000** if they chose two versions. That leaves 8,000 or more for the month:
about 15 more single-take voiceovers.

Rules:
1. Price it (`estimate_only`), say "That's about <n> of your <left> ElevenLabs credits. OK?", wait for YES.
2. **Never call a generating tool again to "retry"** a generation that's still running: it charges twice. Check the
   status instead. If it failed, say so and ask before trying once more.
3. When less than **2,000** credits are left this month, say so before any generation, and suggest Flash or their
   own voice.
4. Never go past the free credits: if a job won't fit, stop. Never buy, upgrade or change their ElevenLabs plan.
   That's theirs to do on elevenlabs.io.

## 4. Keep the files (links expire in about 2 hours)
Results come back as download links that expire about two hours later. Straight after the owner picks a take, save
it into the video's folder with curl (runner or you):
`curl -fsSL -o "videos/<id>/audio/vo-01.mp3" "<link>"` (sound effects: `sfx-whoosh.mp3`, `sfx-pop.mp3`…; cleaned
take: `take-01-clean.mp3`). Then add an entry to `video.json` → `audio` (shape in `tools/video.template.json`).
If a link has expired: ask the connector to fetch that generation again (no new charge), never generate again.

## 5. Licence (read this before anything goes on a shop account)
- ElevenLabs' billing page says, on the **free plan**, you can use the content **non-commercially with attribution**.
  A shop's product video is commercial. Paid plans (Starter and up) give commercial rights.
- So every ElevenLabs file is recorded with the plan it was made on: `"plan": "free"` → `"commercial_ok": false`.
- **On the free plan, ElevenLabs is for learning, drafts and guide tracks.** A guide track is gold: the owner listens
  to the AI read their script, then records the same line in their own voice (a voice note into DROP FOOTAGE HERE).
- **Before scheduling** (`automations/schedule-posts.md`), a video with any `audio` entry where `commercial_ok` is
  false is **held**. Offer, as a menu:
  A) Record the line yourself (2 minutes), and I'll swap it in and render again ★
  B) Words on screen only: I'll take the voice out and render again
  C) You upgrade ElevenLabs yourself (Starter or above) and I make the line again (new credits)
  D) Keep it for practice, don't post it
  For **sound effects**, A becomes "Swap in free sounds (Openverse, CC0) or none"; for a **cleaned-up take**, A becomes
  "Use the original sound of your recording". Then render again.
- Never write "commercial use OK" for a free-plan file. Never remove the record to get past the check.
- If the owner tells you their plan changed, check `account_get_usage` again before trusting it.

## 6. Never
- Never clone or imitate a real person's voice (a celebrity, a customer, a competitor's creator). Voice cloning isn't
  on the free plan anyway. A designed voice is described in plain words (age, tone, accent), never "sounds like <name>".
- Never use an AI voice to pretend to be a customer giving a review.
- Never dub on the free credits.
- Never paste or ask for an ElevenLabs API key; the connector signs in by itself.
