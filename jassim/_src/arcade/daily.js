/* تحدي اليوم: عشر أسئلة نفسها عند الكل حسب التاريخ، والأسرع يتصدر لوحة الشرف.
   الموقع بدون سيرفر، فاللوحة تنحفظ بالجهاز، ونتايج الربع تدخلها من رابط التحدي. */
import { $, el, ar, esc, S, save, wait, DATA, SUBS, seeded, plain, rich, hash } from './core.js';
import { ICON } from './art.js';
import { sfx, playMusic, setTension } from './audio.js';
import { fx, center } from './fx.js';
import { Round, pool, toChoice } from './questions.js';
import { Stage, btn, sheet, toast } from './ui.js';
import { finish } from './card.js';
import { react, nemNote, starsOf } from './modes.js';

const COUNT = 10, FINE = 10, KEEP = 14;
/* اليوم بتوقيت الكويت عشان الكل يبدل بنفس اللحظة */
export const today = (now = Date.now()) => new Date(now + 3 * 36e5).toISOString().slice(0, 10);
const mix = (a, rnd) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = (rnd() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
/* المادة: أقرب امتحان من باجر ورايح، وإذا خلصت الامتحانات تدور المواد */
export function subjectOf(day) { const up = SUBS.filter((s) => (DATA[s].exam || '') > day).sort((a, b) => (DATA[a].exam < DATA[b].exam ? -1 : 1)); return up[0] || SUBS[parseInt(hash(day), 36) % SUBS.length]; }
export function dailySet(day) {
  const s = subjectOf(day), rnd = seeded('jassim-' + day), P = pool(s, -1).filter((q) => q.k === 'tf' || (q.k === 'mc' && q.o.length > 2)), per = {}, out = [];
  for (const q of mix(P, rnd)) { const lim = Math.ceil(COUNT / DATA[s].L.length) + 1; if (out.length === COUNT) break; if ((per[q.li] || 0) >= lim || (q.k === 'tf' && out.filter((x) => x.q.k === 'tf').length >= 3)) continue; per[q.li] = (per[q.li] || 0) + 1; const c = toChoice(q); if (q.k === 'mc') c.opts = mix(q.o.map((h, i) => ({ h: rich(h), ok: i === q.a })), rnd); out.push(c); }
  return { s, set: out };
}
const store = (day) => { const D = (S.daily ??= {}); for (const k of Object.keys(D).sort().slice(0, -KEEP)) delete D[k]; return (D[day] ??= { runs: [] }); };
export const mine = (day = today()) => S.daily?.[day]?.runs.find((x) => x.me);
export const top = (day) => [...(S.daily?.[day]?.runs || [])].sort((a, b) => a.t - b.t || b.ok - a.ok).slice(0, 10);
export const clock = (ms) => { const t = Math.max(0, Math.round(ms / 100)), m = Math.floor(t / 600), s = Math.floor(t / 10) % 60; return ar(`${m}:${String(s).padStart(2, '0')}.${t % 10}`); };
const nameOf = (v) => String(v ?? '').replace(/[<>&"'`]/g, '').replace(/\s+/g, ' ').trim().slice(0, 16);

/* رابط التحدي: التاريخ والاسم والوقت والصح، وبس */
export const challengeURL = (day, x) => location.href.split('#')[0] + '#daily=' + encodeURIComponent([day, x.n, Math.round(x.t), x.ok].join('~'));
export function readChallenge(h) { const m = /^#daily=(.+)$/.exec(h || ''); if (!m) return null; let p; try { p = decodeURIComponent(m[1]).split('~'); } catch { return null; } const [day, n, t, ok] = p, T = +t, K = +ok; if (!/^\d{4}-\d\d-\d\d$/.test(day) || !nameOf(n) || !(T >= 5000 && T < 36e5) || !(K >= 0 && K <= COUNT)) return null; return { day, n: nameOf(n), t: T, ok: K | 0 }; }
export function addRival(c) { const R = store(c.day).runs, old = R.find((x) => !x.me && x.n === c.n); if (old) { if (c.t < old.t) Object.assign(old, { t: c.t, ok: c.ok }); } else R.push({ n: c.n, t: c.t, ok: c.ok }); save(); }

export function boardHTML(day) { const L = top(day); return `<ol class="ld">${L.length ? L.map((x, i) => `<li class="${x.me ? 'me' : ''} p${i + 1}"><i>${ar(i + 1)}</i><b>${esc(x.n)}</b><span>${ar(x.ok)}/${ar(COUNT)}</span><em>${clock(x.t)}</em></li>`).join('') : '<li class="none">للحين محد لعب. كن أول اسم.</li>'}</ol>`; }
async function invite(day) { const x = mine(day); if (!x) return; const url = challengeURL(day, x), text = `خلصت تحدي اليوم بعالم جاسم بـ${clock(x.t)}. تقدر تسبقني؟`; try { if (navigator.share) return await navigator.share({ text, url }); await navigator.clipboard.writeText(url); toast('انسخ الرابط، دزه حق ربعك'); } catch (e) { if (e?.name !== 'AbortError') toast('ما ضبط النسخ، جرّب مرة ثانية'); } }

export function dailySheet(app, go, exit, rival = null) {
  const day = today(), { s } = dailySet(day), me = mine(day), o = sheet(`<div class="dl-i">${ICON.daily}</div><h2>تحدي اليوم</h2><p class="sub">${rival ? `<b>${esc(rival.n)}</b> خلصه بـ<b>${clock(rival.t)}</b> ويتحداك!<br>` : ''}${ar(COUNT)} أسئلة من ${DATA[s].n}، نفسها عند الكل اليوم. كل غلطة تزيد ${ar(FINE)} ثواني، وأول محاولة هي اللي تنحسب.</p>${me ? '' : `<label class="dl-n"><span>اسمك باللوحة</span><input maxlength="16" autocomplete="nickname" value="${esc(S.name || '')}" placeholder="اكتب اسمك"></label>`}<h3 class="dl-h">لوحة الشرف: أسرع ١٠</h3>${boardHTML(day)}<p class="dl-s">اللوحة محفوظة بجهازك. دز رابط التحدي حق ربعك، ولما يرد لك واحد منهم برابطه ينضاف اسمه هني.</p><div class="r-btns"></div>`, 'dailyS'), B = $('.r-btns', o);
  if (me) B.append(btn('big go', 'تحدى ربعك', () => invite(day)), btn('big', 'تمرين بدون حساب', () => { o.remove(); go(() => dailyMode(app, exit)); }));
  else B.append(btn('big go', 'ابدأ', () => { const i = $('input', o), n = nameOf(i.value); if (!n) { i.classList.remove('nope'); void i.offsetWidth; i.classList.add('nope'); i.focus(); return; } S.name = n; save(); o.remove(); go(() => dailyMode(app, exit)); }));
}

export async function dailyMode(app, exit) {
  const day = today(), { s, set } = dailySet(day), official = !mine(day), r = new Round(s, -1, { only: set.map((c) => c.q), ambush: false }), st = new Stage(app, { s, cls: 'daily', title: official ? 'تحدي اليوم' : 'تحدي اليوم · تمرين', onExit: exit, powers: [] }); let ms = 0, fine = 0, run = false, last = 0;
  st.stage.innerHTML = `<div class="dl-c"><div class="dl-t" role="timer"></div><div class="count"></div></div>`; const T = $('.dl-t', st.stage), N = $('.count', st.stage), marks = [];
  const paint = () => { T.textContent = clock(ms + fine); }, dots = () => (N.innerHTML = set.map((_, i) => `<i class="${marks[i] === 1 ? 'on' : marks[i] === 0 ? 'bad' : ''}"></i>`).join(''));
  const tick = (now) => { if (st.dead || !T.isConnected) return; requestAnimationFrame(tick); const d = Math.min(1000, now - last); last = now; if (run) { ms += d; paint(); } }; paint(); dots();
  for (const n of [3, 2, 1]) { st.panel.replaceChildren(el(`<div class="dl-go">${ar(n)}</div>`)); sfx.tick(n === 1); await wait(700); if (st.dead) return; } sfx.boost(); st.gang.say('dailyIn'); playMusic('run'); last = performance.now(); requestAnimationFrame(tick);
  for (let i = 0; i < set.length; i++) {
    const c = set[i]; run = true; const a = await st.question(c); run = false; if (st.dead) return; marks[i] = a.ok ? 1 : 0; dots(); setTension(i / set.length);
    if (a.ok) { sfx.defuse(); const [x, y] = center(a.node); fx.sparks(x, y, ['#7dff8a', '#fff'], 24); await react(st, r, c, a); await wait(520); }
    else { fine += FINE * 1000; paint(); T.classList.remove('nope'); void T.offsetWidth; T.classList.add('nope'); sfx.hurt(); st.hurt(); fx.shake(0.6); fx.num(innerWidth / 2, innerHeight * 0.24, `+${ar(FINE)} ثواني`, '#ff4b55', 48); r.answer(c, false, plain(a.your || '')); st.gang.say('no'); await wait(650); if (st.dead) return; await st.explain(c, a.your, nemNote(r, c)); }
    if (st.dead) return;
  }
  const t = ms + fine; if (official) store(day).runs.push({ n: S.name || 'أنا', t, ok: r.ok, me: 1, at: Date.now() }); S.stat.win++; save(); st.end(); const box = el(`<div class="dl-res"><h3 class="dl-h">لوحة الشرف اليوم</h3>${boardHTML(day)}</div>`); box.append(btn('big go', 'تحدى ربعك', () => invite(day)));
  finish(app, { mode: 'daily', win: true, stars: Math.max(1, starsOf(r.acc, true)), r, s, li: -1, title: `${DATA[s].n} · ${ar(day.split('-').reverse().map(Number).join('/'))}`, line: `الوقت ${clock(t)}${official ? '' : ' (تمرين)'}`, extra: box, again: () => dailyMode(app, exit), exit });
}
