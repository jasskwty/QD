/* السلم والثعبان الذكي: سلم = سؤال للصعود، ثعبان = سؤال إنقاذ، علامة استفهام = سؤال برمية زيادة. والخصم غراب البين */
import { $, $$, el, ar, S, save, wait, shuffle, plain, REDUCED } from './core.js';
import { ICON, MASCOTS, INK } from './art.js';
import { sfx, playMusic, setTension } from './audio.js';
import { fx, center } from './fx.js';
import { Round, record, timeFor } from './questions.js';
import { Stage, btn, ambush } from './ui.js';
import { finish } from './card.js';
import { react, nemNote, starsOf, lessonTitle } from './modes.js';

const W = 6, END = W * W, C = 100;
/* مركز المربع: الترقيم يلف مثل اللوحة الأصلية (١ تحت يسار) */
export const at = (n) => { const i = n - 1, row = (i / W) | 0, k = i % W; return [(row % 2 ? W - 1 - k : k) * C + C / 2, (W - 1 - row) * C + C / 2]; };
/* لوحات جاهزة ومتوازنة: ما فيه طرفين على نفس المربع */
export const BOARDS = [
  { up: { 3: 15, 8: 20, 13: 25, 22: 33 }, down: { 17: 6, 24: 11, 29: 18, 32: 21, 35: 27 }, ask: [2, 5, 7, 10, 12, 14, 19, 23, 26, 28, 30, 31, 34] },
  { up: { 2: 12, 9: 21, 16: 28, 19: 31 }, down: { 14: 4, 23: 10, 27: 15, 33: 20, 35: 25 }, ask: [3, 6, 7, 8, 11, 13, 17, 22, 24, 26, 29, 32, 34] },
  { up: { 4: 14, 7: 18, 12: 24, 21: 32 }, down: { 16: 5, 22: 9, 28: 17, 31: 19, 34: 23 }, ask: [2, 3, 6, 8, 11, 13, 15, 20, 26, 27, 29, 30, 33] },
];
const PIP = { 1: [5], 2: [1, 9], 3: [1, 5, 9], 4: [1, 3, 7, 9], 5: [1, 3, 5, 7, 9], 6: [1, 3, 4, 6, 7, 9] };
const FACE = { 1: '', 6: 'rotateY(180deg)', 2: 'rotateX(-90deg)', 5: 'rotateX(90deg)', 3: 'rotateY(90deg)', 4: 'rotateY(-90deg)' }, TURN = { 1: [0, 0], 6: [0, 180], 2: [90, 0], 5: [-90, 0], 3: [0, -90], 4: [0, 90] };
const dice = () => `<span class="cube">${[1, 2, 3, 4, 5, 6].map((n) => `<i style="transform:${FACE[n]} translateZ(calc(var(--d)/2))">${Array.from({ length: 9 }, (_, k) => `<u class="${PIP[n].includes(k + 1) ? 'on' : ''}"></u>`).join('')}</i>`).join('')}</span>`;

