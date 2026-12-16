import { LEVELS } from './scenes.js';

const $ = id => document.getElementById(id);
const panels = [$('panelL'), $('panelR')];
let level = 0, found = new Set(), score = 0, mistakes = 0, hints = 3;
let startAt = Date.now(), timer = null, finished = false, combo = 0;

const fmt = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
const say = t => { $('msg').textContent = t; $('status').textContent = t; };

function beep(freq, dur = 0.12, type = 'sine', gain = 0.06) {
  try {
    const ctx = beep.ctx ??= new (window.AudioContext || window.webkitAudioContext)();
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(gain, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
    o.connect(g).connect(ctx.destination); o.start(); o.stop(ctx.currentTime + dur);
  } catch { /* sound is a garnish, never a blocker */ }
}
const chime = () => { beep(880); setTimeout(() => beep(1318), 90); };
const buzz = () => beep(160, 0.18, 'square', 0.04);
const fanfare = () => [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => beep(f, 0.22), i * 130));

function hud() {
  const total = LEVELS[level].diffs.length;
  $('remain').textContent = total - found.size;
  $('found').textContent = `${found.size}/${total}`;
  $('score').textContent = score;
  $('mistakes').textContent = mistakes;
  $('hints').textContent = hints;
  $('hintBtn').disabled = hints <= 0 || finished;
}

function mark(i) {
  const d = LEVELS[level].diffs[i];
  for (const panel of panels) {
    const m = document.createElement('div');
    m.className = 'mark';
    m.style.left = `${d.x / 8}%`;
    m.style.top = `${d.y / 6}%`;
    panel.appendChild(m);
  }
}

function load(n, keepScore = false) {
  level = n; found = new Set(); mistakes = 0; hints = 3; combo = 0; finished = false;
  if (!keepScore) score = 0;
  startAt = Date.now();
  const L = LEVELS[n];
  panels[0].innerHTML = '<div class="cap">Original 原图</div>' + L.render(0);
  panels[1].innerHTML = '<div class="cap">Changed 找不同</div>' + L.render(1);
  document.querySelectorAll('[data-level]').forEach(b =>
    b.classList.toggle('active', Number(b.dataset.level) === n));
  $('overlay').classList.remove('show');
  say(`Level ${n + 1} · ${L.name} ${L.cn} — find all ${L.diffs.length} differences!`);
  hud();
  clearInterval(timer);
  timer = setInterval(() => { if (!finished) $('time').textContent = fmt(Math.floor((Date.now() - startAt) / 1000)); }, 250);
  $('time').textContent = '0:00';
}

function complete() {
  finished = true;
  const secs = Math.floor((Date.now() - startAt) / 1000);
  const bonus = Math.max(0, 600 - secs * 2) + hints * 50;
  score += bonus;
  fanfare(); hud();
  const last = level === LEVELS.length - 1;
  $('ovTitle').textContent = last ? '🏆 Chengdu champion!' : '🎉 Level complete!';
  $('ovText').textContent =
    `${LEVELS[level].name} cleared in ${fmt(secs)} with ${mistakes} miss${mistakes === 1 ? '' : 'es'}. ` +
    `Time bonus +${bonus}. Score ${score}.` + (last ? ' 巴适得很 — you found them all!' : '');
  $('nextBtn').textContent = last ? '↻ Play again from level 1' : 'Next level →';
  $('overlay').classList.add('show');
  say('All differences found!');
}

function click(panel, ev) {
  if (finished) return;
  const rect = panel.getBoundingClientRect();
  const x = (ev.clientX - rect.left) / rect.width * 800;
  const y = (ev.clientY - rect.top) / rect.height * 600;
  const diffs = LEVELS[level].diffs;
  let best = -1, bestDist = Infinity;
  diffs.forEach((d, i) => {
    if (found.has(i)) return;
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist < d.r && dist < bestDist) { best = i; bestDist = dist; }
  });
  if (best >= 0) {
    found.add(best); combo++;
    const gain = 100 + (combo - 1) * 20;
    score += gain; mark(best); chime();
    say(`✓ ${diffs[best].label}! +${gain}${combo > 1 ? ` (combo ×${combo})` : ''} — ${diffs.length - found.size} to go.`);
    hud();
    if (found.size === diffs.length) setTimeout(complete, 450);
  } else {
    mistakes++; combo = 0; score = Math.max(0, score - 50); buzz();
    panel.classList.remove('shake'); void panel.offsetWidth; panel.classList.add('shake');
    say('✗ Not there — keep looking! (−50)');
    hud();
  }
}

function hint() {
  if (hints <= 0 || finished) return;
  const left = LEVELS[level].diffs.map((d, i) => i).filter(i => !found.has(i));
  if (!left.length) return;
  hints--; score = Math.max(0, score - 30);
  const d = LEVELS[level].diffs[left[Math.floor(Math.random() * left.length)]];
  for (const panel of panels) {
    const ring = document.createElement('div');
    ring.className = 'hintring';
    ring.style.left = `${d.x / 8}%`; ring.style.top = `${d.y / 6}%`;
    panel.appendChild(ring);
    setTimeout(() => ring.remove(), 1600);
  }
  say('💡 Look inside the dashed ring… (−30)');
  hud();
}

panels.forEach(p => p.addEventListener('click', ev => click(p, ev)));
document.querySelectorAll('[data-level]').forEach(b =>
  b.addEventListener('click', () => load(Number(b.dataset.level))));
$('hintBtn').addEventListener('click', hint);
$('restartBtn').addEventListener('click', () => load(level));
$('nextBtn').addEventListener('click', () =>
  load(level === LEVELS.length - 1 ? 0 : level + 1, level !== LEVELS.length - 1));
addEventListener('keydown', e => {
  if (e.key === 'h' || e.key === 'H') hint();
  else if (e.key === 'r' || e.key === 'R') load(level);
  else if (['1', '2', '3'].includes(e.key)) load(Number(e.key) - 1);
});

// Screenshot staging (?shot=cover|play|studio|end): real game state, some differences
// already found so the markers and counter show, exactly as mid-play looks.
const shot = new URLSearchParams(location.search).get('shot');
if (shot === 'play') { load(1); [0, 1, 3, 6].forEach(i => { found.add(i); mark(i); }); score = 460; startAt = Date.now() - 72000; say('✓ little dog! +160 (combo ×4) — 5 to go.'); hud(); }
else if (shot === 'studio') { load(2); [0, 2, 4, 7, 8].forEach(i => { found.add(i); mark(i); }); score = 720; startAt = Date.now() - 108000; say('✓ chair colour! +180 (combo ×5) — 5 to go.'); hud(); }
else if (shot === 'end') { load(0); LEVELS[0].diffs.forEach((_, i) => { found.add(i); mark(i); }); score = 1240; startAt = Date.now() - 123000; hud(); complete(); $('time').textContent = '2:03'; }
else if (shot === 'cover') { load(0); [0, 3, 7].forEach(i => { found.add(i); mark(i); }); score = 340; startAt = Date.now() - 47000; say('✓ teapot colour! +140 (combo ×3) — 6 to go.'); hud(); }
else load(0);
