import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { UNITS } from '../src/curriculum.js';
import { LESSONS, exchange, ROMAJI } from '../src/lessons.js';

let paths = 0,
  turns = 0,
  scenes = 0;
for (const u of UNITS) {
  const l = LESSONS[u.id];
  assert.ok(l, u.id);
  turns += l.turns.length;
  for (const scene of u.pools.flat()) {
    assert.equal(scene.choices.filter((c) => c.correct).length, 1);
    scenes++;
  }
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
console.log(UNITS.length, 'topics,', turns, 'turns,', paths, 'complete paths,', scenes, 'quiz scenes');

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
start();
assert.match(nodes['#featured'].innerHTML, /Mika/);
// An old draft picked the card. Only sent messages should carry over.
storage.set('kotoba_chat_v3', JSON.stringify({ sessions: { 'n4-u2': { history: [], w: 1, f: 1 } } }));
start();
go('chat/n4-u2');
assert.doesNotMatch(
  root.innerHTML,
  /Keep chatting|Try this wording|How it came across|pd-chat-stage|send-arrow|data-act="pick"/,
);
assert.match(root.innerHTML, /財布<\/span><strong[^>]*>を忘れた<\/strong>/);
assert.match(root.innerHTML, /財布<\/span><strong[^>]*>を忘れちゃった<\/strong>/);
click('reply', 1);
assert.match(root.innerHTML, /What did you miss/);
assert.match(root.innerHTML, /<strong[^>]*>終電<\/strong><span[^>]*>を逃しちゃった/);
assert.match(root.innerHTML, /<strong[^>]*>バス<\/strong><span[^>]*>を逃しちゃった/);
start();
assert.match(root.innerHTML, /What did you miss/);
click('reply', 1);
assert.match(root.innerHTML, /I went and missed the bus!/);
click('rewind', 0);
assert.match(root.innerHTML, /Say what you forgot/);
go('chat/n5-u1');
click('reply', 1);
assert.match(root.innerHTML, /out of coffee/);
start();
assert.match(root.innerHTML, /out of coffee/);
click('menu');
assert.match(root.innerHTML, /Change last reply/);
click('rewind', 0);
click('reply', 0);
assert.match(root.innerHTML, /out of tea/);
// Restore progress from the former two-column UI, paused after a reply.
storage.set(
  'kotoba_chat_v3',
  JSON.stringify({ sessions: { 'n5-u1': { history: [{ w: 0, f: 1 }], sent: true, w: 0, f: 1 } } }),
);
start();
assert.match(root.innerHTML, /out of tea/);
for (const u of UNITS) {
  go('chat/' + u.id);
  if (u.id === 'n5-u1') click('rewind', 0);
  for (let i = 0; i < LESSONS[u.id].turns.length; i++) {
    click('reply', i % 2);
    assert.match(root.innerHTML, /data-sent=/);
  }
  assert.match(root.innerHTML, /Conversation complete/);
  go('build/' + u.id);
  for (let i = 0; i < LESSONS[u.id].turns.length; i++) {
    click('reveal');
    let target = root.innerHTML.match(/Hide answer<\/button> ([^<]+)/)[1];
    const tiles = [...root.innerHTML.matchAll(/data-act="tile" data-v="(\d+)"[^>]*>([^<]+)</g)];
    function solve(rest, list) {
      if (!list.length) return rest ? '' : [];
      for (const tile of list)
        if (rest.startsWith(tile[2])) {
          const result = solve(
            rest.slice(tile[2].length),
            list.filter((x) => x !== tile),
          );
          if (result) return [tile[1], ...result];
        }
    }
    for (const n of solve(target, tiles)) click('tile', n);
    click('check');
    assert.match(root.innerHTML, /Next scene|Finish practice/);
    click('check');
  }
  assert.match(root.innerHTML, /Practice complete/);
  for (let pool = 0; pool < u.pools.length; pool++) {
    go('quiz/' + u.id);
    for (const unused of u.pools[pool]) {
      const a = u.pools.flat().find((x) => root.innerHTML.includes('>' + x.title + '</h1>'));
      const answer = a.choices.find((c) => c.correct).jp;
      const buttons = Array.from(
        root.innerHTML.matchAll(/data-act="select" data-v="(\d+)"[^>]*>(.*?)<\/button>/g),
        ([, id, body]) => [body, id, body.split('<span class="touch-send">')[0].replace(/<[^>]+>/g, '')],
      );
      click('select', buttons.find((x) => x[2] !== answer)[1]);
      click('select', buttons.find((x) => x[2] === answer)[1]);
      assert.match(root.innerHTML, /Next scene|Finish practice/);
      click('check');
    }
    assert.match(root.innerHTML, /Practice complete/);
  }
}
console.log('Resume, rewind, comparison, completion, reconstruction and quiz retries passed.');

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
click('rewind', 0);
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
