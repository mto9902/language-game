#!/usr/bin/env node
// Canonical JLPT N5-N2 vocabulary coverage & n+1 progression auditor.
// Data source: references/jlpt/{n5,n4,n3,n2}.csv (jamsinclair/open-anki-jlpt-decks).

import { readFileSync } from 'node:fs';
import { UNITS, ROADMAP } from '../src/curriculum.js';
import { LESSONS, exchange } from '../src/lessons.js';

const LEVELS = ['N5', 'N4', 'N3', 'N2'];
const toHiragana = (s) =>
  String(s ?? '')
    .normalize('NFKC')
    .replace(/[ァ-ヶ]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0x60));

const hasKanji = (s) => /[\u4e00-\u9faf々]/.test(s);
const stripPunct = (s) =>
  String(s ?? '')
    .replace(/[。、？！!?\s「」『』（）()・…〜~～：:,\.]/g, '');

function parseCsv(text) {
  const rows = [];
  let row = [],
    cell = '',
    q = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (q) {
      if (ch === '"' && text[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') q = false;
      else cell += ch;
    } else if (ch === '"') {
      q = true;
    } else if (ch === ',') {
      row.push(cell);
      cell = '';
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && text[i + 1] === '\n') i++;
      if (cell || row.length) {
        row.push(cell);
        rows.push(row);
      }
      row = [];
      cell = '';
    } else {
      cell += ch;
    }
  }
  if (cell || row.length) {
    row.push(cell);
    rows.push(row);
  }
  const header = rows.shift();
  return rows.map((r, idx) => ({
    idx: idx + 1,
    ...Object.fromEntries(header.map((h, i) => [h, (r[i] ?? '').trim()])),
  }));
}

// Generate inflected stems for a Japanese dictionary entry (verbs, i-adj, suru, na-adj).
const GODAN_ROWS = {
  う: ['わ', 'い', 'う', 'え', 'お', 'っ'],
  く: ['か', 'き', 'く', 'け', 'こ', 'い'],
  ぐ: ['が', 'ぎ', 'ぐ', 'げ', 'ご', 'い'],
  す: ['さ', 'し', 'す', 'せ', 'そ', 'し'],
  つ: ['た', 'ち', 'つ', 'て', 'と', 'っ'],
  ぬ: ['な', 'に', 'ぬ', 'ね', 'の', 'ん'],
  ぶ: ['ば', 'び', 'ぶ', 'べ', 'ぼ', 'ん'],
  む: ['ま', 'み', 'む', 'め', 'も', 'ん'],
  る: ['ら', 'り', 'る', 'れ', 'ろ', 'っ'],
};

function expandForms(base, reading, meaning) {
  const forms = new Set();
  const cleanBase = stripPunct(base);
  const cleanRead = toHiragana(stripPunct(reading));
  if (!cleanBase) return forms;
  forms.add(cleanBase);
  if (cleanBase.startsWith('お') || cleanBase.startsWith('ご')) {
    if (cleanBase.length >= 2) forms.add(cleanBase.slice(1));
  }
  // Honorific prefix variants for nouns/adjectives
  forms.add('お' + cleanBase);
  forms.add('ご' + cleanBase);

  const isVerb = /\bto\s+[a-z]/i.test(meaning) || cleanBase.endsWith('する');
  const isIAdj =
    cleanBase.endsWith('い') &&
    cleanBase.length >= 2 &&
    !isVerb &&
    !/^(はい|いいえ|赤いじゃない)$/.test(cleanBase);

  // Special irregulars
  if (cleanBase === '行く' || cleanBase === 'いく') {
    for (const f of ['行か', '行き', '行く', '行け', '行こ', '行っ', 'いか', 'いき', 'いく', 'いけ', 'いこ', 'いっ'])
      forms.add(f);
  }
  if (cleanBase === '来る' || cleanBase === 'くる') {
    for (const f of ['来ま', '来な', '来て', '来た', '来よ', '来ら', 'きま', 'こな', 'きて', 'きた', 'こよ', 'こら'])
      forms.add(f);
  }
  if (cleanBase === 'する' || cleanBase.endsWith('する')) {
    const stem = cleanBase.slice(0, -2);
    if (stem) forms.add(stem);
    for (const end of ['し', 'す', 'せ', 'さ']) forms.add(stem + end);
  } else if (isVerb && cleanBase.length >= 2) {
    const last = cleanBase.slice(-1);
    const stem = cleanBase.slice(0, -1);
    if (last === 'る') {
      forms.add(stem);
      for (const end of GODAN_ROWS['る']) forms.add(stem + end);
      for (const end of ['て', 'た', 'な', 'ま', 'よ', 'ら', 'さ', 'た']) forms.add(stem + end);
    } else if (GODAN_ROWS[last]) {
      for (const end of GODAN_ROWS[last]) forms.add(stem + end);
    }
  }
  if (isIAdj) {
    const stem = cleanBase.slice(0, -1);
    if (cleanBase === 'いい' || cleanBase === '良い') {
      for (const f of ['よく', 'よかっ', 'よけれ', '良く', '良かっ', '良けれ', 'いい', 'よい']) forms.add(f);
    } else {
      for (const end of ['い', 'く', 'かっ', 'けれ', 'さ', 'そう']) forms.add(stem + end);
    }
  }
  return forms;
}

