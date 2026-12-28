/* الأوضاع: معركة الوحش، تفكيك القنبلة، محكمة المنهج، راديو الديوانية */
import { $, $$, el, ar, S, save, wait, DATA, rand, plain, pick, pickNew, clamp } from './core.js';
import { ICON, bossSVG, bossName, setMood, MASCOTS, manSVG, radioSVG, WORLD } from './art.js';
import { sfx, playMusic, stopMusic, setTension, blip } from './audio.js';
import { fx, center, Spring } from './fx.js';
import { Round, record, timeFor, courtCases, slideScript, nemTitle, pool } from './questions.js';
import { Stage, btn, ambush, shields, WIRE } from './ui.js';
import { finish } from './card.js';

export const lessonTitle = (s, li) => (li < 0 ? 'كل دروس ' + DATA[s].n : DATA[s].L[li].t);
export const starsOf = (acc, win) => (!win ? 0 : acc >= 95 ? 3 : acc >= 75 ? 2 : 1);

/* رد فعل مشترك بعد كل جواب */
export async function react(st, r, c, a) {
  const ok = a.ok, res = r.answer(c, ok, plain(a.your || ''));
  if (ok) { if (res.nem === 0) { sfx.clap(); fx.confetti(60); st.gang.say('nemDead'); } else if (res.nem != null) st.gang.say('nemHit', { n: ar(res.nem) }); else if (r.combo >= 3 && r.combo % 3 === 0) { st.gang.say('combo', { n: ar(r.combo) }); sfx.clap(); } else st.gang.say('ok'); }
  return res;
}
export const nemNote = (r, c) => (r.born ? `<p class="fx-n">${ICON.wanted} انضم لقائمة أعدائك: <b>${nemTitle(c.id)}</b>. اهزمه ٣ مرات ورا بعض عشان يختفي.</p>` : `<p class="fx-n">${ICON.shield} العدو <b>${nemTitle(c.id)}</b> رجع درعه كامل.</p>`);

