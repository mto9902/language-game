#!/usr/bin/env node
// Automated Japanese dialogue naturalness & coherence gate + readable transcript dumper.
// Usage:
//   node scripts/audit_dialogue.mjs N5
//   node scripts/audit_dialogue.mjs --dump n5-u4
//   node scripts/audit_dialogue.mjs --dump-chapter 1

import { UNITS, ROADMAP } from '../src/curriculum.js';
import { LESSONS, exchange } from '../src/lessons.js';

const EARLY_CH1_IDS = new Set(['n5-u3', 'n5-u4', 'n5-u5', 'n5-u6', 'n5-u7']);

export function auditDialogue(level = 'N5') {
  const orderedIds = ROADMAP[level].chapters
    .flatMap((ch) => ch.lessons)
    .map((l) => l.chat)
    .filter(Boolean);

  const issues = [];
  let scenarioCount = 0;
  let turnCount = 0;

  for (const id of orderedIds) {
    const l = LESSONS[id];
    if (!l) continue;
    const modes = l.scenarios.map((s) => s.mode);
    if (l.scenarios.length < 3) {
      issues.push({ id, rule: 'MIN_SCENARIOS', detail: `Only ${l.scenarios.length} scenarios` });
    }
    if (modes[0] !== 'guided' || modes.at(-1) !== 'recall' || !modes.includes('transfer')) {
      issues.push({ id, rule: 'MODE_ORDER', detail: `Invalid modes: ${modes.join(', ')}` });
    }

    for (let si = 0; si < l.scenarios.length; si++) {
      const sc = l.scenarios[si];
      scenarioCount++;
      for (let ti = 0; ti < sc.turns.length; ti++) {
        turnCount++;
        const isFinal = ti === sc.turns.length - 1;
        const t = sc.turns[ti](Array(ti).fill({ w: 0, f: 0 }));
        const incJp = t.incoming.jp;
        const incEn = t.incoming.en;

        // Rule: Never call yourself おまわりさん or 〜さん
        if (/私.*おまわりさん|私.*さん[ですだ]/.test(incJp)) {
          issues.push({ id, si, ti, rule: 'SELF_HONORIFIC', detail: `${incJp} (${incEn})` });
        }

        // Rule: Don't pair いますか / ありますか existence question with bare Noun+です/じゃないです reply
        const formsJp = t.forms.map((f) => f.jp);
        if (
          /(?:いますか|ありますか|いる？|ある？)[。！]*$/.test(incJp) &&
          !/(?:ですか|じゃ|どちら|どこ|どれ|何|誰)/.test(incJp) &&
          formsJp.every((f) => /^(?:です|じゃないです|ではありません)$/.test(f))
        ) {
          issues.push({
            id,
            si,
            ti,
            rule: 'REPLY_MISMATCH',
            detail: `Incoming "${incJp}" paired with forms [${formsJp.join(', ')}]`,
          });
        }

        // Rule: No advanced N4/late-N5 grammar leaks in Chapter 1 foundations
        if (EARLY_CH1_IDS.has(id)) {
          const checkEarly = (jp, where) => {
            if (/(?:[るいっくすつぬぶむぐ]んです|ないんです|違うんです|仕事をするん|ている|ていた|てある|ておく|なければ|てもいい|てはいけ|たことが|たり|つもり)/.test(jp)) {
              issues.push({ id, si, ti, rule: 'EARLY_GRAMMAR_LEAK', detail: `${where}: ${jp}` });
            }
          };
          checkEarly(incJp, 'incoming');
          for (let f = 0; f < t.forms.length; f++) {
            const ex = exchange(t, 0, f);
            checkEarly(ex.player.jp, `reply[${f}]`);
            checkEarly(ex.reaction.jp, `reaction[${f}]`);
          }
        }

        // Rule: Non-final reaction bubbles must NEVER ask an unanswered question
        if (!isFinal) {
          const visibleWords = t.replyFocus ? t.words.map((_, w) => w) : [0];
          const visibleForms = t.replyFocus ? [t.replyFocus.form] : t.forms.map((_, f) => f);
          for (const w of visibleWords) {
            for (const f of visibleForms) {
              const ex = exchange(t, w, f);
              if (/[？?]/.test(ex.reaction.jp) || /\?/.test(ex.reaction.en)) {
                issues.push({
                  id,
                  si,
                  ti,
                  rule: 'UNANSWERED_REACTION_QUESTION',
                  detail: `After "${ex.player.jp}" -> "${ex.reaction.jp}" (${ex.reaction.en})`,
                });
              }
            }
          }
        }
      }
    }
  }
  return { level, lessons: orderedIds.length, scenarios: scenarioCount, turns: turnCount, issues };
}

