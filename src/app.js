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
const fresh = () => ({ history: [], done: false });
let mode,
  unit,
  lesson,
  s,
  quiz,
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
const current = () => getTurn(s.history.length);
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
let tokens = [],
  menu = false;
const sendIcon =
  '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M12 20V4M5 11l7-7 7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const sendButton = (act, disabled = false) =>
  btn(
    act,
    sendIcon,
    'send-arrow',
    '',
    'aria-label="Send reply" title="Send reply" ' + (disabled ? 'disabled' : ''),
  );
function header(title, sub) {
  const back = mode === 'chat' ? 'learn' : 'practice';
  return `<header class="thread-head"><div>
   <a class="thread-back" href="#${back}" aria-label="Back to ${back}">←</a>
   <div class="thread-name"><h1>${title}</h1><small>${sub}</small></div>
   ${btn('menu', '•••', 'thread-more', '', 'aria-label="Conversation options" aria-expanded="' + menu + '"')}
   ${
     menu
       ? `<aside class="thread-menu">
     ${soundButton()}
     ${mode === 'chat' ? btn('translations', progress.hideEnglish ? 'Show translations' : 'Hide translations') + link('quiz/' + unit.id, 'Practice this topic') : link('chat/' + unit.id, 'Learn this topic')}
     ${mode === 'chat' ? `<details><summary>Topic words</summary>${unit.teachVocab.vocabItems.map((x) => `<p><b>${x.chunk}</b> ${x.reading}<br>${x.gloss}</p>`).join('')}</details>` : ''}
     ${mode === 'chat' && s.history.length ? btn('rewind', 'Change last reply', 'link', s.history.length - 1) : ''}
     ${mode === 'chat' && s.done ? btn('restart', 'Play again') : ''}
     ${link(back, 'All conversations')}
   </aside>`
       : ''
   }
 </div></header>`;
}
let wordPopup = null;
let dismissTimer;
const wordAnchor = '[data-token], [data-word]';
let lastPointerType;

function closeWord() {
  clearTimeout(dismissTimer);
  if (!wordPopup) return;
  wordPopup.anchor.classList.remove('is-inspected');
  wordPopup.anchor.removeAttribute('aria-describedby');
  wordPopup.anchor.removeAttribute('aria-expanded');
  wordPopup.panel.remove();
  wordPopup = null;
}

function positionWord() {
  if (!wordPopup) return;
  const { anchor, panel } = wordPopup;
  const bounds = anchor.getBoundingClientRect();
  const room = 8;
  const viewport = document.documentElement;
  const topEdge = (anchor.closest('.thread')?.getBoundingClientRect().top ?? 0) + room;
  const aboveTop = bounds.top - panel.offsetHeight - 7;
  const belowTop = bounds.bottom + 7;
  const top = aboveTop >= topEdge ? aboveTop : belowTop;
  const left = bounds.left + (bounds.width - panel.offsetWidth) / 2;
  panel.style.left = `${Math.max(room, Math.min(left, viewport.clientWidth - panel.offsetWidth - room))}px`;
  panel.style.top = `${Math.max(topEdge, Math.min(top, viewport.clientHeight - panel.offsetHeight - room))}px`;
}

function wordDetails({ term, line, why }) {
  const key = term.jp.replace(/[！？、。]/g, '');
  const related =
    key.length < 2
      ? []
      : catalog.filter(
          (entry) =>
            entry.u !== unit &&
            [...entry.words, ...entry.grammar, ...entry.vocab].some(
              (item) => item.jp.replace(/[！？、。]/g, '') === key,
            ),
        );
  const notes = [
    ...new Set([mode === 'chat' && progress.hideEnglish ? line?.en : '', term.note, why].filter(Boolean)),
  ];
  if (!notes.length && !related.length) return '';
  return `<details><summary>More</summary>${notes.map((note) => `<p>${esc(note)}</p>`).join('')}
    ${related.length ? `<div class="related">Also in ${related.map((entry) => link('chat/' + entry.u.id, entry.l.title)).join(' · ')}</div>` : ''}
  </details>`;
}

