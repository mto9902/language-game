import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { UNITS, ROADMAP } from '../src/curriculum.js';
import { LESSONS, exchange, ROMAJI } from '../src/lessons.js';

let paths = 0,
  turns = 0;
for (const u of UNITS) {
  const l = LESSONS[u.id];
  assert.ok(l, u.id);
  const { forms, moments } = l.warmup;
  assert.equal(forms.length, u.id === 'n5-u1' ? 3 : 2, u.id);
  assert.equal(moments.length, 2, u.id);
  assert.equal(u.teachVocab.vocabItems.length, 6, u.id);
  turns += l.turns.length;
  const replies = new Set();
  function walk(h) {
    if (h.length === l.turns.length) {
      paths++;
      return;
    }
    const t = l.turns[h.length](h);
    assert.equal(t.forms.length, 2);
    for (let w = 0; w < t.words.length; w++)
      for (let f = 0; f < t.forms.length; f++) {
        const e = exchange(t, w, f);
        replies.add(e.player.jp);
        assert.ok(e.why && t.forms[f].note);
        for (const msg of [t.incoming, e.player, e.reaction]) {
          assert.ok(msg.jp && msg.en && !msg.en.includes('@'), msg.jp);
          for (const x of msg.tokens) {
            assert.ok(x.jp && x.en && x.reading, JSON.stringify(x));
            if (u.level === 'N5') assert.ok(ROMAJI[x.reading], x.reading);
          }
        }
        walk([...h, { w, f }]);
      }
  }
  walk([]);
  for (const f of forms) {
    assert.ok(f.label && f.slot && f.attach && f.feel && f.exampleEn);
    assert.ok(replies.has(f.exampleStem + f.exampleEnd + (f.exampleAfter ?? '')), `${u.id} formula`);
  }
  for (const m of moments) {
    assert.ok(m.tag && m.prompt && m.caption);
    assert.ok(replies.has(m.stem + m.end + (m.after ?? '')), `${u.id} mini-dialogue`);
  }
}
console.log(UNITS.length, 'topics,', turns, 'turns,', paths, 'complete paths');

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
function assertFirstTurn(id, withEnglish = true) {
  const opening = LESSONS[id].turns[0]([]).incoming;
  assert.doesNotMatch(root.innerHTML, /data-sent=|Conversation complete|Tap a reply to send it/);
  assert.match(root.innerHTML, /data-act="reply"/);
  for (const token of opening.tokens) assert.ok(root.innerHTML.includes(token.jp), token.jp);
  assert.equal(root.innerHTML.includes('class="translation"'), withEnglish);
}
function complete(id) {
  for (let i = 0; i < LESSONS[id].turns.length; i++) {
    click('reply', i % 2);
    assert.ok(root.innerHTML.includes(`data-sent="${i}"`));
  }
  assert.match(root.innerHTML, /data-act="replay"[^>]*>Replay<\/button>/);
  assert.doesNotMatch(root.innerHTML, /Conversation complete|data-act="reply"/);
}

