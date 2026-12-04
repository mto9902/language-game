import { UNITS, ROADMAP } from './curriculum.js';
import { LESSONS, exchange, ROMAJI } from './lessons.js';
import { renderPortraitSvg } from './graphics.js';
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
const stored = read('kotoba_chat_v3');
const savedLevel = stored.level ?? read('kotoba_roadmap_v2').selectedLevel;
const legacyCompleted = Object.entries(stored.sessions ?? {})
  .filter(([id, session]) => LESSONS[id] && (session?.completed || session?.done))
  .map(([id]) => id);
const progress = {
  level: levels.includes(savedLevel) ? savedLevel : 'N5',
  muted: stored.muted === true,
  hideEnglish: stored.hideEnglish === true,
  completed: [...new Set([...(Array.isArray(stored.completed) ? stored.completed : []), ...legacyCompleted])]
    .filter((id) => typeof id === 'string' && UNITS.some((u) => u.id === id)),
};
function save() {
  try {
    localStorage.setItem('kotoba_chat_v3', JSON.stringify(progress));
  } catch {}
}
if (JSON.stringify(stored) !== JSON.stringify(progress)) save();

const fresh = () => ({ history: [], done: false });
let unit, lesson, s, timer;
let query = '';
let warmup;
const warmupSteps = ['How it works', 'When to use which', 'Words'];
const hiragana = (text) =>
  text.normalize('NFKC').replace(/[ァ-ヶ]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0x60));
const normalize = (text) =>
  hiragana(text)
    .normalize('NFD')
    .replace(/\u0304/g, '')
    .normalize('NFC')
    .toLowerCase()
    .replace(/[〜~～\s]/g, '');

// The hand-authored romaji covers the beginner dialogue. Also index literal
// reading spellings so terms in any level can be found with Latin letters.
const kanaKeys = 'あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわゐゑをんがぎぐげござじずぜぞだぢづでどばびぶべぼぱぴぷぺぽぁぃぅぇぉゔ';
const kanaSounds = 'a i u e o ka ki ku ke ko sa shi su se so ta chi tsu te to na ni nu ne no ha hi fu he ho ma mi mu me mo ya yu yo ra ri ru re ro wa wi we o n ga gi gu ge go za ji zu ze zo da ji zu de do ba bi bu be bo pa pi pu pe po a i u e o vu'.split(' ');
const kanaRoman = new Map(Array.from(kanaKeys, (ch, i) => [ch, kanaSounds[i]]));
function romanize(reading) {
  const kana = hiragana(reading);
  let result = '';
  for (let i = 0; i < kana.length; i++) {
    const ch = kana[i], next = kana[i + 1];
    let sound = kanaRoman.get(ch) ?? ch;
    if (ch === 'っ') {
      const onset = kanaRoman.get(next) ?? '';
      result += onset.startsWith('ch') ? 't' : onset.slice(0, 1);
      continue;
    }
    if (ch === 'ー') {
      result += result.match(/[aeiou]$/)?.[0] ?? '';
      continue;
    }
    if ('ゃゅょ'.includes(next ?? ' ') && sound.endsWith('i')) {
      const stem = sound.slice(0, -1);
      sound = stem + (['sh', 'ch', 'j'].includes(stem) ? '' : 'y') + 'auo'['ゃゅょ'.indexOf(next)];
      i++;
    } else if ('ぁぃぅぇぉ'.includes(next ?? ' ') && /[aeiou]$/.test(sound)) {
      sound = sound.slice(0, -1) + kanaRoman.get(next);
      i++;
    }
    result += sound;
  }
  return result;
}
const shortVowels = (text) => text.replace(/ou|oo|aa|uu|ee|ii/g, (pair) => pair[0]);
const btn = (action, label, cls = 'link', value = '', extra = '') =>
  `<button class="${cls}" data-act="${action}" data-v="${esc(value)}" ${extra}>${label}</button>`;
const link = (path, label, cls = 'link') => `<a class="${cls}" href="#${path}">${label}</a>`;
const pressed = (b) => `aria-pressed="${!!b}"`;
const getTurn = (i) => lesson.turns[i](s.history.slice(0, i));
const current = () => getTurn(s.history.length);
const done = (id) => progress.completed.includes(id);
const termIndex = (term) => {
  const reading = romanize(term.reading);
  return [term.jp, term.reading, term.en, ROMAJI[term.reading] || '', reading, shortVowels(reading)]
    .map(normalize)
    .join('\n');
};