function showWord(anchor, pinned = false) {
  clearTimeout(dismissTimer);
  if (wordPopup?.anchor === anchor && wordPopup.pinned === pinned) return;
  const entry = anchor.dataset.word ? LEXICON[anchor.dataset.word] : null;
  const info = entry
    ? { term: { jp: anchor.dataset.word, reading: entry.r, en: entry.m, note: entry.n } }
    : tokens[Number(anchor.dataset.token)];
  if (!info) return;
  const { term, index } = info;
  closeWord();
  const panel = document.createElement('div');
  panel.className = 'word-popup';
  panel.id = 'word-popup';
  panel.setAttribute('role', pinned ? 'group' : 'tooltip');
  if (pinned) panel.setAttribute('aria-label', 'Word details');
  const roman = unit.level === 'N5' && ROMAJI[term.reading];
  panel.innerHTML = `<div class="word-reading"><span lang="ja">${esc(term.reading)}</span>${roman ? ` <small>${esc(roman)}</small>` : ''}</div>
    <div class="word-meaning">${esc(term.en)}</div>
    ${pinned ? wordDetails(info) : ''}
    ${pinned && index >= 0 ? btn('rewind', '↶ Change reply', 'link word-rewind', index) : ''}`;
  // Keep the overlay outside the animated reply button.
  const host = anchor.closest('.speech, .thread-tail');
  host.append(panel);
  anchor.classList.add('is-inspected');
  anchor.setAttribute('aria-describedby', panel.id);
  if (pinned) anchor.setAttribute('aria-expanded', 'true');
  wordPopup = { anchor, panel, pinned };
  positionWord();
  panel.addEventListener('toggle', positionWord, true);
}

function inWordPopup(target) {
  return !!wordPopup && !!target && (wordPopup.anchor.contains(target) || wordPopup.panel.contains(target));
}

app.addEventListener('pointerdown', (e) => {
  lastPointerType = e.pointerType;
});
app.addEventListener('pointerover', (e) => {
  if (e.pointerType !== 'mouse') return;
  if (inWordPopup(e.target)) clearTimeout(dismissTimer);
  if (wordPopup?.pinned) return;
  const anchor = e.target.closest(wordAnchor);
  if (anchor) showWord(anchor);
});
app.addEventListener('pointerout', (e) => {
  if (e.pointerType !== 'mouse' || wordPopup?.pinned) return;
  if (inWordPopup(e.target) && !inWordPopup(e.relatedTarget)) {
    dismissTimer = setTimeout(closeWord, 110);
  }
});
app.addEventListener('focusin', (e) => {
  const anchor = e.target.closest(wordAnchor);
  if (anchor?.matches(':focus-visible') && wordPopup?.anchor !== anchor) showWord(anchor);
});
app.addEventListener('focusout', (e) => {
  if (inWordPopup(e.target) && !inWordPopup(e.relatedTarget) && !wordPopup.pinned) closeWord();
});
window.addEventListener(
  'scroll',
  (e) => {
    if (wordPopup && (e.target === window || !wordPopup.panel.contains(e.target))) closeWord();
  },
  true,
);
window.addEventListener('resize', closeWord);

