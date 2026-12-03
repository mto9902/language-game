import { UNITS } from './curriculum.js';
import { LESSONS, exchange, ROMAJI } from './lessons.js';
import { LEXICON, renderTokenizedJapanese } from './dictionary.js';
import { renderPortraitSvg, PD_ICONS } from './graphics.js';
import { playClickTone } from './audio.js';

const app = document.getElementById('app');
const levels = ['N5', 'N4', 'N3', 'N2', 'N1'];
const esc = (s) =>
  String(s ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
function read(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) || {};
  } catch {
    return {};
  }
}
const old = read('kotoba_roadmap_v2');
const progress = {
  level: old.selectedLevel || 'N5',
  sessions: {},
  practice: {},
  seen: {},
  words: {},
  ...read('kotoba_chat_v3'),
};
function save() {
  try {
    localStorage.setItem('kotoba_chat_v3', JSON.stringify(progress));
  } catch {}
}
function shuffle(items) {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
const fresh = () => ({ history: [], sent: false, w: 0, f: 0, done: false });
let mode,
  unit,
  lesson,
  s,
  quiz,
  help = null,
  word = null,
  query = '',
  timer,
  modeHome = 'learn',
  filter = 'all';
const normalize = (x) =>
  x
    .normalize('NFKD')
    .replace(/[\u0304]/g, '')
    .normalize('NFC')
    .toLowerCase()
    .replace(/[〜~～\s]/g, '');
const btn = (action, label, cls = 'link', value = '', extra = '') =>
  `<button class="${cls}" data-act="${action}" data-v="${esc(value)}" ${extra}>${label}</button>`;
const link = (path, label, cls = 'link') => `<a class="${cls}" href="#${path}">${label}</a>`;
const pressed = (b) => `aria-pressed="${!!b}"`;
const icon = (k) => `<span class="pd-nav-icon" aria-hidden="true">${PD_ICONS[k]}</span>`;
const getTurn = (i) => lesson.turns[i](s.history.slice(0, i));
const pos = () => s.history.length - Number(s.sent);
const current = () => getTurn(pos());
// Fade familiar grammar independently. New vocabulary always gets a gloss.
const showing = () =>
  help ?? (s.sent ? !s.history[pos()].faded : !current().forms.every((x) => progress.seen[x.jp]));
const reading = (x) =>
  unit.level === 'N5' && ROMAJI[x.reading]
    ? ROMAJI[x.reading] + ' · '
    : x.reading === x.jp
      ? ''
      : x.reading + ' · ';
const vocabularyHelp = (x) => help === true || (help !== false && (!progress.words[x.jp] || showing()));
const done = (id) => progress.sessions[id]?.completed;
const nameFor = (id) =>
  progress.sessions[id]?.done ? 'Review chat' : progress.sessions[id] ? 'Resume chat' : 'Start chat';
const practiceCount = (id) => (old.stepStatus?.[id]?.step3Count || 0) + (progress.practice[id]?.runs || 0);

// The directory indexes actual dialogue, including words encountered in other units.
const catalog = UNITS.map((u) => {
  const l = LESSONS[u.id],
    words = [],
    grammar = [],
    seen = new Set();
  const add = (list, t) => {
    if (!seen.has(t.jp)) {
      seen.add(t.jp);
      list.push(t);
    }
  };
  const variants = [[{ w: 0, f: 0 }], [{ w: 1, f: 0 }]];
  for (const h of variants)
    for (const make of l.turns) {
      const t = make(h);
      t.words.forEach((x) => add(words, x));
      t.forms.forEach((x) => add(grammar, x));
      t.incoming.tokens.forEach((x) => add(words, x));
      t.words.forEach((_, w) =>
        t.forms.forEach((_, f) => exchange(t, w, f).reaction.tokens.forEach((x) => add(words, x))),
      );
    }
  const vocab = u.teachVocab.vocabItems.map((x) => ({ jp: x.chunk, reading: x.reading, en: x.gloss }));
  const index = (list) =>
    normalize(list.map((t) => [t.jp, t.reading, ROMAJI[t.reading] || '', t.en].join(' ')).join(' '));
  return {
    u,
    l,
    vocab,
    words,
    grammar,
    v: index([...vocab, ...words]),
    g: normalize(l.focus + u.grammarRowDetail) + index(grammar),
  };
});
function home() {
  return `<nav class="pd-navbar"><div class="pd-navbar-inner"><a class="pd-brand" href="#learn">kotoba</a>
    <div class="modes">${['learn', 'practice'].map((m) => link(m, icon(m === 'learn' ? 'sparkles' : 'grid') + m[0].toUpperCase() + m.slice(1), 'pd-nav-btn ' + (modeHome === m ? 'active' : ''))).join('')}</div>
    ${soundButton()}</div></nav>
    <main class="pd-roadmap-shell">
    <div class="pd-level-strip" aria-label="JLPT level">${levels.map((l) => btn('level', l, 'pd-level-tab ' + (l === progress.level && !query ? 'is-here' : ''), l, pressed(l === progress.level && !query))).join('')}</div>
    <div id="featured"></div>
    <div class="finder"><h1>${modeHome === 'learn' ? 'Find a conversation' : 'Practice by topic'}</h1>
    <input id="search" type="search" placeholder="Search all levels, e.g. 紅茶 or がいい" aria-label="Search all levels" value="${esc(query)}"></div>
    <div class="filters">${['all', 'grammar', 'vocabulary'].map((f) => btn('filter', f[0].toUpperCase() + f.slice(1), 'pd-level-tab ' + (filter === f ? 'is-here' : ''), f, pressed(filter === f))).join('')}</div>
    <div id="results"></div></main>`;
}
function directory() {
  const learn = modeHome === 'learn',
    q = normalize(query.trim());
  const list = catalog.filter(({ u, l, v, g }) =>
    q
      ? (filter !== 'grammar' && v.includes(q)) ||
        (filter !== 'vocabulary' && g.includes(q)) ||
        normalize(u.level + u.title + l.title + l.who).includes(q)
      : u.level === progress.level,
  );
  const pick =
    list.find(
      ({ u }) => u.id === progress.last && progress.sessions[u.id] && !progress.sessions[u.id].done,
    ) ||
    list.find(({ u }) => (learn ? !done(u.id) : !practiceCount(u.id))) ||
    list[0];
  let hero = '';
  if (!q && pick) {
    const { u, l } = pick,
      opening = l.turns[0]([]).incoming;
    hero = `<section class="pd-upnext-hero"><div><h2 class="pd-upnext-title">${learn ? l.title : 'Practice Japanese'}</h2>
      <p class="pd-upnext-desc">${learn ? `Chat with ${l.who}. Try different replies and see how the conversation changes.<br><strong lang="ja">${l.focus}</strong>` : 'Choose a reply in a new situation, or put a Japanese sentence back together. You can practice any topic.'}</p>
      ${learn ? link('chat/' + u.id, nameFor(u.id) + ' →', 'pd-upnext-cta') : link('quiz/' + u.id, 'Practice replies →', 'pd-upnext-cta')}
      ${learn ? '' : `<div class="pd-upnext-skips">${link('build/' + u.id, 'Rebuild sentences', 'pd-upnext-skip-btn')}</div>`}
      </div><a class="preview" href="#${learn ? 'chat' : 'quiz'}/${u.id}" aria-label="Open ${esc(l.title)}"><div class="pd-lcd-hud-text">${learn ? l.who : l.title} · JLPT ${u.level}</div>
      <div class="pd-msg-row"><div class="pd-portrait-box">${renderPortraitSvg(l.character, 'happy')}</div><div class="pd-bubble" lang="ja">${learn ? opening.jp : u.pools[0][0].incoming}</div></div></a></section>`;
  }
  app.querySelector('#featured').innerHTML = hero;
  app.querySelector('#results').innerHTML = `<div class="pd-unit-list">${
    list
      .map(({ u, l, vocab, words, grammar }) => {
        const id = u.id,
          count = practiceCount(id);
        const hits = [...words, ...grammar]
          .filter((t) => q && normalize(t.jp + t.reading + (ROMAJI[t.reading] || '') + t.en).includes(q))
          .slice(0, 3);
        const gloss = (t) => `<div><b lang="ja">${t.jp}</b> <span>${t.reading}</span> · ${t.en}</div>`;
        return `<article class="pd-unit-card"><div class="topic-title"><span class="level-tag">${u.level}</span><h2>${l.title}</h2>${learn && done(id) ? '<strong>✓ Finished</strong>' : ''}</div>
    ${filter !== 'vocabulary' ? `<p class="patterns" lang="ja">${l.focus}</p>` : ''}
    ${filter !== 'grammar' ? `<p>${vocab.map((x) => x.jp).join(' · ')}</p>` : ''}
    ${hits.length ? `<div class="gloss">${hits.map(gloss).join('')}</div>` : ''}
    ${filter !== 'all' ? `<details><summary>See ${filter} meanings</summary><div class="gloss">${(filter === 'grammar' ? grammar : vocab).map(gloss).join('')}</div></details>` : ''}
    <div class="actions">${learn ? link('chat/' + id, nameFor(id) + ' →', 'dark') : link('quiz/' + id, 'Choose replies →', 'dark') + link('build/' + id, 'Rebuild sentences')}
    ${learn ? link('quiz/' + id, 'Practice') : `<small>${u.pools.flat().length} scenes · ${count} sessions finished</small>`}</div></article>`;
      })
      .join('') || '<p>No matches. Try a different word or choose another level.</p>'
  }</div>`;
}
function soundButton() {
  return btn('sound', progress.muted ? 'Sound off' : 'Sound on', 'sound', '', pressed(!progress.muted));
}
function tone(k) {
  if (!progress.muted) playClickTone(k);
}
function header(title, sub) {
  return `<header class="pd-chat-header"><div class="pd-chat-header-inner">
    <div class="pd-chat-header-left">${link('learn', 'kotoba', 'pd-brand')}${link(mode === 'chat' ? 'learn' : 'practice', '← ' + (mode === 'chat' ? 'Learn' : 'Practice'), 'pd-back-link')}</div>
    <div class="pd-chat-header-center"><h1 class="pd-chat-header-title">${title}</h1><p class="pd-chat-header-sub">${sub}</p></div>
    <div class="tools">${soundButton()}</div></div></header>`;
}
const hud = (label, n, total) =>
  `<div class="pd-lcd-top-hud"><div class="pd-lcd-hud-text">${label}</div><div class="pd-lcd-progress-track"><div class="pd-lcd-progress-fill" style="width:${(100 * n) / total}%"></div></div></div>`;
let tokens = [];
function message(line, who, mood, translate = true, rewind = -1) {
  const jp = line.tokens
    ? line.tokens
        .map((t) => {
          const i = tokens.push(t) - 1;
          return btn(
            'word',
            t.jp,
            'pd-token' + (word?.jp === t.jp ? ' is-inspected' : ''),
            i,
            `aria-label="${esc(t.jp)} · look up"`,
          );
        })
        .join('')
    : renderTokenizedJapanese(line.jp, word?.jp);
  return `<div class="pd-msg-row ${who ? '' : 'is-player'}">${who ? `<div class="pd-portrait-box">${renderPortraitSvg(who, mood || line.mood)}</div>` : ''}
    <div class="pd-bubble ${who ? '' : 'is-player'}"><span data-chat-line lang="ja">${jp}</span>
    ${line.en ? (translate ? `<div class="translation">${line.en}</div>` : `<details class="translation"><summary>Translate</summary>${line.en}</details>`) : ''}
    ${rewind >= 0 ? btn('rewind', '↶ Rewind', 'rewind', rewind) : ''}</div></div>`;
}
function inspector() {
  if (!word) return '';
  const key = word.jp.replace(/[！？、。]/g, '');
  const related =
    key.length < 2
      ? []
      : catalog.filter(
          (c) =>
            c.u !== unit &&
            [...c.words, ...c.grammar, ...c.vocab].some((t) => t.jp.replace(/[！？、。]/g, '') === key),
        );
  const more = related.length
    ? `<div class="related">Also in ${related.map((c) => link('chat/' + c.u.id, c.l.title)).join(' · ')}</div>`
    : '';
  return `<div class="lookup"><div><b lang="ja">${word.jp}</b>　${word.reading} ${unit.level === 'N5' ? ROMAJI[word.reading] || '' : ''}<br>${word.en} ${word.note || ''}${more}</div>${btn('close', '×', 'close', '', 'aria-label="Close definition"')}</div>`;
}
function screen(label, n, total, lines, hint) {
  return `<section class="pd-lcd-chat-bezel" aria-label="Conversation">${hud(label, n, total)}
    <div class="pd-lcd-messages" tabindex="0" aria-label="Chat history">${lines}</div>
    ${inspector()}<div class="pd-lcd-feedback">${hint}</div></section>`;
}
function options(list, k, selected, title) {
  return `<fieldset><legend>${title}</legend><div class="options">${list.map((x, i) => btn(k, `<b lang="ja">${x.jp}</b>${(k === 'w' ? vocabularyHelp(x) : showing()) ? `<small>${reading(x)}${x.en}</small>` : ''}`, 'piece', i, pressed(i === selected))).join('')}</div></fieldset>`;
}
function learnChat() {
  if (s.done)
    return finish(
      'Conversation complete',
      s.history
        .map((h, i) => {
          const x = exchange(getTurn(i), h.w, h.f).player;
          return `<p><b lang="ja">${x.jp}</b><br>${x.en} ${btn('rewind', 'Try again', 'link', i)}</p>`;
        })
        .join(''),
    );
  const i = pos(),
    t = current(),
    total = lesson.turns.length;
  const needsForm = !s.sent && s.f === null;
  const x = needsForm ? null : exchange(t, s.w, s.f);
  let lines = '';
  for (let j = 0; j <= i; j++) {
    const a = getTurn(j),
      h = s.history[j];
    lines += message(a.incoming, lesson.character, 'expectant', j === i ? help !== false : true);
    if (h) {
      const e = exchange(a, h.w, h.f);
      lines += message(e.player, null, null, true, j) + message(e.reaction, lesson.character, null, true);
    }
  }
  const explain = showing()
    ? 'Tap Japanese in the chat for its reading and meaning.'
    : 'Try the pattern from memory. Show hints for the translation and explanation.';
  const alternative = s.sent ? exchange(t, s.w, 1 - s.f).player : null;
  const panel = s.sent
    ? `<h2 class="pd-reply-heading">How it came across</h2>
    <p class="pd-reply-context">${x.why}</p>
    <div class="draft"><strong lang="ja">${t.words[s.w].jp}<mark>${t.forms[1 - s.f].jp}</mark></strong>${alternative.en}
    <div>${btn('compare', 'Try this wording ↶')}</div></div><div class="actions">${btn('next', i === total - 1 ? 'Finish chat →' : 'Keep chatting →', 'pd-primary-pill')}${btn('rewind', '↶ Change my reply', 'link', i)}</div>`
    : `<div class="composer-title"><h2 class="pd-reply-heading">${t.goal}</h2>${btn('help', showing() ? 'Hide hints' : 'Show hints', 'link', '', pressed(showing()))}</div>
    ${options(t.words, 'w', s.w, 'Choose what to say')}${options(t.forms, 'f', s.f, 'Choose how to say it')}
    <div class="draft" aria-live="polite"><strong lang="ja">${t.words[s.w].jp}<mark>${needsForm ? '＿＿' : t.forms[s.f].jp}</mark></strong>
    ${needsForm ? '<p>Pick an ending to see how it changes your reply.</p>' : showing() ? `<div>${x.player.en}</div><p>${t.forms[s.f].note}</p>` : ''}</div>
    <div class="actions">${btn('send', 'Send reply →', 'pd-primary-pill', '', needsForm ? 'disabled' : '')}${i ? btn('rewind', '↶ Previous reply', 'link', i - 1) : ''}</div>`;
  return (
    header(lesson.title, unit.level + ' · ' + lesson.focus) +
    `<main class="pd-chat-stage">${screen(lesson.who + ' · ' + (i + 1) + ' / ' + total, i + Number(s.sent), total, lines, s.sent ? 'You can rewind any of your replies to try another wording.' : explain)}
    <section class="composer">${panel}<details class="reference"><summary>Words in this topic</summary><div class="gloss">${unit.teachVocab.vocabItems.map((v) => `<div><b>${v.chunk}</b>　${v.reading} · ${v.gloss}</div>`).join('')}</div></details></section></main>`
  );
}
function finish(title, body) {
  const next = UNITS[UNITS.indexOf(unit) + 1];
  return (
    header(lesson.title, unit.level + ' · ' + lesson.focus) +
    `<main class="pd-complete-card"><h2>${title}</h2>${body}<div class="actions">
    ${mode === 'chat' ? link('quiz/' + unit.id, 'Practice replies →', 'pd-primary-pill') : link('chat/' + unit.id, 'Open guided chat', 'dark')}
    ${mode !== 'build' ? link('build/' + unit.id, 'Rebuild sentences') : link('quiz/' + unit.id, 'Practice replies')}
    ${btn('restart', 'Play again')}${next ? link('chat/' + next.id, 'Next conversation →') : link('learn', 'All conversations')}</div></main>`
  );
}

// Practice alternates the original scene pools. Rebuild draws combinations the
// learner didn't send, keeping the utterance and its actual context together.
function practiceSet() {
  const stats = progress.practice[unit.id] || {};
  let items;
  if (mode === 'quiz') {
    const idx = (stats.pool ?? old.stepStatus?.[unit.id]?.poolIdx ?? 0) % unit.pools.length;
    items = shuffle(unit.pools[idx]).map((scene) => ({ ...scene, choices: shuffle(scene.choices) }));
  } else {
    const history = [];
    items = lesson.turns.map((make, i) => {
      const t = make(history),
        prev = s.history[i];
      const combos = t.words.flatMap((_, w) => t.forms.map((_, f) => ({ w, f })));
      const pick = shuffle(combos.filter((c) => c.w !== prev?.w || c.f !== prev?.f))[0];
      history.push(pick);
      const e = exchange(t, pick.w, pick.f);
      const pieces = e.player.tokens.flatMap(({ jp }) =>
        jp
          .split(/^(には|では|について|を|が|は|で(?=いい|ごまか)|とは|と(?=思)|に(?=な)|ない(?=とも))/)
          .filter(Boolean),
      );
      let tiles = shuffle(pieces);
      if (tiles.join('') === e.player.jp) tiles.push(tiles.shift());
      return { ...e, incoming: t.incoming, tiles, goal: t.goal };
    });
  }
  quiz = { items, i: 0, score: 0, done: false };
  resetQuestion();
}
function resetQuestion() {
  Object.assign(quiz, { selected: null, order: [], sent: null, miss: false, correct: false, reveal: false });
  word = null;
}
function practice() {
  const q = quiz,
    a = q.items[q.i],
    total = q.items.length,
    build = mode === 'build';
  if (q.done) return finish('Practice complete', `<p>${q.score} of ${total} on the first try.</p>`);
  let lines = message(
      build ? a.incoming : { jp: a.incoming },
      build ? lesson.character : a.character,
      'expectant',
    ),
    panel = '';
  if (q.sent) {
    lines += message(q.sent.player) + message(q.sent.reaction, build ? lesson.character : a.character);
  }
  if (build) {
    const tiles = (indices) => indices.map((i) => btn('tile', a.tiles[i], 'tile', i, 'lang="ja"')).join('');
    panel = `<h2 class="pd-reply-heading">Rebuild the reply</h2><p class="pd-reply-context">${a.player.en}</p>
      ${
        q.correct
          ? ''
          : `<div class="tray" aria-label="Your sentence">${tiles(q.order) || 'Tap the pieces in order.'}</div>
      <div class="actions">${tiles(a.tiles.map((_, i) => i).filter((i) => !q.order.includes(i)))}</div>
      <p>${btn('reveal', q.reveal ? 'Hide answer' : 'Show answer')} ${q.reveal ? a.player.jp : ''}</p>`
      }`;
  } else {
    panel = `<h2 class="pd-reply-heading">${a.promptHeading}</h2><p class="pd-reply-context">${a.promptContext}</p><div class="pd-choice-list">
      ${a.choices
        .map((c, i) =>
          btn(
            'select',
            `<span class="pd-choice-letter">${'ABCDE'[i]}</span><span class="pd-choice-jp" lang="ja">${c.jp}</span>`,
            'pd-choice-card ' + (q.selected === i ? (q.correct ? 'is-correct' : 'is-selected') : ''),
            i,
            pressed(q.selected === i) + (q.correct ? ' disabled' : ''),
          ),
        )
        .join('')}</div>`;
  }
  const ready = build ? q.order.length === a.tiles.length : q.selected !== null;
  panel += `<div class="actions">${btn('check', q.correct ? (q.i + 1 === total ? 'Finish practice →' : 'Next scene →') : 'Send reply →', 'pd-primary-pill', '', ready ? '' : 'disabled')}${link('chat/' + unit.id, 'Learn this topic')}</div>`;
  const hint = q.sent
    ? q.sent.why
    : build && q.miss
      ? 'That order doesn’t match the reply. Tap a piece to move it back and try again.'
      : build
        ? 'Tap a piece again to put it back.'
        : 'Pick the reply that fits the situation.';
  return (
    header(build ? lesson.title : a.title, `Practice · ${unit.level} · ${q.i + 1} / ${total}`) +
    `<main class="pd-chat-stage">${screen(build ? lesson.who : a.hud, q.i + Number(q.correct), total, lines, hint)}<section>${panel}</section></main>`
  );
}
function check() {
  const q = quiz,
    a = q.items[q.i];
  if (q.correct) {
    if (++q.i === q.items.length) {
      q.done = true;
      const stats = (progress.practice[unit.id] ??= {});
      stats.runs = (stats.runs || 0) + 1;
      if (mode === 'quiz')
        stats.pool = ((stats.pool ?? old.stepStatus?.[unit.id]?.poolIdx ?? 0) + 1) % unit.pools.length;
      save();
      tone('clear');
      render();
      window.scrollTo(0, 0);
      return;
    }
    resetQuestion();
    render(1);
    return;
  }
  if (mode === 'build') {
    q.correct = q.order.map((i) => a.tiles[i]).join('') === a.player.jp;
    q.sent = q.correct ? a : null;
    if (!q.correct) q.order = [];
  } else {
    const c = a.choices[q.selected];
    if (!c) return;
    q.correct = c.correct;
    q.sent = { player: { jp: c.jp }, reaction: { jp: c.npcReply, mood: c.npcMood }, why: c.feedback };
  }
  if (!q.correct) q.miss = true;
  else if (!q.miss) q.score++;
  word = null;
  tone(q.correct ? 'clear' : 'oops');
  render(q.sent ? 2 : 0);
  bringChat();
}

// Reveal only newly added lines. The completed DOM restores tappable chunks.
// Cancelling restores full text before any other interaction or navigation.
let restore;
function stop() {
  clearInterval(timer);
  restore?.();
  restore = null;
}
function animate(n) {
  if (!n || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const lines = [...app.querySelectorAll('[data-chat-line]')].slice(-n).map((el) => ({
    el,
    html: el.innerHTML,
    chars: Array.from(el.textContent),
    row: el.closest('.pd-msg-row'),
  }));
  if (!lines.length) return;
  const box = app.querySelector('.pd-lcd-messages');
  const finish = (l) => {
    l.row.hidden = false;
    l.el.removeAttribute('data-typing');
    l.el.innerHTML = l.html;
  };
  restore = () => {
    lines.forEach(finish);
    box.scrollTop = box.scrollHeight;
  };
  lines.forEach((l, i) => {
    l.row.hidden = i > 0;
    l.el.textContent = '';
    l.el.setAttribute('data-typing', '');
  });
  let i = 0,
    j = 0;
  timer = setInterval(() => {
    const l = lines[i];
    l.row.hidden = false;
    const c = l.chars[j++];
    l.el.textContent += c;
    if (c.trim()) tone('type');
    if (j === l.chars.length) {
      finish(l);
      j = 0;
      if (++i === lines.length) {
        clearInterval(timer);
        restore = null;
      }
    }
    box.scrollTop = box.scrollHeight;
  }, 32);
}
function bringChat() {
  const el = app.querySelector('.pd-lcd-chat-bezel');
  if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ block: 'start' });
}
function render(n = 0, preserve = false) {
  stop();
  const before = app.querySelector('.pd-lcd-messages')?.scrollTop;
  const focus = document.activeElement;
  tokens = [];
  app.innerHTML = !unit ? home() : mode === 'chat' ? learnChat() : practice();
  if (!unit) directory();
  const box = app.querySelector('.pd-lcd-messages');
  animate(n);
  if (box) box.scrollTop = preserve ? before : box.scrollHeight;
  if (preserve && focus?.dataset.act) {
    [...app.querySelectorAll('[data-act]')]
      .find((b) => b.dataset.act === focus.dataset.act && b.dataset.v === focus.dataset.v)
      ?.focus({ preventScroll: true });
  }
}
function route() {
  const [path, id] = location.hash.slice(1).split('/');
  mode = path || 'learn';
  word = null;
  help = null;
  unit = ['chat', 'quiz', 'build'].includes(mode) ? UNITS.find((u) => u.id === id) : null;
  if (unit) {
    lesson = LESSONS[id];
    progress.level = unit.level;
    s = progress.sessions[id] || fresh();
    if (mode === 'chat') {
      progress.sessions[id] = s;
      progress.last = id;
    } else practiceSet();
    save();
  } else modeHome = mode === 'practice' ? 'practice' : 'learn';
  render(unit && !(mode === 'chat' && (s.done || s.sent)) ? 1 : 0);
  window.scrollTo(0, 0);
}
app.addEventListener('input', (e) => {
  if (e.target.id === 'search') {
    query = e.target.value;
    directory();
  }
});
app.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && word) {
    word = null;
    render(0, true);
  }
});
app.addEventListener('click', (e) => {
  const b = e.target.closest('[data-act],[data-word],a,summary');
  if (!b) {
    stop();
    return;
  }
  const act = b.dataset.act,
    v = b.dataset.v,
    k = Number(v);
  stop();
  if (b.matches('a')) {
    tone('flip');
    return;
  }
  if (b.matches('summary')) return;
  if (b.dataset.word) {
    const key = b.dataset.word,
      x = LEXICON[key];
    word = { jp: key, reading: x.r, en: x.m, note: x.n };
    render(0, true);
    return;
  }
  if (act === 'sound') {
    progress.muted = !progress.muted;
    save();
    tone('tap');
    render(0, true);
    return;
  }
  tone('tap');
  switch (act) {
    case 'level':
      progress.level = v;
      query = '';
      save();
      break;
    case 'filter':
      filter = v;
      break;
    case 'word':
      word = word?.jp === tokens[k].jp ? null : tokens[k];
      render(0, true);
      return;
    case 'close':
      word = null;
      render(0, true);
      return;
    case 'help':
      help = !showing();
      render(0, true);
      return;
    case 'w':
    case 'f':
      s[act] = k;
      word = null;
      save();
      render(0, true);
      return;
    case 'send': {
      if (s.sent || s.f === null) return;
      const t = current(),
        faded = !showing();
      s.history.push({ w: s.w, f: s.f, faded });
      s.sent = true;
      word = null;
      progress.seen[t.forms[s.f].jp] = true;
      progress.words[t.words[s.w].jp] = true;
      save();
      render(2);
      bringChat();
      return;
    }
    case 'compare': {
      if (!s.sent || s.done) return;
      s.history.pop();
      s.sent = false;
      s.f = 1 - s.f;
      help = true;
      word = null;
      save();
      render();
      bringChat();
      return;
    }
    case 'rewind': {
      const h = s.history[k];
      if (!h) return;
      s.history.length = k;
      Object.assign(s, { sent: false, done: false, w: h.w, f: h.f });
      word = null;
      help = true;
      save();
      render();
      bringChat();
      return;
    }
    case 'next':
      if (!s.sent) return;
      word = null;
      help = null;
      if (s.history.length === lesson.turns.length) {
        s.done = true;
        s.completed = true;
        tone('clear');
      } else Object.assign(s, { sent: false, w: 0, f: null });
      save();
      render(s.done ? 0 : 1);
      if (s.done) window.scrollTo(0, 0);
      else bringChat();
      return;
    case 'restart':
      if (mode === 'chat') {
        s = progress.sessions[unit.id] = { ...fresh(), completed: s.completed };
        save();
      } else practiceSet();
      word = null;
      help = null;
      render(1);
      window.scrollTo(0, 0);
      return;
    case 'select':
      if (!quiz.correct) quiz.selected = k;
      render(0, true);
      return;
    case 'tile':
      quiz.order = quiz.order.includes(k) ? quiz.order.filter((i) => i !== k) : [...quiz.order, k];
      render(0, true);
      return;
    case 'reveal':
      quiz.reveal = !quiz.reveal;
      if (quiz.reveal) quiz.miss = true;
      break;
    case 'check':
      check();
      return;
    default:
      return;
  }
  render(0, true);
});
window.addEventListener('hashchange', route);
route();
