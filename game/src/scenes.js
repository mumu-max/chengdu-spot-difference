// Three hand-drawn Chengdu scenes, rendered as SVG from code. Each scene function takes
// `v` (0 = original, 1 = changed) and returns the full SVG markup; the changed side flips
// exactly the elements listed in that level's `diffs` (x, y, r in the 800x600 viewBox).
const R = (x, y, w, h, f, rx = 0, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" ${extra}/>`;
const C = (cx, cy, r, f, extra = '') => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${f}" ${extra}/>`;
const E = (cx, cy, rx, ry, f, extra = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" ${extra}/>`;
const P = (d, f, extra = '') => `<path d="${d}" fill="${f}" ${extra}/>`;
const L = (x1, y1, x2, y2, s, w = 4, extra = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" ${extra}/>`;
const T = (x, y, s, size, f, anchor = 'middle', weight = 700) =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${f}" text-anchor="${anchor}" font-weight="${weight}" font-family="'PingFang SC','Microsoft YaHei',sans-serif">${s}</text>`;

function panda(cx, cy, s, bow) {
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    ${C(-34, -34, 17, '#2b2b2b')}${C(34, -34, 17, '#2b2b2b')}
    ${C(0, 0, 46, '#fffdf7')}${C(0, 0, 46, 'none', 'stroke="#d8cbb8" stroke-width="2"')}
    ${E(-17, -6, 11, 15, '#2b2b2b', 'transform="rotate(-18 -17 -6)"')}
    ${E(17, -6, 11, 15, '#2b2b2b', 'transform="rotate(18 17 -6)"')}
    ${C(-16, -8, 4.5, '#fff')}${C(16, -8, 4.5, '#fff')}
    ${E(0, 8, 7, 5, '#2b2b2b')}${P('M-9 20 Q0 28 9 20', 'none', 'stroke="#2b2b2b" stroke-width="3" fill="none" stroke-linecap="round"')}
    ${E(-30, 12, 9, 6, '#ffb3a7', 'opacity=".8"')}${E(30, 12, 9, 6, '#ffb3a7', 'opacity=".8"')}
    ${bow ? `<g transform="translate(30 -40)"><path d="M0 0 L-20 -11 L-20 11 Z" fill="#e23b2e"/><path d="M0 0 L20 -11 L20 11 Z" fill="#e23b2e"/>${C(0, 0, 6, '#b33a2b')}</g>` : ''}
  </g>`;
}
function lantern(x, y, color, ch) {
  return `${L(x, y - 46, x, y - 26, '#6e3a17', 3)}
    ${E(x, y, 30, 34, color)}${E(x, y, 17, 34, 'none', 'stroke="rgba(0,0,0,.18)" stroke-width="2" fill="none"')}
    ${R(x - 13, y - 40, 26, 9, '#c9922e', 3)}${R(x - 13, y + 31, 26, 9, '#c9922e', 3)}
    ${T(x, y + 10, ch, 26, '#fff3d6')}${L(x, y + 40, x, y + 62, '#c9922e', 4)}`;
}
function clock(cx, cy, hourAngle, minAngle) {
  const hand = (a, len, w) => L(cx, cy, cx + len * Math.sin(a), cy - len * Math.cos(a), '#3b2415', w);
  return `${C(cx, cy, 34, '#fff7e8')}${C(cx, cy, 34, 'none', 'stroke="#6e3a17" stroke-width="5" fill="none"')}
    ${[0, 90, 180, 270].map(a => { const r = a * Math.PI / 180; return C(cx + 26 * Math.sin(r), cy - 26 * Math.cos(r), 3, '#6e3a17'); }).join('')}
    ${hand(hourAngle, 17, 6)}${hand(minAngle, 25, 4)}${C(cx, cy, 4, '#b33a2b')}`;
}
function plant(x, y, s, flower) {
  let leaves = '';
  for (let i = 0; i < 7; i++) {
    const a = (-70 + i * 23) * Math.PI / 180;
    leaves += E(x + 34 * s * Math.sin(a), y - 30 * s - 26 * s * Math.cos(a), 9 * s, 30 * s, i % 2 ? '#3f8f4f' : '#57a864',
      `transform="rotate(${(-70 + i * 23)} ${x + 34 * s * Math.sin(a)} ${y - 30 * s - 26 * s * Math.cos(a)})"`);
  }
  return `${leaves}${flower ? C(x, y - 78 * s, 11 * s, flower) + C(x, y - 78 * s, 4.5 * s, '#ffd34d') : ''}
    ${P(`M${x - 26 * s} ${y} L${x + 26 * s} ${y} L${x + 19 * s} ${y + 42 * s} L${x - 19 * s} ${y + 42 * s} Z`, '#b35a30')}
    ${R(x - 29 * s, y - 8 * s, 58 * s, 12 * s, '#8a4423', 4)}`;
}
function cat(x, y, tailUp) {
  return `<g transform="translate(${x} ${y})">
    ${tailUp ? P('M28 6 Q52 -14 46 -44', 'none', 'stroke="#e8913a" stroke-width="11" fill="none" stroke-linecap="round"')
             : P('M28 10 Q56 16 62 2', 'none', 'stroke="#e8913a" stroke-width="11" fill="none" stroke-linecap="round"')}
    ${E(0, 8, 34, 24, '#f5a54a')}${C(-26, -12, 21, '#f5a54a')}
    ${P('M-42 -26 L-38 -44 L-26 -30 Z', '#f5a54a')}${P('M-20 -30 L-12 -46 L-6 -28 Z', '#f5a54a')}
    ${P('M-39 -30 L-37 -39 L-30 -31 Z', '#ffb3a7')}${C(-32, -14, 3, '#2b2b2b')}${C(-19, -14, 3, '#2b2b2b')}
    ${P('M-28 -5 Q-25 -1 -21 -5', 'none', 'stroke="#2b2b2b" stroke-width="2.4" fill="none" stroke-linecap="round"')}
    ${L(-6, -2, 4, -6, '#d97c26', 4)}${L(-4, 8, 8, 5, '#d97c26', 4)}${L(-2, 18, 10, 16, '#d97c26', 4)}
  </g>`;
}

/* ---------------- Level 1: Chengdu teahouse ---------------- */
function teahouse(v) {
  const cup = (x, y) => `${E(x, y, 17, 6, '#fff')}${P(`M${x - 15} ${y} L${x + 15} ${y} L${x + 10} ${y + 15} L${x - 10} ${y + 15} Z`, '#fdf6ea')}
    ${E(x, y + 1, 12, 4, '#c98a3d')}${P(`M${x - 4} ${y - 12} q4 -7 0 -13`, 'none', 'stroke="#b9a58c" stroke-width="2.6" fill="none" stroke-linecap="round"')}`;
  return `<svg viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Chengdu teahouse">
  <defs><linearGradient id="wall1" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#f6e3c2"/><stop offset="1" stop-color="#eccd9c"/></linearGradient></defs>
  ${R(0, 0, 800, 600, 'url(#wall1)')}
  ${R(0, 470, 800, 130, '#9c6a3f')}${[0, 1, 2, 3, 4, 5].map(i => L(0, 492 + i * 20, 800, 492 + i * 20, '#85572f', 3)).join('')}
  ${R(0, 0, 800, 54, '#6e3a17')}${[60, 200, 340, 480, 620, 740].map(x => R(x, 0, 16, 54, '#59300f')).join('')}
  <!-- window with bamboo -->
  ${R(52, 96, 216, 252, '#dff0e2', 10)}${R(52, 96, 216, 252, 'none', 10, 'stroke="#6e3a17" stroke-width="9" fill="none"')}
  ${[92, 140, 196, 240].map((x, i) => `${R(x, 100, 13, 244, i % 2 ? '#4c9a58' : '#3f8f4f', 6)}${[150, 215, 285].map(y => R(x - 2, y, 17, 6, '#2f6e3a', 3)).join('')}`).join('')}
  ${[110, 170, 225].map((x, i) => E(x, 130 + i * 52, 30, 10, '#6fbf7a', `transform="rotate(${-28 + i * 22} ${x} ${130 + i * 52})"`)).join('')}
  ${L(160, 96, 160, 348, '#6e3a17', 7)}${L(52, 222, 268, 222, '#6e3a17', 7)}
  ${v ? '' : `<g transform="translate(222 150)">${E(0, 0, 17, 11, '#4a7fb5')}${C(15, -7, 8, '#4a7fb5')}${P('M22 -8 L33 -5 L22 -1 Z', '#f2a03d')}${C(17, -9, 2.4, '#fff')}${P('M-14 -2 Q-30 -14 -34 -2 Q-24 4 -14 3 Z', '#35618f')}</g>`}
  <!-- sign board -->
  ${R(330, 78, 300, 96, '#5a2d12', 14)}${R(330, 78, 300, 96, 'none', 14, 'stroke="#c9922e" stroke-width="5" fill="none"')}
  ${T(452, 143, '盖碗茶馆', 52, '#ffd98a')}
  ${panda(586, 126, 0.72, !v)}
  ${lantern(316, 128, '#d94f35', '茶')}
  ${lantern(676, 128, v ? '#2e8f86' : '#d94f35', '茶')}
  ${clock(726, 262, v ? 2.6 : 1.05, v ? 0.4 : 5.6)}
  <!-- poster -->
  ${R(656, 330, 104, 138, '#fff7e8', 8)}${R(656, 330, 104, 138, 'none', 8, 'stroke="#a8642f" stroke-width="4" fill="none"')}
  ${T(708, 372, '巴适', 38, '#b33a2b')}${T(708, 408, '得很', 30, '#5a2d12')}
  ${v ? C(708, 440, 13, '#f2a03d') : P('M708 452 C684 430 692 408 708 420 C724 408 732 430 708 452 Z', '#e23b2e')}
  <!-- table -->
  ${R(120, 428, 470, 26, '#7a4a21', 8)}${R(150, 454, 22, 96, '#5f3a18')}${R(538, 454, 22, 96, '#5f3a18')}
  ${R(120, 428, 470, 8, '#96602e', 4)}
  <!-- teapot -->
  <g transform="translate(300 386)">
    ${E(0, 22, 58, 40, v ? '#2e8f86' : '#b33a2b')}
    ${P('M-52 8 Q-88 -6 -84 -30 Q-62 -22 -48 -8 Z', v ? '#2e8f86' : '#b33a2b')}
    ${P('M52 2 Q86 -14 80 22 Q72 40 50 30', 'none', `stroke="${v ? '#2e8f86' : '#b33a2b'}" stroke-width="11" fill="none" stroke-linecap="round"`)}
    ${E(0, -16, 30, 12, v ? '#257a72' : '#93301f')}${C(0, -28, 9, '#c9922e')}
    ${C(-18, 24, 7, '#ffd98a')}${C(8, 34, 6, '#ffd98a')}${C(24, 14, 5, '#ffd98a')}
    ${P('M-70 -44 q6 -12 0 -22 M-58 -40 q6 -12 0 -22', 'none', 'stroke="#b9a58c" stroke-width="3.4" fill="none" stroke-linecap="round"')}
  </g>
  ${cup(420, 402)}${cup(478, 406)}${v ? cup(536, 402) : ''}
  <!-- gaiwan + snacks -->
  ${E(190, 414, 34, 10, '#fdf6ea')}${P('M162 414 L218 414 L206 434 L174 434 Z', '#e8dcc4')}
  ${E(190, 410, 22, 8, '#c98a3d')}${C(190, 398, 7, '#b33a2b')}
  ${E(540, 448, 0, 0, 'none')}
  <g>${E(452, 452, 0, 0, 'none')}</g>
  ${plant(84, 452, 1.05, v ? '#7a5fd0' : '#e2607a')}
  ${cat(648, 512, !v)}
  <!-- chairs -->
  ${[196, 470].map(x => `${R(x, 470, 74, 16, '#6e3a17', 6)}${R(x + 4, 486, 12, 58, '#59300f')}${R(x + 58, 486, 12, 58, '#59300f')}${R(x + 2, 420, 12, 54, '#6e3a17')}${R(x + 60, 420, 12, 54, '#6e3a17')}${R(x + 2, 420, 70, 13, '#7a4a21', 6)}`).join('')}
  ${T(400, 584, '成都茶馆 · 喝盖碗茶，摆龙门阵', 21, '#ffe9c9')}
  </svg>`;
}

/* ---------------- Level 2: Chunxi Road ---------------- */
function street(v) {
  const win = (x, y, lit) => R(x, y, 34, 44, lit ? '#ffd98a' : '#9fc4d8', 4);
  let windows = '';
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++)
    windows += win(96 + c * 52, 128 + r * 66, (r * 4 + c) % 3 === 0 || (v && r === 1 && c === 2));
  let windows2 = '';
  for (let r = 0; r < 5; r++) for (let c = 0; c < 3; c++)
    windows2 += win(588 + c * 52, 104 + r * 58, (r + c) % 4 === 0);
  return `<svg viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Chunxi Road Chengdu">
  <defs><linearGradient id="sky2" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#8fd0f2"/><stop offset="1" stop-color="#e6f5fd"/></linearGradient></defs>
  ${R(0, 0, 800, 600, 'url(#sky2)')}
  ${C(712, 66, 34, '#ffd34d')}${C(712, 66, 46, 'none', 'stroke="#ffd34d" stroke-width="5" stroke-dasharray="4 12" fill="none"')}
  <g fill="#ffffff" opacity=".95">${E(120, 64, 52, 22, '#fff')}${E(162, 52, 40, 26, '#fff')}${E(84, 54, 34, 18, '#fff')}</g>
  ${v ? `<g fill="#ffffff" opacity=".95">${E(430, 52, 46, 20, '#fff')}${E(468, 42, 34, 22, '#fff')}</g>`
      : `<g fill="#ffffff" opacity=".95">${E(430, 52, 46, 20, '#fff')}${E(468, 42, 34, 22, '#fff')}${E(398, 44, 30, 17, '#fff')}</g>`}
  <!-- buildings -->
  ${R(66, 104, 232, 356, '#c8d6e2')}${R(66, 104, 232, 26, '#8fa9bd')}${windows}
  ${R(560, 78, 212, 382, '#e2cdb4')}${R(560, 78, 212, 26, '#b99a72')}${windows2}
  ${R(316, 170, 168, 290, '#f0e2cc')}${R(316, 170, 168, 24, '#c9a86a')}
  ${[0, 1, 2, 3].map(r => [0, 1].map(c => win(344 + c * 72, 216 + r * 58, (r + c) % 3 === 0)).join('')).join('')}
  <!-- climbing panda on the mall -->
  <g transform="translate(400 128) rotate(-14)">
    ${E(0, 26, 52, 62, '#fffdf7')}${E(-40, 66, 20, 30, '#2b2b2b', 'transform="rotate(24 -40 66)"')}
    ${E(44, 60, 20, 30, '#2b2b2b', 'transform="rotate(-30 44 60)"')}
    ${E(-52, -6, 17, 34, '#2b2b2b', 'transform="rotate(38 -52 -6)"')}
    ${E(54, -16, 17, 34, '#2b2b2b', 'transform="rotate(-52 54 -16)"')}
    ${panda(0, -34, 0.95, false)}
  </g>
  ${v ? '' : `<g>${L(472, 96, 516, 44, '#8a6a4a', 2.6)}${E(528, 34, 24, 29, '#e23b2e')}${E(520, 24, 8, 12, '#ff8a7a')}</g>`}
  <!-- shop awnings + signs -->
  ${R(66, 396, 232, 64, '#7a4a21')}${[0, 1, 2, 3, 4, 5].map(i => P(`M${66 + i * 39} 396 L${105 + i * 39} 396 L${97 + i * 39} 424 L${74 + i * 39} 424 Z`, i % 2 ? '#fff3df' : '#d94f35')).join('')}
  ${T(182, 452, '火锅 HOT POT', 25, '#ffd98a')}
  ${R(560, 396, 212, 64, '#31556e')}${[0, 1, 2, 3, 4].map(i => P(`M${560 + i * 43} 396 L${603 + i * 43} 396 L${595 + i * 43} 424 L${568 + i * 43} 424 Z`, i % 2 ? '#fff3df' : (v && i === 2 ? '#e2607a' : '#2e8f86'))).join('')}
  ${T(666, 452, '奶茶 MILK TEA', 24, '#d8f2ee')}
  ${R(316, 396, 168, 64, '#8a2f1d')}${T(400, 438, '春熙路', 36, '#ffe9c9')}
  <!-- street -->
  ${R(0, 460, 800, 140, '#5d6670')}${R(0, 460, 800, 16, '#cbb894')}
  ${[30, 150, 270, 390, 510, 630].map(x => R(x, 528, 74, 11, '#f5f0e0', 5)).join('')}
  ${[330, 392, 454].map((x, i) => R(x, 478 + i * 4, 44, 66 - i * 8, '#f5f0e0', 4, 'opacity=".85"')).join('')}
  <!-- bus -->
  <g transform="translate(96 470)">
    ${R(0, 0, 196, 74, '#2e8f86', 16)}${R(0, 44, 196, 12, '#257a72')}
    ${[14, 58, 102].map(x => R(x, 12, 36, 26, '#dff2f5', 5)).join('')}
    ${R(150, 12, 34, 52, '#bfe3e8', 5)}
    ${R(66, -24, 64, 24, '#fff7e8', 6)}${T(98, -6, v ? '88路' : '8路', 19, '#8a2f1d')}
    ${C(42, 76, 17, '#2b2b2b')}${C(42, 76, 8, '#cfd6dc')}${C(154, 76, 17, '#2b2b2b')}${C(154, 76, 8, '#cfd6dc')}
    ${C(188, 52, 7, '#ffd34d')}
  </g>
  <!-- traffic light -->
  <g>${R(516, 372, 12, 104, '#3c454e')}${R(498, 282, 48, 96, '#2b3138', 12)}
    ${C(522, 304, 14, v ? '#5a2d12' : '#e23b2e')}${C(522, 330, 14, '#8a6a1f')}
    ${C(522, 356, 14, v ? '#35c759' : '#1f4d2e')}</g>
  <!-- people -->
  <g transform="translate(648 502)">
    ${P('M-46 -30 Q0 -86 46 -30 Q23 -42 0 -30 Q-23 -42 -46 -30 Z', v ? '#7a5fd0' : '#e2607a')}
    ${L(0, -52, 0, 6, '#6e3a17', 4)}${C(0, -16, 15, '#f2c49b')}${P('M-16 -24 Q0 -40 16 -24 L16 -14 Q0 -24 -16 -14 Z', '#3b2415')}
    ${P('M-14 0 L14 0 L20 52 L-20 52 Z', '#e8b13c')}${L(-8, 52, -10, 84, '#f2c49b', 9)}${L(8, 52, 12, 84, '#f2c49b', 9)}
    ${R(18, 16, 26, 30, v ? '#2e8f86' : '#d94f35', 6)}${P('M24 16 Q31 2 38 16', 'none', 'stroke="#6e3a17" stroke-width="4" fill="none"')}
  </g>
  <g transform="translate(366 500)">
    ${C(0, -34, 15, '#e8b58a')}${P('M-16 -40 Q0 -58 16 -40 L16 -34 L-16 -34 Z', '#2b2b2b')}
    ${R(-15, -20, 30, 46, '#4a7fb5', 8)}${L(-8, 26, -12, 62, '#33414e', 11)}${L(8, 26, 14, 62, '#33414e', 11)}
    ${L(-14, -12, -30, 16, '#e8b58a', 9)}${L(14, -12, 30, 10, '#e8b58a', 9)}
  </g>
  ${v ? '' : `<g transform="translate(448 540)">${E(0, 0, 26, 16, '#c98a3d')}${C(26, -12, 13, '#c98a3d')}
    ${E(20, -24, 6, 11, '#a86a28')}${C(30, -14, 2.6, '#2b2b2b')}${E(38, -6, 7, 5, '#e8c49a')}
    ${L(-24, -4, -40, -20, '#c98a3d', 7)}${L(-14, 12, -16, 28, '#a86a28', 7)}${L(14, 12, 16, 28, '#a86a28', 7)}
    ${R(14, -8, 16, 7, '#e23b2e', 3)}</g>`}
  ${plant(756, 500, 0.85, '#e2607a')}
  ${T(150, 586, '春熙路 · 熊猫爬楼', 20, '#ffe9c9', 'middle')}
  </svg>`;
}

/* ---------------- Level 3: brow & beauty studio ---------------- */
function studio(v) {
  const bulbs = [];
  for (let i = 0; i < 6; i++) bulbs.push(C(118 + i * 57, 92, 11, v && i === 4 ? '#cbb894' : '#ffd98a'));
  for (let i = 0; i < 4; i++) { bulbs.push(C(92, 150 + i * 62, 11, '#ffd98a')); bulbs.push(C(428, 150 + i * 62, 11, '#ffd98a')); }
  const browRow = (y, flip) => [0, 1, 2].map(i => {
    const x = 556 + i * 66;
    return P(flip && i === 1 ? `M${x - 24} ${y} Q${x} ${y + 16} ${x + 24} ${y - 4}` : `M${x - 24} ${y} Q${x} ${y - 18} ${x + 24} ${y - 2}`,
      'none', 'stroke="#5a3a22" stroke-width="7" fill="none" stroke-linecap="round"');
  }).join('');
  return `<svg viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Brow and beauty studio">
  <defs><linearGradient id="wall3" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#fdeef2"/><stop offset="1" stop-color="#f6d7de"/></linearGradient></defs>
  ${R(0, 0, 800, 600, 'url(#wall3)')}
  ${R(0, 492, 800, 108, '#d9b8a6')}${[0, 1, 2].map(i => L(0, 522 + i * 28, 800, 522 + i * 28, '#c4a08c', 3)).join('')}
  ${E(400, 548, 300, 40, '#e2607a', 'opacity=".28"')}
  <!-- mirror -->
  ${R(84, 66, 352, 330, '#c9922e', 26)}${R(104, 86, 312, 290, '#eaf6f8', 18)}
  ${P('M150 376 L300 86 L356 86 L206 376 Z', '#ffffff', 'opacity=".45"')}
  ${P('M238 376 L352 150 L384 150 L292 376 Z', '#ffffff', 'opacity=".35"')}
  ${bulbs.join('')}
  <!-- face in mirror -->
  <g transform="translate(260 232)">
    ${P('M-72 -30 Q-78 96 -34 128 L34 128 Q78 96 72 -30 Q66 -104 0 -108 Q-66 -104 -72 -30 Z', '#4a2e1c')}
    ${E(0, 6, 56, 70, '#f7d3b8')}
    ${P('M-40 -26 Q-24 -38 -8 -27', 'none', 'stroke="#4a2e1c" stroke-width="6" fill="none" stroke-linecap="round"')}
    ${P('M8 -27 Q24 -38 40 -26', 'none', 'stroke="#4a2e1c" stroke-width="6" fill="none" stroke-linecap="round"')}
    ${E(-24, -6, 10, 6, '#fff')}${E(24, -6, 10, 6, '#fff')}${C(-24, -6, 4.6, '#3b2415')}${C(24, -6, 4.6, '#3b2415')}
    ${P('M0 2 Q-4 20 2 24', 'none', 'stroke="#d9a077" stroke-width="3.4" fill="none" stroke-linecap="round"')}
    ${P('M-17 42 Q0 34 17 42 Q8 56 0 56 Q-8 56 -17 42 Z', v ? '#c94f7c' : '#e2607a')}
    ${E(-38, 26, 11, 7, '#ffb3a7', 'opacity=".75"')}${E(38, 26, 11, 7, '#ffb3a7', 'opacity=".75"')}
    ${C(-58, 34, 7, 'none', 'stroke="#c9922e" stroke-width="4" fill="none"')}
    ${C(58, 34, 7, 'none', 'stroke="#c9922e" stroke-width="4" fill="none"')}
  </g>
  <!-- brow chart -->
  ${R(486, 72, 268, 196, '#fff7e8', 14)}${R(486, 72, 268, 196, 'none', 14, 'stroke="#c9922e" stroke-width="5" fill="none"')}
  ${T(620, 112, '眉形图谱', 30, '#8a2f1d')}
  ${browRow(156, v)}${browRow(206, false)}
  ${T(556, 248, '平眉', 19, '#6b4423')}${T(622, 248, '弯眉', 19, '#6b4423')}${T(688, 248, '挑眉', 19, '#6b4423')}
  ${clock(716, 330, v ? 5.2 : 1.9, v ? 2.2 : 0.2)}
  <!-- poster -->
  ${R(486, 286, 138, 96, '#5a2d12', 12)}${T(555, 328, '紫西纹绣', 29, '#ffd98a')}
  ${T(555, 362, '眉 · 眼 · 唇', 20, '#ffe9c9')}
  <!-- vanity table -->
  ${R(70, 410, 430, 24, '#a8642f', 8)}${R(96, 434, 20, 92, '#8a4b1f')}${R(452, 434, 20, 92, '#8a4b1f')}
  ${R(196, 434, 178, 52, '#bd7c42', 8)}${C(285, 460, 8, '#c9922e')}
  <!-- cosmetics -->
  <g transform="translate(150 372)">${R(-13, 0, 26, 38, '#2b2b2b', 5)}${R(-9, -26, 18, 28, v ? '#7a5fd0' : '#d94f35', 6)}${R(-13, -4, 26, 8, '#c9922e')}</g>
  <g transform="translate(206 384)">${R(-16, -8, 32, 46, '#f2c4ce', 7)}${R(-16, -20, 32, 14, '#c9922e', 6)}${T(0, 22, '粉', 18, '#8a2f1d')}</g>
  <g transform="translate(330 388)">${E(0, 16, 34, 20, '#fdf6ea')}${E(0, 8, 30, 13, '#e8a0ae')}${E(0, 8, 30, 13, 'none', 'stroke="#c9922e" stroke-width="3" fill="none"')}</g>
  ${v ? '' : `<g transform="translate(404 392)" stroke="#8a94a0" stroke-width="5" fill="none" stroke-linecap="round">
      <path d="M-16 -22 L14 16"/><path d="M16 -22 L-14 16"/>
      <circle cx="-19" cy="24" r="8"/><circle cx="19" cy="24" r="8"/></g>`}
  <!-- towel -->
  <g>${R(96, 446, 64, 84, '#ffffff', 8)}${[0, 1, 2].map(i => R(96, 462 + i * 22, 64, 9, v ? '#2e8f86' : '#e2607a')).join('')}
  ${R(96, 446, 64, 84, 'none', 8, 'stroke="#d8cbb8" stroke-width="3" fill="none"')}</g>
  <!-- chair -->
  <g transform="translate(624 420)">
    ${R(-58, -96, 116, 104, v ? '#2e8f86' : '#e2607a', 30)}
    ${R(-58, -96, 116, 104, 'none', 30, 'stroke="rgba(0,0,0,.15)" stroke-width="4" fill="none"')}
    ${R(-66, 2, 132, 30, v ? '#257a72' : '#c94f6a', 14)}
    ${R(-8, 32, 16, 52, '#8a94a0')}${[0, 72, 144, 216, 288].map(a => {
      const r = a * Math.PI / 180;
      return L(0, 84, 44 * Math.sin(r), 84 + 14 * Math.cos(r), '#8a94a0', 7) + C(46 * Math.sin(r), 86 + 15 * Math.cos(r), 8, '#5d6670');
    }).join('')}
  </g>
  ${plant(724, 452, 0.95, v ? null : '#e2607a')}
  <!-- lamp -->
  <g>${L(40, 492, 40, 300, '#8a6a4a', 8)}${P('M8 300 L72 300 L56 238 L24 238 Z', v ? '#f2a03d' : '#ffd98a')}
  ${E(40, 300, 32, 7, '#c9922e')}${E(40, 500, 30, 8, '#6e3a17')}</g>
  ${T(400, 586, '纹绣工作室 · 眉眼唇精致日常', 20, '#8a2f1d')}
  </svg>`;
}

export const LEVELS = [
  {
    name: 'Teahouse', cn: '茶馆', render: teahouse,
    diffs: [
      { x: 676, y: 128, r: 52, label: 'lantern colour' },
      { x: 616, y: 96, r: 44, label: "panda's bow" },
      { x: 726, y: 262, r: 46, label: 'clock time' },
      { x: 300, y: 392, r: 66, label: 'teapot colour' },
      { x: 536, y: 408, r: 40, label: 'extra tea cup' },
      { x: 228, y: 146, r: 44, label: 'bird in the window' },
      { x: 84, y: 388, r: 46, label: 'flower colour' },
      { x: 656, y: 492, r: 56, label: "cat's tail" },
      { x: 708, y: 436, r: 40, label: 'poster heart' },
    ],
  },
  {
    name: 'Chunxi Road', cn: '春熙路', render: street,
    diffs: [
      { x: 528, y: 38, r: 44, label: 'red balloon' },
      { x: 522, y: 330, r: 52, label: 'traffic light' },
      { x: 194, y: 458, r: 46, label: 'bus route number' },
      { x: 648, y: 470, r: 54, label: 'umbrella colour' },
      { x: 681, y: 486, r: 42, label: 'shopping bag colour' },
      { x: 646, y: 410, r: 44, label: 'awning stripe' },
      { x: 448, y: 532, r: 50, label: 'little dog' },
      { x: 400, y: 48, r: 52, label: 'cloud puff' },
      { x: 200, y: 216, r: 40, label: 'lit window' },
    ],
  },
  {
    name: 'Brow Studio', cn: '纹绣工作室', render: studio,
    diffs: [
      { x: 346, y: 92, r: 40, label: 'mirror bulb out' },
      { x: 622, y: 152, r: 46, label: 'brow shape on chart' },
      { x: 260, y: 276, r: 42, label: 'lipstick shade' },
      { x: 716, y: 330, r: 46, label: 'clock time' },
      { x: 150, y: 352, r: 42, label: 'lipstick colour' },
      { x: 404, y: 392, r: 46, label: 'scissors' },
      { x: 128, y: 486, r: 48, label: 'towel stripes' },
      { x: 624, y: 372, r: 62, label: 'chair colour' },
      { x: 724, y: 378, r: 44, label: 'plant flower' },
      { x: 40, y: 270, r: 48, label: 'lamp shade' },
    ],
  },
];
