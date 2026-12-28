/* شاشة النتيجة + بطاقة الستوري (Canvas ‏1080×1920) */
import { $, $$, el, ar, wait, S, addCoins, DATA, pick, REDUCED } from './core.js';
import { ICON, bossSVG, bossName, sceneSVG, WORLD, INK } from './art.js';
import { sfx, playMusic } from './audio.js';
import { fx, center } from './fx.js';
import { btn, toast } from './ui.js';
import { Gang } from './gang.js';
import { mastery } from './questions.js';

const MODE = { run: 'اهرب من الغراب', boss: 'معركة الوحش', bomb: 'تفكيك القنبلة', court: 'محكمة المنهج', radio: 'راديو الديوانية', mines: 'خطوة الألغام', snakes: 'السلم والثعبان', daily: 'تحدي اليوم' };
export function rankOf(acc, win) { return !win ? 'ضيف شرف المستشفى' : acc >= 100 ? 'قاهر المنهج' : acc >= 90 ? 'كابوس الوحوش' : acc >= 75 ? 'نائب قاهر المنهج' : acc >= 55 ? 'صياد بنص عين' : acc >= 35 ? 'ملك الهبد' : 'إمبراطور الهبد'; }

export function finish(app, o) {
  const { mode, win, stars, r, s, li, title, again, exit, photo, run, line, extra } = o, radio = mode === 'radio', acc = r ? r.acc : 100, m = mastery(s, li); let coins = r ? r.coins : o.coins || 0; if (win && r) { const g = 10 + stars * 10; addCoins(g); coins += g; } else if (radio && coins) addCoins(coins); const rank = radio ? 'مستمع أصلي' : rankOf(acc, win);
  const root = el(`<main class="play result ${win ? 'win' : 'lost'} ${photo ? 'photo' : ''}"><div class="bg">${photo ? `<img class="shot" src="${photo.bg}" alt="">` : sceneSVG(s, false)}</div>${win && !photo ? '<div class="rays"></div>' : ''}<section class="res"><p class="r-mode">${MODE[mode]}</p><h1>${rank}</h1><h2>${title}</h2><div class="stars">${[0, 1, 2].map((i) => `<i class="${i < stars ? 'on' : ''}">${ICON.star}</i>`).join('')}</div>${photo ? '<div class="r-gap"></div>' : `<div class="r-boss">${bossSVG(s, li, win ? 'dead' : 'atk')}</div>`}${run ? `<p class="r-run"><b>${ar(run.dist)}</b> متر <i></i> <b>${ar(run.score)}</b> نقطة${run.up ? ' <em>رقمك الجديد</em>' : ''}</p>` : ''}${line ? `<p class="r-run line">${line}</p>` : ''}${r ? `<dl><div><dt>الدقة</dt><dd>${ar(acc)}٪</dd></div><div><dt>صح</dt><dd>${ar(r.ok)}</dd></div><div><dt>أطول كومبو</dt><dd>${ar(r.best)}</dd></div><div><dt>عملات</dt><dd>+${ar(coins)}</dd></div></dl>` : ''}<p class="r-m">أتقنت <b>${ar(m.ok)}</b> من <b>${ar(m.all)}</b> سؤال ${li < 0 ? 'بالمادة' : 'بهالدرس'}</p><div class="r-btns"></div></section><footer class="dock"></footer></main>`);
  app.replaceChildren(root); scrollTo(0, 0); const gang = new Gang($('.dock', root)), leave = (f) => () => { gang.destroy(); f(); };
  if (extra) $('.r-m', root).before(extra);
  const wrong = r ? [...new Map(r.log.filter((x) => !x.ok).map((x) => [x.q.id, x.q])).values()] : [];
  if (wrong.length) $('.r-m', root).after(el(`<details class="r-wrong"><summary>أسئلة تبي مراجعة (${ar(wrong.length)})</summary>${wrong.map((q) => `<div><p>${q.q}</p><p class="fx-r">${q.k === 'mc' ? q.o[q.a] : q.k === 'tf' ? (q.a ? 'صح' : 'خطأ') : String(q.a).replace(/\n/g, '<br>')}</p>${q.w ? `<small>${q.w}</small>` : ''}</div>`).join('')}</details>`));
  $('.r-btns', root).append(btn('big go', 'بطاقة الستوري', async (e) => { const b = e.currentTarget; b.disabled = true; try { await share({ mode, win, stars, acc, rank, title, s, li, r, photo, run, line }); } catch (x) { if (x?.name !== 'AbortError') toast('ما ضبطت البطاقة، جرّب مرة ثانية'); } b.disabled = false; }), btn('big', 'عيد', leave(again)), btn('big', 'الصالة', leave(exit)));
  (async () => { await wait(250); if (win) { sfx.win(); fx.confetti(130); gang.say('win'); for (let i = 0; i < stars; i++) { await wait(330); const n = $$('.stars i', root)[i]; if (!n) return; n.classList.add('pop'); sfx.star(i); fx.sparks(...center(n), ['#ffc62e', '#fff'], 20, 420); fx.shake(0.25); } await wait(300); sfx.clap(); for (let i = 0; i < (REDUCED ? 1 : 5) && root.isConnected; i++) { fx.firework(innerWidth * (0.15 + Math.random() * 0.7), innerHeight * (0.12 + Math.random() * 0.3)); await wait(300); } } else { sfx.lose(); gang.say('lose'); await wait(1300); sfx.crickets(); } if (root.isConnected) playMusic('hub'); })();
}