function loadJlptLevel(lvl) {
  const path = new URL(`../references/jlpt/${lvl.toLowerCase()}.csv`, import.meta.url);
  const rows = parseCsv(readFileSync(path, 'utf8'));
  return rows.map((r) => {
    const rawVariants = r.expression
      .split(/[;；]/)
      .map((s) => s.trim())
      .filter(Boolean);
    const rawReadings = r.reading
      .replace(/\([^)]*\)/g, '')
      .split(/[;；]/)
      .map((s) => toHiragana(stripPunct(s)))
      .filter(Boolean);
    const reading = rawReadings[0] || '';
    const surfaceForms = new Set();
    const readingForms = new Set();
    for (const v of rawVariants) {
      for (const f of expandForms(v, reading, r.meaning)) surfaceForms.add(f);
    }
    for (const rr of rawReadings) {
      for (const f of expandForms(rr, rr, r.meaning)) readingForms.add(f);
    }
    // Also support katakana exact form(s) (e.g. コーヒー, キロメートル)
    for (const piece of r.reading.replace(/\([^)]*\)/g, '').split(/[;；]/)) {
      const kanaExact = stripPunct(piece);
      if (kanaExact) surfaceForms.add(kanaExact);
    }
    return {
      key: `${lvl}:${r.idx}:${r.expression}`,
      level: lvl,
      idx: r.idx,
      expression: r.expression,
      variants: rawVariants.map(stripPunct),
      reading,
      readings: rawReadings,
      meaning: r.meaning,
      hasKanji: rawVariants.some(hasKanji),
      surfaceForms: [...surfaceForms].filter((f) => f.length >= 1),
      readingForms: [...readingForms].filter((f) => f.length >= 1),
    };
  });
}

// Strip common grammatical tails from a token so core lexemes match cleanly.
const TAIL_RE =
  /(?:ませんでした|でしょう|ましょう|ください|なければ|なかった|じゃない|ではない|ません|ました|ている|ていた|てある|ておく|てみる|てもいい|てはいけ|ながら|ばかり|けれど|だけど|から|まで|ので|のに|より|ほど|くらい|ぐらい|だけ|しか|など|って|です|ます|ない|たい|たく|たかっ|てる|てた|ちゃう|じゃう|かも|はず|よう|そう|みたい|らしい|つもり|こと|もの|は|が|を|に|で|へ|と|も|や|の|よ|ね|か|な|さ|ぞ|ぜ|わ)+$/;

