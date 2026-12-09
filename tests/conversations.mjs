import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { UNITS, ROADMAP } from '../src/curriculum.js';
import { LESSONS, exchange, ROMAJI, getRomaji } from '../src/lessons.js';

let paths = 0,
  turns = 0,
  scenariosCount = 0;
for (const u of UNITS) {
  const l = LESSONS[u.id];
  assert.ok(l, u.id);
  const { forms, moments } = l.warmup;
  assert.equal(forms.length, u.id === 'n5-u1' ? 3 : 2, u.id);
  assert.equal(moments.length, 2, u.id);
  assert.equal(u.teachVocab.vocabItems.length, 6, u.id);
  assert.ok(l.scenarios.length >= 3, `${u.id} should have at least 3 scenarios`);
  const modes = l.scenarios.map((sc) => sc.mode);
  assert.equal(modes[0], 'guided', `${u.id} scenario 0 must be guided`);
  assert.equal(modes.at(-1), 'recall', `${u.id} final scenario must be recall`);
  assert.ok(modes.includes('transfer'), `${u.id} must include transfer`);
  assert.ok(modes.every((m) => ['guided', 'transfer', 'recall'].includes(m)), `${u.id} valid modes`);

  const mainReplies = new Set();
  for (const [si, sc] of l.scenarios.entries()) {
    scenariosCount++;
    turns += sc.turns.length;
    assert.ok(sc.title && sc.who && sc.character, `${u.id}/${si}`);
    if (si > 0) assert.ok(sc.setting, `${u.id}/${si} setting`);
    function walk(h) {
      if (h.length === sc.turns.length) {
        paths++;
        return;
      }
      const t = sc.turns[h.length](h);
      assert.equal(t.forms.length, 2);
      for (let w = 0; w < t.words.length; w++)
        for (let f = 0; f < t.forms.length; f++) {
          const e = exchange(t, w, f);
          if (si === 0) mainReplies.add(e.player.jp);
          assert.ok(e.why && t.forms[f].note);
          for (const msg of [t.incoming, e.player, e.reaction]) {
            assert.ok(msg.jp && msg.en && !msg.en.includes('@'), msg.jp);
            for (const x of msg.tokens) {
              assert.ok(x.jp && x.en && x.reading, JSON.stringify(x));
              if (u.level === 'N5') {
                const romaji = getRomaji(x.reading, x.jp);
                assert.ok(romaji && !/[\u3040-\u30ff\u4e00-\u9faf]/.test(romaji), `${u.id}/${si}: ${x.reading} -> ${romaji}`);
              }
            }
          }
          // Non-final NPC reactions must never ask unanswered questions before the next prompt.
          if (h.length < sc.turns.length - 1 && u.id.startsWith('n5-u') && !['n5-u1', 'n5-u2'].includes(u.id)) {
            assert.doesNotMatch(e.reaction.jp, /[？?]/, `${u.id}/${si}/t${h.length}: reaction asks unanswered question: ${e.reaction.jp}`);
            assert.doesNotMatch(e.reaction.en, /\?/, `${u.id}/${si}/t${h.length}: reaction English asks question: ${e.reaction.en}`);
          }
          walk([...h, { w, f }]);
        }
    }
    walk([]);
  }
  for (const f of forms) {
    assert.ok(f.label && f.slot && f.attach && f.feel && f.exampleEn);
    assert.ok(mainReplies.has(f.exampleStem + f.exampleEnd + (f.exampleAfter ?? '')), `${u.id} formula`);
  }
  for (const m of moments) {
    assert.ok(m.tag && m.prompt && m.caption);
    assert.ok(mainReplies.has(m.stem + m.end + (m.after ?? '')), `${u.id} mini-dialogue`);
  }
}
console.log(UNITS.length, 'topics,', scenariosCount, 'scenarios,', turns, 'turns,', paths, 'complete paths');

