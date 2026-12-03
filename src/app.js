import { UNITS } from './curriculum.js';
import { LEXICON, renderTokenizedJapanese } from './dictionary.js';
import { playClickTone } from './audio.js';
import {
  PD_ICONS,
  renderHeroMiniEmblem,
  renderPortraitSvg,
  renderTeachComparisonArt
} from './graphics.js';

const STORAGE_KEY = 'kotoba_roadmap_v2';
const LEVELS = ['N5', 'N4', 'N3', 'N2', 'N1'];
const CHAT_CHARACTER_MS = 32;

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore storage errors
  }
  return {
    selectedLevel: 'N4',
    lastUnitId: 'n4-u1',
    // stepStatus[unitId] = { step1: bool, step2: bool, step3Count: number, poolIdx: number }
    stepStatus: {}
  };
}

function saveProgress(prog) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(prog));
  } catch {
    // ignore storage errors
  }
}

const progress = loadProgress();

function getUnitStatus(unitId) {
  if (!progress.stepStatus[unitId]) {
    progress.stepStatus[unitId] = { step1: false, step2: false, step3Count: 0, poolIdx: 0 };
  }
  return progress.stepStatus[unitId];
}

const state = {
  // 'roadmap' | 'all-grammar' | 'all-vocab' | 'step1-vocab' | 'step2-grammar' | 'step3-chat' | 'complete'
  view: 'roadmap',
  selectedLevel: progress.selectedLevel || 'N4',
  searchQuery: '',
  activeUnitId: progress.lastUnitId || 'n4-u1',

  // Teach screen state
  teachSide: 'B',

  // Step 3 Chat state
  sessionPoolIndex: 0,
  scenes: [],
  sceneIdx: 0,
  selectedKey: 'A',
  sentChoice: null,
  triedKeys: [],
  clearedScene: false,
  firstTryCount: 0,
  inspectedWord: null
};

const appEl = document.getElementById('app');
let chatTyping = null;
let chatTypingTimer = null;

function getUnitById(id) {
  return UNITS.find((u) => u.id === id) || UNITS[0];
}

function getActiveUnit() {
  return getUnitById(state.activeUnitId);
}

function getUnitsForLevel(level) {
  return UNITS.filter((u) => u.level === level).sort((a, b) => a.unitNum - b.unitNum);
}

// Find the active "Up Next" unit + step in the currently selected JLPT level
function getUpNextForLevel(level) {
  const levelUnits = getUnitsForLevel(level);
  for (const unit of levelUnits) {
    const st = getUnitStatus(unit.id);
    if (!st.step1) return { unit, nextStep: 1 };
    if (!st.step2) return { unit, nextStep: 2 };
    if (st.step3Count === 0) return { unit, nextStep: 3 };
  }
  return { unit: levelUnits[0] || UNITS[0], nextStep: 1 };
}

function openStep1Vocab(unitId) {
  playClickTone('tap');
  const unit = getUnitById(unitId);
  state.activeUnitId = unit.id;
  state.selectedLevel = unit.level;
  state.view = 'step1-vocab';
  state.teachSide = 'B';
  progress.lastUnitId = unit.id;
  progress.selectedLevel = unit.level;
  saveProgress(progress);
  window.scrollTo({ top: 0, behavior: 'instant' });
  render();
}

function openStep2Grammar(unitId, markStep1Done = false) {
  playClickTone('flip');
  const unit = getUnitById(unitId);
  if (markStep1Done) {
    getUnitStatus(unit.id).step1 = true;
  }
  state.activeUnitId = unit.id;
  state.selectedLevel = unit.level;
  state.view = 'step2-grammar';
  state.teachSide = 'B';
  progress.lastUnitId = unit.id;
  progress.selectedLevel = unit.level;
  saveProgress(progress);
  window.scrollTo({ top: 0, behavior: 'instant' });
  render();
}

function openStep3Chats(unitId, { markStep2Done = false, advancePool = false } = {}) {
  playClickTone('flip');
  const unit = getUnitById(unitId);
  const st = getUnitStatus(unit.id);
  if (markStep2Done) {
    st.step2 = true;
  }

  let poolIdx = st.poolIdx || 0;
  if (advancePool && unit.pools.length > 1) {
    poolIdx = (poolIdx + 1) % unit.pools.length;
    st.poolIdx = poolIdx;
  }
  saveProgress(progress);

  state.activeUnitId = unit.id;
  state.selectedLevel = unit.level;
  state.sessionPoolIndex = poolIdx;

  const rawScenes = unit.pools[poolIdx] || unit.pools[0];
  state.scenes = advancePool && unit.pools.length === 1 ? shuffleArray([...rawScenes]) : [...rawScenes];
  state.sceneIdx = 0;
  state.firstTryCount = 0;
  prepareScene(0);
  state.view = 'step3-chat';
  window.scrollTo({ top: 0, behavior: 'instant' });
  render();
}

