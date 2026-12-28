/* واجهة مشتركة: شريط الحالة، بطاقة السؤال، قدرات المتجر، الكمين، والنتيجة */
import { $, $$, el, ar, S, save, wait, shuffle, addCoins, plain } from './core.js';
import { ICON, bossSVG, bossName, sceneSVG } from './art.js';
import { sfx, toggleMute, stopMusic } from './audio.js';
import { fx, center, setCamera } from './fx.js';
import { Gang } from './gang.js';
import { nemTitle, timeFor } from './questions.js';

export const POWERS = { half: { n: 'حذف إجابتين', d: 'يشيل لك خيارين غلط', p: 30 }, freeze: { n: 'تجميد الوقت', d: 'يوقف العداد لين تجاوب', p: 25 }, skip: { n: 'تخطي سؤال', d: 'يعدّي السؤال بدون خسارة', p: 40 }, shield: { n: 'درع حماية', d: 'يصد عنك أول ضربة أو غلطة', p: 50 } };
export const btn = (cls, html, on, label) => { const b = el(`<button class="btn ${cls}"${label ? ` aria-label="${label}"` : ''}>${html}</button>`); b.onclick = (e) => { sfx.tap(); on(e); }; return b; };
export const coinPill = () => { const p = el(`<div class="pill coins" aria-label="العملات">${ICON.coin}<b>${ar(S.coins)}</b></div>`); const f = () => { if (!p.isConnected && p.was) return removeEventListener('coins', f); p.was = 1; $('b', p).textContent = ar(S.coins); p.classList.remove('bump'); void p.offsetWidth; p.classList.add('bump'); }; addEventListener('coins', f); return p; };
export const muteBtn = () => { const b = el(`<button class="btn sq" aria-label="كتم الصوت">${S.opt.mute ? ICON.mute : ICON.sound}</button>`); b.onclick = () => { b.innerHTML = toggleMute() ? ICON.mute : ICON.sound; sfx.tap(); }; return b; };

