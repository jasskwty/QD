/* اهرب من الغراب: لعبة ركض ثلاثية الأبعاد. الأسئلة والأجوبة من بنك الدرس حرفياً، وكل حارة بوابة عليها جواب.
   المحرك (Three.js) بملف arcade/run3d.js، ويتحمّل بس لما تفتح اللعبة. المصدر: _src/run3d */
import { $, $$, el, ar, S, save, wait, DATA, plain, shuffle, clamp, addCoins, REDUCED } from './core.js';
import { ICON } from './art.js';
import { sfx, playMusic, setTension } from './audio.js';
import { fx } from './fx.js';
import { Round, record, timeFor, nemTitle } from './questions.js';
import { Stage, btn, ambush, toast } from './ui.js';
import { finish } from './card.js';

const LANES = ['اليسار', 'الوسط', 'اليمين'], CLR = ['#c56bff', '#ffc62e', '#3d9bff'], ARW = ['M30 8L12 24L30 40', 'M10 30L24 12L38 30', 'M18 8L36 24L18 40'];
const arrow = (l) => `<svg viewBox="0 0 48 48" aria-hidden="true"><path d="${ARW[l]}" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
/* أسئلة فيها «كلاهما» أو «جميع ما سبق» ما تنفع مع ثلاث بوابات، نخليها لباقي الألعاب، ومثلها أسئلة الرسمات لأنها تغطي الطريق */
export const ALL = /ما سبق|جميع ما|كلاهما|\bboth\b|of the above/i;
export const fits = (q) => !/<img/.test(q.q) && (q.k !== 'mc' || !q.o.some((o) => ALL.test(o)));
/* نوزع الأجوبة على الحارات: الصح + غلطين من نفس خيارات السؤال */
export function lanesOf(c) {
  if (c.q.k === 'tf') return [c.opts.find((o) => o.tf === 0), null, c.opts.find((o) => o.tf === 1)];
  const bad = shuffle(c.opts.filter((o) => !o.ok)).slice(0, 2), all = shuffle([c.opts.find((o) => o.ok), ...bad]); return all.length > 2 ? all : [all[0], null, all[1]];
}

export async function runMode(app, s, li, exit) {
  const all = li < 0, st = new Stage(app, { s, cls: 'run3', title: '', onExit: exit }), r = new Round(s, li, { self: false, filter: fits }), GATES = Math.min(r.size, all ? 20 : 12), title = all ? 'كل دروس ' + DATA[s].n : DATA[s].L[li].t;
  let R = null, raf = 0, energy = 100, score = 0, got = 0, streak = 0, streakT = 0, done = 0, over = false, dist0 = 0, busy = false, cur = null, low = false; const root = st.root, cv = el('<canvas class="gl" aria-label="مسار الركض"></canvas>'); $('.bg', root).append(cv);
  const stop = () => { cancelAnimationFrame(raf); removeEventListener('resize', onSize); removeEventListener('keydown', onKey); document.removeEventListener('visibilitychange', onHide); R?.dispose(); R = null; };
  const quit0 = st.quit.bind(st); st.quit = () => { stop(); quit0(); };
  const onSize = () => { R?.resize(); layout(); }, onHide = () => { if (document.hidden) pause(true); };
  const load = el(`<div class="r-load"><h2>اهرب من الغراب</h2><p>${title}</p><div class="glass"><i class="fill" style="transform:scaleX(.04)"></i></div><small>نجهّز العالم، ثواني</small></div>`); root.append(load); root.classList.add('intro');
  st.stage.innerHTML = `<div class="r-hud"><div class="r-en" role="img" aria-label="الطاقة"><span>${ICON.bolt}</span><div class="glass"><i class="lag"></i><i class="fill"></i><u></u></div></div><div class="r-nums"><b class="n-s">٠</b><i class="n-x">×١</i><span class="n-g"></span></div></div><div class="r-buff"></div><div class="r-ev" role="status"></div>`;
  const E = { fill: $('.r-en .fill', root), lag: $('.r-en .lag', root), s: $('.n-s', root), x: $('.n-x', root), g: $('.n-g', root), buff: $('.r-buff', root), ev: $('.r-ev', root) };
  const EV = { rush: ['موجة النيزك!', 'السرعة قصوى والعملات دبل', 'evRush'], gold: ['الفرصة الذهبية!', 'جاوب البوابة الياية وخذ درع كامل', 'evGold'], fog: ['عاصفة الضباب!', 'تتبع نيون البوابات', 'evFog'] };
  st.noShield = () => !R || R.shield || over; st.onShield = () => { st.setShield(false); R?.giveShield(); };
  const mult = () => (1 + Math.min(4, r.combo)) * (R && R.boostT > 0 ? 2 : 1) * (R && R.x2T > 0 ? 2 : 1); let pm = 0, ps = -1;
  const paint = () => { const k = Math.max(0, energy / 100); E.fill.style.transform = E.lag.style.transform = `scaleX(${k})`; root.classList.toggle('low', k <= 0.3); E.g.innerHTML = `${ICON.gate}${ar(done)}/${ar(GATES)}`; if (k <= 0.3 && !low) { low = true; st.gang.say('runLow'); } else if (k > 0.4) low = false; };
  const power = (n) => { energy = clamp(energy + n, 0, 100); paint(); };

  /* -------- السؤال -------- */
  const layout = () => { if (!R) return; const p = st.panel, land = innerWidth > innerHeight; if (cur) R.padT = clamp((p.getBoundingClientRect().bottom - (land ? 70 : 90)) * 0.42, 0, innerHeight * (land ? 0.24 : 0.2)); else if (root.classList.contains('fixing')) R.padT = land ? 0 : -innerHeight * 0.13; else R.padT = 0; };
  async function ask() {
    if (over || busy) return; busy = true; if (done >= GATES) return end(true); const c = r.next(); if (!c || !R) return end(true); if (c.nem) { R.paused = true; await ambush(st, c); if (st.dead) return; R.paused = false; }
    const L = lanesOf(c), tf = c.q.k === 'tf', T = timeFor(c) + 3; cur = { c, L, T }; R.ask({ labels: L.map((o, i) => (o ? (tf ? (o.tf ? '✓' : '✕') : ['ج', 'ب', 'أ'][i]) : '')), time: T }); dist0 = R.gate.s - R.D; if (done < 2 || Math.random() < 0.3) st.gang.say('runGate'); sfx.select();
    const order = [2, 1, 0].filter((l) => L[l]), long = Math.max(...order.map((l) => plain(L[l].h).length)) > (innerWidth > 760 ? 74 : 24);
    const n = el(`<div class="ask r-ask"><div class="qcard"><div class="fuse"><i></i></div><div class="q-top"><span>${c.tag === 'اختر الجواب النموذجي' ? c.tag : tf ? 'صح يمين، خطأ يسار' : 'اركض لبوابة الجواب الصح'}</span>${c.q.src === 'past' ? `<i class="src past">امتحان سابق${c.q.yr ? ' ' + ar(c.q.yr) : ''}</i>` : c.q.src === 'bank' ? '<i class="src">بنك الأسئلة</i>' : ''}<button class="r-go">انطلق</button></div><h2 class="q-t" dir="auto">${c.html}</h2></div><div class="r-opts ${long ? 'long' : ''} c${order.length}">${order.map((l) => `<button class="r-opt" data-l="${l}" style="--w:${CLR[l]}" aria-label="${LANES[l]}"><i>${arrow(l)}</i><span dir="auto">${L[l].h}</span></button>`).join('')}</div></div>`);
    st.panel.replaceChildren(n); st.panel.scrollTop = 0; cur.fuse = $('.fuse i', n); $$('.r-opt', n).forEach((b) => (b.onclick = () => { if (!cur || b.disabled) return; R.setLane(+b.dataset.l); })); $('.r-go', n).onclick = () => { sfx.whoosh(); R?.go(); }; mark(); layout(); requestAnimationFrame(layout);
    st.ask = { open: true, used: {}, c: { ...c, opts: order.map((l) => L[l]) }, time: T, kill() { this.open = false; }, power(k) {
      if (k === 'half') { const w = shuffle(order.filter((l) => !L[l].ok))[0]; L[w] = null; R.close(w); const b = $(`.r-opt[data-l="${w}"]`, n); b.disabled = true; b.classList.add('gone'); sfx.snip(); } else if (k === 'freeze') { R.hold(true); sfx.freeze(); root.classList.add('ice'); fx.flash('#bff1ff', 300); } else if (k === 'skip') { sfx.whoosh(); close(); R.gate.st = 3; R.free(70); busy = false; } } };
  }
  const mark = () => $$('.r-opt', st.panel).forEach((b) => b.classList.toggle('on', +b.dataset.l === R.lane));
  const close = () => { cur = null; if (st.ask) st.ask.open = false; root.classList.remove('ice'); R.hold(false); st.panel.replaceChildren(); layout(); };
  async function gate(lane) {
    if (!cur) return; const { c, L } = cur, gold = R.gate?.gold, o = L[lane], ok = !!o?.ok, right = L.findIndex((x) => x?.ok); st.ask.open = false; done++; const combo0 = r.combo, a = r.answer(c, ok, o ? plain(o.h) : 'ما اختار بوابة'); R.verdict(ok, right, lane); R.prog = Math.min(1, done / GATES); close();
    if (ok) {
      if (gold) { R.giveShield(); energy = 100; sfx.golden(); fx.num(innerWidth / 2, innerHeight * 0.26, 'درع كامل!', '#8fe8ff', 54); }
      sfx.gateOk(); sfx.boost(); fx.flash('#b8ffcf', 260); const pts = 500 * (1 + Math.min(4, combo0 + 1)) * 2; score += pts; power(12); fx.num(innerWidth / 2, innerHeight * 0.36, '+' + ar(pts), '#ffd83d', 64); setTension(1);
      if (a.nem === 0) { sfx.clap(); fx.confetti(60); st.gang.say('nemDead'); } else if (a.nem != null) st.gang.say('nemHit', { n: ar(a.nem) }); else if (r.combo >= 3 && r.combo % 3 === 0) { st.gang.say('combo', { n: ar(r.combo) }); sfx.clap(); } else st.gang.say('runBoost');
      if (c.why) { const w = el(`<p class="r-why">${c.why}</p>`); st.panel.replaceChildren(w); setTimeout(() => w.isConnected && w.remove(), 2600 + plain(c.why).length * 42); } R.free(done >= GATES ? 60 : 105 + Math.random() * 35); busy = false;
    } else {
      sfx.gateNo(); sfx.hurt(); fx.flash('#ff2438', 220); st.hurt(); const safe = R.useShield(); if (!safe) power(-25); setTimeout(() => sfx.evil(), 420); await wait(850); if (st.dead) return; R.scold(true); st.gang.say('runNo'); if (energy <= 0) return fail(c, o);
      root.classList.add('fixing'); layout(); await st.explain(c, o ? o.h : 'ما اخترت بوابة', r.born ? `<p class="fx-n">${ICON.wanted} انضم لقائمة أعدائك: <b>${nemTitle(c.id)}</b>.</p>` : ''); if (st.dead) return; st.panel.replaceChildren(); root.classList.remove('fixing'); R.scold(false); R.free(done >= GATES ? 60 : 95); layout(); busy = false; sfx.whoosh();
    }
  }
  async function fail(c, o) { over = true; root.classList.add('fixing'); layout(); if (c) { await wait(500); if (st.dead) return; await st.explain(c, o ? o.h : 'ما اخترت بوابة'); if (st.dead) return; } over = false; end(false); }
  async function end(win) {
    if (over) return; over = true; root.classList.remove('fixing'); st.panel.replaceChildren(); cur = null; root.classList.add('out'); R.finish(win); layout(); win ? (sfx.clap(), sfx.win()) : (sfx.evil(), sfx.caw()); await wait(win ? 3400 : 2300); if (st.dead || !R) return;
    const land = innerWidth > innerHeight, k = Math.min(1, 1280 / Math.max(innerWidth, innerHeight)); let photo = null; try { photo = { bg: R.shot(Math.round(innerWidth * k), Math.round(innerHeight * k), land ? 0 : innerHeight * k * 0.05), card: R.shot(1080, 1920, -300) }; } catch { /* بدون صورة */ }
    const dist = Math.round(R.D), key = s + ':' + li, up = score > (S.run?.[key] || 0); (S.run ??= {})[key] = Math.max(score, S.run[key] || 0); const stars = !win ? 0 : r.acc >= 95 ? 3 : r.acc >= 75 ? 2 : 1; if (win) { record(s, li, 'run', stars); S.stat.win++; } save(); stop(); st.end();
    finish(app, { mode: 'run', win, stars, r, s, li, title, photo, run: { dist, score: Math.round(score), up }, again: () => runMode(app, s, li, exit), exit });
  }

  /* -------- أحداث المحرك -------- */
  function on(k, v) {
    if (!R) return; if (k === 'step') sfx.step(); else if (k === 'coin') { const t = performance.now(); streak = t - streakT < 650 ? streak + 1 : 0; streakT = t; sfx.gold(streak); const dbl = R.evt?.k === 'rush' ? 2 : 1; score += 10 * mult() * dbl; got += dbl; if (Math.floor(got / 10) > Math.floor((got - dbl) / 10)) { addCoins(1); r.coins++; } energy = Math.min(100, energy + 0.25); } else if (k === 'lane') { sfx.lane(); if (cur) mark(); } else if (k === 'jump') sfx.jump(); else if (k === 'land') sfx.land(); else if (k === 'slide') sfx.slide(); else if (k === 'smash') { sfx.smash(); score += 100 * mult(); }
    else if (k === 'up') { if (cur) { sfx.whoosh(); R.go(); } } else if (k === 'needGate') ask(); else if (k === 'gate') gate(v); else if (k === 'crash') { sfx.crash(); st.hurt(); power(-15); if (navigator.vibrate) navigator.vibrate(60); if (energy <= 0) { st.gang.say('runCrash'); setTimeout(() => sfx.evil(), 300); end(false); } else { st.gang.say('runCrash'); setTimeout(() => sfx.caw(), 260); } }
    else if (k === 'power') { v === 'jet' ? sfx.jet() : v === 'x2' ? sfx.golden() : sfx.magnet(); st.gang.say(v === 'jet' ? 'runJet' : v === 'x2' ? 'runX2' : 'runMag'); }
    else if (k === 'event') { const [a, b, g] = EV[v]; E.ev.innerHTML = `<b>${a}</b><small>${b}</small>`; E.ev.className = 'r-ev on ' + v; st.gang.say(g); v === 'rush' ? (sfx.alarm(), sfx.boost()) : v === 'gold' ? sfx.golden() : sfx.storm(); setTimeout(() => E.ev.classList.remove('on'), 3400); } else if (k === 'meteor') sfx.meteor(); else if (k === 'shield') { root.classList.toggle('has-sh', v); if (v) sfx.shield(); else { sfx.block(); fx.flash('#bff1ff', 240); st.gang.say('blocked'); } } else if (k === 'lost') { stop(); toast('الجهاز وقف الرسوم الثلاثية، ارجع وافتحها مرة ثانية'); quit0(); }
  }
  const onKey = (e) => { const k = { ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down', ' ': 'up', a: 'left', d: 'right', w: 'up', s: 'down' }[e.key]; if (e.key === 'Escape') return pause(true); if (!k || !R || root.classList.contains('fixing')) return; if (e.key === ' ' && document.activeElement?.tagName === 'BUTTON') return; e.preventDefault(); if (!e.repeat) R.input(k); };
  let p0 = null; root.addEventListener('pointerdown', (e) => { if (!e.target.closest('.btn,.pw,.g-char,.fix,.r-go')) p0 = [e.clientX, e.clientY, e.pointerId]; }); root.addEventListener('pointermove', (e) => { if (!p0 || !R || e.pointerId !== p0[2]) return; const x = e.clientX - p0[0], y = e.clientY - p0[1], T = Math.min(34, innerWidth * 0.06); if (Math.hypot(x, y) < T) return; const h = Math.abs(x) > Math.abs(y); R.input(h ? (x > 0 ? 'right' : 'left') : y > 0 ? 'down' : 'up'); p0 = h && Math.abs(x) < T * 2.5 ? null : null; }); for (const k of ['pointerup', 'pointercancel']) root.addEventListener(k, () => (p0 = null)); root.addEventListener('touchmove', (e) => { if (!e.target.closest('.fix')) e.preventDefault(); }, { passive: false });
  function pause(v) { if (!R || over || (v && $('.r-pause', root)) || root.classList.contains('fixing')) return; R.paused = true; const o = el('<div class="r-load r-pause"><h2>وقفنا شوي</h2><p>الغراب بعد قاعد يرتاح</p></div>'); o.append(btn('big go', 'كمّل', () => { o.remove(); if (R) { R.paused = false; R.last = performance.now(); } })); root.append(o); }
  $('.hud-l', root).prepend(btn('sq', ICON.pause, () => pause(true), 'وقف مؤقت'));

  /* -------- التحميل والبداية -------- */
  try { const M = await import('./run3d.js'); if (st.dead) return; R = await M.createRunner(cv, { theme: s, base: new URL('./3d/', import.meta.url).href, onEvent: on, tier: S.opt.lite || REDUCED ? 1 : 2, onProgress: (k) => { const f = $('.fill', load); if (f) f.style.transform = `scaleX(${k})`; } }); if (st.dead) { R.dispose(); R = null; return; } } catch (e) {
    console.warn('run3d', e); if (st.dead) return; load.innerHTML = '<h2>ما اشتغلت الرسوم</h2><p>جهازك أو المتصفح ما قدر يفتح الرسوم الثلاثية. باقي الألعاب شغالة بنفس الأسئلة.</p>'; load.append(btn('big go', 'العب معركة الوحش', async () => { st.dead = true; st.end(); const { bossFight } = await import('./modes.js'); bossFight(app, s, li, exit); }), btn('big', 'رجوع', () => st.quit())); return;
  }
  addEventListener('resize', onSize); addEventListener('keydown', onKey); document.addEventListener('visibilitychange', onHide); paint(); window.__run = R;
  const loop = (t) => { if (!R) return; raf = requestAnimationFrame(loop); R.tick(t); if (!R || R.paused) return; const m = mult(); if (R.view === 'back' && !over) score += (R.moved || 0) * m; const n = Math.round(score); if (n !== ps) { ps = n; E.s.textContent = ar(n); } if (m !== pm) { pm = m; E.x.textContent = '×' + ar(m); E.x.classList.toggle('hot', R.boostT > 0 || R.x2T > 0); setTension(R.boostT > 0 ? 1 : 0); } if (cur && R.gate) { const k = clamp((R.gate.s - R.D) / dist0, 0, 1); cur.fuse.style.transform = `scaleX(${k})`; cur.fuse.classList.toggle('hot', k < 0.25); } const b = `${R.magT > 0 ? `<i style="--k:${Math.ceil((R.magT / 9) * 20) * 5}%">${ICON.magnet}</i>` : ''}${R.jetT > 0 ? `<i style="--k:${Math.ceil((R.jetT / 5.6) * 20) * 5}%">${ICON.jet}</i>` : ''}${R.x2T > 0 ? `<i style="--k:${Math.ceil((R.x2T / 12) * 20) * 5}%">${ICON.x2}</i>` : ''}${R.shield ? `<i style="--k:100%">${ICON.shield}</i>` : ''}${R.evt?.k === 'rush' ? `<i class="ev" style="--k:${Math.ceil((R.evt.t / 13) * 20) * 5}%">${ICON.coin}</i>` : ''}`; if (b !== E.b) { E.b = b; E.buff.innerHTML = b; } };
  raf = requestAnimationFrame((t) => { R.last = t; loop(t); });
  const first = !S.met.run; load.classList.add('clear'); load.innerHTML = `<h2>اهرب من الغراب</h2><p>${title}</p><ul class="r-how"><li>${arrow(2)}${arrow(0)}<span>اسحب يمين ويسار تبدل الحارة</span></li><li>${arrow(1)}<span>اسحب فوق تنط</span></li><li><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M10 18L24 36L38 18" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg><span>اسحب تحت تزحلق</span></li><li>${ICON.gate}<span>كل بوابة جواب، ادخل من الصح</span></li></ul>`; if (!first) load.classList.add('short');
  load.append(btn('big go', 'انطلق', () => { S.met.run = 1; save(); load.remove(); root.classList.remove('intro'); playMusic('run'); sfx.boost(); st.gang.say('runIn'); R.start(); }));
}