function prepareScene(idx) {
  const scene = state.scenes[idx];
  if (!scene) return;
  state.sceneIdx = idx;
  state.triedKeys = [];
  state.sentChoice = null;
  state.clearedScene = false;
  state.inspectedWord = null;
  state.selectedKey = scene.choices[0]?.key || 'A';
  startChatTyping([['incoming', scene.incoming]]);
}

function stopChatTyping() {
  window.clearInterval(chatTypingTimer);
  chatTypingTimer = null;
  chatTyping = null;
}

function startChatTyping(messages) {
  stopChatTyping();
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const lines = messages.map(([name, text]) => ({
    name,
    text,
    characters: Array.from(text),
    shown: 0
  }));
  chatTyping = { lines, lineIndex: 0 };
  chatTypingTimer = window.setInterval(() => {
    const line = lines[chatTyping.lineIndex];
    const character = line.characters[line.shown];
    line.shown += 1;
    if (character.trim()) playClickTone('type');
    if (line.shown === line.characters.length) chatTyping.lineIndex += 1;
    paintChatTyping();
    if (chatTyping.lineIndex === lines.length) stopChatTyping();
  }, CHAT_CHARACTER_MS);
}

function paintChatTyping() {
  if (!chatTyping) return;
  const { lines, lineIndex } = chatTyping;

  for (const [index, line] of lines.entries()) {
    const element = appEl.querySelector(`[data-chat-line="${line.name}"]`);
    element.closest('.pd-msg-row').hidden = index > lineIndex;
    if (index < lineIndex) {
      if (element.hasAttribute('data-typing')) {
        element.removeAttribute('data-typing');
        element.innerHTML = renderTokenizedJapanese(line.text, state.inspectedWord);
      }
      continue;
    }

    element.toggleAttribute('data-typing', index === lineIndex);
    element.textContent = line.characters.slice(0, line.shown).join('');
  }

  if (state.sentChoice) {
    appEl.querySelector('.pd-lcd-feedback').hidden = lineIndex < lines.length;
  }
}

function submitSelectedReply() {
  const scene = state.scenes[state.sceneIdx];
  if (!scene) return;

  if (state.clearedScene) {
    if (state.sceneIdx + 1 < state.scenes.length) {
      playClickTone('tap');
      prepareScene(state.sceneIdx + 1);
      render();
    } else {
      playClickTone('clear');
      const st = getUnitStatus(state.activeUnitId);
      st.step3Count = (st.step3Count || 0) + 1;
      saveProgress(progress);
      state.view = 'complete';
      window.scrollTo({ top: 0, behavior: 'instant' });
      render();
    }
    return;
  }

  const chosen = scene.choices.find((c) => c.key === state.selectedKey);
  if (!chosen) return;

  state.sentChoice = chosen;
  startChatTyping([['player', chosen.jp], ['reaction', chosen.npcReply]]);

  if (chosen.correct) {
    if (state.triedKeys.length === 0) {
      state.firstTryCount += 1;
    }
    state.clearedScene = true;
    playClickTone('clear');
    render();
  } else {
    if (!state.triedKeys.includes(chosen.key)) {
      state.triedKeys.push(chosen.key);
    }
    playClickTone('oops');
    const nextUntried = scene.choices.find((c) => !state.triedKeys.includes(c.key));
    if (nextUntried) {
      state.selectedKey = nextUntried.key;
    }
    render();
  }
}

function getNextUnitAfter(unitId) {
  const idx = UNITS.findIndex((u) => u.id === unitId);
  if (idx >= 0 && idx + 1 < UNITS.length) {
    return UNITS[idx + 1];
  }
  return null;
}

function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// ==========================================================================
// RENDERERS
// ==========================================================================

function renderTopNavbar(mode = 'gray') {
  const isYellow = mode === 'yellow';
  const searchActiveClass = state.searchQuery ? ' has-value' : '';

  return `
    <nav class="pd-navbar${isYellow ? ' is-yellow' : ''}" id="pd-navbar">
      <div class="pd-navbar-inner">
        <button class="pd-brand" data-action="go-roadmap" title="Back to Roadmap">
          kotoba
        </button>

        <ul class="pd-nav-links">
          ${
            !isYellow
              ? `
            <li class="pd-search-wrap">
              <span class="pd-search-icon-btn">${PD_ICONS.search}</span>
              <input
                type="search"
                id="pd-search-input"
                class="pd-search-input${searchActiveClass}"
                placeholder="Search words or grammar…"
                value="${escapeAttr(state.searchQuery)}"
                aria-label="Search syllabus"
              />
            </li>`
              : ''
          }
          <li>
            <button class="pd-nav-btn" data-action="go-roadmap">
              <span class="pd-nav-icon">${PD_ICONS.sparkles}</span>
              <span>Roadmap</span>
            </button>
          </li>
          <li>
            <button class="pd-nav-btn" data-action="go-all-grammar">
              <span class="pd-nav-icon">${PD_ICONS.grid}</span>
              <span>All Grammar</span>
            </button>
          </li>
          <li>
            <button class="pd-nav-btn" data-action="go-all-vocab">
              <span class="pd-nav-icon">${PD_ICONS.bean}</span>
              <span>All Vocab</span>
            </button>
          </li>
          <li>
            ${
              isYellow
                ? `<button class="pd-nav-cta is-dark" data-action="go-roadmap">Roadmap</button>`
                : `<button class="pd-nav-cta" data-action="continue-upnext">Continue</button>`
            }
          </li>
        </ul>
      </div>
    </nav>
  `;
}

