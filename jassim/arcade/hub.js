/* صالة الألعاب: خريطة العالم، بطاقة الدرس، قائمة المطلوبين، والمتجر */
import { $, $$, el, ar, S, save, DATA, SUBS, site, addCoins, shuffle } from './core.js';
import { ICON, bossSVG, bossName, sceneSVG, WORLD } from './art.js';
import { sfx, playMusic } from './audio.js';
import { fx, center, setCamera } from './fx.js';
import { mastery, nemList } from './questions.js';
import { btn, coinPill, muteBtn, sheet, POWERS, posterInner } from './ui.js';
import { Gang } from './gang.js';
import { bossFight, bombMode, courtMode, radioMode } from './modes.js';
import { runMode } from './runner.js';
import { minesMode } from './mines.js';
import { snakesMode } from './snakes.js';
import { dailySheet, mine, clock } from './daily.js';

const MODES = [['run', 'اهرب من الغراب', 'ركض ثلاثي الأبعاد، وكل بوابة جواب'], ['boss', 'معركة الوحش', 'كل جواب صح ليزر بوجهه'], ['bomb', 'تفكيك القنبلة', 'اقطع السلك الصح قبل الوقت'], ['court', 'محكمة المنهج', 'صيد الكذبة واعترض'], ['mines', 'خطوة الألغام', 'دبّل رصيدك أو وقّف واحفظه'], ['snakes', 'السلم والثعبان', 'جاوب واصعد قبل الغراب'], ['radio', 'راديو الديوانية', 'الدرس كامل سوالف']];
const PLAY = { run: runMode, boss: bossFight, bomb: bombMode, court: courtMode, radio: radioMode, mines: minesMode, snakes: snakesMode };
const nextExam = () => SUBS.map((s) => [s, new Date((DATA[s].exam || '2000-01-01') + 'T08:00:00') - Date.now()]).filter((x) => x[1] > 0).sort((a, b) => a[1] - b[1])[0];
const left = (ms) => { const h = Math.floor(ms / 36e5); return h < 1 ? 'أقل من ساعة' : h < 48 ? `${ar(h)} ساعة` : `${ar(Math.floor(h / 24))} أيام`; };
const stars3 = (n) => [0, 1, 2].map((i) => `<i class="${i < n ? 'on' : ''}">${ICON.star}</i>`).join('');
let scrollY0 = 0;

export function hub(app, first, rival) {
  const ex = nextExam(), s = SUBS.includes(S.sub) ? S.sub : ex ? ex[0] : SUBS[0], D = DATA[s], w = WORLD[s], m = mastery(s, -1), nem = nemList(), H = 226, n = D.L.length;
  setCamera(null); const X = (i) => 50 + 25 * Math.sin(i * 1.25 + 0.6), Y = (i) => i * H + 92, my = ex && ex[0] === s ? ex : null;
  let d = `M${X(0)} ${Y(0)}`; for (let i = 1; i < n; i++) d += `C${X(i - 1)} ${Y(i - 1) + H * 0.55} ${X(i)} ${Y(i) - H * 0.55} ${X(i)} ${Y(i)}`;
  const root = el(`<main class="hub" style="--acc:${w.acc};--near:${w.near};--mid:${w.mid}"><div class="bg">${sceneSVG(s, false)}</div><header class="h-top"><div class="logo"><small>صالة ألعاب</small><h1>عالم جاسم</h1></div><div class="h-r"></div></header><nav class="tabs" aria-label="المواد">${SUBS.map((k) => `<button data-s="${k}" class="${k === s ? 'on' : ''}" ${k === s ? 'aria-current="true"' : ''}>${DATA[k].n}</button>`).join('')}</nav>
<button class="final"><span class="f-b">${bossSVG(s, -1)}</span><span class="f-t"><small>كل الدروس مع بعض</small><b>${bossName(s, -1)}</b><em>${my ? `باقي على امتحان ${D.n}: ${left(my[1])}` : `أتقنت ${ar(m.ok)} من ${ar(m.all)} سؤال`}</em><i class="m-bar"><u style="transform:scaleX(${m.all ? m.ok / m.all : 0})"></u></i></span></button>
<button class="runall">${ICON.run}<span><b>اهرب من الغراب</b><small>لعبة ركض ثلاثية الأبعاد بأسئلة ${D.n} كلها</small></span></button>
<button class="runall dailyb">${ICON.daily}<span><b>تحدي اليوم</b><small>${mine() ? `وقتك اليوم ${clock(mine().t)}، شوف لوحة الشرف` : 'عشر أسئلة نفسها عند الكل، والأسرع يفوز'}</small></span></button>
<h2 class="w-name">${w.name}</h2><section class="map" style="height:${n * H + 40}px"><svg viewBox="0 0 100 ${n * H + 40}" preserveAspectRatio="none" aria-hidden="true"><path class="r1" d="${d}"/><path class="r2" d="${d}"/></svg>${D.L.map((l, i) => { const b = S.best[s + ':' + i] || {}, q = mastery(s, i), k = q.all ? q.ok / q.all : 0; return `<button class="node ${k >= 1 ? 'full' : ''}" data-i="${i}" style="left:${X(i)}%;top:${Y(i)}px"><span class="disc" style="--k:${k * 360}deg"><span>${bossSVG(s, i)}</span></span><span class="n-t"><b>${l.t}</b><small>${ar(q.ok)}/${ar(q.all)} سؤال</small><span class="stars mini">${stars3(Math.max(b.run || 0, b.boss || 0, b.bomb || 0, b.court || 0, b.mines || 0, b.snakes || 0))}</span></span></button>`; }).join('')}</section><footer class="dock"></footer></main>`);
  app.replaceChildren(root); $('.h-r', root).append(coinPill(), btn('sq', ICON.shop, shop, 'المتجر'), (() => { const b = btn('sq', ICON.wanted + (nem.length ? `<i class="badge">${ar(nem.length)}</i>` : ''), () => wanted(app, go), 'قائمة المطلوبين'); return b; })(), muteBtn(), btn('sq', ICON.gear, options, 'الإعدادات'), btn('sq', ICON.home, () => site.open(s, null), 'موقع المذاكرة'));
  const gang = new Gang($('.dock', root)), go = (f) => { scrollY0 = scrollY; gang.destroy(); f(); }, back = () => hub(app);
  $$('.tabs button', root).forEach((b) => (b.onclick = () => { if (b.dataset.s === s) return; S.sub = b.dataset.s; save(); sfx.whoosh(); gang.destroy(); scrollY0 = 0; hub(app); })); $('.tabs .on', root)?.scrollIntoView({ block: 'nearest', inline: 'center' });
  $('.final', root).onclick = () => { sfx.tap(); go(() => bossFight(app, s, -1, back)); };
  $('.dailyb', root).onclick = () => { sfx.tap(); dailySheet(app, go, back, rival); };
  $('.runall', root).onclick = () => { sfx.tap(); go(() => runMode(app, s, -1, back)); };
  $$('.node', root).forEach((b) => (b.onclick = () => { sfx.select(); lesson(+b.dataset.i); }));
  function lesson(i) {
    const l = D.L[i], q = mastery(s, i), b = S.best[s + ':' + i] || {}, o = sheet(`<div class="ls-top" style="--sky:linear-gradient(${w.sky[2]},${w.sky[1]},${w.sky[0]})">${bossSVG(s, i)}</div><p class="ls-s">${l.s}</p><h2>${l.t}</h2><p class="ls-b">حارس الدرس: <b>${bossName(s, i)}</b></p><div class="m-row"><i class="m-bar"><u style="transform:scaleX(${q.all ? q.ok / q.all : 0})"></u></i><span>أتقنت ${ar(q.ok)} من ${ar(q.all)}</span></div><div class="modes">${MODES.map(([k, t, x]) => `<button class="mode ${k}" data-m="${k}">${ICON[k]}<b>${t}</b><small>${x}</small><span class="stars mini">${k === 'radio' ? (b.radio ? '<em>سمعته</em>' : '') : stars3(b[k] || 0)}</span></button>`).join('')}</div>`, 'lesson'); $('.sheet', o).append(btn('mini wide', 'افتح شرح الدرس بموقع المذاكرة', () => site.open(s, i)));
    $$('.mode', o).forEach((e) => (e.onclick = () => { sfx.tap(); o.remove(); go(() => PLAY[e.dataset.m](app, s, i, back)); }));
  }
  if (rival) setTimeout(() => root.isConnected && dailySheet(app, go, back, rival), 300);
  playMusic('hub'); scrollTo(0, scrollY0); if (first) setTimeout(() => gang.root.isConnected && gang.say('hello'), 500);
}

