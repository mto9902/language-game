# Kotoba

Kotoba is a browser game for practicing Japanese vocabulary and grammar through branching conversations. The current prototype has 10 units across JLPT N5–N1.

## Play

Open `Kotoba.html` in a browser. It contains the whole game and runs offline. Chats appear one character at a time with short 8-bit typing sounds.

## Develop

Run `python3 -m http.server 4173` from this directory and open `http://localhost:4173`. The app uses native JavaScript modules and CSS.

After editing the source, run `python3 build_standalone.py` to regenerate `Kotoba.html`.