for (const [level, plan] of Object.entries(ROADMAP)) {
  assert.equal(plan.chapters.reduce((sum, chapter) => sum + chapter.target, 0), plan.target);
  const published = plan.chapters.flatMap(({ lessons }) => lessons.map(({ chat }) => chat).filter(Boolean)).sort();
  assert.deepEqual(published, UNITS.filter((u) => u.level === level).map((u) => u.id).sort());
  assert.ok(plan.chapters.every(({ target, lessons }) => lessons.length <= target));
}

// Exercise the actual bundled app with minimal DOM stubs, no audio or animation.
const html = readFileSync(new URL('../Kotoba.html', import.meta.url), 'utf8');
const script = html.match(/<script>([\s\S]+)<\/script>/)[1];
const storage = new Map(),
  handlers = {},
  nodes = {};
const root = {
  addEventListener: (k, f) => (handlers[k] = f),
  querySelector: (k) => nodes[k] || null,
  querySelectorAll: () => [],
};
nodes['#featured'] = {};
nodes['#results'] = {};
nodes['#directory-title'] = {};
const context = {
  document: { getElementById: () => root },
  window: { addEventListener: (k, f) => (handlers[k] = f), scrollTo() {} },
  location: { hash: '' },
  localStorage: { getItem: (k) => storage.get(k), setItem: (k, v) => storage.set(k, v) },
  matchMedia: () => ({ matches: true }),
  clearTimeout,
};
const start = () => vm.runInNewContext(script, context);
function go(hash) {
  context.location.hash = '#' + hash;
  handlers.hashchange();
}
function click(act, v = '') {
  const target = {
    dataset: { act, v: String(v) },
    matches: () => false,
    closest: (selector) => (selector.includes('[data-act]') ? target : null),
  };
  handlers.click({ target });
}
const storageKey = 'kotoba_chat_v3';
const saved = () => JSON.parse(storage.get(storageKey));
const featured = () => nodes['#featured'].innerHTML;
const results = () => nodes['#results'].innerHTML;
function search(value) {
  handlers.input({ target: { id: 'search', value } });
}
function press(key) {
  let handled = false;
  const before = context.location.hash;
  handlers.keydown({ key, preventDefault: () => { handled = true; } });
  assert.ok(handled, key);
  if (before !== context.location.hash) handlers.hashchange();
}
function assertFirstTurn(id, scenarioIdx = 0, withEnglish = true) {
  const sc = LESSONS[id].scenarios[scenarioIdx];
  const opening = sc.turns[0]([]).incoming;
  assert.doesNotMatch(
    root.innerHTML,
    /data-sent=|Conversation complete|Tap a reply to send it|data-act="pick-word"|data-act="reply-recall"|class="reaction-note"/,
  );
  assert.match(root.innerHTML, /data-act="reply"/);
  for (const token of opening.tokens) assert.ok(root.innerHTML.includes(token.jp), token.jp);
  assert.equal(root.innerHTML.includes('class="translation"'), withEnglish);
}
function completeScenario(id, scenarioIdx = 0) {
  const sc = LESSONS[id].scenarios[scenarioIdx];
  for (let i = 0; i < sc.turns.length; i++) {
    click('reply', i % 2);
    assert.ok(root.innerHTML.includes(`data-sent="${i}"`));
    assert.doesNotMatch(root.innerHTML, /class="reaction-note"|Try another ↶/);
  }
  assert.match(root.innerHTML, /data-act="replay"[^>]*>Replay<\/button>/);
  assert.doesNotMatch(root.innerHTML, /Conversation complete|data-act="reply"|data-act="reply-recall"/);
}