function tokenMatchesEntry(token, entry, homophoneReadings) {
  const jp = stripPunct(token.jp);
  const rd = toHiragana(stripPunct(token.reading || ''));
  if (!jp) return false;
  const jpTrim = jp.replace(TAIL_RE, '') || jp;

  const readings = entry.readings?.length ? entry.readings : [entry.reading];
  const rdMatchesAny = (checkRd) =>
    !checkRd ||
    readings.some((r) => {
      const pre = r.slice(0, Math.max(1, r.length - 1));
      return checkRd.includes(pre) || checkRd === r || checkRd === 'お' + r || checkRd === 'ご' + r;
    });

  // 0) Prefix / suffix entries like お～, 何～, ～円, ～回, ～さん, ～たち, ～すぎる
  const rawExpr = entry.expression;
  if (rawExpr.startsWith('～') || rawExpr.startsWith('~')) {
    const sufVariants = rawExpr
      .split(/[;；]/)
      .map((s) => stripPunct(s))
      .filter(Boolean);
    for (const sv of sufVariants) {
      if (jp.endsWith(sv) || jpTrim.endsWith(sv) || jp.includes(sv)) {
        if (
          !rd ||
          readings.some((sr) => !sr || rd.includes(sr)) ||
          (sv === '杯' && /[はばぱ]い/.test(rd)) ||
          (sv === '本' && /[ほぼぽ]ん/.test(rd)) ||
          (sv === '匹' && /[ひびぴ]き/.test(rd)) ||
          (sv === '階' && /[かが]い/.test(rd)) ||
          (sv === '分' && /[ふぷ]ん/.test(rd)) ||
          (sv === '側' && /[がか]わ/.test(rd))
        ) {
          return true;
        }
      }
    }
    if (readings.some((sr) => sr && rd.endsWith(sr) && rd.length > sr.length)) return true;
  }
  if (rawExpr.endsWith('～') || rawExpr.endsWith('~')) {
    const pre = stripPunct(rawExpr);
    if (pre && jp.startsWith(pre) && jp.length > pre.length) {
      if (!rd || readings.some((sr) => !sr || rd.startsWith(sr))) return true;
    }
  }

  // 1) Direct kanji/katakana/surface exact or inflected-stem match
  const exactSurface = entry.variants.some((v) => v && (jp === v || jpTrim === v || jp === 'お' + v || jp === 'ご' + v));
  if (exactSurface && rdMatchesAny(rd)) return true;

  // 2) Inflected surface stem prefix match (for verbs/adjectives like 飲みます -> 飲む, 大きくて -> 大きい)
  const jpHasKanji = hasKanji(jp);
  if (jpHasKanji && entry.hasKanji) {
    for (const form of entry.surfaceForms) {
      if (!hasKanji(form)) continue;
      if (jp === form || jpTrim === form || (form.length >= 2 && (jp.startsWith(form) || jp.startsWith('お' + form)))) {
        if (rdMatchesAny(rd)) return true;
      }
    }
  }

  // 3) Pure-kana token (no kanji in token): match reading if unique OR meaning overlaps OR entry is kana-native
  if (!jpHasKanji) {
    const jpHira = toHiragana(jp);
    const jpHiraTrim = toHiragana(jpTrim);
    const isHomophone = homophoneReadings.has(entry.reading);
    // Exact reading match
    if (
      readings.some(
        (r) => jpHira === r || jpHiraTrim === r || jpHira === 'お' + r || jpHira === 'ご' + r,
      )
    ) {
      if (!isHomophone || !entry.hasKanji) return true;
      const glossWords = String(token.en ?? '')
        .toLowerCase()
        .split(/[^a-z]+/)
        .filter((w) => w.length >= 3);
      const meanLow = entry.meaning.toLowerCase();
      if (glossWords.some((w) => meanLow.includes(w))) return true;
    }
    if (entry.reading.length >= 2 && (!isHomophone || !entry.hasKanji)) {
      for (const rf of entry.readingForms) {
        if (rf.length >= 2 && (jpHira === rf || jpHiraTrim === rf || (rf.length >= 3 && jpHira.startsWith(rf)))) {
          return true;
        }
      }
    }
  }

  // 4) Substring match inside multi-word chunks (e.g. "窓を開ける", "ここでたばこを", "九百円", "一万円")
  if (jp.length >= 2) {
    for (const v of entry.variants) {
      if (v.length >= 2 && hasKanji(v) && jp.includes(v) && rdMatchesAny(rd)) return true;
      // Single-kanji numerals/counters inside number compounds (requires full reading presence, e.g. 九月/くがつ -> 九(く))
      if (v.length === 1 && /[零一二三四五六七八九十百千万]/.test(v) && jp.includes(v)) {
        if (readings.some((r) => r && rd.includes(r))) return true;
      }
      // Pure-kana >= 3 char word inside phrase token (e.g. たばこ in ここでたばこを, ゼロ in ゼロ円)
      if (v.length >= 2 && !hasKanji(v) && (jp.includes(v) || toHiragana(jp).includes(toHiragana(v)))) {
        if (readings.some((r) => r.length >= 2 && rd.includes(r))) return true;
      }
    }
    if (entry.hasKanji) {
      for (const form of entry.surfaceForms) {
        if (form.length >= 2 && hasKanji(form) && jp.includes(form) && rdMatchesAny(rd)) return true;
      }
    }
  }

  return false;
}

