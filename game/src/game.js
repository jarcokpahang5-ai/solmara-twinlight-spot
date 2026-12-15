// game.js — Twinlight's rules: hunt the differences between two twin
// pictures before the light runs out. Click either panel; every find is
// ringed on both. Hints, streaks, mistakes and a five-scene campaign.

import { W, H } from './art.js';
import { LEVELS } from './scenes.js';
import { sound } from './audio.js';

const $ = (id) => document.getElementById(id);
const canvases = [$('canvas-left'), $('canvas-right')];
const ctxs = canvases.map((cv) => cv.getContext('2d'));

const state = {
  level: 0,
  found: new Set(),
  score: 0,
  levelScore: 0,
  mistakes: 0,
  hints: 3,
  streak: 0,
  timeLeft: 0,
  playing: false,
  cleared: new Set(),
  marks: [],        // {x, y, r, born} find rings, animated
  wrongs: [],       // {x, y, side, born} red crosses
  hintAt: null,     // {x, y, r, until}
  cursor: { side: 0, x: W / 2, y: H / 2, shown: false },
  lastTickSecond: -1,
};

const level = () => LEVELS[state.level];
const remaining = () => level().diffs.length - state.found.size;

function setMessage(text) { $('message').textContent = text; }

function fmtClock(sec) {
  sec = Math.max(0, Math.ceil(sec));
  return Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0');
}

function syncHud() {
  $('remaining').textContent = remaining();
  $('found').textContent = state.found.size + ' / ' + level().diffs.length;
  $('score').textContent = state.score.toLocaleString('en-US');
  $('clock').textContent = fmtClock(state.timeLeft);
  $('mistakes').textContent = state.mistakes;
  $('hints').textContent = state.hints;
  $('hintbtn').disabled = !state.playing || state.hints <= 0 || remaining() === 0;
  const frac = Math.max(0, state.timeLeft / level().time);
  $('timerbar').style.width = (frac * 100).toFixed(1) + '%';
  $('timerbar').classList.toggle('low', state.timeLeft <= 30);
  $('clock').parentElement.classList.toggle('urgent', state.playing && state.timeLeft <= 30);
  $('progressbar').style.width = (100 * state.found.size / level().diffs.length) + '%';
  $('levelname').textContent = 'Level ' + (state.level + 1) + ' · ' + level().name;
  $('levelsub').textContent = level().sub;
  document.querySelectorAll('#leveldots button').forEach((btn, i) => {
    btn.classList.toggle('current', i === state.level);
    btn.classList.toggle('cleared', state.cleared.has(i));
    btn.textContent = state.cleared.has(i) && i !== state.level ? '✓' : String(i + 1);
  });
}

function drawMarker(c, x, y, r, scale, alpha) {
  c.save();
  c.globalAlpha = alpha;
  c.beginPath(); c.arc(x, y, r * scale, 0, Math.PI * 2);
  c.strokeStyle = '#e63946'; c.lineWidth = 4.5; c.stroke();
  c.beginPath(); c.arc(x, y, r * scale, 0, Math.PI * 2);
  c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 1.6;
  c.setLineDash([7, 6]); c.stroke(); c.setLineDash([]);
  // tick badge at the ring's shoulder
  const bx = x + r * scale * 0.72, by = y - r * scale * 0.72;
  c.beginPath(); c.arc(bx, by, 11, 0, Math.PI * 2);
  c.fillStyle = '#2a9d8f'; c.fill();
  c.strokeStyle = '#fff'; c.lineWidth = 2; c.stroke();
  c.beginPath();
  c.moveTo(bx - 5, by); c.lineTo(bx - 1.5, by + 4); c.lineTo(bx + 5.5, by - 4.5);
  c.strokeStyle = '#fff'; c.lineWidth = 2.6; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke();
  c.restore();
}