/* ================= معركة الوحش ================= */
export async function bossFight(app, s, li, exit, only = null) {
  const r = new Round(s, li, { only, ambush: !only }); r.revenge = !!only;
  const rounds = only ? Math.min(only.length, 12) : li < 0 ? 20 : Math.min(10, r.size), HP = rounds * 130; let hp = HP;
  const st = new Stage(app, { s, cls: 'boss', title: only ? 'ساحة الانتقام' : 'معركة الوحش', onExit: exit, hearts: li < 0 && !only ? 6 : 4 });
  const name = only ? 'عصابة الأعداء' : bossName(s, li);
  st.stage.innerHTML = `<div class="hp" role="img" aria-label="طاقة الوحش"><b>${name}</b><div class="glass"><i class="lag"></i><i class="fill"></i><u></u></div><span class="hp-n"></span></div><div class="arena"><div class="aura"></div><div class="beast"><div class="breath">${bossSVG(s, li)}</div></div></div>`;
  const beast = $('.beast', st.stage), svg = $('.boss-svg', st.stage), sp = new Spring(beast, 170, 11), fill = $('.fill', st.stage), lag = $('.lag', st.stage), num = $('.hp-n', st.stage);
  const paint = () => { const k = Math.max(0, hp / HP); fill.style.transform = lag.style.transform = `scaleX(${k})`; num.textContent = ar(Math.max(0, Math.round(hp))); const mad = k <= 0.35 && hp > 0; st.root.classList.toggle('mad', mad); setTension(mad ? 1 : 0); };
  paint(); playMusic('battle'); sp.jump({ y: -420, sx: 0.8, sy: 1.3 }).set({ y: 0, sx: 1, sy: 1 }); setTimeout(() => { if (st.dead) return; fx.shake(0.6); sfx.hit(0.7); const [x, y] = center(beast, 0.95); fx.smoke(x, y, 12, ['#fff', '#e8dccb'], 46); st.gang.say('bossIn'); }, 430);
  await wait(1100);
  while (hp > 0 && st.hearts > 0 && !st.dead) {
    const c = r.next(); if (!c) break; if (c.nem) await ambush(st, c); if (st.dead) return;
    const a = await st.question(c, { time: c.self ? 0 : timeFor(c) }); if (st.dead) return; if (a.skipped) continue;
    if (a.ok) {
      const crit = a.k > 0.5; let dmg = 100 + Math.min(50, (r.combo + 1) * 8) + (crit ? 60 : 0) + (c.nem ? 40 : 0); sfx.charge(); const [x1, y1] = center(a.node || st.gang.ch, 0.5); fx.ring(x1, y1, '#39e6ff', 70, 10); await wait(230); if (st.dead) return;
      const [x2, y2] = center(beast, 0.5), col = crit ? '#ffd83d' : WORLD[s].acc; sfx.laser(); fx.beam(x1, y1, x2, y2, col, crit ? 20 : 13); await wait(75); hp -= dmg; const ko = hp <= 0;
      setMood(svg, ko ? 'dead' : 'hit'); fx.stop(ko ? 190 : crit ? 130 : 85); fx.shake(crit ? 0.75 : 0.5); crit ? sfx.crit() : sfx.hit(); fx.sparks(x2, y2, [col, '#fff', '#ffc62e'], crit ? 44 : 26); fx.ring(x2, y2, '#fff', crit ? 220 : 150); fx.chunks(x2, y2, [WORLD[s].mid, WORLD[s].acc, '#fff'], 7);
      fx.num(x2 + rand(-40, 40), y2 - 60, ar(dmg), crit ? '#ffd83d' : '#fff', crit ? 74 : 54); if (crit) fx.num(x2, y2 - 128, 'ضربة حرجة!', '#ff7a5b', 38); sp.kick({ x: rand(-1, 1) * 420, y: -520, sx: 5, sy: -6, r: rand(-1, 1) * 260 }); paint();
      await react(st, r, c, a); if (st.dead) return;
      if (ko) { fx.slow(0.16, 1000); fx.flash('#fff', 420); stopMusic(); await wait(620); sfx.boom(); fx.shake(1); for (let i = 0; i < 3; i++) fx.chunks(x2, y2, [WORLD[s].mid, WORLD[s].far, WORLD[s].acc], 14, 900); fx.smoke(x2, y2, 22, ['#fff', '#ffe9c9', '#ffb45c'], 86); fx.coins(x2, y2, 18); sp.set({ sx: 0, sy: 0, r: 220 }); await wait(1100); break; }
      if (c.why) $('.qcard', st.panel)?.append(el(`<p class="why-line">${c.why}</p>`)); await wait(c.why ? 1500 : 850); setMood(svg, 'idle');
    } else {
      setMood(svg, 'atk'); sfx.evil(); const down = st.root.clientHeight * 0.16; sp.set({ y: down, sx: 1.28, sy: 1.28 }); await wait(330); if (st.dead) return;
      sfx.hurt(); fx.stop(80); fx.shake(0.95); st.hurt(); fx.flash('#ff2438', 200); st.loseHeart(); sp.set({ y: 0, sx: 1, sy: 1 }); r.answer(c, false, plain(a.your || '')); st.gang.say('no'); setTimeout(() => sfx.crickets(), 900); await wait(800); if (st.dead) return; setMood(svg, 'idle');
      await st.explain(c, a.your, nemNote(r, c));
    }
  }
  if (st.dead) return; const win = hp <= 0 || st.hearts > 0, stars = starsOf(r.acc, win); if (win && !only) record(s, li, 'boss', stars); if (win) S.stat.win++; save();
  st.end(); finish(app, { mode: 'boss', win, stars, r, s, li, title: only ? 'ساحة الانتقام' : lessonTitle(s, li), again: () => (only ? exit() : bossFight(app, s, li, exit)), exit });
}