function renderRoadmapScreen() {
  const q = state.searchQuery.trim().toLowerCase();
  const levelUnits = q
    ? UNITS.filter((u) =>
        `${u.level} ${u.title} ${u.summary} ${u.vocabRowDetail} ${u.grammarRowDetail}`
          .toLowerCase()
          .includes(q)
      )
    : getUnitsForLevel(state.selectedLevel);

  const { unit: upUnit, nextStep } = getUpNextForLevel(state.selectedLevel);
  const upStatus = getUnitStatus(upUnit.id);
  const sceneCount = (upUnit.pools[upStatus.poolIdx || 0] || upUnit.pools[0]).length;

  let primaryBtnLabel = 'Start Step 1: Learn 6 Words →';
  let primaryStep = 1;
  if (nextStep === 2) {
    primaryBtnLabel = 'Continue to Step 2: Grammar →';
    primaryStep = 2;
  } else if (nextStep === 3) {
    primaryBtnLabel = `Continue to Step 3: ${sceneCount} Chat Scenes →`;
    primaryStep = 3;
  }

  return `
    ${renderTopNavbar('gray')}
    <main class="pd-roadmap-shell">
      <!-- JLPT N5-N1 Internal Level Strip (grounded in play.date/dev/ internal-nav) -->
      <ul class="pd-level-strip" role="tablist" aria-label="JLPT Level">
        ${LEVELS.map(
          (lvl) => `
          <li>
            <button
              class="pd-level-tab${!q && state.selectedLevel === lvl ? ' is-here' : ''}"
              data-action="select-level"
              data-level="${lvl}"
            >JLPT ${lvl}</button>
          </li>`
        ).join('')}
      </ul>

      <h1 class="pd-roadmap-heading">
        ${q ? `Search Results (${levelUnits.length})` : `JLPT ${state.selectedLevel} Roadmap`}
      </h1>

      ${
        !q
          ? `
        <!-- "Up Next" Blue Split Hero Card (grounded in .card.hero.sdk on play.date/dev/) -->
        <section class="pd-upnext-hero" aria-label="Current recommended step">
          <div>
            <h2 class="pd-upnext-title">Up Next — Unit ${upUnit.unitNum}: ${upUnit.title}</h2>
            <p class="pd-upnext-desc">${upUnit.heroBlurb}</p>
            <button
              class="pd-upnext-cta"
              data-action="launch-step"
              data-unit="${upUnit.id}"
              data-step="${primaryStep}"
            >
              <span>${primaryBtnLabel}</span>
            </button>
            <div class="pd-upnext-skips">
              ${
                primaryStep !== 1
                  ? `<button class="pd-upnext-skip-btn" data-action="launch-step" data-unit="${upUnit.id}" data-step="1">Review Step 1: 6 Words</button><span>·</span>`
                  : ''
              }
              ${
                primaryStep !== 2
                  ? `<button class="pd-upnext-skip-btn" data-action="launch-step" data-unit="${upUnit.id}" data-step="2">Skip to Step 2: Grammar</button>${primaryStep !== 3 ? '<span>·</span>' : ''}`
                  : ''
              }
              ${
                primaryStep !== 3
                  ? `<button class="pd-upnext-skip-btn" data-action="launch-step" data-unit="${upUnit.id}" data-step="3">Skip to Step 3: ${sceneCount} Chat Scenes</button>`
                  : ''
              }
            </div>
          </div>

          <!-- Clean 1-bit Unit Step Checklist Window (zero hardware device) -->
          <div class="pd-unit-tracker-win" aria-label="Unit ${upUnit.unitNum} steps">
            <div class="pd-unit-tracker-bar">Unit ${upUnit.unitNum}</div>
            <div class="pd-unit-tracker-list">
              <button
                class="pd-unit-tracker-item${primaryStep === 1 ? ' is-current' : ''}"
                data-action="launch-step"
                data-unit="${upUnit.id}"
                data-step="1"
              >
                <span>${upStatus.step1 ? '✓' : primaryStep === 1 ? '▶' : '○'}</span>
                <span>Step 1: 6 Words</span>
              </button>
              <button
                class="pd-unit-tracker-item${primaryStep === 2 ? ' is-current' : ''}"
                data-action="launch-step"
                data-unit="${upUnit.id}"
                data-step="2"
              >
                <span>${upStatus.step2 ? '✓' : primaryStep === 2 ? '▶' : '○'}</span>
                <span>Step 2: Grammar</span>
              </button>
              <button
                class="pd-unit-tracker-item${primaryStep === 3 ? ' is-current' : ''}"
                data-action="launch-step"
                data-unit="${upUnit.id}"
                data-step="3"
              >
                <span>${upStatus.step3Count > 0 ? '✓' : primaryStep === 3 ? '▶' : '○'}</span>
                <span>Step 3: ${sceneCount} Chats</span>
              </button>
            </div>
          </div>
        </section>`
          : ''
      }

      <!-- Ordered White Unit Syllabus Cards -->
      <ul class="pd-unit-list" role="list">
        ${
          levelUnits.length
            ? levelUnits.map((unit) => renderUnitCardHtml(unit, Boolean(q))).join('')
            : `<li class="pd-unit-card" style="text-align:center;">
                <p style="font-size:19px;font-weight:700;margin:0 0 14px;">No units matched "${escapeHtml(state.searchQuery)}".</p>
                <button class="pd-secondary-pill" data-action="clear-search">Clear Search</button>
              </li>`
        }
      </ul>
    </main>
  `;
}