function draw(now) {
  const changed = new Set(level().diffs.map((d) => d.id));
  level().paint(ctxs[0], new Set());
  level().paint(ctxs[1], changed);

  for (const c of ctxs) {
    for (const d of level().diffs) {
      if (!state.found.has(d.id)) continue;
      const mark = state.marks.find((m) => m.id === d.id);
      const age = mark ? (now - mark.born) / 1000 : 9;
      const pop = age < 0.45 ? 1 + Math.sin(age / 0.45 * Math.PI) * 0.35 : 1;
      drawMarker(c, d.x, d.y, Math.max(24, d.r * 0.78), pop, 1);
    }
    if (state.hintAt && now < state.hintAt.until) {
      const pulse = 1 + Math.sin(now / 160) * 0.16;
      c.save();
      c.beginPath(); c.arc(state.hintAt.x, state.hintAt.y, state.hintAt.r * pulse, 0, Math.PI * 2);
      c.strokeStyle = '#ffd166'; c.lineWidth = 5; c.setLineDash([10, 7]); c.stroke();
      c.restore();
    }
  }
  for (const w of state.wrongs) {
    const age = (now - w.born) / 1000;
    if (age > 0.8) continue;
    const c = ctxs[w.side];
    c.save(); c.globalAlpha = 1 - age / 0.8;
    c.strokeStyle = '#e63946'; c.lineWidth = 6; c.lineCap = 'round';
    const s = 15 + age * 14;
    c.beginPath();
    c.moveTo(w.x - s, w.y - s); c.lineTo(w.x + s, w.y + s);
    c.moveTo(w.x + s, w.y - s); c.lineTo(w.x - s, w.y + s);
    c.stroke(); c.restore();
  }
  state.wrongs = state.wrongs.filter((w) => now - w.born < 800);

  if (state.cursor.shown && state.playing) {
    const c = ctxs[state.cursor.side];
    const { x, y } = state.cursor;
    c.save();
    c.strokeStyle = '#1d2447'; c.lineWidth = 5;
    c.beginPath(); c.arc(x, y, 17, 0, Math.PI * 2); c.stroke();
    c.strokeStyle = '#ffd166'; c.lineWidth = 3;
    c.beginPath(); c.arc(x, y, 17, 0, Math.PI * 2); c.stroke();
    c.beginPath();
    c.moveTo(x - 24, y); c.lineTo(x - 8, y); c.moveTo(x + 8, y); c.lineTo(x + 24, y);
    c.moveTo(x, y - 24); c.lineTo(x, y - 8); c.moveTo(x, y + 8); c.lineTo(x, y + 24);
    c.stroke(); c.restore();
  }
}

let lastFrame = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - lastFrame) / 1000);
  lastFrame = now;
  if (state.playing) {
    state.timeLeft -= dt;
    const sec = Math.ceil(state.timeLeft);
    if (sec !== state.lastTickSecond) {
      state.lastTickSecond = sec;
      if (sec <= 10 && sec > 0) sound.tick();
      syncHud();
    }
    if (state.timeLeft <= 0) { state.timeLeft = 0; timeUp(); }
  }
  draw(now);
  requestAnimationFrame(frame);
}

function startLevel(index, keepScore = true) {
  state.level = index;
  state.found = new Set();
  state.marks = [];
  state.wrongs = [];
  state.hintAt = null;
  state.mistakes = 0;
  state.hints = 3;
  state.streak = 0;
  state.levelScore = 0;
  state.timeLeft = level().time;
  state.playing = true;
  state.lastTickSecond = -1;
  if (!keepScore) state.score = 0;
  $('overlay').hidden = true;
  setMessage('Find ' + level().diffs.length + ' differences in ' + level().name +
    ' — click either picture.');
  syncHud();
}

function stars() {
  if (state.mistakes === 0 && state.hints === 3) return 3;
  if (state.mistakes <= 3) return 2;
  return 1;
}

function showOverlay(kicker, title, starCount, text, nextLabel) {
  $('overlaykicker').textContent = kicker;
  $('overlaytitle').textContent = title;
  $('overlaystars').textContent = starCount ? '★★★'.slice(0, starCount) + '☆☆☆'.slice(0, 3 - starCount) : '';
  $('overlaytext').textContent = text;
  $('nextbtn').textContent = nextLabel;
  $('overlay').hidden = false;
  $('nextbtn').focus();
}