start();
assert.match(root.innerHTML, /href="#">kotoba<\/a>/);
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
assert.match(featured(), /title="At Mika’s café"/);
assert.match(featured(), /Mika/);
assert.match(featured(), /#warmup\/n5-u1/);
go('');
assert.match(featured(), /#warmup\/n5-u1/);
click('level', 'N1');
assert.match(featured(), /#warmup\/n5-u1/);
assert.match(featured(), />N1 STAMPS</);
assert.equal((featured().match(/class="stamp-dot\b/g) || []).length, 80);
click('level', 'N3');
assert.match(featured(), /#warmup\/n5-u1/);
assert.match(featured(), />N3 STAMPS</);
assert.doesNotMatch(featured(), /N5 STAMPS/);
assert.equal((featured().match(/class="stamp-dot\b/g) || []).length, 62);
assert.equal(nodes['#directory-title'].textContent, 'N3 Conversations');
assert.match(results(), /<span class="chapter-title">Subtext &amp; Conclusions/);
assert.match(results(), /<span class="chapter-title">Deadlines, Timing &amp; Mishaps/);
click('level', 'N5');
assert.equal(nodes['#directory-title'].textContent, 'N5 Conversations');
assert.match(root.innerHTML, /placeholder="Search topics, words, or grammar\.\.\."/);
assert.match(results(), /Everyday survival/);
assert.doesNotMatch(results(), /85 points planned/);
assert.equal((results().match(/<details class="conversation-chapter"/g) || []).length, 6);
assert.equal((results().match(/<details class="conversation-chapter" open>/g) || []).length, 1);
assert.doesNotMatch(results(), /coming soon|\d+ ready|class="status-pill"/i);
assert.match(results(), /<svg class="chapter-chevron"/);
assert.equal((results().match(/<a /g) || []).length, 2);
const cards = results().match(/<article[\s\S]*?<\/article>/g);
assert.equal(cards.length, 32);
const playable = cards.filter((card) => card.includes('href="#warmup/'));
assert.equal(playable.length, 2);
playable.forEach((card, i) => {
  const u = UNITS.filter((u) => u.level === 'N5')[i];
  assert.equal((card.match(/Play →/g) || []).length, 1);
  assert.equal((card.match(/<a /g) || []).length, 1);
  assert.ok(card.includes(`href="#warmup/${u.id}"`));
  assert.ok(card.includes(LESSONS[u.id].focus));
  assert.ok(card.includes(u.summary));
  assert.ok(card.includes('dark card-play'));
  assert.doesNotMatch(card, /class="level-tag"/);
  assert.doesNotMatch(card, /class="gloss"|class="completion-stamp"|<details>/);
});
assert.match(results(), /<h3>は vs. が<\/h3>/);
assert.equal(cards.filter((card) => card.includes('class="planned-card"') && !card.includes('<a ')).length, 30);
for (const value of ['妥協案', 'だきょうあん', 'ダキョウアン', 'dakyouan', 'dakyōan', 'compromise plan']) {
  search(value);
  assert.equal(featured(), '');
  assert.equal(nodes['#directory-title'].textContent, 'Search results');
  assert.match(results(), /#warmup\/n2-u2/);
  assert.match(results(), /<details class="conversation-chapter" open>/);
  assert.match(results(), /class="level-tag">N2/);
  assert.match(results(), /class="gloss"/);
}
search('を余儀なくされる');
assert.match(results(), /#warmup\/n1-u1/);
search('ざるを得ない');
assert.match(results(), /〜ざるを得ない vs. 〜に越したことはない/);
assert.match(results(), /class="planned-card"/);
assert.match(results(), /<details class="conversation-chapter" open>/);
assert.doesNotMatch(results(), /href="#warmup/);
search('');
assert.doesNotMatch(results(), /class="gloss"/);
console.log('Home actions, topic cards, and cross-level search passed.');

for (const u of UNITS) {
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
  assert.match(root.innerHTML, /data-act="warmup-step" data-v="1"[^>]*aria-current="step">●/);
  assert.equal((root.innerHTML.match(/class="warmup-panel warmup-moment"/g) || []).length, 2);
  press('ArrowLeft');
  assert.match(root.innerHTML, /Step 1 of 3 · How it works/);
  press('ArrowRight');
  press('Enter');
  assert.match(root.innerHTML, /Step 3 of 3 · Words/);
  assert.match(root.innerHTML, /data-act="warmup-step" data-v="2"[^>]*aria-current="step">●/);
  assert.match(root.innerHTML, /Start Practice →/);
  assert.equal((root.innerHTML.match(/data-act="warmup-word"/g) || []).length, 6);
  assert.equal((root.innerHTML.match(/aria-expanded="true"/g) || []).length, 0);
  click('warmup-word', 1);
  assert.equal((root.innerHTML.match(/aria-expanded="true"/g) || []).length, 1);
  click('warmup-step', 0);
  assert.match(root.innerHTML, /Step 1 of 3 · How it works/);
  assert.ok(root.innerHTML.includes(`<mark>${second.exampleEnd}</mark>`));
  click('warmup-step', 1);
  assert.match(root.innerHTML, /Step 2 of 3 · When to use which/);
  click('warmup-step', 2);
  assert.match(root.innerHTML, /Step 3 of 3 · Words/);
  assert.equal((root.innerHTML.match(/aria-expanded="true"/g) || []).length, 1);
  click('warmup-word', 1);
  assert.equal((root.innerHTML.match(/aria-expanded="true"/g) || []).length, 0);
  assert.equal(storage.get(storageKey), before);

  click('warmup-next');
  assert.equal(context.location.hash, '#' + skip);
  handlers.hashchange();
  assertFirstTurn(u.id);
  go('warmup/' + u.id);
  assert.match(root.innerHTML, /Step 1 of 3 · How it works/);
  click('warmup-next');
  start();
  assert.match(root.innerHTML, /Step 1 of 3 · How it works/);
  go(skip);
  assertFirstTurn(u.id);
  go('warmup/' + u.id);
  press('Escape');
  assert.equal(context.location.hash, '#');
}
go('warmup/n5-u1');
click('warmup-form', 2);
assert.match(root.innerHTML, /<mark>をください<\/mark>/);
assert.match(root.innerHTML, /Could I have the menu, please\?/);
go('chat/n5-u1');
click('reply', 0);
click('reply', 0);
assert.match(root.innerHTML, /Make a polite request/);
assert.match(root.innerHTML, /<strong[^>]*>をください<\/strong>/);
go('warmup/unknown');
assert.match(root.innerHTML, /Search topics, words, or grammar/);
console.log('All ten warmups, step buttons, grammar and word toggles, keyboard controls, Skip, and fresh starts passed.');

storage.set(storageKey, JSON.stringify({
  level: 'N5', muted: true, hideEnglish: true, last: 'n5-u2',
  completed: ['n4-u1', 'n5-u1'],
  sessions: {
    'n5-u1': { completed: true, done: false, history: [] },
    'n5-u2': { done: true, history: [{ w: 0, f: 1 }] },
    'n4-u2': { done: false, history: [{ w: 1, f: 1 }] },
  },
  practice: { 'n5-u1': { runs: 3 } },
}));
start();
assert.deepEqual(saved(), {
  level: 'N5', muted: true, hideEnglish: true, completed: ['n4-u1', 'n5-u1', 'n5-u2'],
});
assert.equal((results().match(/class="completion-stamp"/g) || []).length, 2);
assert.match(featured(), /2 of 32 finished/);
assert.equal((featured().match(/stamp-dot is-finished/g) || []).length, 2);
assert.match(featured(), /#warmup\/n4-u2/);
go('chat/n4-u2');
assertFirstTurn('n4-u2', false);
const afterOpening = storage.get(storageKey);
click('reply', 1);
assert.match(root.innerHTML, /What did you miss/);
assert.match(root.innerHTML, /<strong[^>]*>終電<\/strong><span[^>]*>を逃しちゃった/);
assert.match(root.innerHTML, /<strong[^>]*>バス<\/strong><span[^>]*>を逃しちゃった/);
assert.equal(storage.get(storageKey), afterOpening);
click('rewind', 0);
assertFirstTurn('n4-u2', false);
assert.equal(storage.get(storageKey), afterOpening);
click('reply', 1);
go('');
assert.match(featured(), /1 of 48 finished/);
assert.equal((results().match(/class="completion-stamp"/g) || []).length, 1);
go('chat/n4-u2');
assertFirstTurn('n4-u2', false);
click('reply', 1);
start();
assertFirstTurn('n4-u2', false);
click('menu');
let menu = root.innerHTML.match(/<aside class="thread-menu">([\s\S]*?)<\/aside>/)[1];
assert.deepEqual([...menu.matchAll(/data-act="([^"]+)"/g)].map(([, act]) => act), ['translations', 'sound']);
assert.match(menu, /Show translations/);
assert.match(menu, /Sound off/);
assert.match(menu, /<summary>Topic words<\/summary>/);
assert.doesNotMatch(menu, /<a |Change last reply|Play again/);
click('translations');
assert.equal(saved().hideEnglish, false);
console.log('Migration, fresh navigation and reload, in-session rewind, and thread menu passed.');

storage.set(storageKey, JSON.stringify({ level: 'N5', muted: true, hideEnglish: false, completed: [] }));
go('');
start();
for (const [i, u] of UNITS.entries()) {
  go('chat/' + u.id);
  assertFirstTurn(u.id);
  complete(u.id);
  const next = UNITS[i + 1];
  assert.ok(root.innerHTML.includes(next ? `href="#chat/${next.id}">Next conversation →` : 'href="#">All conversations →'));
  assert.ok(saved().completed.includes(u.id));
  go('');
  const card = results().match(/<article[\s\S]*?<\/article>/g).find((entry) => entry.includes(`#warmup/${u.id}"`));
  assert.match(card, /<\/h3>\s*<span class="completion-stamp" role="img" aria-label="Completed"><span lang="ja">済<\/span><\/span>/);
  assert.doesNotMatch(card, /✓/);
  const finished = UNITS.filter((unit) => unit.level === u.level && saved().completed.includes(unit.id)).length;
  assert.ok(featured().includes(`${finished} of ${ROADMAP[u.level].target} finished`));
  if (next) assert.ok(featured().includes(`href="#warmup/${next.id}"`));
  go('chat/' + u.id);
  assertFirstTurn(u.id);
}
for (const hideEnglish of [false, true]) {
  if (saved().hideEnglish !== hideEnglish) click('translations');
  complete(UNITS.at(-1).id);
  const beforeReplay = storage.get(storageKey);
  const chatHash = context.location.hash;
  click('replay');
  assert.equal(context.location.hash, chatHash);
  assert.equal(storage.get(storageKey), beforeReplay);
  assertFirstTurn(UNITS.at(-1).id, !hideEnglish);
}
click('translations');
assert.deepEqual(saved().completed, UNITS.map((u) => u.id));
assert.deepEqual(Object.keys(saved()), ['level', 'muted', 'hideEnglish', 'completed']);
go('');
assert.match(featured(), /2 of 80 finished/);
assert.match(featured(), /Play again →/);
console.log('Completion marks, next conversation, and replay with either translation setting passed.');

// A word hover adds an overlay while leaving the transcript markup alone.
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
  contains() {
    return false;
  },
  remove() {
    popup = null;
  },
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
    return this;
  },
};
handlers.pointerover({ target: anchor, pointerType: 'mouse' });
assert.match(popup.innerHTML, /こうしょうが/);
assert.match(popup.innerHTML, /the negotiations/);
assert.equal(popup.style.top, '117px');
assert.equal(root.innerHTML, conversationBeforeHover);
handlers.keydown({ key: 'Escape' });
assert.equal(popup, null);
console.log('Word hover preserves the chat layout and stays clear of the header.');

// Suggested replies preview the grammar without sending the reply.
go('chat/n1-u1');
const suggested = root.innerHTML.match(/<strong class="pd-token" data-token="(\d+)">を余儀なくされました/);
assert.ok(suggested);
anchor.dataset.token = suggested[1];
const beforeReplyHover = root.innerHTML;
handlers.pointerover({ target: anchor, pointerType: 'mouse' });
assert.match(popup.innerHTML, /をよぎなくされました/);
assert.match(popup.innerHTML, /was forced into/);
assert.equal(root.innerHTML, beforeReplyHover);
handlers.keydown({ key: 'Escape' });
handlers.click({ target: anchor, pointerType: 'touch', detail: 1 });
assert.match(popup.innerHTML, /was forced into/);
assert.equal(root.innerHTML, beforeReplyHover);
handlers.keydown({ key: 'Escape' });
click('reply', 0);
assert.match(root.innerHTML, /data-sent="0"/);
console.log('Suggested replies support lookup before sending.');