function renderUnitCardHtml(unit, showLevelPrefix = false) {
  const st = getUnitStatus(unit.id);
  const allDone = st.step1 && st.step2 && st.step3Count > 0;
  const badgeSvg = unit.badge === 'chat' ? PD_ICONS.unitChat : PD_ICONS.unitBook;
  const prefix = showLevelPrefix ? `${unit.level} · ` : '';

  return `
    <li class="pd-unit-card">
      <div class="pd-unit-header">
        <div class="pd-unit-title-wrap">
          <span class="pd-unit-badge-icon">${badgeSvg}</span>
          <h2 class="pd-unit-title">${prefix}Unit ${unit.unitNum}: ${unit.title}</h2>
        </div>
        ${allDone ? `<span class="pd-unit-done-label">Completed ✓</span>` : ''}
      </div>
      <p class="pd-unit-summary">${unit.summary}</p>

      <ul class="pd-step-rows" role="list">
        <li>
          <button
            class="pd-step-row-btn${st.step1 ? ' is-done' : ''}"
            data-action="launch-step"
            data-unit="${unit.id}"
            data-step="1"
          >
            <span class="pd-step-row-text">
              <strong>Step 1: Words</strong>
              <span class="pd-step-row-detail">(${unit.vocabRowDetail})</span>
            </span>
            <span class="pd-step-row-right">
              ${st.step1 ? `<span class="pd-step-check">✓</span>` : ''}
              ${PD_ICONS.arrowRight}
            </span>
          </button>
        </li>

        <li>
          <button
            class="pd-step-row-btn${st.step2 ? ' is-done' : ''}"
            data-action="launch-step"
            data-unit="${unit.id}"
            data-step="2"
          >
            <span class="pd-step-row-text">
              <strong>Step 2: Grammar</strong>
              <span class="pd-step-row-detail">(${unit.grammarRowDetail})</span>
            </span>
            <span class="pd-step-row-right">
              ${st.step2 ? `<span class="pd-step-check">✓</span>` : ''}
              ${PD_ICONS.arrowRight}
            </span>
          </button>
        </li>

        <li>
          <button
            class="pd-step-row-btn${st.step3Count > 0 ? ' is-done' : ''}"
            data-action="launch-step"
            data-unit="${unit.id}"
            data-step="3"
          >
            <span class="pd-step-row-text">
              <strong>Step 3: Practice</strong>
              <span class="pd-step-row-detail">(${unit.practiceRowDetail})</span>
            </span>
            <span class="pd-step-row-right">
              ${st.step3Count > 0 ? `<span class="pd-step-check">✓</span>` : ''}
              ${PD_ICONS.arrowRight}
            </span>
          </button>
        </li>
      </ul>
    </li>
  `;
}

