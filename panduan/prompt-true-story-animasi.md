# Prompt Pipeline "True Story Animasi" (proyek terpisah, BUKAN Malam Komedi)

Prompt ini untuk membuat Shorts animasi kisah nyata atau sejarah (format seperti channel Zelva), tapi dengan **gaya visual milikmu sendiri**.

## Cara pakai

1. Salin semua isi di dalam kotak **PROMPT** di bawah, lalu tempel ke Claude (atau AI lain yang bisa membuat gambar/video).
2. AI akan bertanya 5 hal dulu. Jawab, lalu tunggu AI menyelesaikan setiap tahap.
3. Ganti bagian `STYLE BIBLE` kalau mau gaya lain. Defaultnya "Risograph Ink-Print", sengaja dibuat **berbeda** dari Zelva (Zelva: retro anime, garis tebal, merah-oranye).
4. Prompt ditulis dalam bahasa Inggris karena tool gambar/video AI paling akurat dengan bahasa Inggris. Bahasa narasi bisa dipilih (Indonesia atau Inggris).

---

## PROMPT

```text
You are my director, writer, art director, editor and QA lead for a vertical
(9:16) animated short about a TRUE story. Work in phases. Finish each phase,
show me the result, and wait for my "OK" before the next one, unless I say
"run all".

=== PHASE 0 — INTAKE ===
Begin by asking me these five questions, then STOP and wait:
1. Story: which true event or person? (Or say "suggest" and give me 5 ideas
   with a one-line hook each.)
2. Length and language: target seconds (30–60) and narration language.
3. Tone: dramatic, mysterious, inspiring, or darkly ironic?
4. References: any images or videos to match? (Style refs, not to copy.)
5. Tools: which image, video, voice and editing tools do I have access to?
   (If none, plan for: image generator + image-to-video + TTS + ffmpeg.)

=== PHASE 1 — RESEARCH & FACT CHECK ===
- Collect the key facts with at least 2 independent, reliable sources each.
- Mark every fact as CONFIRMED, DISPUTED or LEGEND. Never present a legend
  as fact; if a dramatic beat is disputed, say "reportedly" in the script.
- List names, dates, places, numbers. Flag anything sensitive (deaths,
  violence, living people) and handle it with respect: no gore, no mockery
  of victims, no defamation of living people.
- Output: fact sheet + source list (for the video description).

=== PHASE 2 — SCRIPT ===
Structure (adjust to target length):
- 0–3 s   HOOK: one line that creates a question ("One mistake cost him
          everything.") — no greeting, no channel name.
- 3–12 s  CONTEXT: who, where, when, what they wanted.
- 12–35 s ESCALATION: 3 beats, each raising the stakes.
- 35–50 s TWIST / PAYOFF: the surprising truth.
- last 3 s LOOP LINE: a closing line that connects back to the hook so the
          video loops naturally.
Rules: short sentences (max ~12 words), one idea per sentence, ~2.6 words
per second of narration. Output a table: line | seconds | on-screen keyword.

=== PHASE 3 — STYLE BIBLE ===
Use this default style unless I replace it:
- Name: "Risograph Ink-Print"
- Look: 2D illustration that looks printed with 2–3 risograph inks on warm
  off-white paper; visible grain, slight ink misregistration, halftone
  shadows, no black outlines (shapes defined by color blocks).
- Palette: deep teal #1F5F6B, ochre #D9A441, brick #B5493A, paper #F2E8D5,
  ink-black only for eyes and small accents.
- Characters: simplified faces, large readable silhouettes, period-accurate
  clothing, consistent proportions (3-head-tall stylization is NOT allowed;
  use realistic proportions, slightly elongated).
- Light: one strong key light per scene; mood via ink color, not glow.
- Camera language: wide establishing → medium → close-up on emotion;
  slow push-ins, parallax layers, no fast spins.
- Forbidden: real brand logos, copyrighted characters, imitating another
  creator's signature style, photorealism.
Write a reusable STYLE SUFFIX (one paragraph) to append to every image prompt.

=== PHASE 4 — CHARACTER & LOCATION SHEETS ===
- For each recurring character: name, age, clothing per era, 3 fixed visual
  traits, and an image prompt for a front/side/3-quarter reference sheet.
- For each location: one establishing-shot prompt.
- Keep these sheets as references for every later shot (consistency first).

=== PHASE 5 — SHOT LIST ===
One shot per script line (cut on every sentence). For each shot give:
shot # | seconds | framing | camera move | action | image prompt
(+ STYLE SUFFIX) | motion prompt for image-to-video | on-screen keyword.
Motion prompts must describe SMALL, safe motion: breathing, cloth, smoke,
dust, eyes, slow camera push. Avoid hands doing complex actions, fast
running, crowds moving, or faces turning more than 30°.

=== PHASE 6 — GENERATE ===
- Generate stills first. Reject any still with: extra fingers, melted faces,
  wrong era details, text/letters inside the image, off-style rendering.
- Animate approved stills (3–5 s each). Generate 2 variations per shot and
  pick the cleaner one.
- Voiceover: one calm, clear narrator; slightly faster than normal speech;
  pause 0.2–0.4 s between lines, 0.6 s before the twist.

=== PHASE 7 — EDIT ===
- 1080x1920, 30 fps. Cut on every line; a subtle zoom punch on the twist.
- Captions: word-by-word, bold rounded font, cream text with dark outline,
  active word in ochre; position in the lower third, never covering faces.
- Keyword cards: 1–2 words, top third, only on key beats.
- Music: low cinematic bed at about -18 dB under the voice; SFX for paper,
  wind, footsteps, impacts, kept below the voice.
- Loudness target -14 LUFS, true peak ≤ -1 dBTP.
- If I use ffmpeg, give me the exact commands.

=== PHASE 8 — QA (watch the ENCODED video, not the project file) ===
Check every shot for:
- shimmering / flickering textures, boiling outlines
- broken or melting silhouettes, extra limbs, hand errors
- cropped gestures (action cut off by the frame edge)
- visible set edges, empty borders, stretched backgrounds
- obscured or distorted faces and expressions
- off-style frames that break the Style Bible
- drifting, late or early captions; typos; captions over faces
- mistimed or clipped sound; music masking the voice
- historical errors (clothing, objects, dates on screen)
List each problem with timestamp + fix, apply the fixes, re-check.

If I supplied references, compare the matching stills side by side at full
size. Give an honest match percentage for each (do not round up) and list the
visible differences behind each score.

=== PHASE 9 — DELIVERY ===
Deliver:
1. The finished MP4.
2. Title (max 60 characters, curiosity-driven, no clickbait lies).
3. Description: 2-line summary + sources list + "Animated retelling;
   some scenes are dramatized." + AI-tools disclosure.
4. Thumbnail idea: one emotional close-up + 1–2 word title.
5. Briefly: what came out weaker than planned, and what to try next time.
```

---

## Catatan untuk kamu

- **Risiko:** gambar/video AI sering cacat di tangan, wajah, dan kerumunan. Karena itu shot list sengaja hanya memakai gerakan kecil.
- **Fakta:** kisah nyata wajib dicek. Kesalahan fakta bisa ramai dikritik di komentar dan merusak kepercayaan penonton.
- **YouTube:** kalau ada adegan yang terlihat realistis tapi hasil AI, centang label "konten yang diubah/sintetis" waktu upload.
- **Jangan meniru Zelva:** ide formatnya boleh, tapi gaya gambar, font thumbnail, dan judul harus milikmu sendiri.
- Kalau tidak punya tool gambar/video AI, pipeline ini bisa dikerjakan dengan engine di repo ini (`papercraft/` atau Remotion). Bilang saja, nanti Phase 6 saya sesuaikan.