const svgImg = (svg, w, h) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(Error('svg')); if (!/xmlns=/.test(svg)) svg = svg.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"'); svg = svg.replace('<svg', `<svg width="${w}" height="${h}"`); i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); });
const strip = (h) => { const d = document.createElement('div'); d.innerHTML = h; return d.textContent; };
const pic = (u) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(Error('pic')); i.src = u; });
export async function drawCard({ mode, win, stars, acc, rank, title, s, li, r, photo, run, line }) {
  await Promise.all([document.fonts.load('90px Lalezar', 'عالم'), document.fonts.load('700 40px Rubik', 'عالم')]).catch(() => {});
  const W = 1080, H = 1920, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'), w = WORLD[s]; x.direction = 'rtl'; x.textAlign = 'center'; x.textBaseline = 'middle';
  if (photo) { x.drawImage(await pic(photo.card), 0, 0, W, H); const g = x.createLinearGradient(0, 0, 0, 460); g.addColorStop(0, 'rgba(26,18,48,.75)'); g.addColorStop(1, 'rgba(26,18,48,0)'); x.fillStyle = g; x.fillRect(0, 0, W, 460); const q = x.createLinearGradient(0, 1000, 0, H); q.addColorStop(0, 'rgba(26,18,48,0)'); q.addColorStop(1, 'rgba(26,18,48,.85)'); x.fillStyle = q; x.fillRect(0, 1000, W, H - 1000); } else {
  x.drawImage(await svgImg(sceneSVG(s, false).replace('xMidYMax slice', 'xMidYMax slice'), W, H), 0, 0, W, H);
  x.save(); x.translate(W / 2, 850); x.globalAlpha = 0.2; x.fillStyle = '#fff'; for (let i = 0; i < 18; i++) { x.rotate(Math.PI / 9); x.beginPath(); x.moveTo(0, 0); x.lineTo(-110, -1500); x.lineTo(110, -1500); x.fill(); } x.restore(); }
  const T = (t, y, size, col, o = {}) => { x.font = `${o.b ? '700 ' : ''}${size}px ${o.b ? 'Rubik' : 'Lalezar'}, sans-serif`; let z = size; while (x.measureText(t).width > (o.max || 940) && z > 24) x.font = `${o.b ? '700 ' : ''}${(z -= 2)}px ${o.b ? 'Rubik' : 'Lalezar'}, sans-serif`; if (o.st !== 0) { x.lineJoin = 'round'; x.lineWidth = z * 0.22; x.strokeStyle = INK; x.strokeText(t, o.x ?? W / 2, y + z * 0.05); } x.fillStyle = col; x.fillText(t, o.x ?? W / 2, y); };
  const RR = (a, b, q, d, k, f, l = 10) => { x.beginPath(); x.roundRect ? x.roundRect(a, b, q, d, k) : x.rect(a, b, q, d); x.fillStyle = f; x.fill(); if (l) { x.lineWidth = l; x.strokeStyle = INK; x.stroke(); } };
  T('عالم جاسم', 170, 150, '#ffc62e'); T(MODE[mode], 292, 56, '#fff');
  if (photo) T(`${ar(run.dist)} متر · ${ar(run.score)} نقطة`, 1062, 62, '#fff'); else { x.drawImage(await svgImg(bossSVG(s, li, win ? 'dead' : 'atk'), 856, 760), W / 2 - 360, 368, 720, 639); T(bossName(s, li), 1046, 60, '#fff'); }
  RR(70, 1190, W - 140, 500, 56, '#fff8e6', 14); const star = new Path2D('M24 4L30 18L45 19L33 29L37 44L24 36L11 44L15 29L3 19L18 18Z'); for (let i = 0; i < 3; i++) { x.save(); const k = i === 1 ? 3.7 : 3; x.translate(W / 2 + (i - 1) * 185 - 24 * k, (i === 1 ? 1172 : 1196) - 24 * k); x.scale(k, k); x.fillStyle = i < stars ? '#ffc62e' : '#b9ae9a'; x.fill(star); x.lineWidth = 3.6; x.lineJoin = 'round'; x.strokeStyle = INK; x.stroke(star); x.restore(); }
  T(rank, 1360, 116, '#ff4b55', { max: 840 }); T(strip(line ? `${title} · ${line}` : title), 1464, 42, INK, { b: 1, st: 0, max: 840 });
  if (r) [['الدقة', ar(acc) + '٪'], ['صح', ar(r.ok)], ['كومبو', ar(r.best)]].forEach(([a, b], i) => { const X = W / 2 + (1 - i) * 285; RR(X - 128, 1520, 256, 136, 30, w.sky[0], 8); T(b, 1572, 66, INK, { x: X, st: 0 }); T(a, 1626, 30, INK, { x: X, b: 1, st: 0 }); }); else T('سمع الدرس كامل على الهوا', 1580, 58, INK, { st: 0, max: 800 });
  T(DATA[s].n, 1762, 46, '#fff', { b: 1 }); T('جاسم القناعي · FAN3OON_Q8', 1838, 40, '#ffc62e', { b: 1 });
  return new Promise((ok, no) => c.toBlob((b) => (b ? ok(b) : no(Error('blob'))), 'image/png'));
}
async function share(o) {
  const blob = await drawCard(o), file = new File([blob], 'عالم-جاسم.png', { type: 'image/png' }), url = URL.createObjectURL(blob); const { sheet } = await import('./ui.js'); const d = sheet(`<h2>بطاقتك جاهزة</h2><img class="story" src="${url}" alt="بطاقة النتيجة: ${o.rank}"><div class="r-btns"></div>`, 'st-sheet'); d.onclose = () => setTimeout(() => URL.revokeObjectURL(url), 4000); const B = $('.r-btns', d);
  if (navigator.canShare?.({ files: [file] })) B.append(btn('big go', 'مشاركة', () => navigator.share({ files: [file] }).catch(() => {}))); B.append(btn('big', 'تحميل', () => { const a = document.createElement('a'); a.href = url; a.download = 'jassim-world.png'; a.click(); })); fx.firework(innerWidth / 2, innerHeight * 0.3); sfx.star(2);
}