// Directory Views ("All Grammar" & "All Vocab" across N5–N1)
function renderDirectoryScreen(kind) {
  const isGrammar = kind === 'grammar';
  const q = state.searchQuery.trim().toLowerCase();

  return `
    ${renderTopNavbar('gray')}
    <main class="pd-roadmap-shell">
      <h1 class="pd-roadmap-heading" style="margin-top:16px;">
        ${isGrammar ? 'All Grammar Points (N5–N1)' : 'All Vocab Packs (N5–N1)'}
      </h1>

      <ul class="pd-unit-list" role="list">
        ${LEVELS.map((lvl) => {
          const units = getUnitsForLevel(lvl).filter((u) => {
            if (!q) return true;
            const hay = `${u.title} ${u.vocabRowDetail} ${u.grammarRowDetail}`.toLowerCase();
            return hay.includes(q);
          });
          if (!units.length) return '';

          return `
            <li class="pd-unit-card">
              <div class="pd-unit-header">
                <div class="pd-unit-title-wrap">
                  <span class="pd-unit-badge-icon">${isGrammar ? PD_ICONS.unitBook : PD_ICONS.unitChat}</span>
                  <h2 class="pd-unit-title">JLPT ${lvl}</h2>
                </div>
              </div>
              <p class="pd-unit-summary">
                ${isGrammar ? `Click any ${lvl} grammar point to jump straight into its 1-minute lesson.` : `Click any ${lvl} 6-word pack to learn all 6 words in context.`}
              </p>
              <ul class="pd-step-rows" role="list">
                ${units
                  .map((u) => {
                    const st = getUnitStatus(u.id);
                    const done = isGrammar ? st.step2 : st.step1;
                    return `
                      <li>
                        <button
                          class="pd-step-row-btn${done ? ' is-done' : ''}"
                          data-action="launch-step"
                          data-unit="${u.id}"
                          data-step="${isGrammar ? '2' : '1'}"
                        >
                          <span class="pd-step-row-text">
                            <strong>Unit ${u.unitNum}:</strong>
                            <span class="pd-step-row-detail">${isGrammar ? u.grammarRowDetail : u.vocabRowDetail}</span>
                          </span>
                          <span class="pd-step-row-right">
                            ${done ? `<span class="pd-step-check">✓</span>` : ''}
                            ${PD_ICONS.arrowRight}
                          </span>
                        </button>
                      </li>`;
                  })
                  .join('')}
              </ul>
            </li>`;
        }).join('')}
      </ul>
    </main>
  `;
}

function renderTeachStepScreen(stepNum) {
  const unit = getActiveUnit();
  const isStep1 = stepNum === 1;
  const t = isStep1 ? unit.teachVocab : unit.teachGrammar;
  const st = getUnitStatus(unit.id);
  const sceneCount = (unit.pools[st.poolIdx || 0] || unit.pools[0]).length;
  const isA = state.teachSide === 'A';
  const isB = state.teachSide === 'B';

  const leftListHtml = isStep1
    ? `<ul class="pd-vocab-teach-list">
        ${(t.vocabItems || [])
          .map(
            (item) => `
          <li class="pd-vocab-teach-row">
            <div>
              <span class="pd-vocab-chunk">${item.chunk}</span>
              <span class="pd-vocab-reading">${item.reading}</span>
            </div>
            <div class="pd-vocab-gloss">${item.gloss}</div>
          </li>`
          )
          .join('')}
      </ul>`
    : `<ul class="pd-snap-list">
        ${(t.snaps || [])
          .map(
            (s) => `
          <li class="pd-snap-item">
            <span class="pd-snap-bullet">•</span>
            <div>
              <span class="pd-snap-jp">${s.jp}</span>
              <span class="pd-snap-en">${s.en}</span>
            </div>
          </li>`
          )
          .join('')}
      </ul>`;

  const nextBtnHtml = isStep1
    ? `<button class="pd-primary-pill" data-action="finish-step1-go-step2" data-unit="${unit.id}">
        <span>Continue to Step 2: Grammar →</span>
      </button>`
    : `<div style="display:flex;flex-wrap:wrap;align-items:center;gap:12px;">
        <button class="pd-primary-pill" data-action="finish-step2-go-step3" data-unit="${unit.id}">
          <span>Continue to Step 3: Play ${sceneCount} Chats →</span>
        </button>
        <button class="pd-secondary-pill" data-action="launch-step" data-unit="${unit.id}" data-step="1">
          ← Step 1: Words
        </button>
      </div>`;

  return `
    ${renderTopNavbar('yellow')}
    <header class="pd-yellow-hero">
      <div class="pd-yellow-hero-inner">
        <h1 class="pd-hero-title">${t.heroTitle}</h1>
        <div class="pd-hero-mini-art">
          ${renderHeroMiniEmblem(unit.artKey)}
        </div>
        <nav class="pd-breadcrumb" aria-label="Breadcrumb">
          <button data-action="go-roadmap">JLPT ${unit.level} Roadmap</button>
          <span>›</span>
          <span>Unit ${unit.unitNum}: ${unit.title}</span>
          <span>›</span>
          <strong>${isStep1 ? 'Step 1 of 3: Words' : 'Step 2 of 3: Grammar'}</strong>
        </nav>
      </div>
    </header>

    <main class="pd-teach-grid">
      <section>
        <h2 class="pd-teach-lead">${t.leadHtml}</h2>
        <p class="pd-teach-body">${t.bodyHtml}</p>
        ${leftListHtml}
        ${nextBtnHtml}
      </section>

      <section aria-label="Interactive A/B comparison">
        <div class="pd-ab-switch" role="tablist">
          <button
            class="pd-ab-option${isA ? ' is-active' : ''}"
            data-action="flip-teach"
            data-side="A"
          >
            ${isA ? '● ' : ''}${t.compareA.switchLabel}
          </button>
          <button
            class="pd-ab-option${isB ? ' is-active' : ''}"
            data-action="flip-teach"
            data-side="B"
          >
            ${isB ? '● ' : ''}${t.compareB.switchLabel}
          </button>
        </div>

        <div class="pd-lcd-stack">
          <div class="pd-lcd-compare-card${isA ? ' is-active' : ''}" data-action="flip-teach" data-side="A">
            <div class="pd-lcd-compare-left">
              <div class="pd-lcd-compare-head">${t.compareA.head}</div>
              <div class="pd-lcd-compare-note">${t.compareA.note}</div>
              <div class="pd-lcd-hud-bar">
                <span>A:Flip</span>
              </div>
            </div>
            <div class="pd-lcd-compare-right">
              ${renderTeachComparisonArt(t.compareA)}
              ${isA ? `<span class="pd-lcd-corner-badge">A</span>` : ''}
            </div>
          </div>

          <div class="pd-lcd-compare-card${isB ? ' is-active' : ''}" data-action="flip-teach" data-side="B">
            <div class="pd-lcd-compare-left">
              <div class="pd-lcd-compare-head">${t.compareB.head}</div>
              <div class="pd-lcd-compare-note">${t.compareB.note}</div>
              <div class="pd-lcd-hud-bar">
                <span>A:Flip</span>
              </div>
            </div>
            <div class="pd-lcd-compare-right">
              ${renderTeachComparisonArt(t.compareB)}
              ${isB ? `<span class="pd-lcd-corner-badge">B</span>` : ''}
            </div>
          </div>
        </div>
      </section>
    </main>
  `;
}

