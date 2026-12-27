/* محرك الأسئلة: يحول أسئلة المنهج للعب. كل نص (سؤال، خيار، دليل، تصحيح) منقول حرفياً من بيانات الموقع */
import { DATA, S, save, shuffle, pick, plain, hash, rich, site, addCoins } from './core.js';

const norm = (t) => plain(t).replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي');
const words = (t) => new Set(norm(t).split(/[^\u0621-\u064Aa-zA-Z0-9]+/).map((w) => w.replace(/^(وال|بال|لل|ال)(?=..)/, '').slice(0, 5)).filter((w) => w.length > 2));
export const sim = (a, b) => { const A = words(a), B = words(b); if (!A.size || !B.size) return norm(a) === norm(b) ? 1 : 0; let n = 0; A.forEach((w) => B.has(w) && n++); return n / Math.min(A.size, B.size); };
const kind = (q, a) => /[=√×÷]|\d\s*(N|m|cm|kg|s|rad|°)/.test(plain(a)) ? 'num' : /^\s*(علل|علّل|فسر|لماذا)|^why/i.test(plain(q)) ? 'why' : /المصطلح|ماذا يطلق|ما اسم/.test(q) ? 'term' : 'txt';

const cache = {};
export function pool(s, li) {
  const k = s + li; if (cache[k]) return cache[k];
  const all = (i) => DATA[s].L[i].quiz.map((q, qi) => ({ ...q, s, li: i, qi, id: hash(q.k + q.q) }));
  const list = li < 0 ? DATA[s].L.flatMap((_, i) => all(i)) : all(li), ids = new Set();
  return (cache[k] = list.filter((q) => !ids.has(q.id) && ids.add(q.id)));
}
export const byId = (s, li, id) => pool(s, li).find((q) => q.id === id);

/* سؤال مقالي ← اختيارات: المشتتات إجابات نموذجية لأسئلة ثانية من نفس المادة */
function distractors(q) {
  const kq = kind(q.q, q.a), len = plain(q.a).length, got = [];
  const cand = [...shuffle(pool(q.s, q.li)), ...shuffle(pool(q.s, -1))].filter((o) => o.k === 'why' && o.id !== q.id).map((o) => ({ a: o.a, sc: (kind(o.q, o.a) === kq ? 0 : 3) + (o.li === q.li ? 0 : 0.6) + Math.abs(Math.log((plain(o.a).length + 8) / (len + 8))) })).sort((x, y) => x.sc - y.sc);
  for (const c of cand) { if (got.length === 3) break; const lim = kq === 'num' ? 0.85 : 0.34; if (norm(c.a) === norm(q.a) || sim(c.a, q.a) > lim || (kq !== 'num' && sim(c.a, q.q) > 0.45) || got.some((g) => norm(g) === norm(c.a))) continue; got.push(c.a); }
  return got;
}
export const rightText = (q) => (q.k === 'mc' ? q.o[q.a] : q.k === 'tf' ? (q.a ? 'صح' : 'خطأ') : q.a);
export function toChoice(q, { self = true } = {}) {
  const c = { q, id: q.id, html: rich(q.q), why: q.w ? rich(q.w) : '', right: rich(rightText(q)), tag: q.k === 'mc' ? 'اختر الجواب الصح' : q.k === 'tf' ? 'صح ولا خطأ؟' : 'اختر الجواب النموذجي' };
  if (q.k === 'mc') c.opts = shuffle(q.o.map((h, i) => ({ h: rich(h), ok: i === q.a })));
  else if (q.k === 'tf') c.opts = [{ h: 'صح', ok: !!q.a, tf: 1 }, { h: 'خطأ', ok: !q.a, tf: 0 }];
  else { const d = plain(q.a).length > 190 ? [] : distractors(q); if (d.length < 2) { if (!self) return null; c.self = true; c.tag = 'جاوب براسك وبعدين اكشف'; c.opts = [{ h: 'عرفتها', ok: true }, { h: 'ما عرفتها', ok: false }]; } else c.opts = shuffle([{ h: rich(q.a), ok: true }, ...d.map((h) => ({ h: rich(h), ok: false }))]); }
  c.chars = plain(q.q).length + (c.self ? 0 : c.opts.reduce((n, o) => n + plain(o.h).length, 0));
  return c;
}
/* وقت يتكيف مع طول السؤال: قراءة + تفكير، والحسابي ياخذ أكثر */
export const timeFor = (c) => Math.round(Math.min(75, 7 + c.chars / 11 + (kind(c.q.q, c.q.k === 'why' ? c.q.a : '') === 'num' ? 25 : 0)));

