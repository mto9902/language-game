# Kotoba

[Open Kotoba](https://kotoba-blush.vercel.app/) or [warm up for Mika’s café](https://kotoba-blush.vercel.app/#warmup/n5-u1).

Kotoba teaches Japanese vocabulary and grammar through ten branching conversations across JLPT N5–N1. Home tracks finished conversations with stamps. **Play next →** picks an unfinished conversation in the selected level, then moves to another level when needed. Choose a specific conversation from the chapter groups or search across all levels by topic, word or grammar. The curriculum roadmap shows planned chapters and targets.

**Play →** opens a fresh three-card warmup with a grammar comparison, two mini-dialogues and six topic words. Tap a progress dot to jump to its card. Use **Next →** to advance and **Start Practice →** to begin the conversation, or select **Skip** at any point. Arrow keys move between cards, Enter advances from the page or activates the focused control, and Escape returns home.

Hover over a Japanese phrase to see its reading and meaning. On touchscreens, tap the Japanese to look it up and tap the rest of the reply to send it. Select a sent bubble and choose **Change reply** to rewind within the current chat. Sound controls the optional UI and typing tones.

Every chat starts at turn one when opened or reloaded. The browser saves your selected level, sound and translation preferences, and completed conversation IDs. Completed conversations have a checkmark on Home. At the end of a chat, choose **Replay** to start over with your current translation setting.

## Development

Run `python3 -m http.server 4173` from the project root to serve the native JavaScript modules. Guided dialogue lives in `src/lessons.js`, and the level and topic data live in `src/curriculum.js`.

Run `python3 build_standalone.py` to rebuild the offline `Kotoba.html`, then run `node tests/conversations.mjs` with Node 20.19 or newer. The tests traverse every authored dialogue branch and exercise Home, search, warmups, completion, replay, and word lookup in the bundled app.