function renderChatStepScreen() {
  const unit = getActiveUnit();
  const scene = state.scenes[state.sceneIdx];
  if (!scene) return renderRoadmapScreen();

  const total = state.scenes.length;
  const currentNum = state.sceneIdx + 1;
  const progressPct = Math.round((currentNum / total) * 100);
  const unseenTag = state.sessionPoolIndex > 0 ? ' · Fresh Unseen Set' : '';
  const wordEntry = state.inspectedWord ? LEXICON[state.inspectedWord] : null;

  return `
    <header class="pd-chat-header">
      <div class="pd-chat-header-inner">
        <div class="pd-chat-header-left">
          <button class="pd-brand" data-action="go-roadmap">kotoba</button>
          <button class="pd-back-link" data-action="launch-step" data-unit="${unit.id}" data-step="2">
            ← Step 2: Grammar
          </button>
        </div>

        <div class="pd-chat-header-center">
          <h1 class="pd-chat-header-title">${unit.teachGrammar.heroTitle}</h1>
          <p class="pd-chat-header-sub">
            Unit ${unit.unitNum} · Step 3 of 3 · Scene ${currentNum} of ${total} (${scene.title}${unseenTag})
          </p>
        </div>

      </div>
    </header>

    <main class="pd-chat-stage">
      <section aria-label="Conversation screen">
        <div class="pd-lcd-chat-bezel">
          <div class="pd-lcd-top-hud">
            <div class="pd-lcd-hud-text">${scene.hud}</div>
            <div class="pd-lcd-progress-track">
              <div class="pd-lcd-progress-fill" style="width:${progressPct}%"></div>
            </div>
          </div>

          <div class="pd-lcd-messages">
            <div class="pd-msg-row">
              <div class="pd-portrait-box">
                ${renderPortraitSvg(scene.character, 'expectant')}
              </div>
              <div class="pd-bubble">
                <span data-chat-line="incoming" lang="ja">${renderTokenizedJapanese(scene.incoming, state.inspectedWord)}</span>
              </div>
            </div>

            ${
              state.sentChoice
                ? `
              <div class="pd-msg-row is-player">
                <div class="pd-bubble is-player">
                  <span data-chat-line="player" lang="ja">${renderTokenizedJapanese(state.sentChoice.jp, state.inspectedWord)}</span>
                </div>
              </div>

              <div class="pd-msg-row">
                <div class="pd-portrait-box">
                  ${renderPortraitSvg(scene.character, state.sentChoice.npcMood)}
                </div>
                <div class="pd-bubble">
                  <span data-chat-line="reaction" lang="ja">${renderTokenizedJapanese(state.sentChoice.npcReply, state.inspectedWord)}</span>
                </div>
              </div>`
                : ''
            }
          </div>

          ${
            state.sentChoice
              ? `<div class="pd-lcd-feedback${state.sentChoice.correct ? ' is-success' : ''}">
                  <span class="pd-lcd-feedback-icon">${state.sentChoice.correct ? '★' : '⚠'}</span>
                  <div>${state.sentChoice.feedback}</div>
                </div>`
              : `<div class="pd-lcd-feedback">
                  <span class="pd-lcd-feedback-icon">▸</span>
                  <div>Pick a reply on the right—or tap any underlined Japanese word to inspect it.</div>
                </div>`
          }
        </div>

        ${
          wordEntry
            ? `<div class="pd-word-inspector">
                <div class="pd-word-inspector-main">
                  <span class="pd-word-surface">${state.inspectedWord}</span>
                  <span class="pd-word-reading">${wordEntry.r}</span>
                  <span class="pd-word-meaning">— ${wordEntry.m}</span>
                  <div class="pd-word-note">${wordEntry.n}</div>
                </div>
              </div>`
            : ''
        }
      </section>

      <section aria-label="Reply choices">
        <h2 class="pd-reply-heading">${scene.promptHeading}</h2>
        <p class="pd-reply-context">
          ${scene.promptContext}
          ${state.triedKeys.length && !state.clearedScene ? ' <strong>Rewind and send the right nuance:</strong>' : ''}
        </p>

        <div class="pd-choice-list">
          ${scene.choices
            .map((choice) => {
              const isTried = state.triedKeys.includes(choice.key);
              const isSelected = !state.clearedScene && state.selectedKey === choice.key;
              const isCorrectCleared = state.clearedScene && choice.correct;

              let cardCls = 'pd-choice-card';
              if (isCorrectCleared) cardCls += ' is-correct';
              else if (isSelected) cardCls += ' is-selected';
              else if (isTried) cardCls += ' is-tried';

              let subText = '';
              if (isTried) {
                subText = choice.triedSub || 'Tried · Misunderstood!';
              } else if (isCorrectCleared) {
                subText = choice.sub || 'Cleared!';
              } else if (choice.sub && choice.sub.startsWith('Confusable')) {
                subText = choice.sub;
              }

              return `
                <button
                  class="${cardCls}"
                  data-action="select-choice"
                  data-key="${choice.key}"
                >
                  <span class="pd-choice-letter">${choice.key}</span>
                  <div class="pd-choice-content">
                    <div class="pd-choice-jp-row">
                      <span class="pd-choice-jp">${choice.jp}</span>
                      ${isSelected ? `<span class="pd-choice-pill-state">Selected</span>` : ''}
                      ${isCorrectCleared ? `<span class="pd-choice-pill-state">Cleared</span>` : ''}
                    </div>
                    ${subText ? `<div class="pd-choice-sub">${subText}</div>` : ''}
                  </div>
                </button>`;
            })
            .join('')}
        </div>

        <div class="pd-reply-footer">
          <div class="pd-reply-hint">
            Tap any underlined Japanese word<br/>in chat to inspect reading & meaning
          </div>
          <button class="pd-primary-pill" data-action="submit-reply">
            <span>${
              state.clearedScene
                ? state.sceneIdx + 1 < total
                  ? 'Next Scene →'
                  : 'Complete Unit →'
                : 'Send Reply →'
            }</span>
          </button>
        </div>
      </section>
    </main>
  `;
}