function collectLessonTokens(unitId) {
  const unit = UNITS.find((u) => u.id === unitId);
  const lesson = LESSONS[unitId];
  const visible = [];
  const all = [];
  const utterances = [];

  for (const v of unit.teachVocab.vocabItems) {
    const t = { jp: v.chunk, reading: v.reading, en: v.gloss };
    visible.push(t);
    all.push(t);
  }

  for (const sc of lesson.scenarios) {
    function walk(history, onVisiblePath) {
      const make = sc.turns[history.length];
      if (!make) return;
      const t = make(history);
      const incTokens = t.incoming.tokens;
      utterances.push({ tokens: incTokens, visible: onVisiblePath });
      for (const tk of incTokens) {
        all.push(tk);
        if (onVisiblePath) visible.push(tk);
      }
      const visibleWords = t.replyFocus ? t.words.map((_, i) => i) : [0];
      const visibleForms = t.replyFocus ? [t.replyFocus.form] : t.forms.map((_, i) => i);
      for (let w = 0; w < t.words.length; w++) {
        for (let f = 0; f < t.forms.length; f++) {
          const isVis = onVisiblePath && visibleWords.includes(w) && visibleForms.includes(f);
          const e = exchange(t, w, f);
          utterances.push({ tokens: e.player.tokens, visible: isVis });
          utterances.push({ tokens: e.reaction.tokens, visible: isVis });
          for (const tk of [...e.player.tokens, ...e.reaction.tokens]) {
            all.push(tk);
            if (isVis) visible.push(tk);
          }
          walk([...history, { w, f }], isVis);
        }
      }
    }
    walk([], true);
  }
  return { visible, all, utterances };
}

