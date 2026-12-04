# Kotoba

[Open Kotoba](https://kotoba-blush.vercel.app/) or [start at Mika’s café](https://kotoba-blush.vercel.app/#chat/n5-u1).

Kotoba teaches Japanese vocabulary and grammar through ten branching conversations across JLPT N5–N1. Choose a level on Home or search across all levels by kanji, kana, romaji, English or grammar. Select **Play →** to open a conversation.

Hover over a Japanese phrase to see its reading and meaning. On touchscreens, tap the Japanese to look it up and tap the rest of the reply to send it. Select a sent bubble and choose **Change reply** to rewind within the current chat. Sound controls the optional UI and typing tones.

Every chat starts at turn one when opened or reloaded. The browser saves your selected level, sound and translation preferences, and completed conversation IDs. Completed conversations have a checkmark on Home. At the end of a chat, choose **Replay without English** to start over with translations hidden. **Replay with English** turns them back on.

## Development

Run `python3 -m http.server 4173` from the project root to serve the native JavaScript modules. Guided dialogue lives in `src/lessons.js`, and the level and topic data live in `src/curriculum.js`.

Run `python3 build_standalone.py` to rebuild the offline `Kotoba.html`, then run `node tests/conversations.mjs` with Node 20.19 or newer. The tests traverse every authored dialogue branch and exercise Home, search, completion, replay, and word lookup in the bundled app.