function tokenMarkup(term, line, index, why, highlight = false, preview = false) {
  const id = tokens.push({ term, line, index, why }) - 1;
  const attrs = `class="pd-token" data-token="${id}"`;
  if (preview) {
    // The reply itself is already a button.
    const tag = highlight ? 'strong' : 'span';
    return `<${tag} ${attrs}>${esc(term.jp)}</${tag}>`;
  }
  return `<button ${attrs} aria-label="${esc(term.jp)} · look up">${esc(term.jp)}</button>`;
}
function message(line, who, mood, index = -1, why = '') {
  const jp = line.tokens
    ? line.tokens.map((term) => tokenMarkup(term, line, index, why)).join('')
    : renderTokenizedJapanese(line.jp);
  const show = mode !== 'chat' || !progress.hideEnglish;
  const translation = line.en && show ? `<div class="translation">${line.en}</div>` : '';
  return `<div class="pd-msg-row ${who ? '' : 'is-player'}">
    ${who ? `<div class="pd-portrait-box">${renderPortraitSvg(who, mood || line.mood)}</div>` : ''}
    <div class="speech"><div class="pd-bubble ${who ? '' : 'is-player'}" ${index >= 0 ? `data-sent="${index}"` : ''}>
      <span data-chat-line lang="ja">${jp}</span>${translation}
    </div></div></div>`;
}
function thread(title, sub, lines, tail) {
  return (
    header(title, sub) +
    `<main class="thread${mode === 'chat' ? ' is-guided' : ''}"><section class="pd-lcd-messages conversation" tabindex="0" aria-label="Conversation">
 ${lines}<div class="thread-tail">${tail}</div></section></main>`
  );
}
// Give each turn one decision. The reply options keep the other part fixed.
function replyOptions(turn) {
  if (turn.replyFocus) {
    const form = s.retry?.f ?? turn.replyFocus.form;
    return turn.words.map((_, w) => ({ w, f: form }));
  }
  return turn.forms.map((_, f) => ({ w: s.retry?.w ?? 0, f }));
}
const touchSend = '<span class="touch-send">Send reply →</span>';
function guidedReplies(turn) {
  const options = replyOptions(turn);
  const focus = turn.replyFocus ? 0 : 1;
  const prompt = turn.replyFocus?.prompt ?? turn.goal;
  return `<div class="quick-replies guided-replies" role="group" aria-label="${esc(prompt)}">
    <p class="reply-prompt">${esc(prompt)}</p>
    ${options
      .map(({ w, f }, i) => {
        const { player } = exchange(turn, w, f);
        const japanese = player.tokens
          .map((term, j) => tokenMarkup(term, player, -1, '', j === focus, true))
          .join('');
        return btn(
          'reply',
          `<span lang="ja">${japanese}</span>${progress.hideEnglish ? touchSend : `<span class="translation">${player.en}</span>`}`,
          'quick-reply guided-reply',
          i,
        );
      })
      .join('')}
    ${s.history.length === 0 ? '<small class="gesture"><span class="mouse-reply-hint">Tap a reply to send it.</span><span class="touch-lookup-hint">Tap Japanese to look it up. Tap the rest to send.</span></small>' : ''}
  </div>`;
}
function incoming(t, i) {
  const cue =
    unit.id === 'n4-u2' && i === 1
      ? 'The next morning'
      : unit.id === 'n5-u1' && i === 1
        ? 'A moment later'
        : '';
  const bubble = message(t.incoming, lesson.character, 'expectant');
  return cue ? `<div data-beat><div class="time-cue">${cue}</div>${bubble}</div>` : bubble;
}
function sentMessages(turn, reply, index) {
  const result = exchange(turn, reply.w, reply.f);
  return (
    message(result.player, null, null, index, result.why) +
    message(result.reaction, lesson.character, result.reaction.mood, -1, result.why)
  );
}
function learnTail() {
  if (!s.done) return guidedReplies(current());
  const next = UNITS[UNITS.indexOf(unit) + 1];
  return `<div class="ending"><small>Conversation complete</small>${next ? link('chat/' + next.id, 'Next conversation →', 'dark') : link('learn', 'All conversations →', 'dark')}</div>`;
}
function learnChat() {
  let lines = '';
  for (let i = 0; i < s.history.length; i++) {
    const turn = getTurn(i);
    lines += incoming(turn, i) + sentMessages(turn, s.history[i], i);
  }
  if (!s.done) lines += incoming(current(), s.history.length);
  return thread(lesson.title, lesson.who + ' · ' + unit.level, lines, learnTail());
}

