# Inspected Design Reference Map (Menu / Topic Picker Explorations)

Recorded from live inspection on 2026-12-02 (1440×900 desktop viewport).

| Option | Source URL | Inspected Section | Measured Fonts & Colors | Key Structural Elements |
| :--- | :--- | :--- | :--- | :--- |
| **BRUTUS.jp** | `https://brutus.jp/` | Sticky editorial header + `WHAT'S NEW / 新着記事` 2-col index + right feature card (`ref_1_brutus.jpg`) | Font: `"FOT-筑紫ゴシック Pro B", sans-serif`<br>Text: `rgb(16, 16, 16)`<br>Paper bg: `#F5F4EF` / Header: `#FFFFFF` | Heavy display wordmark, `1px solid #101010` header rule + pill search box, V-notched horizontal category ribbon, 2-col square-thumb article list, right feature issue card with starburst badge. |
| **Hobonichi Techo** | `https://www.1101.com/store/techo/en/lineup/` | Sub-nav icon strip + Lineup category tabs + 4-column card carousel (`ref_2_hobonichi.jpg`) | Font: `roboto, Helvetica, Arial, sans-serif`<br>Text: `rgb(51, 51, 51)`<br>Accent: `#E57B36` (warm orange)<br>Surface: `#FFFFFF` / `#F9F9F8` | 5-item icon sub-header with vertical hairlines, orange-underlined filter tab row (`All` solid `#E57B36`), 4-col bordered vertical cards (`1px solid #E6E6E6`) with booklet cover, orange mid-rule, and compact metadata tags. |
| **Playdate Catalog** | `https://play.date/games/` | `catalog` emblem + framed genre carousel + colored filter pills + 2-col landscape game cards (`ref_3a_playdate_top.jpg`, `ref_3b_playdate_cards.jpg`) | Font: `Roobert, Helvetica, sans-serif`<br>Bg: `#EFEFEF`<br>Text: `#312F28`<br>Accents: `#6C00FF`, `#E6532D`, `#2B7A4B`, `#FFC833` | Centered black open-book emblem, `1.5px` bordered graphic category tray with `< >` arrows, high-contrast colored pill filters, wide 2-col `12px`-radius graphic cards (`#FFC833` yellow / `#000000` 1-bit art) with centered titles below. |
| **Bartosz Ciechanowski** | `https://ciechanow.ski/archives/` | Full-bleed royal-blue header + single-column grouped archive index (`ref_4_ciechanowski.jpg`) | Font: `"IBM Plex Sans", "Helvetica Neue", Arial, sans-serif`<br>Bg: `rgb(248, 248, 248)` (`#F8F8F8`)<br>Text: `rgb(68, 68, 68)` (`#444444`)<br>Header: `#2854C5` | Centered narrow reading column (`~680px`), zero cards/borders/shadows, grouped headings with muted `#999999` left category/date column and bold `#444444` titles. |
| **Teenage Engineering OP-1 Guide** | `https://teenage.engineering/guides/op-1` | Top schematic icon header + title bar + multi-column `index` directory (`ref_5a_te_top.jpg`, `ref_5b_te_index.jpg`) | Font: `te-20, Unicode, sans-serif` (thin geometric sans)<br>Bg: `rgb(240, 239, 234)` (`#F0EFEA`)<br>Text: `rgb(0, 0, 0)` | Technical thin-line schematic header icons + micro-Japanese text block, `1px` full-width rules, `[field]`-style `1px` outlined badge, borderless multi-column lowercase `index` directory. |

## Inner Detail / "Teach Scene" References (Options 1, 2, 3)

| Option | Source URL | Inspected Inner Section | Key Structural Elements |
| :--- | :--- | :--- | :--- |
| **1. BRUTUS Inner Feature** | `https://brutus.jp/post-521581/` | Mint-teal `#50C1A5` feature header + hanging white swallowtail flag + `#F8EFE0` cream split box + `──────▼──────` notched rule (`ref_1_brutus_inner_top.jpg`, `ref_1_brutus_inner_body.jpg`) | Hanging white ribbon tag, split editorial cream callout box with dotted arrow to illustration, center-notched horizontal rule above clean breakdown rows, `1px` oval outline CTA button. |
| **2. Hobonichi Techo Type Guide** | `https://www.1101.com/store/techo/en/all_about/` | Side-by-side colored header comparison columns + graph-paper line-art spread diagrams (`ref_2_hobonichi_guide_cols.jpg`, `ref_2_hobonichi_guide_diagrams.jpg`) | Teal `#58B4C6` vs. rose `#D8687A` comparison banners with white square tags, squared graph-paper notebook diagrams on `#F7F7F6` cards, `1px dotted #CCCCCC` dividers, `1px solid #CCCCCC` button with `#E57B36` arrow. |
| **3. Playdate Game Detail** | `https://play.date/games/chess-500/` & `https://play.date/` | `#FFB700` yellow title banner + 2-column `#EFEFEF` detail layout with stacked `1.5px` 1-bit monochrome LCD frames (`ref_3_playdate_detail_top.jpg`, `ref_3_playdate_detail_body.jpg`) | Yellow top banner with bottom-left breadcrumb, punchy left-column copy + bullet list, right-column `1.5px` bordered 1-bit reflective LCD screens with corner `A: / B:` prompt labels. |

## Live Code Provenance & Fidelity Map (Option 3 — Playdate)