/* شاشة لعب كاملة: HUD + مسرح + لوحة + عصابة */
export class Stage {
  constructor(app, { s, cls, title, onExit, powers = ['half', 'freeze', 'skip', 'shield'], hearts = 0 }) {
    this.app = app; this.dead = false; this.onExit = onExit;
    this.root = el(`<main class="play ${cls}"><div class="bg">${sceneSVG(s)}</div><div class="cam"><header class="hud"><span class="hud-r"></span><h1>${title}</h1><span class="hud-l"></span></header><section class="stage"></section><section class="panel"></section></div><div class="vig"></div><footer class="dock"></footer></main>`);
    app.replaceChildren(this.root); this.stage = $('.stage', this.root); this.panel = $('.panel', this.root); this.cam = $('.cam', this.root); setCamera(this.cam);
    $('.hud-r', this.root).append(btn('sq red', ICON.x, () => this.quit(), 'طلوع')); $('.hud-l', this.root).append(coinPill(), muteBtn());
    this.gang = new Gang($('.dock', this.root)); if (hearts) this.setHearts(hearts, hearts); this.powers = powers;
    this.bar = el('<div class="powers" role="group" aria-label="متجر الغش القانوني"></div>'); $('.dock', this.root).append(this.bar); this.drawPowers(); scrollTo(0, 0);
  }
  setHearts(n, max = this.max) { this.max = max; this.hearts = n; let h = $('.hearts', this.root); if (!h) { h = el('<div class="hearts"></div>'); $('.hud', this.root).after(h); } h.setAttribute('aria-label', `باقي ${n} قلوب`); h.innerHTML = Array.from({ length: max }, (_, i) => `<i class="${i < n ? '' : 'off'}">${ICON.heart}</i>`).join(''); }
  drawPowers() { this.bar.replaceChildren(...this.powers.map((k) => { const n = S.inv[k], b = el(`<button class="pw" data-k="${k}" aria-label="${POWERS[k].n}">${ICON[k]}<em>${n ? '×' + ar(n) : ar(POWERS[k].p) + ICON.coin}</em></button>`); b.onclick = () => this.usePower(k, b); return b; })); }
  usePower(k, b) {
    if (k === 'shield') return this.buyShield(b);
    const a = this.ask; if (!a || !a.open || a.used[k] || (k === 'half' && a.c.opts.length < 3) || (k === 'freeze' && !a.time)) { b.classList.add('nope'); setTimeout(() => b.classList.remove('nope'), 350); sfx.back(); return; }
    if (!S.inv[k]) { if (S.coins < POWERS[k].p) { this.gang.say('broke'); sfx.crickets(); return; } addCoins(-POWERS[k].p); } else S.inv[k]--;
    save(); a.used[k] = 1; this.drawPowers(); const [x, y] = center(b); fx.ring(x, y, '#ffc62e', 70, 8); this.gang.say(k); a.power(k);
  }
  /* درع الحماية: يصد ضربة وحدة، بأي لعبة */
  buyShield(b) {
    if (this.shielded || this.noShield?.()) { b.classList.add('nope'); setTimeout(() => b.classList.remove('nope'), 350); sfx.back(); return; }
    if (!S.inv.shield) { if (S.coins < POWERS.shield.p) { this.gang.say('broke'); sfx.crickets(); return; } addCoins(-POWERS.shield.p); } else S.inv.shield--;
    save(); this.setShield(true); this.drawPowers(); const [x, y] = center(b); fx.ring(x, y, '#8fe8ff', 90, 10); this.gang.say('shield'); this.onShield?.();
  }
  setShield(v) { this.shielded = v; this.root.classList.toggle('shielded', v); if (v) sfx.shield(); }
  block() { if (!this.shielded) return false; this.setShield(false); sfx.block(); fx.flash('#bff1ff', 260); fx.ring(innerWidth / 2, innerHeight * 0.55, '#8fe8ff', 340, 22); fx.sparks(innerWidth / 2, innerHeight * 0.55, ['#8fe8ff', '#fff'], 40, 700); this.gang.say('blocked'); return true; }
  loseHeart() { if (!this.block()) this.setHearts(this.hearts - 1); }
  hurt() { const v = $('.vig', this.root); v.classList.remove('on'); void v.offsetWidth; v.classList.add('on'); }
  quit() { this.dead = true; this.ask?.kill(); this.end(); this.onExit(); }
  end() { this.gang.destroy(); stopMusic(); setCamera(null); }
  /* تعرض السؤال وترجع {ok, skipped, timeout, fast, your} */
  question(c, o = {}) { this.panel.replaceChildren(); this.panel.scrollTop = 0; this.ask = new Ask(this, c, o); return this.ask.promise; }
  /* بعد الغلط: التصحيح نفسه من المنهج، والطالب يكمل لما يفهم */
  explain(c, your, extra = '') { return new Promise((res) => { const n = el(`<div class="fix"><h3>الجواب الصح</h3><p class="fx-q">${c.html}</p><p class="fx-r">${c.right}</p>${c.why ? `<p class="fx-w">${c.why}</p>` : ''}${your ? `<p class="fx-y">جوابك: <s>${your}</s></p>` : ''}${extra}</div>`); n.append(btn('big go', 'فهمتها، كمّل', () => res())); this.panel.replaceChildren(n); this.panel.scrollTop = 0; $('.btn', n).focus({ preventScroll: true }); this.kick = res; }); }
}

