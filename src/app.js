import { UNITS, ROADMAP } from './curriculum.js';
import { LESSONS, exchange, ROMAJI, getRomaji } from './lessons.js';
import { renderPortraitSvg } from './graphics.js';
import { playClickTone } from './audio.js';

const app = document.getElementById('app');
const levels = ['N5', 'N4', 'N3', 'N2', 'N1'];
const lockedLevels = new Set(['N1']);
const activeLevels = levels.filter((l) => !lockedLevels.has(l));
const isLockedLevel = (lvl) => lockedLevels.has(lvl);
const activeUnits = UNITS.filter((u) => !isLockedLevel(u.level));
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
const rawScenarios = stored.scenarios && typeof stored.scenarios === 'object' ? stored.scenarios : {};
const initialScenarios = {};
for (const u of UNITS) {
  const count = LESSONS[u.id]?.scenarios.length ?? 1;
  const list = Array.isArray(rawScenarios[u.id])
    ? [...new Set(rawScenarios[u.id].filter((n) => Number.isInteger(n) && n >= 0 && n < count))].sort((a, b) => a - b)
    : [];
  if (list.length) initialScenarios[u.id] = list;
}
const seedCompleted = [...new Set([...(Array.isArray(stored.completed) ? stored.completed : []), ...legacyCompleted])]
  .filter((id) => typeof id === 'string' && UNITS.some((u) => u.id === id));
for (const id of seedCompleted) {
  if (!initialScenarios[id]?.length) {
    initialScenarios[id] = LESSONS[id].scenarios.map((_, i) => i);
  }
}
const initialCompleted = [
  ...new Set([
    ...seedCompleted.filter((id) => (initialScenarios[id]?.length ?? 0) >= LESSONS[id].scenarios.length),
    ...UNITS.map((u) => u.id).filter((id) => (initialScenarios[id]?.length ?? 0) >= LESSONS[id].scenarios.length),
  ]),
];
const initialOrder = (Array.isArray(stored.order) ? stored.order : []).filter(
  (id) => typeof id === 'string' && initialScenarios[id]?.length,
);
for (const id of Object.keys(initialScenarios)) {
  if (!initialOrder.includes(id)) initialOrder.push(id);
}
const progress = {
  level: activeLevels.includes(savedLevel) ? savedLevel : 'N5',
  muted: stored.muted === true,
  hideEnglish: stored.hideEnglish === true,
  completed: initialCompleted,
  scenarios: initialScenarios,
  order: initialOrder,
};
function save() {
  try {
    localStorage.setItem('kotoba_chat_v3', JSON.stringify(progress));
  } catch {}
}
if (JSON.stringify(stored) !== JSON.stringify(progress)) save();

let unit, lesson, activeScenario, scenarioIdx = 0, s, timer;
let query = '';
let warmup;
const warmupSteps = ['How it works', 'When to use which', 'Words'];
const fresh = (mode = 'guided') => ({
  history: [],
  done: false,
  hideEnglish: mode === 'recall' ? true : progress.hideEnglish,
});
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
const chatHash = (id, idx = 0) => (idx > 0 ? `chat/${id}/${idx}` : `chat/${id}`);
const getTurn = (i) => activeScenario.turns[i](s.history.slice(0, i));
const current = () => getTurn(s.history.length);
const clearedScenarios = (id) => progress.scenarios[id] ?? [];
const hasScenario = (id, idx) => clearedScenarios(id).includes(idx);
const done = (id) => progress.completed.includes(id);
const started = (id) => clearedScenarios(id).length > 0 && !done(id);
const nextUnplayedScenario = (id) =>
  LESSONS[id].scenarios.findIndex((_, idx) => !hasScenario(id, idx));
const hideEnglishNow = () => (s ? s.hideEnglish : progress.hideEnglish);
const termIndex = (term) => {
  const reading = romanize(term.reading);
  return [term.jp, term.reading, term.en, ROMAJI[term.reading] || '', reading, shortVowels(reading)]
    .map(normalize)
    .join('\n');
};