// Index every authored branch, alongside the six topic words on each card.
const catalog = UNITS.map((u) => {
  const l = LESSONS[u.id];
  const vocab = u.teachVocab.vocabItems.map((x) => ({ jp: x.chunk, reading: x.reading, en: x.gloss }));
  const terms = new Map(vocab.map((term) => [term.jp, term]));
  const add = (term) => {
    if (!terms.has(term.jp)) terms.set(term.jp, term);
  };
  function walk(history) {
    const make = l.turns[history.length];
    if (!make) return;
    const t = make(history);
    [...t.words, ...t.forms, ...t.incoming.tokens].forEach(add);
    t.words.forEach((_, w) =>
      t.forms.forEach((_, f) => {
        exchange(t, w, f).reaction.tokens.forEach(add);
        walk([...history, { w, f }]);
      }),
    );
  }
  walk([]);
  const indexed = [...terms.values()].map((term) => ({ term, index: termIndex(term) }));
  const chapter = ROADMAP[u.level].chapters.find(({ lessons }) => lessons.some(({ chat }) => chat === u.id));
  const index = [u.level, u.title, u.summary, l.title, l.who, l.focus, u.grammarRowDetail, chapter?.title ?? '']
    .map(normalize)
    .concat(indexed.map((t) => t.index))
    .join('\n');
  return { u, l, vocab, indexed, index };
});
const menuChapters = Object.fromEntries(levels.map((level) => [
  level, ROADMAP[level].chapters.map(({ title, target, lessons }) => ({
    title,
    target,
    cards: lessons.map((lesson) => {
      if (lesson.chat) return catalog.find(({ u }) => u.id === lesson.chat);
      return {
        title: lesson.title,
        level,
        index: [lesson.title, romanize(lesson.title), title, level].map(normalize).join('\n'),
      };
    }),
  })),
]));
const playableInLevelOrder = levels.flatMap((level) => catalog.filter(({ u }) => u.level === level));
const stampColumns = { N5: 8, N4: 12, N3: 11, N2: 12, N1: 12 };
const levelThemes = {
  N5: 'Everyday basics',
  N4: 'Daily life & favors',
  N3: 'Work & storytelling',
  N2: 'Formal Japanese',
  N1: 'Advanced Japanese',
};
function home() {
  return `<nav class="pd-navbar"><div class="pd-navbar-inner"><a class="pd-brand" href="#">kotoba</a>
    ${soundButton()}</div></nav>
    <main class="pd-roadmap-shell">
    <div class="pd-level-strip" aria-label="JLPT level">${levels.map((l) => btn('level', l, 'pd-level-tab ' + (l === progress.level && !query ? 'is-here' : ''), l, pressed(l === progress.level && !query))).join('')}</div>
    <div id="featured"></div>
    <div class="finder"><h1 id="directory-title">${progress.level} Conversations</h1>
    <input id="search" type="search" placeholder="Search topics, words, or grammar..." aria-label="Search all levels" value="${esc(query)}"></div>
    <div id="results"></div></main>`;
}
function progressHero() {
  const level = progress.level;
  const entries = playableInLevelOrder.filter(({ u }) => u.level === level);
  const nextPlayable = playableInLevelOrder.find(({ u }) => !done(u.id));
  const pick = nextPlayable ?? entries[0] ?? playableInLevelOrder[0];
  if (!pick) return '';
  const finishedInLevel = entries.filter(({ u }) => done(u.id)).length;
  const plannedNames = menuChapters[level].flatMap(({ title, target, cards }) => [
    ...cards.filter((card) => !card.u).map((card) => card.title),
    ...Array.from({ length: Math.max(0, target - cards.length) }, (_, i) =>
      `${title} · Planned lesson ${cards.length + i + 1}`,
    ),
  ]);
  const totalInLevel = entries.length + plannedNames.length;
  const columns = stampColumns[level];
  const rows = Math.ceil(totalInLevel / columns);
  const marks = [
    ...entries.map(({ u, l }) => `<span class="stamp-dot${done(u.id) ? ' is-finished' : ''}" title="${esc(l.title)}"></span>`),
    ...plannedNames.map((name) => `<span class="stamp-dot" title="${esc(name)}"></span>`),
  ].join('');
  return `<section class="pd-upnext-hero" aria-labelledby="home-progress">
    <div class="progress-copy">
      <p class="progress-kicker">JLPT ${level} · ${levelThemes[level]}</p>
      <h2 id="home-progress" class="pd-upnext-title">${finishedInLevel} of ${totalInLevel} finished</h2>
      <p class="pd-upnext-desc">${nextPlayable ? 'Next up' : 'Replay'}: ${esc(pick.l.title)} (${pick.u.level})</p>
      ${link('warmup/' + pick.u.id, nextPlayable ? 'Play next →' : 'Play again →', 'pd-upnext-cta')}
    </div>
    <div class="progress-stamps" style="--stamp-columns: ${columns}; --stamp-rows: ${rows}">
      <div class="stamp-header"><span>${level} STAMPS</span><span>${finishedInLevel} / ${totalInLevel}</span></div>
      <div class="stamp-marks" role="img"
        aria-label="${finishedInLevel} finished, ${entries.length} playable, ${totalInLevel} total">${marks}</div>
    </div>
  </section>`;
}