export function auditLevel(level = 'N5') {
  const entries = loadJlptLevel(level);
  const readingCounts = new Map();
  for (const e of entries) readingCounts.set(e.reading, (readingCounts.get(e.reading) ?? 0) + 1);
  const homophones = new Set([...readingCounts.entries()].filter(([, c]) => c > 1).map(([r]) => r));

  // Higher-level entries for leak detection (only words NOT in current or lower levels)
  const lvlIdx = LEVELS.indexOf(level);
  const lowerReadings = new Set();
  for (let i = 0; i <= lvlIdx; i++) {
    for (const e of loadJlptLevel(LEVELS[i])) {
      for (const v of e.variants) lowerReadings.add(v);
      lowerReadings.add(e.reading);
    }
  }
  const higherEntries = [];
  for (let i = lvlIdx + 1; i < LEVELS.length; i++) {
    for (const e of loadJlptLevel(LEVELS[i])) {
      if (e.hasKanji && !e.variants.some((v) => lowerReadings.has(v))) {
        higherEntries.push(e);
      }
    }
  }

  const orderedIds = ROADMAP[level].chapters
    .flatMap((ch) => ch.lessons)
    .map((l) => l.chat)
    .filter(Boolean);

  const seenVisible = new Set();
  const seenAll = new Set();
  const firstLessonOf = new Map();
  const perLesson = [];

  for (const id of orderedIds) {
    const { visible, all, utterances } = collectLessonTokens(id);
    const matchedVis = new Set();
    const matchedAll = new Set();
    for (const e of entries) {
      if (visible.some((tk) => tokenMatchesEntry(tk, e, homophones))) matchedVis.add(e.key);
      if (all.some((tk) => tokenMatchesEntry(tk, e, homophones))) matchedAll.add(e.key);
    }

    const newVis = [...matchedVis].filter((k) => !seenVisible.has(k));
    const recycledVis = [...matchedVis].filter((k) => seenVisible.has(k));
    for (const k of newVis) {
      seenVisible.add(k);
      firstLessonOf.set(k, id);
    }
    for (const k of matchedAll) seenAll.add(k);

    // Per-utterance n+1 density (new target words per unique visible utterance)
    const seenUtter = new Set();
    let utterCount = 0;
    let totalNewInUtter = 0;
    let maxNewInUtter = 0;
    const lessonIntroduced = new Set();
    const prevKnown = new Set([...seenVisible].filter((k) => firstLessonOf.get(k) !== id));
    for (const u of utterances) {
      if (!u.visible) continue;
      const sig = u.tokens.map((t) => t.jp).join('');
      if (seenUtter.has(sig)) continue;
      seenUtter.add(sig);
      utterCount++;
      let newHere = 0;
      for (const e of entries) {
        if (!prevKnown.has(e.key) && !lessonIntroduced.has(e.key) && u.tokens.some((tk) => tokenMatchesEntry(tk, e, homophones))) {
          lessonIntroduced.add(e.key);
          newHere++;
        }
      }
      totalNewInUtter += newHere;
      if (newHere > maxNewInUtter) maxNewInUtter = newHere;
    }

    // Check out-of-level kanji leaks (skip tokens already accounted for by current/lower-level entries)
    const leaks = new Set();
    for (const tk of visible) {
      if (!hasKanji(tk.jp)) continue;
      const jp = stripPunct(tk.jp);
      if (lowerReadings.has(jp)) continue;
      if (entries.some((e) => tokenMatchesEntry(tk, e, homophones))) continue;
      for (const he of higherEntries) {
        if (he.variants.some((v) => v.length >= 2 && (jp === v || jp === v + 'する'))) {
          leaks.add(`${tk.jp} (${he.level}:${he.expression})`);
          break;
        }
      }
    }

    perLesson.push({
      id,
      title: LESSONS[id].title,
      totalMatched: matchedVis.size,
      newWords: newVis.length,
      recycledWords: recycledVis.length,
      avgNewPerLine: utterCount ? Number((totalNewInUtter / utterCount).toFixed(2)) : 0,
      maxNewPerLine: maxNewInUtter,
      leaks: [...leaks],
    });
  }

  const missingVisible = entries.filter((e) => !seenVisible.has(e.key));
  const missingAll = entries.filter((e) => !seenAll.has(e.key));
  return {
    level,
    totalCanonical: entries.length,
    publishedLessons: orderedIds.length,
    targetLessons: ROADMAP[level].target,
    coveredVisible: seenVisible.size,
    coveredAll: seenAll.size,
    pctVisible: Number(((seenVisible.size / entries.length) * 100).toFixed(1)),
    pctAll: Number(((seenAll.size / entries.length) * 100).toFixed(1)),
    perLesson,
    missingVisible,
    missingAll,
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const target = (process.argv[2] || 'N5').toUpperCase();
  const report = auditLevel(target);
  console.log(`\n=== ${report.level} JLPT VOCAB & n+1 AUDIT ===`);
  console.log(`Published lessons: ${report.publishedLessons} / ${report.targetLessons}`);
  console.log(
    `Canonical ${report.level} coverage (visible): ${report.coveredVisible} / ${report.totalCanonical} (${report.pctVisible}%)`,
  );
  console.log(
    `Canonical ${report.level} coverage (all branches): ${report.coveredAll} / ${report.totalCanonical} (${report.pctAll}%)`,
  );
  for (const row of report.perLesson) {
    const leakNote = row.leaks.length ? ` | LEAKS: ${row.leaks.slice(0, 4).join(', ')}` : '';
    console.log(
      `  ${row.id.padEnd(7)} ${row.title.padEnd(26)} +${String(row.newWords).padStart(2)} new, ${String(row.recycledWords).padStart(2)} recycled | avg ${row.avgNewPerLine}/line (max ${row.maxNewPerLine})${leakNote}`,
    );
  }
  if (process.argv.includes('--missing')) {
    console.log(`\nMissing (${report.missingVisible.length}):`);
    for (const m of report.missingVisible) {
      console.log(`  ${m.idx}\t${m.expression}\t${m.reading}\t${m.meaning}`);
    }
  }
}