function appendReply(button, turn, option, index) {
  const tail = app.querySelector('.thread-tail');
  if (!tail) {
    render(s.done ? 1 : 2);
    return;
  }

  // The header and earlier messages stay mounted, including the scroll area.
  const origin = button.getBoundingClientRect();
  const initialColor = getComputedStyle(button).backgroundColor;
  app.querySelector('.thread-menu')?.remove();
  app.querySelector('.thread-more')?.setAttribute('aria-expanded', 'false');

  const sent = sentMessages(turn, option, index);
  const next = s.done ? '' : incoming(current(), index + 1);
  tail.insertAdjacentHTML('beforebegin', sent + next);
  tail.classList.remove('reveal-replies');
  tail.innerHTML = learnTail();

  animate(s.done ? 1 : 2, true);
  if (reducedMotion()) {
    const conversation = tail.parentElement;
    conversation.scrollTop = conversation.scrollHeight;
    return;
  }
  const bubble = app.querySelector(`[data-sent="${index}"]`);
  if (!bubble) return;
  const destination = bubble.getBoundingClientRect();
  const offset = origin.top - destination.top;
  bubble.animate(
    [
      { transform: `translateY(${offset}px)`, backgroundColor: initialColor, color: '#141310' },
      { transform: 'translateY(0)', backgroundColor: '#0e0d0b', color: '#fff' },
    ],
    { duration: 230, easing: 'cubic-bezier(.22, .61, .36, 1)' },
  );
}
function finish(title, body) {
  return thread(
    title,
    lesson.title,
    `<div class="ending">${body}</div>`,
    `<div class="ending">${link('practice', 'Back to practice →', 'dark')}${btn('restart', 'Play again')}</div>`,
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
  closeWord();
}
function practice() {
  const q = quiz,
    a = q.items[q.i],
    total = q.items.length,
    build = mode === 'build';
  if (q.done) return finish('Practice complete', `<p>${q.score} of ${total} on the first try.</p>`);
  const who = build ? lesson.character : a.character;
  let lines =
    `<div class="scene-note">${build ? a.player.en : a.promptContext}</div>` +
    message(build ? a.incoming : { jp: a.incoming }, who, 'expectant');
  if (q.sent)
    lines +=
      message(q.sent.player) +
      message(q.sent.reaction, who) +
      `<p class="scene-note feedback">${q.sent.why}</p>`;
  let tail = '';
  if (q.correct)
    tail = `<div class="ending">${btn('check', q.i + 1 === total ? 'Finish practice →' : 'Next scene →', 'dark')}</div>`;
  else if (build) {
    const tiles = (indices) => indices.map((i) => btn('tile', a.tiles[i], 'tile', i, 'lang="ja"')).join('');
    tail = `<div class="outgoing"><small class="gesture">${q.miss ? 'Try a different order.' : 'Tap the pieces to reply.'}</small>
     <div class="compose-line"><div class="draft-bubble assembly" aria-label="Your sentence">${tiles(q.order) || '…'}</div>${sendButton('check', q.order.length !== a.tiles.length)}</div>
     <div class="pieces">${tiles(a.tiles.map((_, i) => i).filter((i) => !q.order.includes(i)))}</div>
     <p>${btn('reveal', q.reveal ? 'Hide answer' : 'Show answer')} ${q.reveal ? a.player.jp : ''}</p></div>`;
  } else {
    tail = `<div class="quick-replies"><small class="gesture">${a.promptHeading} · Tap to reply</small>
    ${a.choices.map((c, i) => btn('select', `<span lang="ja">${renderTokenizedJapanese(c.jp, { inline: true })}</span>${touchSend}`, 'quick-reply', i)).join('')}</div>`;
  }
  return thread(build ? lesson.title : a.title, `Practice · ${q.i + 1} / ${total}`, lines, tail);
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
  closeWord();
  tone(q.correct ? 'clear' : 'oops');
  render(q.sent ? 2 : 0);
}

// New lines appear in conversational order. Finishing an animation must never
// advance the curriculum or lose a reply. The whole turn is saved before typing.
let restore;
function stop() {
  clearTimeout(timer);
  restore?.();
  restore = null;
}
function reducedMotion() {
  return matchMedia('(prefers-reduced-motion: reduce)').matches;
}
function animate(n, continuing = false) {
  if (!n || reducedMotion()) return;
  const lines = [...app.querySelectorAll('[data-chat-line]')].slice(-n).map((el) => ({
    el,
    html: el.innerHTML,
    chars: Array.from(el.textContent),
    row: el.closest('[data-beat]') || el.closest('.pd-msg-row'),
  }));
  if (!lines.length) return;
  const box = app.querySelector('.conversation'),
    tail = app.querySelector('.thread-tail'),
    feedback = app.querySelector('.feedback');
  let follow = true;
  const track = () => {
    follow = box.scrollHeight - box.clientHeight - box.scrollTop < 48;
  };
  const stopFollowing = () => {
    follow = false;
  };
  const bottom = (smooth = false) => {
    if (!follow) return;
    if (smooth) box.scrollTo({ top: box.scrollHeight, behavior: 'smooth' });
    else box.scrollTop = box.scrollHeight;
  };
  const finish = (l) => {
    l.row.hidden = false;
    if (l.el.hasAttribute('data-typing')) {
      l.el.removeAttribute('data-typing');
      l.el.innerHTML = l.html;
    }
  };
  restore = () => {
    box.removeEventListener('scroll', track);
    box.removeEventListener('wheel', stopFollowing);
    box.removeEventListener('touchmove', stopFollowing);
    box.removeEventListener('pointerdown', stopFollowing);
    lines.forEach(finish);
    tail.hidden = false;
    if (mode === 'chat') tail.classList.add('reveal-replies');
    if (feedback) feedback.hidden = false;
    bottom(mode === 'chat');
  };
  tail.hidden = true;
  if (feedback) feedback.hidden = true;
  lines.forEach((l, i) => {
    l.row.hidden = continuing || i > 0;
    l.el.textContent = '';
    l.el.setAttribute('data-typing', '');
  });
  let i = 0,
    j = 0;
  if (continuing) {
    box.addEventListener('wheel', stopFollowing, { passive: true });
    box.addEventListener('touchmove', stopFollowing, { passive: true });
    box.addEventListener('pointerdown', stopFollowing);
  } else {
    bottom();
    box.addEventListener('scroll', track);
  }
  function tick() {
    const l = lines[i];
    const entering = l.row.hidden;
    l.row.hidden = false;
    const c = l.chars[j++];
    l.el.textContent += c;
    if (c.trim()) tone('type');
    let delay = 32;
    if (j === l.chars.length) {
      finish(l);
      j = 0;
      i++;
      if (i === lines.length) {
        stop();
        return;
      }
      delay = mode === 'chat' ? 950 : i === 1 ? 240 : 720;
    }
    if (!continuing) bottom();
    else if (entering || j === 0) bottom(true);
    timer = setTimeout(tick, delay);
  }
  timer = setTimeout(tick, continuing ? 240 : 32);
}
function clearExtras() {
  closeWord();
  menu = false;
}
function render(n = 0, preserve = false) {
  closeWord();
  stop();
  const before = app.querySelector('.conversation')?.scrollTop || 0;
  const focus = document.activeElement;
  tokens = [];
  app.innerHTML = !unit ? home() : mode === 'chat' ? learnChat() : practice();
  if (!unit) directory();
  const box = app.querySelector('.conversation');
  animate(n);
  if (box) {
    box.scrollTop = preserve ? before : box.scrollHeight;
  }
  if (preserve && focus?.dataset.act) {
    [...app.querySelectorAll('[data-act]')]
      .find((b) => b.dataset.act === focus.dataset.act && b.dataset.v === focus.dataset.v)
      ?.focus({ preventScroll: true });
  }
}
function route() {
  const [path, id] = location.hash.slice(1).split('/');
  mode = path || 'learn';
  clearExtras();
  unit = ['chat', 'quiz', 'build'].includes(mode) ? UNITS.find((u) => u.id === id) : null;
  if (unit) {
    lesson = LESSONS[id];
    progress.level = unit.level;
    s = progress.sessions[id] || fresh();
    if (mode === 'chat') {
      // Keep sent messages from the previous composer. Drop its unsent picks.
      delete s.w;
      delete s.f;
      delete s.sent;
      s.done = s.history.length === lesson.turns.length;
      if (s.done) s.completed = true;
      progress.sessions[id] = s;
      progress.last = id;
    } else practiceSet();
    save();
  } else modeHome = mode === 'practice' ? 'practice' : 'learn';
  render(unit && !(mode === 'chat' && s.done) ? 1 : 0);
  window.scrollTo(0, 0);
}
app.addEventListener('input', (e) => {
  if (e.target.id === 'search') {
    query = e.target.value;
    directory();
  }
});
app.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (wordPopup) {
    const { anchor, panel } = wordPopup;
    if (panel.contains(document.activeElement)) anchor.focus({ preventScroll: true });
    closeWord();
  } else if (menu) {
    clearExtras();
    render(0, true);
  }
});
app.addEventListener('click', (e) => {
  const anchor = e.target.closest(wordAnchor) ?? e.target.closest('[data-sent]')?.querySelector(wordAnchor);
  const pointerType = e.pointerType || lastPointerType;
  const touch = e.detail !== 0 && (pointerType === 'touch' || pointerType === 'pen');
  if (anchor && (!anchor.closest('.quick-reply') || touch)) {
    const open = !(wordPopup?.anchor === anchor && wordPopup.pinned);
    if (open) {
      showWord(anchor, true);
      if (e.detail === 0) wordPopup?.panel.querySelector('summary, button')?.focus({ preventScroll: true });
    } else closeWord();
    return;
  }
  const b = e.target.closest('[data-act],a,summary');
  if (!inWordPopup(e.target)) closeWord();
  if (!b) {
    if (menu) {
      clearExtras();
      render(0, true);
    }
    return;
  }
  stop();
  const act = b.dataset.act,
    v = b.dataset.v,
    k = Number(v);
  if (b.matches('a')) {
    tone('flip');
    return;
  }
  if (b.matches('summary')) return;
  if (act === 'sound') {
    progress.muted = !progress.muted;
    save();
    tone('tap');
    menu = false;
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
    case 'menu': {
      const open = !menu;
      clearExtras();
      menu = open;
      render(0, true);
      return;
    }
    case 'translations':
      progress.hideEnglish = !progress.hideEnglish;
      save();
      clearExtras();
      render(0, true);
      return;
    case 'reply': {
      if (s.done) return;
      const turn = current();
      const option = replyOptions(turn)[k];
      if (!option) return;
      s.history.push(option);
      s.done = s.history.length === lesson.turns.length;
      if (s.done) s.completed = true;
      delete s.retry;
      clearExtras();
      save();
      appendReply(b, turn, option, s.history.length - 1);
      return;
    }
    case 'rewind': {
      const h = s.history[k];
      if (!h) return;
      s.history.length = k;
      s.done = false;
      s.retry = h;
      clearExtras();
      save();
      render();
      return;
    }
    case 'restart':
      if (mode === 'chat') {
        s = progress.sessions[unit.id] = { ...fresh(), completed: s.completed };
        save();
      } else practiceSet();
      clearExtras();
      render(1);
      return;
    case 'select':
      if (!quiz.correct) {
        quiz.selected = k;
        clearExtras();
        check();
      }
      return;
    case 'tile':
      quiz.order = quiz.order.includes(k) ? quiz.order.filter((i) => i !== k) : [...quiz.order, k];
      clearExtras();
      render();
      return;
    case 'reveal':
      quiz.reveal = !quiz.reveal;
      if (quiz.reveal) quiz.miss = true;
      break;
    case 'check':
      clearExtras();
      check();
      return;
    default:
      return;
  }
  render(0, true);
});
window.addEventListener('hashchange', route);
route();