export function dumpLessonTranscript(id) {
  const l = LESSONS[id];
  const u = UNITS.find((x) => x.id === id);
  if (!l || !u) return `Unknown lesson: ${id}`;
  let out = `\n==================== ${id}: ${l.title} (${l.focus}) ====================\n`;
  out += `Summary: ${u.summary}\n`;
  out += `Warmup words: ${u.teachVocab.vocabItems.map((v) => `${v.chunk}(${v.reading})=${v.gloss}`).join(' | ')}\n`;
  for (let si = 0; si < l.scenarios.length; si++) {
    const sc = l.scenarios[si];
    out += `\n--- Scenario ${si} [${sc.mode}] "${sc.title}" (${sc.who}${sc.setting ? ' @ ' + sc.setting : ''}) ---\n`;
    for (let ti = 0; ti < sc.turns.length; ti++) {
      const t = sc.turns[ti](Array(ti).fill({ w: 0, f: 0 }));
      out += `  Turn ${ti + 1} [goal: ${t.replyFocus?.prompt ?? t.goal}]\n`;
      out += `    NPC: ${t.incoming.jp}\n`;
      out += `         (${t.incoming.en})\n`;
      const visibleWords = t.replyFocus ? t.words.map((_, w) => w) : [0];
      const visibleForms = t.replyFocus ? [t.replyFocus.form] : t.forms.map((_, f) => f);
      for (const w of visibleWords) {
        for (const f of visibleForms) {
          const ex = exchange(t, w, f);
          out += `    -> YOU: ${ex.player.jp} (${ex.player.en})\n`;
          out += `       NPC [${ex.reaction.mood}]: ${ex.reaction.jp} (${ex.reaction.en})\n`;
        }
      }
    }
  }
  return out;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2);
  if (args[0] === '--dump' && args[1]) {
    console.log(dumpLessonTranscript(args[1]));
  } else if (args[0] === '--dump-chapter' && args[1]) {
    const chIdx = Number(args[1]) - 1;
    const lvl = (args[2] || 'N5').toUpperCase();
    const ch = ROADMAP[lvl].chapters[chIdx];
    for (const item of ch.lessons) {
      if (item.chat) console.log(dumpLessonTranscript(item.chat));
    }
  } else {
    const lvl = (args[0] || 'N5').toUpperCase();
    const res = auditDialogue(lvl);
    console.log(`\n=== ${res.level} DIALOGUE QUALITY AUDIT ===`);
    console.log(`Lessons: ${res.lessons}, Scenarios: ${res.scenarios}, Turns: ${res.turns}`);
    console.log(`Issues found: ${res.issues.length}`);
    const byRule = {};
    for (const iss of res.issues) byRule[iss.rule] = (byRule[iss.rule] || 0) + 1;
    console.log('By rule:', byRule);
    for (const iss of res.issues.slice(0, 30)) {
      console.log(`  [${iss.rule}] ${iss.id}/s${iss.si ?? '-'}/t${iss.ti ?? '-'}: ${iss.detail}`);
    }
    if (res.issues.length > 0 && args.includes('--strict')) process.exit(1);
  }
}