const SRC = (q) => (q.src === 'past' ? `<i class="src past">امتحان سابق${q.yr ? ' ' + ar(q.yr) : ''}</i>` : q.src === 'bank' ? '<i class="src">بنك الأسئلة</i>' : q.src === 'note' ? '<i class="src">المذكرة</i>' : '');
export const WIRE = ['#ff4b55', '#3d9bff', '#ffc62e', '#35c96b'];
class Ask {
  constructor(st, c, o) {
    Object.assign(this, { st, c, o, open: true, used: {}, sel: -1, t0: performance.now() }); this.promise = new Promise((r) => (this.res = r));
    const wires = o.wires, n = el(`<div class="ask ${wires ? 'wires' : ''} n${c.opts.length}"><div class="qcard">${o.time ? '<div class="fuse"><i></i></div>' : ''}<div class="q-top"><span>${c.tag}</span>${SRC(c.q)}</div><h2 class="q-t">${c.html}</h2></div><div class="opts" ${c.self ? 'hidden' : ''}></div></div>`);
    this.n = n; this.box = $('.opts', n);
    c.opts.forEach((x, j) => { const b = el(`<button class="opt ${x.tf === 1 ? 'yes' : x.tf === 0 ? 'nay' : ''}" data-j="${j}" style="--w:${WIRE[j % 4]};--i:${j}">${wires ? '<svg class="cable" viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden="true"><path class="ck" d="M0 30C80 8 130 52 200 30"/><path class="ck" d="M200 30C270 8 320 52 400 30"/><path class="cl" d="M0 30C80 8 130 52 200 30"/><path class="cr" d="M200 30C270 8 320 52 400 30"/></svg>' : `<i class="k">${x.tf === undefined ? 'أبجد'[j] : x.tf ? '✓' : '✕'}</i>`}<span>${x.h}</span><em>${wires ? 'اقطع' : 'ثبّت'}</em></button>`); b.onclick = () => this.tap(j, b); this.box.append(b); });
    if (c.self) { const r = btn('big', 'اكشف الجواب', () => { r.replaceWith(el(`<p class="fx-r reveal">${c.right}</p>`)); this.box.hidden = false; }); this.box.before(r); }
    st.panel.append(n); if (o.time) { this.time = this.left = o.time; this.bar = $('.fuse i', n); this.tick(); }
  }
  tick() { let last = performance.now(); const f = (now) => { if (!this.open) return; const dt = Math.min(0.25, (now - last) / 1000); last = now; if (!this.frozen && !document.hidden) this.left -= dt; const k = Math.max(0, this.left / this.time); this.bar.style.transform = `scaleX(${k})`; this.bar.classList.toggle('hot', k < 0.3); this.o.onTick?.(this.left, k); if (this.left <= 0) { this.left = 0; if (this.o.hard) return this.done({ ok: false, timeout: true, your: '' }); this.bar.parentElement.classList.add('out'); return; } requestAnimationFrame(f); }; requestAnimationFrame(f); }
  tap(j, b) {
    if (!this.open || b.disabled) return; const x = this.c.opts[j];
    if (S.opt.confirm && !this.c.self && this.sel !== j) { this.sel = j; $$('.opt', this.box).forEach((o) => o.classList.toggle('sel', o === b)); sfx.select(); if (!this.asked || Math.random() < 0.35) { this.asked = 1; sfx.hmm(); this.st.gang.say('sure'); } return; }
    this.done({ ok: x.ok, your: x.h, j });
  }
  power(k) {
    if (k === 'half') { sfx.snip(); shuffle(this.c.opts.map((x, j) => [x, j]).filter(([x]) => !x.ok)).slice(0, this.c.opts.length > 3 ? 2 : 1).forEach(([, j]) => { const b = this.box.children[j]; b.disabled = true; b.classList.add('gone'); if (this.sel === j) this.sel = -1; const [a, d] = center(b); fx.smoke(a, d, 6, ['#fff', '#e6dfcf'], 30); }); }
    else if (k === 'freeze') { this.frozen = true; sfx.freeze(); this.st.root.classList.add('ice'); fx.flash('#bff1ff', 300); }
    else if (k === 'skip') { sfx.whoosh(); this.done({ skipped: true }); }
  }
  done(r) { if (!this.open) return; this.open = false; this.st.root.classList.remove('ice'); $$('.opt', this.box).forEach((b, j) => { b.disabled = true; if (r.skipped) return; if (this.c.opts[j].ok) b.classList.add('ok'); else if (j === r.j) b.classList.add('no'); else b.classList.add('dim'); }); const b = r.j != null ? this.box.children[r.j] : null; this.res({ ...r, fast: this.time ? this.left > 0 : performance.now() - this.t0 < 9000, k: this.time ? this.left / this.time : 0, node: b }); }
  kill() { this.open = false; }
}

/* كمين: عدو قديم يطلع فجأة */
export async function ambush(st, c) {
  const n = c.nem; sfx.ambush(); fx.shake(0.55); const o = el(`<div class="ambush"><div class="rays"></div><div class="poster">${posterInner(n)}</div><h2>كمين!</h2></div>`); st.root.append(o); st.gang.say('ambush'); await wait(1900); o.classList.add('bye'); await wait(260); o.remove();
}
export const shields = (hp) => `<div class="shields" aria-label="باقي له ${hp} ضربات">${[0, 1, 2].map((i) => `<i class="${i < hp ? '' : 'off'}">${ICON.shield}</i>`).join('')}</div>`;
export const posterInner = (n) => `<small>مطلوب</small><div class="mug">${bossSVG(n.s, n.li)}</div><b>${nemTitle(n.id)}</b>${shields(n.hp)}`;

export const toast = (t) => { const n = el(`<div class="toast" role="status">${t}</div>`); document.body.append(n); setTimeout(() => n.remove(), 2600); };
export function sheet(html, cls = '') { const d = el(`<div class="ovl"><div class="sheet ${cls}" role="dialog" aria-modal="true"><button class="btn sq red x" aria-label="سكّر">${ICON.x}</button>${html}</div></div>`); const close = () => { if (d.closing) return; d.closing = 1; sfx.back(); d.classList.add('bye'); setTimeout(() => d.remove(), 200); d.onclose?.(); removeEventListener('keydown', key); }; const key = (e) => e.key === 'Escape' && close(); addEventListener('keydown', key); d.close = close; d.onclick = (e) => e.target === d && close(); $('.x', d).onclick = close; document.body.append(d); return d; }
export { timeFor, bossName, plain };