function recordScenarioComplete(id, idx) {
  const list = [...new Set([...clearedScenarios(id), idx])].sort((a, b) => a - b);
  progress.scenarios[id] = list;
  progress.order = [...progress.order.filter((item) => item !== id), id];
  if (list.length >= LESSONS[id].scenarios.length && !done(id)) {
    progress.completed.push(id);
  }
  save();
}

// Index every authored scenario branch, alongside the six topic words on each card.
const catalog = activeUnits.map((u) => {
  const l = LESSONS[u.id];
  const vocab = u.teachVocab.vocabItems.map((x) => ({ jp: x.chunk, reading: x.reading, en: x.gloss }));
  const terms = new Map(vocab.map((term) => [term.jp, term]));
  const add = (term) => {
    if (!terms.has(term.jp)) terms.set(term.jp, term);
  };
  for (const sc of l.scenarios) {
    function walk(history) {
      const make = sc.turns[history.length];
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
  }
  const indexed = [...terms.values()].map((term) => ({ term, index: termIndex(term) }));
  const chapter = ROADMAP[u.level].chapters.find(({ lessons }) => lessons.some(({ chat }) => chat === u.id));
  const index = [
    u.level,
    u.title,
    u.summary,
    l.title,
    l.who,
    l.focus,
    u.grammarRowDetail,
    chapter?.title ?? '',
    ...l.scenarios.flatMap((sc) => [sc.title, sc.who, sc.setting]),
  ]
    .map(normalize)
    .concat(indexed.map((t) => t.index))
    .join('\n');
  return { u, l, vocab, indexed, index };
});
const menuChapters = Object.fromEntries(activeLevels.map((level) => [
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
const playableInLevelOrder = activeLevels.flatMap((level) =>
  menuChapters[level].flatMap(({ cards }) => cards.filter((entry) => entry.u)),
);
const stampColumns = { N5: 8, N4: 12, N3: 11, N2: 12, N1: 12 };

// Follow-up scenarios ready for blind retrieval, oldest-practiced topic first.
function waitingFollowups(level = null) {
  const pool = level
    ? playableInLevelOrder.filter(({ u }) => u.level === level)
    : playableInLevelOrder;
  return pool
    .filter(({ u }) => hasScenario(u.id, 0) && !done(u.id))
    .map((entry) => {
      const idx = entry.l.scenarios.findIndex((_, i) => i > 0 && !hasScenario(entry.u.id, i));
      if (idx < 0) return null;
      const orderPos = progress.order.indexOf(entry.u.id);
      return {
        ...entry,
        scenarioIdx: idx,
        scenario: entry.l.scenarios[idx],
        orderPos: orderPos === -1 ? Number.MAX_SAFE_INTEGER : orderPos,
      };
    })
    .filter(Boolean)
    .sort((a, b) => a.orderPos - b.orderPos);
}

// One retention scheduler drives both the Hero button and the End-of-Chat primary button:
// 1) Interleave an earlier topic's unseen follow-up once another topic has been played since.
// 2) Otherwise introduce the next unstarted topic via its Warmup.
// 3) Otherwise clear remaining follow-ups in this level.
// 4) Optionally spill into the next level when advancing from the end of a chat.
function nextScheduled(level, { allowCrossLevel = false } = {}) {
  const mostRecent = progress.order.at(-1);
  const pickInLevel = (lvl) => {
    const entries = playableInLevelOrder.filter(({ u }) => u.level === lvl);
    const followups = waitingFollowups(lvl);
    const nextFresh = entries.find(({ u }) => !hasScenario(u.id, 0));
    const interleaved = followups.find((f) => f.u.id !== mostRecent);
    if (interleaved) {
      return {
        kind: 'followup',
        u: interleaved.u,
        title: interleaved.scenario.title,
        href: chatHash(interleaved.u.id, interleaved.scenarioIdx),
      };
    }
    if (nextFresh) {
      return {
        kind: 'warmup',
        u: nextFresh.u,
        title: nextFresh.l.title,
        href: 'warmup/' + nextFresh.u.id,
      };
    }
    if (followups.length) {
      const first = followups[0];
      return {
        kind: 'followup',
        u: first.u,
        title: first.scenario.title,
        href: chatHash(first.u.id, first.scenarioIdx),
      };
    }
    return null;
  };

  const inLevel = pickInLevel(level);
  if (inLevel) return inLevel;
  if (allowCrossLevel) {
    const startIdx = Math.max(0, activeLevels.indexOf(level));
    for (let i = startIdx + 1; i < activeLevels.length; i++) {
      const next = pickInLevel(activeLevels[i]);
      if (next) return next;
    }
  }
  return null;
}

function home() {
  return `<nav class="pd-navbar"><div class="pd-navbar-inner"><a class="pd-brand" href="#">Japanese Micro-Dialogues</a>
    ${soundButton()}</div></nav>
    <main class="pd-roadmap-shell">
    <div class="pd-level-strip" aria-label="JLPT level">${levels.map((l) => {
      const locked = isLockedLevel(l);
      const active = !locked && l === progress.level && !query;
      return btn(
        'level',
        l,
        'pd-level-tab ' + (active ? 'is-here' : ''),
        l,
        locked ? 'disabled aria-disabled="true" title="N1 is locked for now"' : pressed(active),
      );
    }).join('')}</div>
    <div id="featured"></div>
    <div class="finder"><h1 id="directory-title">${progress.level} Conversations</h1>
    <input id="search" type="search" placeholder="Search topics, words, or grammar..." aria-label="Search all levels" value="${esc(query)}"></div>
    <div id="results"></div></main>`;
}

function progressHero() {
  const level = progress.level;
  const entries = playableInLevelOrder.filter(({ u }) => u.level === level);
  const scheduled = nextScheduled(level, { allowCrossLevel: false });
  const fallback = entries[0] ?? playableInLevelOrder[0];
  if (!scheduled && !fallback) return '';

  const desc = scheduled
    ? `Next up: ${scheduled.title} (${scheduled.u.level})`
    : `Replay: ${fallback.l.title} (${fallback.u.level})`;
  const ctaHref = scheduled ? scheduled.href : 'warmup/' + fallback.u.id;
  const ctaLabel = scheduled ? 'Play next →' : 'Play again →';

  const finishedInLevel = entries.filter(({ u }) => done(u.id)).length;
  const startedInLevel = entries.filter(({ u }) => started(u.id)).length;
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
    ...entries.map(({ u, l }) => {
      const cls = done(u.id) ? ' is-finished' : started(u.id) ? ' is-started' : '';
      const cleared = clearedScenarios(u.id).length;
      const tip = cleared && !done(u.id) ? `${l.title} (${cleared} of ${l.scenarios.length})` : l.title;
      return `<span class="stamp-dot${cls}" title="${esc(tip)}"></span>`;
    }),
    ...plannedNames.map((name) => `<span class="stamp-dot" title="${esc(name)}"></span>`),
  ].join('');
  return `<section class="pd-upnext-hero" aria-labelledby="home-progress">
    <div class="progress-copy">
      <h2 id="home-progress" class="pd-upnext-title">${finishedInLevel} of ${totalInLevel} finished</h2>
      <p class="pd-upnext-desc">${esc(desc)}</p>
      ${link(ctaHref, ctaLabel, 'pd-upnext-cta')}
    </div>
    <div class="progress-stamps" style="--stamp-columns: ${columns}; --stamp-rows: ${rows}">
      <div class="stamp-header"><span>${level} STAMPS</span><span>${finishedInLevel} / ${totalInLevel}</span></div>
      <div class="stamp-marks" role="img"
        aria-label="${finishedInLevel} finished, ${startedInLevel} in progress, ${entries.length} playable, ${totalInLevel} total">${marks}</div>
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
    </article>`;
  }
  const { u, l, indexed } = entry;
  const hits = q ? indexed.filter((t) => t.index.includes(q)).slice(0, 3) : [];
  const gloss = ({ term: t }) =>
    `<div><b lang="ja">${esc(t.jp)}</b> <span lang="ja">${esc(t.reading)}</span> · ${esc(t.en)}</div>`;
  const nextIdx = nextUnplayedScenario(u.id);
  const href = started(u.id) && nextIdx > 0 ? chatHash(u.id, nextIdx) : 'warmup/' + u.id;
  return `<article class="pd-unit-card">
    <div class="card-copy">
      <div class="topic-title">${levelTag(u.level, q)}
        <h3>${esc(l.title)}</h3>
        ${done(u.id) ? '<span class="completion-stamp" role="img" aria-label="Completed"><span lang="ja">済</span></span>' : ''}
      </div>
      <p class="card-summary">${esc(u.summary)}</p>
      <p class="patterns" lang="ja">${esc(l.focus)}</p>
      ${hits.length ? `<div class="gloss">${hits.map(gloss).join('')}</div>` : ''}
    </div>
    ${link(href, 'Play →', 'dark card-play')}
  </article>`;
}

function chapterCards(q) {
  const level = progress.level;
  const groups = q ? activeLevels.flatMap((lvl) => menuChapters[lvl]) : menuChapters[level];
  const playableGroups = [];
  const plannedCards = [];
  for (const { title, cards } of groups) {
    const matches = q ? cards.filter(({ index }) => index.includes(q)) : cards;
    const ready = matches.filter((entry) => entry.u);
    const planned = matches.filter((entry) => !entry.u);
    if (ready.length) playableGroups.push({ title, ready });
    if (planned.length) plannedCards.push(...planned);
  }
  const firstOpen = q
    ? -1
    : (() => {
        const unfinished = playableGroups.findIndex(({ ready }) =>
          ready.some((entry) => !done(entry.u.id)),
        );
        return unfinished >= 0 ? unfinished : playableGroups.length ? 0 : -1;
      })();
  const chapters = playableGroups
    .map(({ title, ready }, idx) => `<details class="conversation-chapter"${q || idx === firstOpen ? ' open' : ''}>
      <summary><span class="chapter-title">${esc(title)}</span>
        ${chapterChevron}
      </summary>
      <div class="pd-unit-list">${ready.map((entry) => conversationCard(entry, q)).join('')}</div>
    </details>`)
    .join('');
  const comingSoon = plannedCards.length
    ? `<details class="conversation-chapter planned-pile"${q ? ' open' : ''}>
      <summary><span class="chapter-title">Coming soon</span>
        ${chapterChevron}
      </summary>
      <div class="pd-unit-list">${plannedCards.map((entry) => conversationCard(entry, q)).join('')}</div>
    </details>`
    : '';
  if (q) return chapters + comingSoon || '<p>No matches. Try a different word.</p>';
  return `<p class="level-intro">${esc(ROADMAP[level].description)}</p>${chapters}${comingSoon}`;
}

function directory() {
  const q = normalize(query.trim());
  app.querySelectorAll('.pd-level-tab').forEach((tab) => {
    if (isLockedLevel(tab.dataset.v)) return;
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
    ? link(chatHash(unit.id, scenarioIdx), 'Skip', 'warmup-skip')
    : btn('menu', '•••', 'thread-more', '', 'aria-label="Conversation options" aria-expanded="' + menu + '"');
  return `<header class="thread-head"><div>
   <a class="thread-back" href="#" aria-label="Back to all conversations">←</a>
   <div class="thread-name"><h1>${esc(title)}</h1><small>${esc(sub)}</small></div>
   ${action}
   ${menu ? `<aside class="thread-menu">
     ${btn('translations', hideEnglishNow() ? 'Show translations' : 'Hide translations')}
     ${soundButton()}
     ${scenarioIdx > 0 ? link(`warmup/${unit.id}/${scenarioIdx}`, 'Review warmup') : ''}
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
    location.hash = '#' + chatHash(unit.id, scenarioIdx);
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
  // Clear the bubble's own English translation line when opening below a bubble token.
  const bubble = anchor.closest('.pd-bubble');
  const bubbleBottom = bubble?.getBoundingClientRect().bottom ?? bounds.bottom;
  const preferredBelow = bubbleBottom + 7;
  const belowTop =
    preferredBelow + panel.offsetHeight + room <= viewport.clientHeight ? preferredBelow : bounds.bottom + 7;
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
    ...new Set([hideEnglishNow() ? line?.en : '', term.note, why].filter(Boolean)),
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
  const roman = unit.level === 'N5' && getRomaji(term.reading, term.jp);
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
  const translation = hideEnglishNow() ? '' : `<div class="translation">${esc(line.en)}</div>`;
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
  const hideChoiceEnglish = hideEnglishNow() || activeScenario.mode === 'transfer';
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
          `<span lang="ja">${japanese}</span>${hideChoiceEnglish ? touchSend : `<span class="translation">${player.en}</span>`}`,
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
    scenarioIdx === 0 && unit.id === 'n4-u2' && i === 1
      ? 'The next morning'
      : scenarioIdx === 0 && unit.id === 'n5-u1' && i === 1
        ? 'A moment later'
        : '';
  const bubble = message(t.incoming, activeScenario.character, 'expectant');
  return cue ? `<div data-beat><div class="time-cue">${cue}</div>${bubble}</div>` : bubble;
}
function sentMessages(turn, reply, index) {
  const result = exchange(turn, reply.w, reply.f);
  return (
    message(result.player, null, null, index, result.why) +
    message(result.reaction, activeScenario.character, result.reaction.mood, -1, result.why)
  );
}
function learnTail() {
  if (!s.done) return guidedReplies(current());
  const next = nextScheduled(unit.level, { allowCrossLevel: true });
  return `<div class="ending">
    ${next ? link(next.href, 'Next conversation →', 'dark') : link('', 'All conversations →', 'dark')}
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
  return thread(activeScenario.title, activeScenario.who + ' · ' + unit.level, lines, learnTail());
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
    if (typeof requestAnimationFrame === 'function') {
      requestAnimationFrame(() => bottom(true));
    }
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
  const [path, id, rawIdx] = location.hash.slice(1).split('/');
  clearExtras();
  unit = ['chat', 'warmup'].includes(path) ? activeUnits.find((u) => u.id === id) : null;
  warmup = unit && path === 'warmup' ? { step: 0, form: 0, words: new Set() } : null;
  s = null;
  scenarioIdx = 0;
  activeScenario = null;
  if (unit) {
    lesson = LESSONS[id];
    scenarioIdx =
      rawIdx !== undefined && /^\d+$/.test(rawIdx) && lesson.scenarios[Number(rawIdx)]
        ? Number(rawIdx)
        : 0;
    if (!warmup) {
      activeScenario = lesson.scenarios[scenarioIdx];
      s = fresh(activeScenario.mode);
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
      if (isLockedLevel(v) || !activeLevels.includes(v)) return;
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
      if (s) {
        s.hideEnglish = !s.hideEnglish;
        if (activeScenario.mode !== 'recall') {
          progress.hideEnglish = s.hideEnglish;
          save();
        }
      } else {
        progress.hideEnglish = !progress.hideEnglish;
        save();
      }
      clearExtras();
      render(0, true);
      return;
    case 'reply': {
      if (s.done) return;
      const turn = current();
      const option = replyOptions(turn)[k];
      if (!option) return;
      s.history.push(option);
      s.done = s.history.length === activeScenario.turns.length;
      if (s.done) {
        recordScenarioComplete(unit.id, scenarioIdx);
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
      s = fresh(activeScenario.mode);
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