function shop() {
  const o = sheet(`<h2>متجر الغش القانوني</h2><p class="sub">تنفعك بكل الألعاب. كل جواب صح يعطيك عملات.</p><div class="shop"></div>`, 'shopS'), box = $('.shop', o); const draw = () => { box.replaceChildren(...Object.entries(POWERS).map(([k, p]) => { const n = el(`<div class="item">${ICON[k]}<div><b>${p.n}</b><small>${p.d}</small></div><span class="own">عندك ${ar(S.inv[k])}</span></div>`); n.append(btn('buy', `${ar(p.p)} ${ICON.coin}`, (e) => { if (S.coins < p.p) { sfx.crickets(); n.classList.add('nope'); setTimeout(() => n.classList.remove('nope'), 350); return; } const [x, y] = center(e.currentTarget); addCoins(-p.p); S.inv[k]++; save(); sfx.coin(); fx.coins(x, y, 8); draw(); }, `اشتر ${p.n} بـ ${p.p}`)); return n; })); }; draw(); $('.sheet', o).prepend(coinPill());
}
function wanted(app, go) {
  const L = nemList(), o = sheet(`<h2>قائمة المطلوبين</h2><p class="sub">${L.length ? 'كل سؤال غلطت فيه صار عدو. اهزمه ٣ مرات ورا بعض ويختفي. وانتبه، يطلعون لك كمين بأي درس.' : 'ما عندك أعداء. إما إنك عبقري، أو للحين ما بديت.'}</p><div class="posters">${L.map((n) => `<details class="poster">${`<summary>${posterInner(n)}</summary>`}<p>${n.q.q}</p></details>`).join('')}</div><p class="sub">هزمت لين الحين: <b>${ar(S.stat.ko)}</b></p>`, 'wantedS');
  if (L.length) { const b = btn('big go', 'ساحة الانتقام: واجههم كلهم', () => { o.remove(); const s = L[0].s; go(() => bossFight(app, s, -1, () => hub(app), shuffle(L).map((n) => n.q))); }); $('.posters', o).before(b); }
}
function options() {
  const o = sheet(`<h2>الإعدادات</h2><label class="opt-row"><span><b>المحقق يسألك «متأكد؟»</b><small>تضغط الخيار مرتين عشان يثبت</small></span><input type="checkbox" data-k="confirm" ${S.opt.confirm ? 'checked' : ''}></label><label class="opt-row"><span><b>رسوم أخف بلعبة الركض</b><small>شغلها إذا حسيت الجهاز يقطع أو يحمى</small></span><input type="checkbox" data-k="lite" ${S.opt.lite ? 'checked' : ''}></label>`, 'optS'); $$('input', o).forEach((n) => (n.onchange = () => { S.opt[n.dataset.k] = n.checked; save(); sfx.select(); }));
}