function renderCompleteScreen() {
  const unit = getActiveUnit();
  const total = state.scenes.length;
  const hasMultiplePools = unit.pools.length > 1;
  const nextUnit = getNextUnitAfter(unit.id);

  return `
    ${renderTopNavbar('yellow')}
    <main class="pd-container">
      <div class="pd-complete-card">
        <h1 class="pd-complete-title">
          ${unit.level} Unit ${unit.unitNum} Complete!
        </h1>
        <p class="pd-complete-desc">
          You cleared all <strong>${total} chat scenes</strong> (${state.firstTryCount}/${total} on the first try) in <strong>${unit.title}</strong>.
          ${
            hasMultiplePools
              ? 'Want to prove you mastered the grammar rather than memorizing sentences? You can also run a fresh unseen set of chats.'
              : ''
          }
        </p>
        <div class="pd-complete-actions">
          ${
            nextUnit
              ? `<button class="pd-primary-pill" data-action="launch-step" data-unit="${nextUnit.id}" data-step="1">
                  Start Next: ${nextUnit.level} Unit ${nextUnit.unitNum} (${nextUnit.title}) →
                </button>`
              : ''
          }
          <button class="pd-secondary-pill" data-action="practice-again-unseen" data-unit="${unit.id}">
            Practice Again (${hasMultiplePools ? 'Fresh Unseen Chats' : 'Shuffled Rematch'})
          </button>
          <button class="pd-secondary-pill" data-action="go-roadmap">
            Back to ${unit.level} Roadmap
          </button>
        </div>
      </div>
    </main>
  `;
}