const ladder = (a, b) => { const [x1, y1] = at(a), [x2, y2] = at(b), l = Math.hypot(x2 - x1, y2 - y1), nx = (-(y2 - y1) / l) * 15, ny = ((x2 - x1) / l) * 15, n = Math.max(3, Math.round(l / 34)); let r = ''; for (let i = 1; i < n; i++) { const k = i / n, x = x1 + (x2 - x1) * k, y = y1 + (y2 - y1) * k; r += `M${x - nx} ${y - ny}L${x + nx} ${y + ny}`; } const rail = `M${x1 - nx} ${y1 - ny}L${x2 - nx} ${y2 - ny}M${x1 + nx} ${y1 + ny}L${x2 + nx} ${y2 + ny}`; return `<g class="lad" data-c="${a}" fill="none" stroke-linecap="round"><path d="${rail}${r}" stroke="${INK}" stroke-width="15"/><path d="${r}" stroke="#ffe08a" stroke-width="7"/><path d="${rail}" stroke="#ff9d2e" stroke-width="8"/></g>`; };
export const snakePath = (a, b) => { const [x1, y1] = at(a), [x2, y2] = at(b), l = Math.hypot(x2 - x1, y2 - y1), nx = -(y2 - y1) / l, ny = (x2 - x1) / l, w = Math.min(44, l * 0.16), P = (k, o) => `${(x1 + (x2 - x1) * k + nx * o).toFixed(1)} ${(y1 + (y2 - y1) * k + ny * o).toFixed(1)}`; return `M${x1} ${y1}C${P(0.12, w)} ${P(0.24, w)} ${P(0.36, 0)}S${P(0.56, -w)} ${P(0.68, 0)}S${P(0.88, w * 0.8)} ${P(1, 0)}`; };
const SK = ['#35c96b', '#c56bff', '#ff4b55', '#3d9bff', '#ff8f3d'];
const snake = (a, b, i) => { const d = snakePath(a, b), [x, y] = at(a), [x2, y2] = at(b), ang = (Math.atan2(y2 - y, x2 - x) * 180) / Math.PI - 90; return `<g class="snk" data-c="${a}" fill="none" stroke-linecap="round"><path d="${d}" stroke="${INK}" stroke-width="27"/><path class="sn-b" d="${d}" stroke="${SK[i % 5]}" stroke-width="18"/><path d="${d}" stroke="#fff8e6" stroke-width="6" stroke-dasharray="2 17" opacity=".75"/><g transform="translate(${x} ${y}) rotate(${ang * 0.35})"><path class="tng" d="M0 -22V-37M0 -37l-6 -8M0 -37l6 -8" stroke="#ff4b55" stroke-width="5"/><ellipse rx="24" ry="21" fill="${SK[i % 5]}" stroke="${INK}" stroke-width="6"/><circle cx="-9" cy="-6" r="7" fill="#fff" stroke="${INK}" stroke-width="3"/><circle cx="9" cy="-6" r="7" fill="#fff" stroke="${INK}" stroke-width="3"/><circle cx="-8" cy="-6" r="3" fill="${INK}"/><circle cx="8" cy="-6" r="3" fill="${INK}"/></g></g>`; };
export function boardSVG(B) {
  let t = ''; const col = ['#fff3cf', '#ffd98a', '#ffe7ad']; for (let n = 1; n <= END; n++) { const [x, y] = at(n), q = B.ask.includes(n); t += `<g><rect x="${x - 48}" y="${y - 48}" width="96" height="96" rx="15" fill="${n === END ? '#ffc62e' : q ? '#bfe3ff' : col[(n * 7) % 3]}" stroke="${INK}" stroke-width="4"/><text x="${x - 30}" y="${y - 22}" class="sn-n">${ar(n)}</text>${q ? `<text x="${x}" y="${y + 24}" class="sn-q">؟</text>` : ''}${n === END ? `<g transform="translate(${x - 27} ${y - 24}) scale(1.15)"><path d="M24 4L30 18L45 19L33 29L37 44L24 36L11 44L15 29L3 19L18 18Z" fill="#fff" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/></g>` : ''}</g>`; }
  return `<svg viewBox="-8 -8 616 616" class="sn-svg" role="img" aria-label="لوحة السلم والثعبان">${t}${Object.entries(B.up).map(([a, b]) => ladder(+a, b)).join('')}${Object.entries(B.down).map(([a, b], i) => snake(+a, b, i)).join('')}</svg>`;
}

