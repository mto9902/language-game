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
  const target = { dataset: { act, v: String(v) }, matches: () => false, closest: () => target };
  handlers.click({ target });
}
start();
assert.match(nodes['#featured'].innerHTML, /Mika/);
go('chat/n5-u1');
assert.doesNotMatch(root.innerHTML, /Keep chatting|Try this wording|How it came across|pd-chat-stage/);
click('pick', 'w');
assert.match(root.innerHTML, /Other wordings/);
click('w', 1);
click('f', 1);
click('send');
assert.match(root.innerHTML, /out of coffee/);
assert.match(root.innerHTML, /Choose an ending/);
start();
assert.match(root.innerHTML, /out of coffee/);
click('menu');
assert.match(root.innerHTML, /Change last reply/);
click('rewind', 0);
click('w', 0);
click('f', 0);
click('send');
assert.match(root.innerHTML, /out of tea/);
click('pick', 'w');
assert.match(root.innerHTML, /mizu/);
click('pick', 'f');
assert.match(root.innerHTML, /Other wordings/);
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
    click('w', 1);
    click('f', i % 2);
    click('send');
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
      const buttons = [
        ...root.innerHTML.matchAll(/data-act="select" data-v="(\d+)"[^>]*>.*?lang="ja">([^<]+)/g),
      ];
      click('select', buttons.find((x) => x[2] !== answer)[1]);
      click('select', buttons.find((x) => x[2] === answer)[1]);
      assert.match(root.innerHTML, /Next scene|Finish practice/);
      click('check');
    }
    assert.match(root.innerHTML, /Practice complete/);
  }
}
console.log('Resume, rewind, comparison, completion, reconstruction and quiz retries passed.');