function render() {
  if (state.view !== 'step3-chat' && chatTyping) stopChatTyping();

  if (state.view === 'all-grammar') {
    appEl.innerHTML = renderDirectoryScreen('grammar');
  } else if (state.view === 'all-vocab') {
    appEl.innerHTML = renderDirectoryScreen('vocab');
  } else if (state.view === 'step1-vocab') {
    appEl.innerHTML = renderTeachStepScreen(1);
  } else if (state.view === 'step2-grammar') {
    appEl.innerHTML = renderTeachStepScreen(2);
  } else if (state.view === 'step3-chat') {
    appEl.innerHTML = renderChatStepScreen();
    paintChatTyping();
  } else if (state.view === 'complete') {
    appEl.innerHTML = renderCompleteScreen();
  } else {
    appEl.innerHTML = renderRoadmapScreen();
  }

  const searchInput = document.getElementById('pd-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const val = e.target.value;
      const cursor = e.target.selectionStart;
      state.searchQuery = val;
      render();
      const nextInput = document.getElementById('pd-search-input');
      if (nextInput) {
        nextInput.focus();
        nextInput.setSelectionRange(cursor, cursor);
      }
    });
  }
}

// ==========================================================================
// EVENT DELEGATION & KEYBOARD SHORTCUTS
// ==========================================================================

document.addEventListener('click', (e) => {
  const wordSpan = e.target.closest('.pd-token');
  if (wordSpan) {
    e.stopPropagation();
    const word = wordSpan.dataset.word;
    playClickTone('tap');
    state.inspectedWord = state.inspectedWord === word ? null : word;
    render();
    return;
  }

  const target = e.target.closest('[data-action]');
  if (!target) return;
  const action = target.dataset.action;

  switch (action) {
    case 'go-roadmap':
      playClickTone('tap');
      state.view = 'roadmap';
      window.scrollTo({ top: 0, behavior: 'instant' });
      render();
      break;

    case 'go-all-grammar':
      playClickTone('tap');
      state.view = 'all-grammar';
      window.scrollTo({ top: 0, behavior: 'instant' });
      render();
      break;

    case 'go-all-vocab':
      playClickTone('tap');
      state.view = 'all-vocab';
      window.scrollTo({ top: 0, behavior: 'instant' });
      render();
      break;

    case 'select-level':
      playClickTone('tap');
      state.selectedLevel = target.dataset.level || 'N4';
      state.searchQuery = '';
      progress.selectedLevel = state.selectedLevel;
      saveProgress(progress);
      render();
      break;

    case 'clear-search':
      playClickTone('tap');
      state.searchQuery = '';
      render();
      break;

    case 'continue-upnext': {
      const { unit, nextStep } = getUpNextForLevel(state.selectedLevel);
      if (nextStep === 1) openStep1Vocab(unit.id);
      else if (nextStep === 2) openStep2Grammar(unit.id, false);
      else openStep3Chats(unit.id, { markStep2Done: false, advancePool: false });
      break;
    }

    case 'launch-step': {
      const unitId = target.dataset.unit || state.activeUnitId;
      const step = Number(target.dataset.step || 1);
      if (step === 1) openStep1Vocab(unitId);
      else if (step === 2) openStep2Grammar(unitId, false);
      else openStep3Chats(unitId, { markStep2Done: false, advancePool: false });
      break;
    }

    case 'finish-step1-go-step2':
      openStep2Grammar(target.dataset.unit || state.activeUnitId, true);
      break;

    case 'finish-step2-go-step3':
      openStep3Chats(target.dataset.unit || state.activeUnitId, {
        markStep2Done: true,
        advancePool: false
      });
      break;

    case 'practice-again-unseen':
      openStep3Chats(target.dataset.unit || state.activeUnitId, {
        markStep2Done: false,
        advancePool: true
      });
      break;

    case 'flip-teach':
      state.teachSide = target.dataset.side || (state.teachSide === 'A' ? 'B' : 'A');
      playClickTone('flip');
      render();
      break;

    case 'select-choice': {
      if (state.clearedScene) return;
      playClickTone('tap');
      state.selectedKey = target.dataset.key;
      render();
      break;
    }

    case 'submit-reply':
      submitSelectedReply();
      break;

    default:
      break;
  }
});

document.addEventListener('keydown', (e) => {
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
  const key = e.key.toUpperCase();

  if (state.view === 'step1-vocab' || state.view === 'step2-grammar') {
    const unit = getActiveUnit();
    if (key === 'A') {
      state.teachSide = state.teachSide === 'A' ? 'B' : 'A';
      playClickTone('flip');
      render();
    } else if (e.key === 'Enter') {
      if (state.view === 'step1-vocab') openStep2Grammar(unit.id, true);
      else openStep3Chats(unit.id, { markStep2Done: true, advancePool: false });
    }
  } else if (state.view === 'step3-chat') {
    if (['A', 'B', 'C'].includes(key) && !state.clearedScene) {
      const scene = state.scenes[state.sceneIdx];
      const ch = scene?.choices.find((c) => c.key === key);
      if (ch) {
        playClickTone('tap');
        state.selectedKey = key;
        render();
      }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      submitSelectedReply();
    }
  }
});

window.addEventListener('scroll', () => {
  const nav = document.getElementById('pd-navbar');
  if (nav) {
    nav.classList.toggle('scrolled', window.scrollY > 8);
  }
});

function escapeAttr(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;');
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

render();