const chapterChevron = `<svg class="chapter-chevron" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
  <path d="m3 6 5 5 5-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

function levelTag(level, q) {
  return q ? `<span class="level-tag">${level}</span>` : '';
}

function conversationCard(entry, q) {
  if (!entry.u) {
    return `<article class="planned-card">
      <div class="topic-title">${levelTag(entry.level, q)}<h3>${esc(entry.title)}</h3></div>
      <span class="status-pill">Coming soon</span>
    </article>`;
  }
  const { u, l, indexed } = entry;
  const hits = q ? indexed.filter((t) => t.index.includes(q)).slice(0, 3) : [];
  const gloss = ({ term: t }) =>
    `<div><b lang="ja">${esc(t.jp)}</b> <span lang="ja">${esc(t.reading)}</span> · ${esc(t.en)}</div>`;
  return `<article class="pd-unit-card">
    <div class="card-copy">
      <div class="topic-title">${levelTag(u.level, q)}
        <h3>${esc(l.title)}</h3>
      </div>
      <p class="card-summary">${esc(u.summary)}</p>
      <p class="patterns" lang="ja">${esc(l.focus)}</p>
      ${hits.length ? `<div class="gloss">${hits.map(gloss).join('')}</div>` : ''}
    </div>
    <div class="card-actions">
      ${done(u.id) ? '<span class="completion-stamp" role="img" aria-label="Completed"><span lang="ja">済</span></span>' : ''}
      ${link('warmup/' + u.id, 'Play →', 'dark card-play')}
    </div>
  </article>`;
}

function chapterCards(q) {
  const level = progress.level;
  const groups = q ? levels.flatMap((level) => menuChapters[level]) : menuChapters[level];
  const chapters = groups.map(({ title, cards }) => {
    const matches = q ? cards.filter(({ index }) => index.includes(q)) : cards;
    if (!matches.length) return '';
    const ready = matches.filter((entry) => entry.u);
    const planned = matches.filter((entry) => !entry.u);
    const status = ready.length ? `${ready.length} ready` : `${planned.length} coming soon`;
    return `<details class="conversation-chapter"${q || ready.length ? ' open' : ''}>
      <summary><span class="chapter-title">${esc(title)}</span>
        <span class="chapter-meta"><span class="status-pill">${status}</span>${chapterChevron}</span>
      </summary>
      <div class="pd-unit-list">${[...ready, ...planned].map((entry) => conversationCard(entry, q)).join('')}</div>
    </details>`;
  }).join('');
  if (q) return chapters || '<p>No matches. Try a different word.</p>';
  return `<p class="level-intro">${esc(ROADMAP[level].description)}</p>${chapters}`;
}

function directory() {
  const q = normalize(query.trim());
  app.querySelectorAll('.pd-level-tab').forEach((tab) => {
    const active = !q && tab.dataset.v === progress.level;
    tab.classList.toggle('is-here', active);
    tab.setAttribute('aria-pressed', String(active));
  });
  app.querySelector('#directory-title').textContent = q ? 'Search results' : `${progress.level} Conversations`;
  app.querySelector('#featured').innerHTML = q ? '' : progressHero();
  app.querySelector('#results').innerHTML = chapterCards(q);
}
function soundButton() {
  return btn('sound', progress.muted ? 'Sound off' : 'Sound on', 'sound', '', pressed(!progress.muted));
}
function tone(k) {
  if (!progress.muted) playClickTone(k);
}
let tokens = [],
  menu = false;
function header(title, sub) {
  const action = warmup
    ? link('chat/' + unit.id, 'Skip', 'warmup-skip')
    : btn('menu', '•••', 'thread-more', '', 'aria-label="Conversation options" aria-expanded="' + menu + '"');
  return `<header class="thread-head"><div>
   <a class="thread-back" href="#" aria-label="Back to all conversations">←</a>
   <div class="thread-name"><h1>${esc(title)}</h1><small>${esc(sub)}</small></div>
   ${action}
   ${menu ? `<aside class="thread-menu">
     ${btn('translations', progress.hideEnglish ? 'Show translations' : 'Hide translations')}
     ${soundButton()}
     <details><summary>Topic words</summary>${unit.teachVocab.vocabItems.map((x) => `<p><b lang="ja">${esc(x.chunk)}</b> <span lang="ja">${esc(x.reading)}</span><br>${esc(x.gloss)}</p>`).join('')}</details>
   </aside>` : ''}
 </div></header>`;
}

function warmupFormula() {
  const { forms } = lesson.warmup;
  const form = forms[warmup.form];
  return `<div class="warmup-forms" role="group" aria-label="Grammar points">
    ${forms.map(({ label }, i) => btn('warmup-form', esc(label), 'warmup-form', i, `lang="ja" ${pressed(i === warmup.form)}`)).join('')}
    </div>
    <div class="warmup-panel warmup-rule">
      <p class="warmup-formula"><span class="warmup-slot">${esc(form.slot)}</span> <span lang="ja">${esc(form.attach)}</span></p>
      <p>${esc(form.feel)}</p>
      <p class="warmup-example"><span lang="ja">${esc(form.exampleStem)}<mark>${esc(form.exampleEnd)}</mark>${esc(form.exampleAfter)}</span>
      <span>${esc(form.exampleEn)}</span></p>
    </div>`;
}

function warmupMoments() {
  return `<div class="warmup-moments">
    ${lesson.warmup.moments.map(({ tag, prompt, stem, end, after, caption }) => `
      <div class="warmup-panel warmup-moment">
        <span class="warmup-tag">${esc(tag)}</span>
        <div class="warmup-prompt">${esc(prompt)}</div>
        <div class="warmup-response">
          <div lang="ja">${esc(stem)}<strong>${esc(end)}</strong>${esc(after)}</div>
          <small>${esc(caption)}</small>
        </div>
      </div>`).join('')}
    </div>`;
}

function warmupWords() {
  const words = unit.teachVocab.vocabItems.map(({ chunk, reading, gloss }, i) => {
    const open = warmup.words.has(i);
    const shortGloss = gloss.split(' (')[0].split(' / ')[0];
    return btn('warmup-word',
      `<span class="warmup-word-jp" lang="ja">${esc(chunk)}</span>
       <span class="warmup-gloss" ${open ? '' : 'hidden'}><span lang="ja">${esc(reading)}</span> · ${esc(shortGloss)}</span>`,
      'warmup-word', i, `aria-expanded="${open}"`);
  });
  return `<div class="warmup-words">${words.join('')}</div>
    <p class="warmup-hint">Tap a word for its reading</p>`;
}

function renderWarmup() {
  const { step } = warmup;
  const dots = warmupSteps.map((label, i) => btn(
    'warmup-step',
    i === step ? '●' : '○',
    'warmup-dot',
    i,
    `aria-label="Step ${i + 1} of 3 · ${label}"${i === step ? ' aria-current="step"' : ''}`,
  )).join('');
  const cards = [warmupFormula, warmupMoments, warmupWords];
  return header(lesson.title, `Step ${step + 1} of 3 · ${warmupSteps[step]}`) +
    `<main class="warmup">
      <section class="warmup-lcd" aria-label="${warmupSteps[step]}">
        <div class="warmup-dots" role="group" aria-label="Warmup steps">${dots}</div>
        ${cards[step]()}
      </section>
      ${btn('warmup-next', step === warmupSteps.length - 1 ? 'Start Practice →' : 'Next →', 'dark warmup-next')}
    </main>`;
}

function moveWarmup(delta) {
  const next = warmup.step + delta;
  if (next < 0) {
    location.hash = '#';
  } else if (next >= warmupSteps.length) {
    location.hash = '#chat/' + unit.id;
  } else {
    warmup.step = next;
    render(0, true);
  }
}
let wordPopup = null;
let dismissTimer;
const wordAnchor = '[data-token]';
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
            entry.indexed.some(({ term: item }) => item.jp.replace(/[！？、。]/g, '') === key),
        );
  const notes = [
    ...new Set([progress.hideEnglish ? line?.en : '', term.note, why].filter(Boolean)),
  ];
  if (!notes.length && !related.length) return '';
  return `<details><summary>More</summary>${notes.map((note) => `<p>${esc(note)}</p>`).join('')}
    ${related.length ? `<div class="related">Also in ${related.map((entry) => link('chat/' + entry.u.id, entry.l.title)).join(' · ')}</div>` : ''}
  </details>`;
}

function showWord(anchor, pinned = false) {
  clearTimeout(dismissTimer);
  if (wordPopup?.anchor === anchor && wordPopup.pinned === pinned) return;
  const info = tokens[Number(anchor.dataset.token)];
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
  const jp = line.tokens.map((term) => tokenMarkup(term, line, index, why)).join('');
  const translation = progress.hideEnglish ? '' : `<div class="translation">${esc(line.en)}</div>`;
  return `<div class="pd-msg-row ${who ? '' : 'is-player'}">
    ${who ? `<div class="pd-portrait-box">${renderPortraitSvg(who, mood || line.mood)}</div>` : ''}
    <div class="speech"><div class="pd-bubble ${who ? '' : 'is-player'}" ${index >= 0 ? `data-sent="${index}"` : ''}>
      <span data-chat-line lang="ja">${jp}</span>${translation}
    </div></div></div>`;
}
function thread(title, sub, lines, tail) {
  return (
    header(title, sub) +
    `<main class="thread"><section class="pd-lcd-messages conversation" tabindex="0" aria-label="Conversation">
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
    ${s.history.length === 0 ? '<small class="gesture touch-lookup-hint">Tap Japanese to look it up. Tap the rest to send.</small>' : ''}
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
  return `<div class="ending">
    ${next ? link('chat/' + next.id, 'Next conversation →', 'dark') : link('', 'All conversations →', 'dark')}
    ${btn('replay', 'Replay')}
  </div>`;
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
// New lines appear in conversational order. Animation only affects rendering.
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
    tail = app.querySelector('.thread-tail');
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
    tail.classList.add('reveal-replies');
    bottom(true);
  };
  tail.hidden = true;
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
      delay = 950;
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
  app.innerHTML = !unit ? home() : warmup ? renderWarmup() : learnChat();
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
  clearExtras();
  unit = ['chat', 'warmup'].includes(path) ? UNITS.find((u) => u.id === id) : null;
  warmup = unit && path === 'warmup' ? { step: 0, form: 0, words: new Set() } : null;
  s = null;
  if (unit) {
    lesson = LESSONS[id];
    if (!warmup) {
      s = fresh();
      if (progress.level !== unit.level) {
        progress.level = unit.level;
        save();
      }
    }
  }
  render(s ? 1 : 0);
  window.scrollTo(0, 0);
}
app.addEventListener('input', (e) => {
  if (e.target.id === 'search') {
    query = e.target.value;
    directory();
  }
});
window.addEventListener('keydown', (e) => {
  if (warmup) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      location.hash = '#';
    } else if (
      e.key === 'ArrowLeft' || e.key === 'ArrowRight' ||
      (e.key === 'Enter' && !e.target?.closest('button, a'))
    ) {
      e.preventDefault();
      if (!e.repeat) {
        tone('tap');
        moveWarmup(e.key === 'ArrowLeft' ? -1 : 1);
      }
    }
    return;
  }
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
  if (warmup) {
    if (act === 'warmup-next') {
      moveWarmup(1);
    } else if (act === 'warmup-step' && warmupSteps[k] && k !== warmup.step) {
      moveWarmup(k - warmup.step);
    } else if (act === 'warmup-form' && lesson.warmup.forms[k]) {
      warmup.form = k;
      render(0, true);
    } else if (act === 'warmup-word' && unit.teachVocab.vocabItems[k]) {
      if (warmup.words.has(k)) warmup.words.delete(k);
      else warmup.words.add(k);
      render(0, true);
    }
    return;
  }
  switch (act) {
    case 'level':
      progress.level = v;
      query = '';
      save();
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
      if (s.done && !done(unit.id)) {
        progress.completed.push(unit.id);
        save();
      }
      delete s.retry;
      clearExtras();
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
      render();
      return;
    }
    case 'replay':
      if (!s.done) return;
      s = fresh();
      clearExtras();
      render(1);
      return;
    default:
      return;
  }
  render(0, true);
});
window.addEventListener('hashchange', route);
route();