function levelComplete() {
  state.playing = false;
  const bonus = Math.round(state.timeLeft) * 5;
  state.score += bonus;
  state.cleared.add(state.level);
  sound.win();
  syncHud();
  const last = state.level === LEVELS.length - 1;
  if (last) {
    showOverlay('Campaign complete', 'Twinlight Master!', stars(),
      'Every twin scene solved. Final score ' + state.score.toLocaleString('en-US') +
      ' (including a ' + bonus + '-point time bonus). The cats approve.',
      'Play the campaign again');
  } else {
    showOverlay('Level complete', level().name + ' solved!', stars(),
      'All ' + level().diffs.length + ' differences found with ' + fmtClock(state.timeLeft) +
      ' to spare (+' + bonus + ' time bonus). Score ' + state.score.toLocaleString('en-US') + '.',
      'Next scene: ' + LEVELS[state.level + 1].name + ' →');
  }
  setMessage('Scene solved — ' + remaining() + ' remaining.');
}

function timeUp() {
  state.playing = false;
  sound.lose();
  syncHud();
  showOverlay('Out of light', level().name, 0,
    'The light ran out with ' + remaining() + ' difference' + (remaining() === 1 ? '' : 's') +
    ' still hiding. Score so far ' + state.score.toLocaleString('en-US') + '. Try the scene again!',
    'Retry this scene');
  setMessage('Time up — ' + remaining() + ' still hiding.');
}

function guess(x, y, side) {
  if (!state.playing) return;
  const hit = level().diffs.find((d) =>
    !state.found.has(d.id) && Math.hypot(x - d.x, y - d.y) <= d.r + 14);
  if (hit) {
    state.found.add(hit.id);
    state.marks.push({ id: hit.id, born: performance.now() });
    state.streak += 1;
    const gained = 100 + (state.streak - 1) * 25;
    state.score += gained;
    state.levelScore += gained;
    if (state.hintAt && Math.hypot(hit.x - state.hintAt.x, hit.y - state.hintAt.y) < 4) state.hintAt = null;
    sound.found(state.streak);
    setMessage('Found it! ' + hit.label + '. +' + gained +
      (state.streak > 1 ? ' (streak ×' + state.streak + ')' : '') +
      ' — ' + remaining() + ' remaining.');
    syncHud();
    if (remaining() === 0) setTimeout(levelComplete, 650);
  } else {
    const already = level().diffs.some((d) =>
      state.found.has(d.id) && Math.hypot(x - d.x, y - d.y) <= d.r + 14);
    if (already) { setMessage('That one is already ringed — ' + remaining() + ' remaining.'); return; }
    state.mistakes += 1;
    state.streak = 0;
    state.score = Math.max(0, state.score - 40);
    state.timeLeft = Math.max(0, state.timeLeft - 3);
    state.wrongs.push({ x, y, side, born: performance.now() });
    sound.wrong();
    setMessage('No difference there. −40 points, −3 seconds. ' + remaining() + ' remaining.');
    syncHud();
    if (state.timeLeft <= 0) timeUp();
  }
}

function useHint() {
  if (!state.playing || state.hints <= 0 || remaining() === 0) return;
  const open = level().diffs.filter((d) => !state.found.has(d.id));
  const d = open[Math.floor(Math.random() * open.length)];
  state.hints -= 1;
  state.score = Math.max(0, state.score - 75);
  state.hintAt = { x: d.x, y: d.y, r: Math.max(30, d.r), until: performance.now() + 2600 };
  sound.hint();
  setMessage('Hint: look inside the golden ring. −75 points, ' + state.hints + ' hints left.');
  syncHud();
}

// ---- input ---------------------------------------------------------------
canvases.forEach((cv, side) => {
  cv.addEventListener('pointerdown', (ev) => {
    const rect = cv.getBoundingClientRect();
    const x = (ev.clientX - rect.left) * W / rect.width;
    const y = (ev.clientY - rect.top) * H / rect.height;
    state.cursor = { side, x, y, shown: false };
    guess(x, y, side);
  });
  cv.addEventListener('focus', () => { state.cursor.side = side; state.cursor.shown = true; });
});