/* ================= تفكيك القنبلة ================= */
const SEG = { 0: 'abcdef', 1: 'bc', 2: 'abged', 3: 'abgcd', 4: 'fgbc', 5: 'afgcd', 6: 'afgedc', 7: 'abc', 8: 'abcdefg', 9: 'abcdfg' }, SP = { a: 'M6 3H26L22 8H10Z', b: 'M28 5V25L23 22V10Z', c: 'M28 29V49L23 44V32Z', d: 'M6 51H26L22 46H10Z', e: 'M4 29V49L9 44V32Z', f: 'M4 5V25L9 22V10Z', g: 'M7 27L11 24H21L25 27L21 30H11Z' };
const digits = () => `<svg class="seg" viewBox="0 0 74 54" aria-hidden="true">${[0, 40].map((x, i) => `<g data-d="${i}" transform="translate(${x} 0)">${Object.entries(SP).map(([k, d]) => `<path data-g="${k}" d="${d}"/>`).join('')}</g>`).join('')}</svg>`;
const bombSVG = () => `<svg class="bomb-svg" viewBox="0 0 420 250" aria-hidden="true"><g stroke="#1a1230" stroke-width="8" stroke-linejoin="round">${[0, 1, 2].map((i) => `<rect x="${44 + i * 112}" y="24" width="108" height="202" rx="30" fill="#b91f3a"/><rect x="${54 + i * 112}" y="34" width="34" height="182" rx="16" fill="#ff5f6e" stroke="none"/><rect x="${44 + i * 112}" y="44" width="108" height="18" fill="#7d1a30" stroke-width="5"/>`).join('')}<rect x="30" y="92" width="360" height="86" rx="16" fill="#38343f"/><rect x="118" y="78" width="184" height="114" rx="18" fill="#f0bd3a"/><rect x="138" y="96" width="144" height="78" rx="10" fill="#1a0a12"/></g><path d="M334 26q10 -30 46 -20" fill="none" stroke="#1a1230" stroke-width="9" stroke-linecap="round"/><circle class="lamp" cx="66" cy="135" r="13" fill="#ff2438" stroke="#1a1230" stroke-width="6"/><circle class="lamp l2" cx="354" cy="135" r="13" fill="#ff2438" stroke="#1a1230" stroke-width="6"/><text x="90" y="220" font-size="0"></text></svg>`;
export async function bombMode(app, s, li, exit) {
  const TOTAL = 7, r = new Round(s, li, { self: false }); const st = new Stage(app, { s, cls: 'bomb', title: 'تفكيك القنبلة', onExit: exit, hearts: 3 }); let done = 0;
  st.stage.innerHTML = `<div class="count"></div><div class="arena"><div class="device">${bombSVG()}<div class="led">${digits()}</div></div></div><div class="char"></div>`;
  const dev = $('.device', st.stage), sp = new Spring(dev, 200, 12), paintN = () => ($('.count', st.stage).innerHTML = Array.from({ length: TOTAL }, (_, i) => `<i class="${i < done ? 'on' : ''}"></i>`).join('') + `<b>${ar(done)} / ${ar(TOTAL)}</b>`);
  const show = (n) => { const t = String(clamp(Math.ceil(n), 0, 99)).padStart(2, '0'); $$('[data-d]', dev).forEach((g, i) => $$('path', g).forEach((p) => p.classList.toggle('on', SEG[t[i]].includes(p.dataset.g)))); };
  paintN(); playMusic('bomb'); st.gang.say('bombIn');
  while (done < TOTAL && st.hearts > 0 && !st.dead) {
    const c = r.next(); if (!c) break; if (c.nem) await ambush(st, c); if (st.dead) return; st.root.classList.remove('burnt'); $('.char', st.stage).innerHTML = ''; dev.style.opacity = 1; sp.jump({ x: 500, r: 25 }).set({ x: 0, y: 0, sx: 1, sy: 1, r: 0 }); sfx.whoosh(); const T = timeFor(c); show(T); let lastS = 99;
    const a = await st.question(c, { time: T, hard: true, wires: true, onTick: (left, k) => { show(left); const sec = Math.ceil(left); setTension(1 - k); if (sec !== lastS) { lastS = sec; sfx.tick(k < 0.3); if (k < 0.3) { sp.kick({ sx: 1.4, sy: 1.4 }); if (sec % 3 === 0) sfx.alarm(); } } dev.classList.toggle('hot', k < 0.3); } }); if (st.dead) return; dev.classList.remove('hot'); if (a.skipped) continue;
    if (a.node) { a.node.classList.add('cut'); sfx.snip(); const [x, y] = center(a.node); fx.sparks(x, y, [WIRE[a.j % 4], '#fff', '#ffc62e'], 30, 520); await wait(a.ok ? 280 : 420); if (st.dead) return; }
    if (a.ok) { done++; paintN(); sfx.defuse(); dev.classList.add('safe'); const [x, y] = center(dev); fx.ring(x, y, '#7dff8a', 230); fx.sparks(x, y, ['#7dff8a', '#fff'], 24); fx.num(x, y - 60, 'انفكّت!', '#7dff8a', 56); sp.kick({ y: -420, sx: 3, sy: -3 }); await react(st, r, c, a); if (r.combo % 3 !== 0 && r.combo < 2) st.gang.say('defused'); if (c.why) $('.qcard', st.panel)?.append(el(`<p class="why-line">${c.why}</p>`)); await wait(c.why ? 1700 : 1000); dev.classList.remove('safe'); }
    else {
      const [x, y] = center(dev); fx.stop(150); fx.flash('#fff', 900); sfx.boom(); fx.shake(1); fx.sparks(x, y, ['#fff6c2', '#ffc62e', '#ff7a3d', '#ff2438'], 60, 1100); fx.chunks(x, y, ['#b91f3a', '#38343f', '#f0bd3a'], 24, 950); fx.smoke(x, y, 34, ['#2b2533', '#443c4f', '#5e5469', '#ff7a3d'], 130); fx.ring(x, y, '#ffc62e', 420, 30); dev.style.opacity = 0; st.root.classList.add('burnt'); st.loseHeart(); st.hurt(); fx.ash(70); r.answer(c, false, a.timeout ? 'خلص الوقت' : plain(a.your)); await wait(900); if (st.dead) return; st.gang.say('bang'); await st.explain(c, a.timeout ? 'خلص الوقت' : a.your, nemNote(r, c));
    }
  }
  if (st.dead) return; const win = done >= TOTAL || st.hearts > 0, stars = starsOf(r.acc, win); if (win) { record(s, li, 'bomb', stars); S.stat.win++; } save(); st.end(); finish(app, { mode: 'bomb', win, stars, r, s, li, title: lessonTitle(s, li), again: () => bombMode(app, s, li, exit), exit });
}