export async function snakesMode(app, s, li, exit) {
  const B = shuffle(BOARDS)[0], r = new Round(s, li), st = new Stage(app, { s, cls: 'snakes', title: 'السلم والثعبان', onExit: exit }), P = { me: { n: 1 }, cr: { n: 1 } };
  st.stage.innerHTML = `<div class="sn-bar"><span class="sn-me">أنت <b>١</b></span><span class="sn-cr">الغراب <b>١</b></span></div>`; st.panel.innerHTML = '<div class="sn-wrap"></div>';
  const view = el(`<div class="sn-view"><div class="sn-board">${boardSVG(B)}<div class="tok t-cr">${MASCOTS.evil.svg()}</div><div class="tok t-me">${MASCOTS.fan.svg()}</div></div><div class="sn-ctl"><p class="sn-msg" aria-live="polite"></p></div></div>`), msg = $('.sn-msg', view), board = $('.sn-board', view); P.me.t = $('.t-me', view); P.cr.t = $('.t-cr', view); P.me.b = $('.sn-me b', st.stage); P.cr.b = $('.sn-cr b', st.stage);
  $$('[data-v]', view).forEach((g) => (+g.dataset.v === 0 ? g.removeAttribute('display') : g.setAttribute('display', 'none')));
  const spot = (p, x, y) => { const off = P.me.n === P.cr.n ? (p === P.me ? 1 : -1) * 20 : 0; p.t.style.left = ((x + 8 + off) / 616) * 100 + '%'; p.t.style.top = ((y + 8) / 616) * 100 + '%'; }, put = (p, n) => { p.n = n; p.b.textContent = ar(n); for (const k of [P.me, P.cr]) spot(k, ...at(k.n)); };
  const show = () => { st.panel.replaceChildren(view); st.root.classList.remove('asking'); }; show(); put(P.me, 1); put(P.cr, 1); playMusic('hub'); st.gang.say('snakeIn');
  const die = el(`<button class="die" aria-label="ارمِ النرد">${dice()}</button>`), cube = $('.cube', die); $('.sn-ctl', view).prepend(die); let turn = 0, spin = 0;
  const roll = async () => { const n = 1 + ((Math.random() * 6) | 0); spin++; sfx.dice(); const [a, b] = TURN[n]; cube.style.transform = `rotateX(${a + spin * 720}deg) rotateY(${b + spin * 360}deg)`; die.classList.add('roll'); await wait(REDUCED ? 120 : 780); die.classList.remove('roll'); return n; };
  const walk = async (p, k) => { for (let i = 0; i < k && p.n < END; i++) { put(p, p.n + 1); p.t.classList.remove('hop'); void p.t.offsetWidth; p.t.classList.add('hop'); sfx.hop(); await wait(200); if (st.dead) return; } };
  const slide = async (p, to, up) => { const from = p.n; if (up) { const [x1, y1] = at(from), [x2, y2] = at(to); for (let i = 1; i <= 6; i++) { spot(p, x1 + ((x2 - x1) * i) / 6, y1 + ((y2 - y1) * i) / 6); sfx.climb(i); await wait(115); if (st.dead) return; } } else { sfx.hiss(); const g = $(`.snk[data-c="${from}"] .sn-b`, view), L = g.getTotalLength(); for (let i = 1; i <= 16; i++) { const q = g.getPointAtLength((L * i) / 16); spot(p, q.x, q.y); await wait(42); if (st.dead) return; } fx.shake(0.4); } put(p, to); };
  /* سؤال: يرجع true إذا صح */
  const ask = async (tag) => {
    const c = r.next(); if (!c) return true; if (c.nem) { await ambush(st, c); if (st.dead) return false; } st.root.classList.add('asking'); const a = await st.question({ ...c, tag: c.self ? c.tag : tag }, { time: c.self ? 0 : timeFor(c) }); if (st.dead) return false; if (a.skipped) { show(); return true; }
    if (a.ok) { sfx.defuse(); const [x, y] = center(a.node || st.panel); fx.sparks(x, y, ['#7dff8a', '#fff', '#ffc62e'], 26); await react(st, r, c, a); if (c.why) $('.qcard', st.panel)?.append(el(`<p class="why-line">${c.why}</p>`)); await wait(c.why ? 1900 : 900); if (!st.dead) show(); return true; }
    sfx.hurt(); st.hurt(); fx.shake(0.6); r.answer(c, false, plain(a.your || '')); st.gang.say('no'); await wait(650); if (st.dead) return false; await st.explain(c, a.your, nemNote(r, c)); if (st.dead) return false; show(); await wait(250); return false;
  };
  const tell = (t) => (msg.textContent = t), press = () => new Promise((res) => { die.disabled = false; die.classList.add('ready'); die.onclick = () => { die.onclick = null; die.disabled = true; die.classList.remove('ready'); res(); }; });
  while (!st.dead && P.me.n < END && P.cr.n < END) {
    /* دور اللاعب */
    let again = true; while (again && !st.dead && P.me.n < END) {
      again = false; tell(turn++ ? 'دورك، ارمِ النرد' : 'اضغط النرد وابدأ'); await press(); if (st.dead) return; const k = await roll(); if (st.dead) return; tell(`طلع لك ${ar(k)}`); await walk(P.me, k); if (st.dead) return; const n = P.me.n; setTension(P.cr.n > 26 ? 1 : 0); if (n >= END) break;
      if (B.up[n]) { st.gang.say('ladder'); tell('سلم! جاوب عشان تصعد'); await wait(800); if (st.dead) return; if (await ask('سؤال السلم: جاوب واصعد')) { await wait(250); await slide(P.me, B.up[n], true); tell(`صعدت لين ${ar(B.up[n])}`); } else if (!st.dead) tell('ما صعدت، السلم يحتريك بعد'); await wait(500); }
      else if (B.down[n]) { st.gang.say('snake'); tell('ثعبان! جاوب وانقذ نفسك'); await wait(800); if (st.dead) return; if (await ask('سؤال الإنقاذ: جاوب ولا تنزل')) tell('نجيت من الثعبان!'); else if (!st.dead) { if (st.block()) tell('الدرع أنقذك!'); else { await slide(P.me, B.down[n], false); tell(`نزلت لين ${ar(B.down[n])}`); } } await wait(500); }
      else if (B.ask.includes(n)) { tell('مربع سؤال! الصح يعطيك رمية زيادة'); await wait(600); if (st.dead) return; again = await ask('مربع سؤال: الصح برمية زيادة'); if (!again && !st.dead) tell('راحت الرمية الزيادة'); await wait(300); }
    }
    if (st.dead) return; if (P.me.n >= END) break;
    /* دور الغراب: على الحظ */
    tell('دور الغراب...'); await wait(650); if (st.dead) return; const k = await roll(); if (st.dead) return; tell(`طلع حق الغراب ${ar(k)}`); await walk(P.cr, k); if (st.dead) return; const n = P.cr.n; if (B.up[n]) { st.gang.say('crowUp'); await slide(P.cr, B.up[n], true); } else if (B.down[n]) { st.gang.say('crowDown'); await slide(P.cr, B.down[n], false); } await wait(400);
  }
  if (st.dead) return; const win = P.me.n >= END, acc = r.ok + r.no ? r.acc : 100, stars = starsOf(acc, win); if (win) { sfx.clap(); const [x, y] = center(P.me.t); fx.confetti(80); fx.sparks(x, y); } else { sfx.evil(); sfx.caw(); } await wait(1300); if (st.dead) return; if (win) { record(s, li, 'snakes', stars); S.stat.win++; } save(); st.end();
  finish(app, { mode: 'snakes', win, stars, r, s, li, title: lessonTitle(s, li), line: win ? `سبقت الغراب وهو على ${ar(P.cr.n)}` : `الغراب وصل وأنت على ${ar(P.me.n)}`, again: () => snakesMode(app, s, li, exit), exit });
}
