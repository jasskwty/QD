/* خطوة الألغام: شبكة ٤×٤. تحت كل مربع سؤال يدبل الرصيد أو قنبلة تمسحه، واللاعب يقرر متى يوقف */
import { $, $$, el, ar, S, save, wait, shuffle, plain, addCoins } from './core.js';
import { ICON } from './art.js';
import { sfx, playMusic, setTension } from './audio.js';
import { fx, center, Spring } from './fx.js';
import { Round, record, timeFor } from './questions.js';
import { Stage, btn, ambush } from './ui.js';
import { finish } from './card.js';
import { react, nemNote, starsOf, lessonTitle } from './modes.js';

const N = 4, BOMBS = 3, ROUNDS = 3, START = 50;
export const near = (i) => { const x = i % N, y = (i / N) | 0, o = []; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) if ((a || b) && x + a >= 0 && x + a < N && y + b >= 0 && y + b < N) o.push((y + b) * N + x + a); return o; };
/* أول مربع يفتحه اللاعب دايماً آمن */
export const lay = (first) => new Set(shuffle([...Array(N * N).keys()].filter((i) => i !== first)).slice(0, BOMBS));

export async function minesMode(app, s, li, exit) {
  const r = new Round(s, li), st = new Stage(app, { s, cls: 'mines', title: 'خطوة الألغام', onExit: exit }); let total = 0, banked = 0, best = 0;
  st.stage.innerHTML = '<div class="mn-top"><div class="mn-pot"><small>رصيد الجولة</small><b>٠</b></div><div class="mn-side"><span class="mn-r"></span><span class="mn-t"></span></div></div>';
  const pot$ = $('.mn-pot b', st.stage), sp = new Spring($('.mn-pot', st.stage), 220, 12); playMusic('bomb'); st.gang.say('minesIn');
  for (let round = 1; round <= ROUNDS && !st.dead; round++) {
    let pot = 0, bombs = null, open = 0, over = false, busy = false; const state = Array(N * N).fill(0), safe = N * N - BOMBS;
    const paint = () => { pot$.textContent = ar(pot); $('.mn-r', st.stage).textContent = `الجولة ${ar(round)} من ${ar(ROUNDS)}`; $('.mn-t', st.stage).innerHTML = `المحفوظ: <b>${ar(total)}</b>`; setTension(Math.min(1, open / 8)); };
    const box = el(`<div class="mn"><div class="mn-grid" role="group" aria-label="شبكة المربعات">${state.map((_, i) => `<button class="tile" data-i="${i}" style="--i:${i}" aria-label="مربع ${i + 1}"><span class="t-f">؟</span></button>`).join('')}</div><p class="hint">${ar(BOMBS)} قنابل مخفية. الرقم = كم قنبلة حوالين المربع.</p></div>`), T = $$('.tile', box);
    let bankIt; const cash = btn('big go', '', () => bankIt?.()); cash.classList.add('cash'); box.append(cash); const label = () => { cash.disabled = !pot; cash.innerHTML = pot ? `وقّف واحفظ ${ar(pot)}` : 'افتح أول مربع'; };
    const show = () => { st.panel.replaceChildren(box); label(); paint(); }; show();
    const face = (i) => { const n = near(i).filter((j) => bombs.has(j)).length; T[i].classList.add('open', 'n' + n); T[i].disabled = true; T[i].innerHTML = `<span class="t-n">${n ? ar(n) : '✓'}</span>`; };
    await new Promise((done) => {
      bankIt = async () => { if (busy || over || !pot) return; over = true; total += pot; banked++; best = Math.max(best, pot); sfx.bank(); st.gang.say('bank'); const [x, y] = center(cash); fx.coins(x, y, 18); fx.num(x, y - 70, '+' + ar(pot), '#ffd83d', 60); paint(); reveal(); await wait(1700); done(); };
      const reveal = () => bombs?.forEach((i) => { if (!state[i]) { T[i].classList.add('ghost'); T[i].innerHTML = ICON.bomb; } T[i].disabled = true; });
      T.forEach((t, i) => (t.onclick = async () => {
        if (busy || over || state[i] || st.dead) return; busy = true; bombs ??= lay(i); sfx.flip(); t.classList.add('press'); await wait(260); if (st.dead) return done(); t.classList.remove('press');
        if (bombs.has(i)) {
          state[i] = 2; const [x, y] = center(t); t.classList.add('boom'); t.innerHTML = ICON.bomb; t.disabled = true; sfx.boom(); fx.stop(120); fx.flash('#fff', 700); fx.shake(1); fx.sparks(x, y, ['#fff6c2', '#ffc62e', '#ff7a3d', '#ff2438'], 50, 900); fx.smoke(x, y, 24, ['#2b2533', '#5e5469', '#ff7a3d'], 100);
          if (st.block()) { await wait(1100); busy = false; return; }
          over = true; const lost = pot; pot = 0; paint(); label(); st.hurt(); sp.kick({ y: 420, r: 160 }); if (lost) fx.num(innerWidth / 2, innerHeight * 0.3, '-' + ar(lost), '#ff4b55', 70); st.gang.say('bang'); await wait(700); reveal(); await wait(1900); return done();
        }
        const c = r.next(); if (!c) { busy = false; return bankIt(); } if (c.nem) { await ambush(st, c); if (st.dead) return done(); }
        const a = await st.question(c, { time: c.self ? 0 : timeFor(c) }); if (st.dead) return done(); state[i] = 1; open++;
        if (a.skipped) { /* المربع ينفتح بدون ما يدبل */ }
        else if (a.ok) { const was = pot; pot = pot ? pot * 2 : START; best = Math.max(best, pot); sfx.gateOk(); sp.kick({ y: -380, sx: 4, sy: -4 }); fx.num(innerWidth / 2, innerHeight * 0.3, was ? '×٢' : '+' + ar(START), '#7dff8a', 76); paint(); await react(st, r, c, a); if (c.why) $('.qcard', st.panel)?.append(el(`<p class="why-line">${c.why}</p>`)); await wait(c.why ? 1900 : 950); if (open > 2 && Math.random() < 0.45) st.gang.say('minesUp'); }
        else { sfx.hurt(); fx.shake(0.6); st.hurt(); r.answer(c, false, plain(a.your || '')); if (!st.block()) { const half = Math.floor(pot / 2); if (pot) fx.num(innerWidth / 2, innerHeight * 0.3, 'راح النص!', '#ff4b55', 54); pot = half; st.gang.say('no'); } paint(); await wait(700); if (st.dead) return done(); await st.explain(c, a.your, nemNote(r, c)); }
        if (st.dead) return done(); face(i); show(); busy = false; if (open >= safe) { pot *= 2; paint(); pot ? bankIt() : done(); }
      }));
    });
    if (st.dead) return;
  }
  if (st.dead) return; const win = total > 0, acc = r.ok + r.no ? r.acc : 0, stars = win ? starsOf(acc, true) : 0; if (win) { record(s, li, 'mines', stars); S.stat.win++; const g = Math.min(40, Math.ceil(Math.log2(total / START + 1) * 6)); addCoins(g); r.coins += g; } save(); st.end();
  finish(app, { mode: 'mines', win, stars, r, s, li, title: lessonTitle(s, li), line: `حفظت ${ar(total)} نقطة · أكبر رصيد ${ar(best)}`, again: () => minesMode(app, s, li, exit), exit });
}