/* ================= محكمة المنهج ================= */
const judgeSVG = `<svg viewBox="0 0 600 300" class="bench" aria-hidden="true" preserveAspectRatio="xMidYMax slice"><rect width="600" height="300" fill="#5a2333"/>${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${i * 104 - 8}" y="0" width="60" height="300" fill="#6d2c3d"/><path d="M${i * 104 - 8} 0h60v18h-60Z" fill="#c9923f"/>`).join('')}<path d="M0 300V232H600V300Z" fill="#3d1a1f"/><path d="M0 232H600v14H0Z" fill="#c9693a"/><g transform="translate(152 128) scale(.62)" stroke="#1a1230" stroke-width="7" stroke-linejoin="round" fill="#ffc62e"><path d="M0 -76V34M-34 34H34M-72 -56H72" fill="none"/><path d="M-98 0L-72 -56L-46 0Q-72 24 -98 0ZM46 0L72 -56L98 0Q72 24 46 0Z"/></g></svg>`;
export async function courtMode(app, s, li, exit) {
  const cases = courtCases(s, li, 3), st = new Stage(app, { s, cls: 'court', title: 'محكمة المنهج', onExit: exit, hearts: 4, powers: [] }), r = new Round(s, li, { ambush: false }); let solved = 0;
  st.stage.innerHTML = `${judgeSVG}<div class="cred"><b>مصداقية الادعاء</b><div class="glass"><i class="lag"></i><i class="fill"></i><u></u></div></div><div class="arena"><div class="crow">${MASCOTS.evil.svg()}</div></div><div class="tag-case"></div>`;
  const crow = $('.crow', st.stage), sp = new Spring(crow, 190, 12), mouth = (v) => $$('[data-v]', crow).forEach((g) => (+g.dataset.v === v ? g.removeAttribute('display') : g.setAttribute('display', 'none'))); mouth(0);
  const cred = () => $$('.fill,.lag', st.stage).forEach((n) => (n.style.transform = `scaleX(${1 - solved / cases.length})`)); cred(); playMusic('court'); sfx.gavel(); st.gang.say('courtIn'); await wait(700);
  for (let ci = 0; ci < cases.length && st.hearts > 0 && !st.dead; ci++) {
    const C = cases[ci]; $('.tag-case', st.stage).textContent = `القضية ${ar(ci + 1)} من ${ar(cases.length)}`; const known = new Set(); let i = 0, won = false, talk = 0;
    while (!won && st.hearts > 0 && !st.dead) {
      const act = await new Promise((res) => {
        const box = el(`<div class="testi"><div class="who"><b>غراب البين</b><span>قول الادعاء <em></em></span></div><p class="say"></p><div class="dots">${C.lines.map(() => '<i></i>').join('')}</div><div class="t-nav"></div><p class="hint">واحد من الأقوال كذب. لما تلقاه: اعترض!</p></div>`), draw = async () => {
          const L = C.lines[i]; $('.who em', box).textContent = `${ar(i + 1)}/${ar(C.lines.length)}`; $$('.dots i', box).forEach((d, j) => { d.className = (j === i ? 'on ' : '') + (known.has(j) ? 'ok' : ''); }); const p = $('.say', box); p.innerHTML = L.html; p.classList.toggle('ok', known.has(i)); p.classList.remove('in'); void p.offsetWidth; p.classList.add('in'); const job = ++talk; sp.kick({ sy: 2.4, sx: -2, r: rand(-60, 60) }); for (let n = 0; n < 9 && job === talk && box.isConnected; n++) { mouth(1 + (n % 2)); blip('evil'); await wait(85); } if (job === talk) mouth(0);
        };
        $('.t-nav', box).append(btn('sq', ICON.play.replace('class="ic"', 'class="ic"'), () => { i = (i + C.lines.length - 1) % C.lines.length; draw(); }, 'القول السابق'), btn('obj', '<b>اعترض!</b><small dir="ltr">OBJECTION!</small>', () => res(i)), btn('sq flip', ICON.play, () => { i = (i + 1) % C.lines.length; draw(); }, 'القول التالي')); st.panel.replaceChildren(box); draw();
      }); if (st.dead) return; talk++;
      const L = C.lines[act]; await shout(st, sp); if (st.dead) return;
      if (!L.lie) { st.setHearts(st.hearts - 1); sfx.gavel(); fx.shake(0.4); known.add(act); r.no++; mouth(2); st.gang.say('objNo'); sfx.evil(); await wait(1300); continue; }
      /* لقى الكذبة: يقدم الدليل */
      setCrow(crow, 'hurt'); sp.kick({ x: 300, r: 200 }); st.gang.say('objOk'); const c = { q: L.q, id: L.q.id, html: `ادّعى الغراب: «${L.html}»`, tag: 'قدّم الدليل الصح', opts: L.ev, right: L.ev.find((e) => e.ok).h, why: L.q.w && L.q.k !== 'tf' ? L.q.w : '', chars: 60 }; const a = await st.question(c); if (st.dead) return;
      if (a.ok) { won = true; solved++; cred(); const [x1, y1] = center(a.node), [x2, y2] = center(crow); fx.beam(x1, y1, x2, y2, '#ffc62e', 16); sfx.laser(); await wait(80); fx.stop(170); fx.shake(0.9); sfx.crit(); fx.feathers(x2, y2, 26); fx.sparks(x2, y2); fx.ring(x2, y2, '#fff', 240); fx.num(x2, y2 - 70, 'انقصفت الجبهة!', '#ffc62e', 46); sp.kick({ x: 700, y: -500, r: 500 }); await react(st, r, c, a); sfx.clap(); await wait(1700); setCrow(crow, ''); }
      else { r.answer(c, false, plain(a.your)); st.setHearts(st.hearts - 1); st.hurt(); fx.shake(0.7); sfx.hurt(); setCrow(crow, ''); await wait(700); if (st.dead) return; await st.explain({ ...c, html: L.html }, a.your, nemNote(r, c)); break; }
    }
  }
  if (st.dead) return; sfx.gavel(); const win = st.hearts > 0 && solved > 0, stars = starsOf(r.acc, win); if (win) { record(s, li, 'court', stars); S.stat.win++; } save(); st.end(); finish(app, { mode: 'court', win, stars, r, s, li, title: lessonTitle(s, li), again: () => courtMode(app, s, li, exit), exit });
}
const setCrow = (n, m) => (n.className = 'crow ' + m);
async function shout(st, sp) { sfx.objection(); const o = el('<div class="shout"><svg viewBox="0 0 600 360" aria-hidden="true"><path d="M300 10L352 72L440 24L440 92L556 76L500 146L592 188L500 220L548 296L436 270L420 346L334 290L262 352L228 280L112 316L136 236L16 222L92 164L30 82L150 100L158 20L244 76Z" fill="#fff" stroke="#1a1230" stroke-width="14" stroke-linejoin="round"/><path d="M300 44L346 98L418 62L420 118L506 108L458 152L532 188L464 206L498 262L416 242L402 306L330 260L268 312L240 252L144 280L166 218L62 212L124 166L78 106L166 124L176 58L250 106Z" fill="#ff2f45"/></svg><b>اعتراض!</b></div>'); st.root.append(o); fx.flash('#fff', 260); fx.shake(1); fx.stop(120); sp.kick({ x: -260, sx: -3 }); await wait(1050); o.remove(); }

/* ================= راديو الديوانية ================= */
const BANTER = {
  open: ['حيّاكم الله براديو الديوانية! معاكم بو طلال، ومعاي حمود اللي ياي بس حق الشاي.', 'هني راديو الديوانية! الدلّة على النار، والدرس على لسان بو طلال.'],
  ask: ['زين يا بو طلال، شنو عندك بعد؟ وبسرعة، القهوة بتبرد.', 'لحظة لحظة، خل أعدّل قعدتي... يلا قول.', 'أنا مركز. عيوني مغمضة بس مركز.', 'إي؟ وبعدين؟ لا توقف بنص السالفة!', 'هذي النقطة أحس بتيي بالامتحان. قلبي يقول.', 'استنى، بشيل الفصفص من إذني. تفضل.', 'يا بو طلال، قولها كأني توني داخل.'],
  wow: ['أوووه! وأنا طول هالسنين ساكت؟', 'يا ساتر! شلون هذي فاتتني؟', 'زيدني! زيدني! صبّ لي شاي وزيدني!', 'لحظة بكتبها على الكلينكس.', 'أقسم إني فاهم. تقريباً.', 'هذي بقولها حق خالتي اليوم، بتنبهر.', 'حلوة هذي! عيدها بصوت أعلى حق اللي ورا!'],
  book: ['وشنو يقول الكتاب بالضبط؟ لا تألّف من راسك!', 'عطني نص الكتاب، أنا رجل قانون.'],
  end: ['خلصنا؟! أنا توني بديت أستوعب. يلا، على الوحش!', 'مشكور يا بو طلال. بروح أسوي روحي فاهم جدام الربع.'],
};
const VOICE = () => (window.speechSynthesis ? speechSynthesis.getVoices().filter((v) => /^ar/i.test(v.lang)) : []);
const isEn = (t) => (t.match(/[a-z]/gi) || []).length > (t.match(/[\u0621-\u064A]/g) || []).length;
export async function radioMode(app, s, li, exit) {
  const L = DATA[s].L[li], script = [{ who: 'a', h: pick(BANTER.open), b: 1 }]; let coins = 0;
  L.slides.forEach((v, i) => { slideScript(v).forEach((x, j, all) => { if (x.t === 'title') { script.push({ who: 'b', h: pickNew('ask', BANTER.ask), b: 1, slide: i }); script.push({ who: 'a', h: x.h, t: 'title', au: v.au }); } else { if (x.t === 'book') script.push({ who: 'b', h: pickNew('book', BANTER.book), b: 1 }); else if (x.t === 'key' && all[j - 1]?.t !== 'key') script.push({ who: 'b', h: pickNew('wow', BANTER.wow), b: 1 }); script.push({ who: 'a', ...x }); } }); });
  script.push({ who: 'b', h: pick(BANTER.end), b: 1 });
  const st = new Stage(app, { s, cls: 'radio', title: L.t, onExit: () => { speechSynthesis?.cancel?.(); au.pause(); exit(); }, powers: [] }), au = new Audio(); st.gang.root.remove(); st.gang.destroy();
  st.stage.innerHTML = `<div class="diw"><div class="m ma">${manSVG('a')}<b>بو طلال</b></div><div class="set">${radioSVG()}<span class="onair">على الهوا</span></div><div class="m mb">${manSVG('b')}<b>حمود</b></div></div>`; st.panel.innerHTML = '<div class="chat" aria-live="polite"></div>';
  const chat = $('.chat', st.panel), M = { a: $('.ma', st.stage), b: $('.mb', st.stage) }, SP2 = { a: new Spring($('.masc', M.a), 220, 12), b: new Spring($('.masc', M.b), 220, 12) }; let i = 0, auto = false, tok = 0;
  const mouth = (w, v) => $$('[data-v]', M[w]).forEach((g) => (+g.dataset.v === v ? g.removeAttribute('display') : g.setAttribute('display', 'none'))); mouth('a', 0); mouth('b', 0);
  const ctl = el('<div class="r-ctl"><div class="r-bar"><i></i></div></div>'), bPlay = btn('sq', ICON.play, () => setAuto(!auto), 'تشغيل تلقائي'), bNext = btn('big go', 'التالي', () => { setAuto(false); step(); }), bVoice = btn('mini', '', () => { S.opt.voice = !S.opt.voice; save(); lab(); speechSynthesis?.cancel?.(); }), lab = () => (bVoice.textContent = S.opt.voice ? 'القراءة الصوتية: شغالة' : 'القراءة الصوتية: مقفلة'); lab(); ctl.append(bPlay, bNext, bVoice); $('.dock', st.root).append(ctl);
  function setAuto(v) { auto = v; bPlay.innerHTML = v ? ICON.pause : ICON.play; if (v) step(); else { tok++; speechSynthesis?.cancel?.(); } }
  const speak = (text, w, my) => new Promise((res) => { const V = VOICE(), fall = Math.max(1100, text.length * 62), en = isEn(text); if (!S.opt.voice || S.opt.mute || !window.speechSynthesis || (!en && !V.length)) return setTimeout(res, fall); const u = new SpeechSynthesisUtterance(text); u.lang = en ? 'en-US' : 'ar-SA'; if (!en) u.voice = V[w === 'b' ? V.length - 1 : 0]; u.pitch = w === 'a' ? 0.8 : 1.35; u.rate = 1; const t = setTimeout(res, fall * 2.6 + 3000); u.onend = u.onerror = () => { clearTimeout(t); res(); }; if (my !== tok) return res(); speechSynthesis.speak(u); });
  async function step() {
    const my = ++tok; speechSynthesis?.cancel?.(); au.pause(); if (i >= script.length) { if (st.dead) return; st.quit = () => {}; st.end(); if (!S.best[s + ':' + li]?.radio) coins = 20; record(s, li, 'radio', 3); return finish(app, { mode: 'radio', win: true, stars: 3, r: null, coins, s, li, title: L.t, again: () => radioMode(app, s, li, exit), exit }); }
    const x = script[i++]; $('.r-bar i', ctl).style.transform = `scaleX(${i / script.length})`; if (x.slide !== undefined) sfx.static_(); const n = el(`<div class="msg ${x.who} ${x.b ? 'ban' : x.t}"><b>${x.who === 'a' ? 'بو طلال' : 'حمود'}${x.t === 'book' ? ' · نص الكتاب' : ''}</b>${x.t === 'img' ? `<img src="${x.src}" alt="${plain(x.h)}" loading="lazy"><span>${x.h}</span>` : `<span>${x.h}</span>`}</div>`);
    if (x.au) { const b = btn('mini', 'اسمع التسجيل', () => { setAuto(false); if (!au.paused) return au.pause(); au.src = x.au; au.play().catch(() => (b.textContent = 'التسجيل مو متوفر')); }); n.append(b); }
    chat.append(n); st.panel.scrollTo({ top: st.panel.scrollHeight, behavior: 'smooth' }); for (const w of ['a', 'b']) { M[w].classList.toggle('talk', w === x.who); mouth(w, 0); } SP2[x.who].kick({ sy: 3, sx: -2.4, y: -160 }); bNext.textContent = i >= script.length ? 'خلصنا' : 'التالي';
    const txt = plain(x.h); let on = true; (async () => { for (let k = 0; on && my === tok && k < (auto ? 400 : 12) && !st.dead; k++) { mouth(x.who, 1 + (k % 2)); if (!auto || !S.opt.voice || !VOICE().length) k < 10 && blip(x.who); await wait(105); } mouth(x.who, 0); })();
    if (auto) { await speak(txt, x.who, my); on = false; if (my === tok && auto && !st.dead) { await wait(260); if (my === tok) step(); } }
  }
  playMusic('radio'); sfx.static_(); step();
}
