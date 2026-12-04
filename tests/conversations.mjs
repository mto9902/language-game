import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { UNITS } from '../src/curriculum.js';
import { LESSONS, exchange, ROMAJI } from '../src/lessons.js';

let paths = 0,
  turns = 0;
for (const u of UNITS) {
  const l = LESSONS[u.id];
  assert.ok(l, u.id);
  turns += l.turns.length;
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
}
console.log(UNITS.length, 'topics,', turns, 'turns,', paths, 'complete paths');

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
assert.equal((featured().match(/Play →/g) || []).length, 1);
assert.equal((featured().match(/<a /g) || []).length, 1);
assert.match(featured(), /Mika/);
const cards = results().match(/<article[\s\S]*?<\/article>/g);
assert.equal(cards.length, UNITS.filter((u) => u.level === 'N5').length);
cards.forEach((card, i) => {
  const u = UNITS.filter((u) => u.level === 'N5')[i];
  assert.equal((card.match(/Play →/g) || []).length, 1);
  assert.equal((card.match(/<a /g) || []).length, 1);
  assert.ok(card.includes(LESSONS[u.id].focus));
  assert.ok(card.includes(u.teachVocab.vocabItems.map((x) => x.chunk).join(' · ')));
  assert.doesNotMatch(card, /class="gloss"|<details>/);
});
for (const value of ['妥協案', 'だきょうあん', 'ダキョウアン', 'dakyouan', 'dakyōan', 'compromise plan']) {
  search(value);
  assert.equal(featured(), '');
  assert.match(results(), /#chat\/n2-u2/);
  assert.match(results(), /class="gloss"/);
}
search('を余儀なくされる');
assert.match(results(), /#chat\/n1-u1/);
search('');
assert.doesNotMatch(results(), /class="gloss"/);
console.log('Home actions, topic cards, and cross-level search passed.');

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
assert.equal((results().match(/✓/g) || []).length, 2);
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
assert.equal((results().match(/✓/g) || []).length, 1);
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
  const card = results().match(/<article[\s\S]*?<\/article>/g).find((entry) => entry.includes(`#chat/${u.id}"`));
  assert.match(card, /aria-label="Completed">✓/);
  if (next?.level === u.level) assert.match(featured(), new RegExp('#chat/' + next.id));
  go('chat/' + u.id);
  assertFirstTurn(u.id);
}
for (const hideEnglish of [false, true]) {
  if (saved().hideEnglish !== hideEnglish) click('translations');
  complete(UNITS.at(-1).id);
  const beforeReplay = storage.get(storageKey);
  click('replay');
  assert.equal(storage.get(storageKey), beforeReplay);
  assertFirstTurn(UNITS.at(-1).id, !hideEnglish);
}
click('translations');
assert.deepEqual(saved().completed, UNITS.map((u) => u.id));
assert.deepEqual(Object.keys(saved()), ['level', 'muted', 'hideEnglish', 'completed']);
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
