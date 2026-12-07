# Canonical JLPT Vocabulary Lists (`n5.csv` – `n2.csv`)

These CSV files are used exclusively as the offline vocabulary ledger for `scripts/audit_vocab.mjs` to measure canonical JLPT coverage, `n+1` new-word density, and out-of-level leaks while authoring lessons. They are **not** shipped to the browser (`vercel.json` copies only `index.html`, `src/`, and `styles/`).

## Source & License Attribution

- **Source repository**: [`jamsinclair/open-anki-jlpt-decks`](https://github.com/jamsinclair/open-anki-jlpt-decks) (`src/n5.csv`, `src/n4.csv`, `src/n3.csv`, `src/n2.csv`), compiled from Jonathan Waller's Tanos JLPT lists and JMDict/EDICT data.
- **License**: [Creative Commons Attribution-ShareAlike 4.0 (CC BY-SA 4.0)](https://creativecommons.org/licenses/by-sa/4.0/) / EDRDG JMDict license.

## Entry Counts

| File | Level | Canonical Entries |
| :--- | :--- | ---: |
| `n5.csv` | JLPT N5 | 718 |
| `n4.csv` | JLPT N4 | 667 |
| `n3.csv` | JLPT N3 | 2,140 |
| `n2.csv` | JLPT N2 | 1,906 |
| **Total** | **N5–N2** | **5,431** |