/* ---------- نظام الانتقام ---------- */
const T1 = ['سفّاح', 'لص', 'شبح', 'قرصان', 'زعيم', 'بعبع', 'جنرال', 'كابوس', 'إمبراطور'], T2 = ['الدرجات', 'النص درجة', 'آخر صفحة', 'المراجعة', 'السطر المنسي', 'القلم الأزرق', 'الهبد', 'ليلة الامتحان', 'السؤال السهل', 'الورقة البيضا', 'الممحاة'];
export const nemTitle = (id) => { const n = parseInt(id, 36); return T1[n % T1.length] + ' ' + T2[(n >>> 4) % T2.length]; };
export const nemKey = (q) => q.s + ':' + q.id;
export const nemList = (s) => Object.entries(S.nem).map(([k, n]) => ({ k, ...n, q: DATA[n.s] && DATA[n.s].L[n.li] && byId(n.s, n.li, n.id) })).filter((n) => n.q && (!s || n.s === s)).sort((a, b) => b.at - a.at);
export function nemAdd(q) { const k = nemKey(q), n = S.nem[k]; S.nem[k] = { s: q.s, li: q.li, id: q.id, hp: 3, esc: (n ? n.esc : 0) + 1, at: Date.now() }; save(); return !n; }
/* ترجع كم ضربة باقي، 0 = انهزم */
export function nemHit(q) { const n = S.nem[nemKey(q)]; if (!n) return null; n.hp--; n.at = Date.now(); if (n.hp <= 0) { delete S.nem[nemKey(q)]; S.stat.ko++; save(); return 0; } save(); return n.hp; }
/* أول مرة: أخطاء دفتر الموقع تصير أعداء */
export function importMistakes() { if (S.imported) return; for (const s of Object.keys(DATA)) for (const m of (site.store(s).mis || []).slice(-12)) { const q = DATA[s].L[m.li] && DATA[s].L[m.li].quiz[m.qi]; if (q) { const id = hash(q.k + q.q), k = s + ':' + id; if (!S.nem[k]) S.nem[k] = { s, li: m.li, id, hp: 3, esc: 1, at: Date.now() }; } } S.imported = 1; save(); }

/* ---------- إتقان الدرس ---------- */
const seenOf = (q) => ((S.seen[q.s] ??= {})[q.li] ??= {});
export const mastery = (s, li) => { const P = pool(s, li); return { all: P.length, ok: P.filter((q) => S.seen[s]?.[q.li]?.[q.id] === 1).length }; };

/* ---------- جولة ---------- */
export class Round {
  constructor(s, li, { filter = () => true, only = null, self = true, ambush = true } = {}) {
    Object.assign(this, { s, li, self, ambush, ok: 0, no: 0, combo: 0, best: 0, coins: 0, n: 0, since: 0, log: [], met: new Set(), slain: 0 });
    const P = only || pool(s, li).filter(filter), rank = (q) => { const v = S.seen[q.s]?.[q.li]?.[q.id]; return (v === undefined ? 0 : v === 0 ? 0.4 : 1.6) + (q.src === 'past' ? -0.25 : 0) + Math.random() * 0.7; };
    this.src = P; this.bag = only ? shuffle(P) : P.map((q) => [rank(q), q]).sort((a, b) => a[0] - b[0]).map((x) => x[1]); this.size = this.bag.length;
  }
  next() {
    this.n++; this.since++;
    if (this.ambush && this.n > 2 && this.since > 2 && Math.random() < 0.38) { const L = nemList().filter((n) => !this.met.has(n.k) && !this.log.some((l) => l.q.id === n.id)); const same = L.filter((n) => n.s === this.s), n = pick(same.length ? same : L); if (n) { const c = toChoice(n.q, { self: this.self }); if (c) { this.met.add(n.k); this.since = 0; c.nem = n; return (this.cur = c); } } }
    for (let g = 0; g < 400; g++) { if (!this.bag.length) { const bad = this.log.filter((l) => !l.ok).map((l) => l.q); this.bag = shuffle([...new Set(bad.length > 2 ? bad : this.src)]); if (!this.bag.length) return null; } const c = toChoice(this.bag.shift(), { self: this.self }); if (c) return (this.cur = c); }
    return null;
  }
  answer(c, ok, your = '') {
    const q = c.q; let nem = null; this.log.push({ q, ok, your }); this.n && 0;
    if (ok) { this.ok++; this.combo++; this.best = Math.max(this.best, this.combo); seenOf(q)[q.id] = 1; S.stat.ok++; const had = S.nem[nemKey(q)]; if (had && (c.nem || this.revenge)) { nem = nemHit(q); if (nem === 0) this.slain++; } if (!S.nem[nemKey(q)]) site.fixed(q); const g = 4 + Math.min(6, this.combo) + (nem === 0 ? 25 : 0); this.coins += g; addCoins(g); site.xp(q.s, 5); }
    else { this.no++; this.combo = 0; seenOf(q)[q.id] = 0; S.stat.no++; this.born = nemAdd(q); site.miss(q, your); }
    save(); return { nem };
  }
  get acc() { const n = this.ok + this.no; return n ? Math.round((this.ok / n) * 100) : 0; }
}
export function record(s, li, mode, stars) { const k = s + ':' + li, b = (S.best[k] ??= {}), up = stars > (b[mode] || 0); if (up) b[mode] = stars; save(); return up; }