start();
assert.match(root.innerHTML, /href="#">Japanese Micro-Dialogues<\/a>/);
assert.doesNotMatch(root.innerHTML, /Learn|Practice|>Grammar<|>Vocabulary<|class="filters"/);
assert.equal((root.innerHTML.match(/type="search"/g) || []).length, 1);
assert.equal((featured().match(/Play next →/g) || []).length, 1);
assert.equal((featured().match(/<a /g) || []).length, 1);
assert.match(featured(), /0 of 32 finished/);
assert.doesNotMatch(featured(), /JLPT N5|Everyday basics/);
assert.match(featured(), />N5 STAMPS</);
assert.match(featured(), />0 \/ 32</);
assert.match(featured(), /--stamp-columns: 8/);
assert.equal((featured().match(/class="stamp-dot\b/g) || []).length, 32);
assert.equal((featured().match(/class="stamp-dot[^"]*" title="[^"]+"/g) || []).length, 32);
assert.match(featured(), /title="First day in class"/);
assert.match(featured(), /#warmup\/n5-u3/);
// N1 is locked: muted disabled tab, click ignored, direct routes & search blocked
assert.match(root.innerHTML, /data-v="N1"[^>]*disabled aria-disabled="true"/);
click('level', 'N1');
assert.match(featured(), />N5 STAMPS</);
go('chat/n1-u1');
assert.match(root.innerHTML, /id="directory-title"/);
go('warmup/n1-u1');
assert.match(root.innerHTML, /id="directory-title"/);
// Hero respects active unlocked level tabs and separates playable chapters from Coming soon pile
function splitPileHtml(html) {
  const idx = html.indexOf('<details class="conversation-chapter planned-pile"');
  return idx === -1
    ? { playableHtml: html, plannedHtml: '' }
    : { playableHtml: html.slice(0, idx), plannedHtml: html.slice(idx) };
}
click('level', 'N4');
assert.match(featured(), /#warmup\/n4-u1/);
assert.match(featured(), />N4 STAMPS</);
assert.equal((featured().match(/class="stamp-dot\b/g) || []).length, 48);
assert.equal(nodes['#directory-title'].textContent, 'N4 Conversations');
{
  const { playableHtml, plannedHtml } = splitPileHtml(results());
  assert.equal((playableHtml.match(/<details class="conversation-chapter"/g) || []).length, 1);
  assert.equal((playableHtml.match(/class="pd-unit-card"/g) || []).length, 2);
  assert.equal((playableHtml.match(/class="planned-card"/g) || []).length, 0);
  assert.match(plannedHtml, /^<details class="conversation-chapter planned-pile">/);
  assert.match(plannedHtml, /<span class="chapter-title">Coming soon<\/span>/);
  assert.equal((plannedHtml.match(/class="planned-card"/g) || []).length, 46);
}
click('level', 'N3');
assert.match(featured(), /#warmup\/n3-u2/);
assert.match(featured(), />N3 STAMPS</);
assert.doesNotMatch(featured(), /N5 STAMPS/);
assert.equal((featured().match(/class="stamp-dot\b/g) || []).length, 62);
assert.equal(nodes['#directory-title'].textContent, 'N3 Conversations');
assert.match(results(), /<span class="chapter-title">Subtext &amp; Conclusions/);
assert.match(results(), /<span class="chapter-title">Deadlines, Timing &amp; Mishaps/);
{
  const { playableHtml, plannedHtml } = splitPileHtml(results());
  assert.equal((playableHtml.match(/<details class="conversation-chapter"/g) || []).length, 2);
  assert.equal((playableHtml.match(/class="pd-unit-card"/g) || []).length, 2);
  assert.equal((playableHtml.match(/class="planned-card"/g) || []).length, 0);
  assert.match(plannedHtml, /^<details class="conversation-chapter planned-pile">/);
  assert.equal((plannedHtml.match(/class="planned-card"/g) || []).length, 60);
}
click('level', 'N2');
assert.match(featured(), /#warmup\/n2-u1/);
assert.match(featured(), />N2 STAMPS</);
assert.equal((featured().match(/class="stamp-dot\b/g) || []).length, 68);
assert.equal(nodes['#directory-title'].textContent, 'N2 Conversations');
{
  const { playableHtml, plannedHtml } = splitPileHtml(results());
  assert.equal((playableHtml.match(/<details class="conversation-chapter"/g) || []).length, 2);
  assert.equal((playableHtml.match(/class="pd-unit-card"/g) || []).length, 2);
  assert.equal((playableHtml.match(/class="planned-card"/g) || []).length, 0);
  assert.match(plannedHtml, /^<details class="conversation-chapter planned-pile">/);
  assert.equal((plannedHtml.match(/class="planned-card"/g) || []).length, 66);
}
click('level', 'N5');
assert.equal(nodes['#directory-title'].textContent, 'N5 Conversations');
assert.match(root.innerHTML, /placeholder="Search topics, words, or grammar\.\.\."/);
assert.match(results(), /Everyday survival/);
assert.doesNotMatch(results(), /85 points planned|Follow-up chats/);
assert.equal((results().match(/<details class="conversation-chapter"/g) || []).length, 6);
assert.equal((results().match(/<details class="conversation-chapter" open>/g) || []).length, 1);
assert.doesNotMatch(results(), /coming soon|planned-pile|\d+ ready|class="status-pill"/i);
assert.match(results(), /<svg class="chapter-chevron"/);
assert.equal((results().match(/<a /g) || []).length, 32);
const cards = results().match(/<article[\s\S]*?<\/article>/g);
assert.equal(cards.length, 32);
const playable = cards.filter((card) => card.includes('href="#warmup/'));
assert.equal(playable.length, 32);
const n5OrderedIds = ROADMAP.N5.chapters.flatMap((ch) => ch.lessons.map((l) => l.chat));
playable.forEach((card, i) => {
  const u = UNITS.find((unit) => unit.id === n5OrderedIds[i]);
  assert.equal((card.match(/Play →/g) || []).length, 1);
  assert.equal((card.match(/<a /g) || []).length, 1);
  assert.ok(card.includes(`href="#warmup/${u.id}"`));
  assert.ok(card.includes(LESSONS[u.id].focus));
  assert.ok(card.includes(u.summary));
  assert.ok(card.includes('dark card-play'));
  assert.doesNotMatch(card, /class="level-tag"|class="gloss"|class="completion-stamp"|<details>/);
});
assert.equal(cards.filter((card) => card.includes('class="planned-card"')).length, 0);
// Cross-level search covers N5-N2 main & follow-up vocab and excludes locked N1
for (const value of ['妥協案', 'だきょうあん', 'ダキョウアン', 'dakyouan', 'dakyōan', 'compromise plan']) {
  search(value);
  assert.equal(featured(), '');
  assert.equal(nodes['#directory-title'].textContent, 'Search results');
  assert.match(results(), /#warmup\/n2-u2/);
  assert.match(results(), /class="level-tag">N2/);
  assert.match(results(), /class="gloss"/);
}
search('瓶ビール');
assert.match(results(), /#warmup\/n5-u1/);
search('万年筆');
assert.match(results(), /#warmup\/n5-u27/);
search('データ改ざん');
assert.match(results(), /No matches/);
search('ざるを得ない');
assert.match(results(), /〜ざるを得ない vs. 〜に越したことはない/);
assert.match(results(), /<details class="conversation-chapter planned-pile" open>/);
assert.match(results(), /class="planned-card"/);
assert.doesNotMatch(results(), /href="#warmup/);
search('わけ');
{
  const { playableHtml, plannedHtml } = splitPileHtml(results());
  assert.match(playableHtml, /#warmup\/n3-u2/);
  assert.equal((playableHtml.match(/class="planned-card"/g) || []).length, 0);
  assert.match(plannedHtml, /^<details class="conversation-chapter planned-pile" open>/);
  assert.match(plannedHtml, /〜わけがない/);
}
search('');
assert.doesNotMatch(results(), /class="gloss"/);
console.log('Home actions, N1 lock, 32 N5 cards, level-scoped hero, and cross-level search passed.');

for (const u of UNITS.filter((unit) => unit.level !== 'N1')) {
  const before = storage.get(storageKey);
  go('warmup/' + u.id);
  assert.match(root.innerHTML, /Step 1 of 3 · How it works/);
  assert.equal((root.innerHTML.match(/data-act="warmup-step"/g) || []).length, 3);
  assert.match(root.innerHTML, /data-act="warmup-step" data-v="0"[^>]*aria-current="step">●/);
  const skip = root.innerHTML.match(/class="warmup-skip" href="#([^"]+)">Skip/)[1];
  assert.equal(skip, 'chat/' + u.id);
  const [first, second] = LESSONS[u.id].warmup.forms;
  assert.ok(root.innerHTML.includes(`<mark>${first.exampleEnd}</mark>`));
  click('warmup-form', 1);
  assert.ok(root.innerHTML.includes(`<mark>${second.exampleEnd}</mark>`));

  click('warmup-next');
  assert.match(root.innerHTML, /Step 2 of 3 · When to use which/);
  press('ArrowLeft');
  assert.match(root.innerHTML, /Step 1 of 3 · How it works/);
  press('ArrowRight');
  press('Enter');
  assert.match(root.innerHTML, /Step 3 of 3 · Words/);
  assert.match(root.innerHTML, /Start Practice →/);
  click('warmup-word', 1);
  assert.equal((root.innerHTML.match(/aria-expanded="true"/g) || []).length, 1);
  click('warmup-word', 1);
  assert.equal((root.innerHTML.match(/aria-expanded="true"/g) || []).length, 0);
  assert.equal(storage.get(storageKey), before);

  click('warmup-next');
  assert.equal(context.location.hash, '#' + skip);
  handlers.hashchange();
  assertFirstTurn(u.id, 0, true);
  go('warmup/' + u.id);
  press('Escape');
  assert.equal(context.location.hash, '#');
}
console.log('All 38 active warmups, keyboard controls, and Skip passed.');

// Test legacy v3 migration preserves previously completed topics & falls back from locked N1
storage.set(storageKey, JSON.stringify({
  level: 'N1', muted: true, hideEnglish: true, last: 'n5-u2',
  completed: ['n4-u1', 'n5-u1'],
  sessions: {
    'n5-u1': { completed: true, done: false, history: [] },
    'n5-u2': { done: true, history: [{ w: 0, f: 1 }] },
    'n4-u2': { done: false, history: [{ w: 1, f: 1 }] },
  },
}));
start();
assert.equal(saved().level, 'N5');
assert.deepEqual(saved().completed, ['n4-u1', 'n5-u1', 'n5-u2']);
assert.deepEqual(saved().scenarios['n5-u1'], [0, 1, 2]);
assert.deepEqual(saved().scenarios['n5-u2'], [0, 1, 2]);
assert.equal((results().match(/class="completion-stamp"/g) || []).length, 2);
assert.match(featured(), /2 of 32 finished/);
assert.equal((featured().match(/stamp-dot is-finished/g) || []).length, 2);

// Test in-session rewind & thread menu
go('chat/n4-u2');
assertFirstTurn('n4-u2', 0, false);
click('reply', 1);
click('rewind', 0);
assertFirstTurn('n4-u2', 0, false);
click('menu');
const menuHtml = root.innerHTML.match(/<aside class="thread-menu">([\s\S]*?)<\/aside>/)[1];
assert.deepEqual([...menuHtml.matchAll(/data-act="([^"]+)"/g)].map(([, act]) => act), ['translations', 'sound']);
assert.match(menuHtml, /Show translations/);
assert.match(menuHtml, /Sound off/);
assert.match(menuHtml, /<summary>Topic words<\/summary>/);
click('translations');
assert.equal(saved().hideEnglish, false);
console.log('Legacy migration, rewind, and thread menu passed.');

// Full 3-stage minimal-chrome retention loop:
// Main (guided) -> Interleaved Warmup -> Blind Follow-up 1 (transfer) -> Follow-up 2 (pure JP recall) -> Retained Stamp
storage.set(storageKey, JSON.stringify({ level: 'N5', muted: true, hideEnglish: false, completed: [], scenarios: {}, order: [] }));
go('');
start();

// 1) Complete n5-u3 Main Chat (first N5 lesson in ROADMAP order) -> half-filled stamp, end-of-chat goes to n5-u4 Warmup
go('chat/n5-u3');
assertFirstTurn('n5-u3', 0, true);
completeScenario('n5-u3', 0);
const endingAfterU3 = root.innerHTML.match(/<div class="ending">([\s\S]*?)<\/div>/)[1];
assert.equal((endingAfterU3.match(/<a /g) || []).length, 1);
assert.match(endingAfterU3, /href="#warmup\/n5-u4"[^>]*>Next conversation →/);
assert.deepEqual(saved().scenarios['n5-u3'], [0]);
assert.equal(saved().completed.includes('n5-u3'), false);

go('');
assert.match(featured(), /0 of 32 finished/);
assert.equal((featured().match(/stamp-dot is-started/g) || []).length, 1);
assert.equal((featured().match(/stamp-dot is-finished/g) || []).length, 0);
assert.match(featured(), /Next up: Meeting the neighbors \(N5\)/);
assert.match(featured(), /href="#warmup\/n5-u4"[^>]*>Play next →/);
// Zero extra chrome on Home: no Follow-up chats section, no card-warmup, no scenario count badge
assert.doesNotMatch(results(), /Follow-up chats|followup-chapter|card-warmup|of 3 scenarios/);
const firstCardInProgress = results().match(/<article[\s\S]*?<\/article>/g).find((entry) => entry.includes('First day in class'));
assert.equal((firstCardInProgress.match(/<a /g) || []).length, 1);
assert.match(firstCardInProgress, /href="#chat\/n5-u3\/1"[^>]*>Play →/);
assert.doesNotMatch(firstCardInProgress, /class="completion-stamp"/);

// 2) Complete n5-u4 Main Chat -> interleaving automatically serves n5-u3's blind follow-up next
go('chat/n5-u4');
completeScenario('n5-u4', 0);
assert.match(root.innerHTML, /href="#chat\/n5-u3\/1"[^>]*>Next conversation →/);
go('');
assert.match(featured(), /href="#chat\/n5-u3\/1"[^>]*>Play next →/);
assert.equal((featured().match(/stamp-dot is-started/g) || []).length, 2);

// 3) Play n5-u3 Scenario 1 (Transfer: incoming shows English, 2 reply bubbles hide English before sending)
go('chat/n5-u3/1');
assertFirstTurn('n5-u3', 1, true);
const repliesBlock = root.innerHTML.match(/<div class="quick-replies[\s\S]*?<\/div>/)[0];
assert.doesNotMatch(repliesBlock, /class="translation"/);
assert.equal((repliesBlock.match(/data-act="reply"/g) || []).length, 2);
// Thread menu on follow-up includes Review warmup returning to this scenario
click('menu');
const followupMenu = root.innerHTML.match(/<aside class="thread-menu">([\s\S]*?)<\/aside>/)[1];
assert.match(followupMenu, /href="#warmup\/n5-u3\/1"[^>]*>Review warmup<\/a>/);
go('warmup/n5-u3/1');
assert.match(root.innerHTML, /class="warmup-skip" href="#chat\/n5-u3\/1">Skip/);
go('chat/n5-u3/1');
completeScenario('n5-u3', 1);
assert.match(root.innerHTML, /href="#chat\/n5-u4\/1"[^>]*>Next conversation →/);
assert.deepEqual(saved().scenarios['n5-u3'], [0, 1]);
assert.equal(saved().completed.includes('n5-u3'), false);

// 4) Interleave remaining transfer scenarios of n5-u3 and n5-u4 up to n5-u3's final recall scenario
const u3Last = LESSONS['n5-u3'].scenarios.length - 1;
for (let si = 1; si < u3Last; si++) {
  go(`chat/n5-u4/${si}`);
  completeScenario('n5-u4', si);
  assert.match(root.innerHTML, new RegExp(`href="#chat\\/n5-u3\\/${si + 1}"[^>]*>Next conversation →`));
  if (si + 1 < u3Last) {
    go(`chat/n5-u3/${si + 1}`);
    assertFirstTurn('n5-u3', si + 1, true);
    completeScenario('n5-u3', si + 1);
  }
}

// 5) Play n5-u3 final scenario (Recall: all English hidden by default, exact same 2 clean 1-tap reply bubbles)
go(`chat/n5-u3/${u3Last}`);
assertFirstTurn('n5-u3', u3Last, false);
// Local translation lifeline inside recall does not overwrite global preference
click('menu');
assert.match(root.innerHTML, /Show translations/);
click('translations');
assert.equal(root.innerHTML.includes('class="translation"'), true);
assert.equal(saved().hideEnglish, false);
click('menu');
click('translations');
assert.equal(root.innerHTML.includes('class="translation"'), false);
completeScenario('n5-u3', u3Last);
assert.deepEqual(
  saved().scenarios['n5-u3'],
  LESSONS['n5-u3'].scenarios.map((_, i) => i),
);
assert.ok(saved().completed.includes('n5-u3'));
assert.match(root.innerHTML, new RegExp(`href="#chat\\/n5-u4\\/${u3Last}"[^>]*>Next conversation →`));

go('');
assert.match(featured(), /1 of 32 finished/);
assert.equal((featured().match(/stamp-dot is-finished/g) || []).length, 1);
assert.equal((featured().match(/stamp-dot is-started/g) || []).length, 1);
const firstCardDone = results().match(/<article[\s\S]*?<\/article>/g).find((entry) => entry.includes('First day in class'));
assert.match(firstCardDone, /<\/h3>\s*<span class="completion-stamp" role="img" aria-label="Completed"><span lang="ja">済<\/span><\/span>/);
assert.match(firstCardDone, /href="#warmup\/n5-u3"[^>]*>Play →/);
assert.doesNotMatch(firstCardDone, /✓/);

// 6) Verify N2 completion never spills into locked N1
storage.set(storageKey, JSON.stringify({
  level: 'N2', muted: true, hideEnglish: false,
  completed: ['n2-u1'], scenarios: { 'n2-u1': [0, 1, 2], 'n2-u2': [0, 1] }, order: ['n2-u1', 'n2-u2'],
}));
start();
go('chat/n2-u2/2');
completeScenario('n2-u2', 2);
assert.doesNotMatch(root.innerHTML, /#warmup\/n1/);
assert.match(root.innerHTML, /href="#"[^>]*>All conversations →/);
console.log('Minimal-chrome 3-stage retention loop, interleaved scheduling, progressive fade, N1 boundary, and stamps passed.');

// Test replay in recall mode keeps translations hidden by default
go('chat/n5-u1/2');
completeScenario('n5-u1', 2);
click('replay');
assertFirstTurn('n5-u1', 2, false);

// Word hover preserves layout & clears bubble translation when below
go('chat/n2-u2');
let popup = null;
const conversationBeforeHover = root.innerHTML;
context.document.documentElement = { clientWidth: 390, clientHeight: 844 };
context.document.createElement = () => ({
  style: {},
  offsetWidth: 130,
  offsetHeight: 60,
  setAttribute() {},
  addEventListener() {},
  contains() { return false; },
  remove() { popup = null; },
});
const anchor = {
  dataset: { token: '0' },
  classList: { add() {}, remove() {} },
  setAttribute() {},
  removeAttribute() {},
  getBoundingClientRect: () => ({ top: 84, bottom: 110, left: 22, width: 55 }),
  closest(selector) {
    if (selector === '.speech, .thread-tail') return { append: (element) => (popup = element) };
    if (selector === '.thread') return { getBoundingClientRect: () => ({ top: 60 }) };
    if (selector === '.pd-bubble') return { getBoundingClientRect: () => ({ bottom: 136 }) };
    return this;
  },
};
handlers.pointerover({ target: anchor, pointerType: 'mouse' });
assert.match(popup.innerHTML, /こうしょうが/);
assert.equal(popup.style.top, '143px'); // clears bubble's 136px bottom + 7px gap!
assert.equal(root.innerHTML, conversationBeforeHover);
handlers.keydown({ key: 'Escape' });
assert.equal(popup, null);
console.log('Word hover clears translation line and preserves layout.');