- **Roadmap Home Screen (`https://play.date/dev/` — `ref_playdate_dev_top.jpg`, `ref_playdate_dev_cards.jpg`, `dev.3afd37099505.css`, `navbar.b76fabc7fa57.css`)**:
  - Level strip (`.pd-level-strip` / `.pd-level-tab.is-here`) adapted from `nav.internal-nav` in `navbar.b76fabc7fa57.css` (`background-color: var(--text); color: var(--card-bg)`).
  - "Up Next" split hero card (`.pd-upnext-hero`) adapted from `.card.hero.sdk` in `dev.3afd37099505.css` (`background-color: var(--blue) #306fb6`, `--button-bg: var(--brand-yellow) #ffc833`, underlined secondary action links), with the physical Playdate console omitted per user instruction and replaced by a 1-bit monochrome 3-step Unit checklist window.
  - Ordered Unit syllabus cards (`.pd-unit-card` + `.pd-step-row-btn`) adapted from `ul.cards > li` and `#cardInsidePlaydate .featureLink` pill rows on `https://play.date/dev/`.
- **Extracted CSS & Color Tokens (`styles/playdate-tokens-and-base.css`)**:
  - Verbatim `:root` palette from `https://play.date/static/assets/colors/colors.45e2a71d042c.css` (`--psd-lightest-gray: #efefef`, `--screen-black: #312f28`, `--brand-yellow: #ffc833`, `--red: #ef5023`, `--purple: #6c00ff`, `--green: #2c7d46`) plus `.gameHeader` `#ffb700` measured on `play.date/games/chess-500/`.
- **Extracted Inline SVGs (`src/graphics.js`)**:
  - Navbar icons (`search`, `sparkles`, `grid`, `bean`, `help`) copied verbatim from inline `data:image/svg+xml` masks in `https://play.date/static/assets/navbar/navbar.b76fabc7fa57.css`.
  - Pager arrows (`pager-previous.4be1dfe061d5.svg`, `pager-next.13d7d9fbc38d.svg`) and animated sparkle keyframes (`catalog-sparkles-animated2.bba2e4e5b68c.svg`) copied verbatim from `https://play.date/static/css/games.0eb222ad73ab.css`.
- **Hover & Motion States (`styles/kotoba.css`)**:
  - Pill hover (`transform: translate(0, -0.07em) scale(1.05); box-shadow: 0 0.12em 0.25em rgba(0,0,0,0.12);`) and card lift (`transform: translate(0, -3px) scale(1.01)`) preserved from `games.0eb222ad73ab.css`, with `prefers-reduced-motion: reduce` support.
- **Disclosed Font Substitution**:
  - `play.date` uses licensed commercial typeface `Roobert` (`play.date/static/fonts/roobert/*.woff2`, cross-origin restricted). Local stack keeps `"Roobert"` first if installed locally, with open geometric grotesk `"Plus Jakarta Sans"` + `"Noto Sans JP"` / `"Hiragino Kaku Gothic ProN"` for Japanese glyph coverage, and `"DotGothic16"` for 1-bit pixel HUD labels.


## Guided conversations

The Learn and Practice directory keeps the blue split feature, yellow action and level tabs from the [Playdate developer page](https://play.date/dev/). A sample message replaces the old three-part checklist. The selected level stays visible and the search field covers every level.

The conversation uses the yellow header from [Playdate game detail](https://play.date/games/chess-500/) and the existing Kotoba dotted LCD, black speech bubbles and pixel portraits. A single conversation column holds incoming messages, suggested replies and optional explanations. Suggested replies use the shape of the outgoing speech bubble and the yellow hover state. The words or endings being compared are bold. At 720px and below the conversation fills the viewport. The existing Roobert fallback stack remains in use.

Dialogue uses short synthesized square-wave typing sounds, with a mute control and reduced-motion support. No voice assets are loaded.

## Retention, multi-scenario follow-ups & N5–N2 scaling

Each topic has **3–5+ distinct everyday scenarios** (guided main chat, context-transfer follow-ups with reply English hidden, and immersion recall follow-up(s) with all translations hidden by default) driven invisibly behind the existing single-action Playdate UI:
- **Zero extra chrome**: Home keeps only the blue Hero (`Play next →`), 1 `Play →` button per topic card, and opens only the active unfinished chapter by default; Chat keeps 2 clean 1-tap reply bubbles and 1 primary end-of-chat button (`Next conversation →`) + `Replay`.
- **3-stage stamp grid**: `.stamp-dot` stays pure 1-bit `#141310` ink (`○` unplayed, `◐` `.is-started` introduced, `●` `.is-finished` + `済` stamp when every scenario in the topic is completed).
- **Interleaved scheduler**: `nextScheduled()` alternates between introducing new topics (always via Warmup) and surfacing unseen follow-ups from earlier topics without grammar title spoilers, following exact ROADMAP `n+1` chapter order.
- **Disabled N1 level tab**: `.pd-level-tab:disabled` uses plain native disabled opacity (`0.38`) and `cursor: not-allowed` with zero extra lock icons or status pills; direct N1 hashes, search results, and cross-level spillover are blocked while N5–N2 are populated.
- **Separated Coming soon pile**: `.planned-pile` isolates planned/locked ROADMAP topics into a single collapsed `Coming soon` `<details>` accordion below playable chapters (hidden on N5 where 0 topics are planned; auto-opened on search matches), reusing `.conversation-chapter` and `.planned-card` tokens (`#efefed`, dashed `rgba(20, 19, 16, 0.28)`, `var(--dark-gray)`, `#fff`).
- **Vocabulary ledger provenance**: Offline canonical JLPT N5–N2 lists in `references/jlpt/` are sourced from `jamsinclair/open-anki-jlpt-decks` (CC BY-SA 4.0) for `scripts/audit_vocab.mjs`.
