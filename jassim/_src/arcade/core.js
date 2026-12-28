/* عالم جاسم · صالة الألعاب — النواة: أدوات عامة + الحفظ */
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const el = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
export const ar = (n) => String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]);
export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const plain = (h) => { const d = document.createElement('div'); d.innerHTML = String(h ?? '').replace(/<br\s*\/?>/g, ' '); return d.textContent.replace(/\s+/g, ' ').trim(); };
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const rand = (a, b) => a + Math.random() * (b - a);
export const pick = (a) => a[(Math.random() * a.length) | 0];
export const wait = (ms) => new Promise((r) => setTimeout(r, ms));
export const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
/* عشوائي ثابت: نفس البذرة تعطي نفس الترتيب عند الكل */
export const seeded = (seed) => { let a = parseInt(hash(seed), 36) | 0; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
export const hash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); };
export const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const DATA = window.ARC_DATA;
export const SUBS = Object.keys(DATA);

/* يخلي النص العربي والمعادلات يطلعون بسطورهم */
export const rich = (h) => String(h ?? '').replace(/\n/g, '<br>');

/* لا نكرر جملة ورا بعض */
const lastPick = new Map();
export const pickNew = (key, arr) => { if (arr.length < 2) return arr[0]; let v; do v = pick(arr); while (v === lastPick.get(key)); lastPick.set(key, v); return v; };

/* ---------- الحفظ ----------
   j_arc    : مخزن جديد حق الصالة (عملات، أعداء، نجوم...).
   j_<مادة> : مخزن الموقع الأصلي. نزيد فيه XP ودفتر الأخطاء بس، وما نمسح منه شي ثاني. */
const KEY = 'j_arc';
const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* التخزين مقفل: نكمل بدون حفظ */ } };
const fresh = { v: 1, coins: 60, inv: { half: 1, freeze: 1, skip: 1, shield: 1 }, nem: {}, seen: {}, best: {}, stat: { ok: 0, no: 0, ko: 0, win: 0 }, opt: { mute: false, confirm: true, voice: true }, met: {}, sub: null, name: '', daily: {} };
export const S = Object.assign(structuredClone(fresh), read(KEY, {}));
for (const k of ['inv', 'stat', 'opt']) S[k] = Object.assign({}, fresh[k], S[k]);
export const save = () => write(KEY, S);

export const site = {
  sub() { return localStorage.getItem('jsub'); },
  store(s) { return read('j_' + s, {}); },
  xp(s, n) { const st = this.store(s), d = new Date(), k = `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; st.xp = (st.xp || 0) + n; st.days = st.days || {}; st.days[k] = (st.days[k] || 0) + n; write('j_' + s, st); },
  miss(q, y) { const st = this.store(q.s); st.mis = st.mis || []; st.hadMis = 1; if (!st.mis.some((m) => m.li === q.li && m.qi === q.qi && !m.gen)) { st.mis.push({ li: q.li, qi: q.qi, y: String(y ?? '').slice(0, 200) }); write('j_' + q.s, st); } },
  fixed(q) { const st = this.store(q.s); if (!st.mis) return; const n = st.mis.length; st.mis = st.mis.filter((m) => !(m.li === q.li && m.qi === q.qi)); if (st.mis.length !== n) write('j_' + q.s, st); },
  open(s, li) { try { localStorage.setItem('jsub', s); } catch { /* */ } location.href = 'index.html' + (li == null ? '' : '#l' + (li + 1)); },
};

export function addCoins(n) { S.coins = Math.max(0, S.coins + n); save(); dispatchEvent(new CustomEvent('coins', { detail: n })); }
