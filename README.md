# Japanese Micro-Dialogues

[Open Japanese Micro-Dialogues](https://kotoba-blush.vercel.app/) or [start JLPT N5 Chapter 1](https://kotoba-blush.vercel.app/#warmup/n5-u3).

Japanese Micro-Dialogues is a calm, chat-based Japanese learning app built around **retention over linear textbook drills**. Every grammar topic pairs a short 3-card warmup with **multiple distinct everyday conversations** (`guided` → `transfer` → `recall`) scheduled invisibly behind a minimal Playdate-inspired interface.

## Current Curriculum Status (N5–N2 Focus)

| Level | Playable Lessons | Scenarios | Roadmap Target | Status |
| :--- | ---: | ---: | ---: | :--- |
| **JLPT N5** | **32 / 32** | **152** | 32 | Complete — covers **717 / 718 (99.9%)** canonical JLPT N5 vocabulary with `n+1` progression |
| **JLPT N4** | 2 / 48 | 6 | 48 | All 48 grammar slots named; 2 lessons playable |
| **JLPT N3** | 2 / 62 | 6 | 62 | All 62 grammar slots named; 2 lessons playable |
| **JLPT N2** | 2 / 68 | 6 | 68 | All 68 grammar slots named; 2 lessons playable |
| **JLPT N1** | Locked | — | 80 | Temporarily locked/disabled while N5–N2 are populated |

## How Retention Works (Minimal Chrome)

- **Multi-scenario practice per topic**: Instead of jumping straight to the next grammar point after one chat, each lesson spans **3–5+ short, natural everyday scenes** (`2–3` turns each) across different speakers and locations so vocabulary and grammar live in situations where they genuinely belong.
- **Progressive scaffold fade** (same 2 clean 1-tap reply bubbles throughout):
  1. **Guided (Scenario 0)**: Full English translations on NPC lines and reply bubbles.
  2. **Transfer (Middle scenarios)**: New setting & NPC; English is hidden on the reply choices before sending (tap any Japanese chunk to inspect; translation reveals after sending).
  3. **Recall (Final scenario(s))**: Pure Japanese immersion by default with 1-tap word lookup (`••• → Show translations` works locally without overwriting your global preference).
- **One interleaved scheduler (`nextScheduled()`)**: Both the Hero button (`Play next →`) and End-of-Chat button (`Next conversation →`) automatically alternate between introducing new topics (always via Warmup) and surfacing unseen follow-ups from earlier topics without grammar title spoilers.
- **Quiet 3-stage stamps**: The 1-bit stamp card on Home shows `○` unplayed, `◐` introduced (Main Chat done, follow-ups waiting), and `●` + red-brown `済` hanko stamp when every scenario in the topic is cleared.
- **Low-cognitive-load browsing**: Home opens only the active unfinished chapter by default; tapping `Play →` on an in-progress card jumps straight to its next unseen scenario, while `Review warmup` stays tucked inside the `•••` menu on follow-up scenes.

## Controls & Study Features

- **Warmup**: Three cards (grammar formula comparison, two mini-dialogues, six topic words). Supports `ArrowLeft`, `ArrowRight`, `Enter`, and `Escape`, plus **Skip**.
- **Word Lookup & Romaji**: Hover (desktop) or tap (touch) any Japanese chunk for reading, English gloss, and—across all N5 lessons—Modified Hepburn romaji with macrons (`getRomaji`).
- **Rewind**: Select any sent player bubble and choose **↶ Change reply** to test the contrasting branch.
- **Search**: Instant cross-level search across unlocked levels (N5–N2) by kanji, kana, romaji, or English gloss.
- **Persistence**: Saves active level, mute state, translation preference, per-scenario completion (`scenarios`), recency order (`order`), and retained topic IDs (`completed`) in `localStorage` (`kotoba_chat_v3`), with backwards-compatible migration.

## Project Architecture

```text
index.html                  App shell (loads native ES modules)
vercel.json                 Static Vercel build (copies index.html, src/, styles/ -> dist/)
build_standalone.py         Bundles all src/ modules + CSS into offline Kotoba.html
Kotoba.html                 Self-contained offline bundle (rebuilt via build_standalone.py)

src/
  app.js                    Router, Home directory, Warmup, Chat engine, retention scheduler, N1 lock
  curriculum.js             UNITS registry + N5–N1 ROADMAP chapter definitions (210 named N5–N2 slots)
  lesson_helpers.js         Shared DSL (chunk, line, turn, exchange, scenario, lesson, makeUnit, getRomaji)
  lessons.js                Core lessons (n5-u1, n5-u2, n4–n1) + merges modular level packs
  n5_lessons.js             Aggregates N5 Chapters 1–6
  n5_c1.js .. n5_c6.js      30 N5 lessons across 6 chapters (146 focused scenarios)
  graphics.js               1-bit pixel portraits & Playdate SVGs
  audio.js                  Synthesized square-wave typing & UI tones (no audio files)

styles/
  playdate-tokens-and-base.css   Playdate color & navbar base tokens
  kotoba.css                     Directory, stamp card, warmup, and chat styles

tests/
  conversations.mjs         Exhaustive branch walker + bundled app UI, N1 lock & retention loop tests

scripts/
  audit_vocab.mjs           Canonical JLPT N5–N2 coverage, n+1 density & out-of-level leak auditor
  audit_dialogue.mjs        Automated dialogue quality gate + human-readable transcript dumper

references/
  DESIGN_REFERENCES.md      Live-inspected visual design provenance (Playdate)
  jlpt/                     Canonical open-source JLPT N5–N2 vocabulary CSVs & attribution
```

## Development & Quality Checks

Serve locally (native ES modules, no build step needed):

```bash
python3 -m http.server 4173
```

Rebuild the offline standalone bundle (`Kotoba.html`) and run the full test suite (Node 20+):

```bash
python3 build_standalone.py
node tests/conversations.mjs
```

Run the curriculum & dialogue quality auditors:

```bash
# Check canonical JLPT N5 vocabulary coverage, n+1 progression, and leaks
node scripts/audit_vocab.mjs N5

# Run automated dialogue quality checks (no unanswered reaction questions, self-honorifics, etc.)
node scripts/audit_dialogue.mjs N5

# Dump human-readable dialogue transcripts for manual editorial review
node scripts/audit_dialogue.mjs --dump n5-u4
node scripts/audit_dialogue.mjs --dump-chapter 1 N5
```

## Deployment

Pushing to `main` on `mto9902/language-game` triggers an automatic static Vercel deployment via `vercel.json` to `https://kotoba-blush.vercel.app`.