document.addEventListener('keydown', (ev) => {
  const key = ev.key.toLowerCase();
  if (key === 'h') { useHint(); return; }
  if (key === 'r') { startLevel(state.level); return; }
  if (key === 'm') { toggleSound(); return; }
  if (key === 'n' && !$('overlay').hidden) { $('nextbtn').click(); return; }
  const step = ev.shiftKey ? 6 : 18;
  const cur = state.cursor;
  if (ev.key.startsWith('Arrow')) {
    ev.preventDefault();
    cur.shown = true;
    if (ev.key === 'ArrowLeft') cur.x = Math.max(0, cur.x - step);
    if (ev.key === 'ArrowRight') cur.x = Math.min(W, cur.x + step);
    if (ev.key === 'ArrowUp') cur.y = Math.max(0, cur.y - step);
    if (ev.key === 'ArrowDown') cur.y = Math.min(H, cur.y + step);
    canvases[cur.side].focus();
  } else if ((ev.key === 'Enter' || ev.key === ' ') &&
             document.activeElement && document.activeElement.tagName === 'CANVAS') {
    ev.preventDefault();
    guess(cur.x, cur.y, cur.side);
  }
});

function toggleSound() {
  const muted = sound.toggle();
  $('soundbtn').textContent = muted ? 'Sound off' : 'Sound on';
  $('soundbtn').setAttribute('aria-pressed', String(!muted));
}

$('hintbtn').addEventListener('click', useHint);
$('restartbtn').addEventListener('click', () => startLevel(state.level));
$('soundbtn').addEventListener('click', toggleSound);
$('againbtn').addEventListener('click', () => startLevel(state.level));
$('nextbtn').addEventListener('click', () => {
  if (state.cleared.has(state.level) && state.level < LEVELS.length - 1) {
    startLevel(state.level + 1);
  } else if (state.level === LEVELS.length - 1 && state.cleared.has(state.level)) {
    state.cleared.clear();
    startLevel(0, false);
  } else {
    startLevel(state.level); // retry after time-up
  }
});

const dots = $('leveldots');
LEVELS.forEach((lv, i) => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.title = lv.name;
  btn.setAttribute('aria-label', 'Play level ' + (i + 1) + ': ' + lv.name);
  btn.addEventListener('click', () => startLevel(i));
  dots.appendChild(btn);
});

// ---- screenshot staging (?shot=cover|cafe|night|win) ---------------------
// Deterministic mid-game states so the maker's screenshots show real play:
// rings on found differences, several still hiding, the counter counting down.
function stageShot(name) {
  const plans = {
    cover: { level: 0, find: ['sail', 'beam', 'cloud'], score: 375, time: 96, mistakes: 1 },
    cafe: { level: 1, find: ['awning', 'cake', 'umbrella', 'steam', 'plant'], score: 1150, time: 74, mistakes: 2 },
    night: { level: 3, find: ['moon', 'owl', 'dome', 'comet'], score: 2400, time: 112, mistakes: 1 },
    win: { level: 4, find: 'all', score: 3900, time: 58, mistakes: 2 },
  };
  const plan = plans[name];
  if (!plan) return false;
  startLevel(plan.level, false);
  const ids = plan.find === 'all' ? level().diffs.map((d) => d.id) : plan.find;
  for (const id of ids) {
    state.found.add(id);
    state.marks.push({ id, born: performance.now() - 2000 });
  }
  state.score = plan.score;
  state.timeLeft = plan.time;
  state.mistakes = plan.mistakes;
  state.streak = ids.length;
  if (name === 'win') {
    state.cleared = new Set(LEVELS.map((_, i) => i));
    levelComplete();
  } else {
    setMessage('Found it! ' + remaining() + ' differences still hiding in ' + level().name + '.');
    syncHud();
  }
  return true;
}

const shot = new URLSearchParams(location.search).get('shot');
if (!stageShot(shot)) startLevel(0, false);
requestAnimationFrame(frame);
