# Kotoba

[Open Kotoba](https://kotoba-blush.vercel.app/) or [start at Mika’s café](https://kotoba-blush.vercel.app/#chat/n5-u1).

Learn combines vocabulary, grammar and character reactions in 10 authored Japanese conversations across JLPT N5–N1. Tap a phrase for its reading and meaning. Tap either underlined part of your outgoing bubble to try different wording. Send with the arrow. The character reacts and continues automatically. Tap a sent reply to see its effect or rewind. The three-dot menu contains sound, translations and topic words. Beginner conversations include romanized readings. Familiar grammar hints can fade while new words stay translated.

Practice lets you tap a reply directly in the original 32 multiple-choice scenes and a sentence reconstruction exercise. Progress and sound preferences are saved in this browser. The chats use optional typing sounds and no speech.

## Development

Serve the directory with `python3 -m http.server 4173`. The live site uses native JavaScript modules. Add guided dialogue in `src/lessons.js` and practice content in `src/curriculum.js`.

Run `python3 build_standalone.py` to refresh the offline copy, then `node tests/conversations.mjs` with Node 20.19 or newer. Tests traverse every authored path and exercise the bundled interaction handlers.