/* ---------- المحكمة: أقوال وأدلة من نفس الدرس ---------- */
export function courtCases(s, li, n = 3) {
  const P = shuffle(pool(s, li)), L = DATA[s].L[li], sep = (q, a) => (/_{3,}|\.{4,}/.test(q) ? rich(q).replace(/_{3,}|\.{4,}/, `<mark>${a}</mark>`) : `${rich(q)} <mark>${rich(a)}</mark>`);
  const yes = P.filter((q) => (q.k === 'tf' && q.a) || q.k === 'mc').map((q) => ({ q, lie: false, html: q.k === 'tf' ? rich(q.q) : sep(q.q, q.o[q.a]) }));
  const facts = [...L.quiz.filter((q) => q.w).map((q) => q.w), ...L.slides.flatMap((v) => [...(v.k || []), v.b].filter(Boolean))];
  const no = P.flatMap((q) => {
    if (q.k === 'tf' && !q.a && q.w) { const d = []; for (const f of shuffle(facts)) { if (d.length === 2) break; if (plain(f).length > 150 || sim(f, q.w) > 0.3 || sim(f, q.q) > 0.3 || d.some((x) => sim(x, f) > 0.6)) continue; d.push(f); } return d.length ? [{ q, lie: true, html: rich(q.q), ev: shuffle([{ h: rich(q.w), ok: true }, ...d.map((h) => ({ h: rich(h), ok: false }))]) }] : []; }
    if (q.k === 'mc' && q.o.length > 2) { const w = pick(q.o.map((_, i) => i).filter((i) => i !== q.a)); return [{ q, lie: true, html: sep(q.q, q.o[w]), claim: q.o[w], ev: shuffle(q.o.map((h, i) => ({ h: rich(h), ok: i === q.a, i })).filter((o) => o.i !== w)) }]; }
    return [];
  }).map((x) => [Math.random() + (S.seen[s]?.[li]?.[x.q.id] === 1 ? 0.6 : 0) - (x.q.k === 'tf' ? 0.3 : 0), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  const used = new Set(), lies = new Set(), out = [];
  for (const lie of no) { if (out.length === n) break; if (used.has(lie.q.id)) continue; const t = []; for (const again of [false, true]) for (const y of yes) { if (t.length === 3 || (again && t.length === 2)) break; if (y.q.id === lie.q.id || t.includes(y) || lies.has(y.q.id) || (!again && used.has(y.q.id)) || t.some((z) => sim(z.q.q, y.q.q) > 0.7)) continue; t.push(y); } if (t.length < 2) continue; lies.add(lie.q.id); used.add(lie.q.id); t.forEach((y) => used.add(y.q.id)); out.push({ lie, lines: shuffle([lie, ...t]) }); }
  return out;
}

/* ---------- راديو الديوانية: يقسم نص الشريحة لجمل بدون ما يغير ولا حرف ---------- */
export function sentences(html, max = 150) {
  const parts = []; for (const seg of String(html).split(/<br\s*\/?>|\n/)) { let depth = 0, cur = ''; for (let i = 0; i < seg.length; i++) { if (seg[i] === '<') { const e = seg.indexOf('>', i), tag = seg.slice(i, e + 1); if (e < 0) { cur += seg.slice(i); break; } depth += tag[1] === '/' ? -1 : /\/>$|^<(img|hr|wbr)/.test(tag) ? 0 : 1; cur += tag; i = e; continue; } cur += seg[i]; if (depth === 0 && /[.!؟]/.test(seg[i]) && (seg[i + 1] === ' ' || i === seg.length - 1) && plain(cur).length > max * 0.35) { parts.push(cur); cur = ''; } } if (cur.trim()) parts.push(cur); }
  return parts.map((x) => x.trim()).filter((x) => plain(x));
}
export const slideScript = (v) => [{ t: 'title', h: v.t }, ...sentences(v.x || '').map((h) => ({ t: 'say', h })), ...(v.img || []).map((m) => ({ t: 'img', src: m.src, h: m.c || '' })), ...(v.b ? [{ t: 'book', h: rich(v.b) }] : []), ...(v.k || []).map((h) => ({ t: 'key', h: rich(h) }))];
