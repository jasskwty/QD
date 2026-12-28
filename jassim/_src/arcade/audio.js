/* محرك الصوت: كل الأصوات تتولّد بالكود (Web Audio API)، بدون ولا ملف */
import { S, save, rand } from './core.js';
let ac, master, dry, wet, noiseBuf, music = null;

function boot() {
  if (ac) return;
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
  ac = new AC();
  const comp = ac.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 5; comp.connect(ac.destination);
  master = ac.createGain(); master.gain.value = S.opt.mute ? 0 : 0.8; master.connect(comp);
  dry = ac.createGain(); dry.connect(master);
  const conv = ac.createConvolver(), len = ac.sampleRate * 1.6, ir = ac.createBuffer(2, len, ac.sampleRate);
  for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2); }
  conv.buffer = ir; wet = ac.createGain(); wet.gain.value = 0.32; wet.connect(conv); conv.connect(master);
  noiseBuf = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const n = noiseBuf.getChannelData(0); for (let i = 0; i < n.length; i++) n[i] = Math.random() * 2 - 1;
}
/* آيفون وآيباد ما يشغلون صوت إلا بعد لمسة */
const wake = () => { boot(); if (ac && ac.state !== 'running') ac.resume().catch(() => {}); };
addEventListener('pointerdown', wake, { capture: true, passive: true });
addEventListener('keydown', wake, { capture: true });
document.addEventListener('visibilitychange', () => { if (!ac) return; document.hidden ? ac.suspend().catch(() => {}) : ac.resume().catch(() => {}); });

const ready = () => ac && ac.state === 'running' && !S.opt.mute;
const T = (d = 0) => ac.currentTime + d;
function env(g, t, a, peak, dur) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + dur); }
function out(node, rev) { node.connect(dry); if (rev) { const s = ac.createGain(); s.gain.value = rev; node.connect(s); s.connect(wet); } }
function tone({ f = 440, to, type = 'sine', d = 0.2, v = 0.2, at = 0, a = 0.005, rev = 0, lp, vib }) {
  const t = T(at), o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(Math.max(20, to), t + d);
  if (vib) { const l = ac.createOscillator(), lg = ac.createGain(); l.frequency.value = vib[0]; lg.gain.value = vib[1]; l.connect(lg); lg.connect(o.frequency); l.start(t); l.stop(t + a + d + 0.05); }
  env(g, t, a, v, d); let n = o; if (lp) { const b = ac.createBiquadFilter(); b.type = 'lowpass'; b.frequency.setValueAtTime(lp[0], t); b.frequency.exponentialRampToValueAtTime(lp[1], t + d); o.connect(b); n = b; }
  n.connect(g); out(g, rev); o.start(t); o.stop(t + a + d + 0.05);
}
function noise({ d = 0.3, v = 0.3, at = 0, a = 0.003, type = 'bandpass', f = 1000, to, q = 1, rev = 0 }) {
  const t = T(at), s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noiseBuf; s.loop = true; b.type = type; b.Q.value = q; b.frequency.setValueAtTime(f, t); if (to) b.frequency.exponentialRampToValueAtTime(to, t + d);
  env(g, t, a, v, d); s.connect(b); b.connect(g); out(g, rev); s.start(t, Math.random()); s.stop(t + a + d + 0.05);
}
/* وتر عود (Karplus-Strong) */
const plucks = new Map();
function pluck(f, at = 0, v = 0.3, rev = 0.5) {
  const k = Math.round(f); let buf = plucks.get(k);
  if (!buf) { const sr = ac.sampleRate, N = Math.round(sr / f), len = sr * 1.3 | 0; buf = ac.createBuffer(1, len, sr); const d = buf.getChannelData(0); let prev = 0; for (let i = 0; i < N; i++) { const x = Math.random() * 2 - 1; prev = d[i] = 0.55 * x + 0.45 * prev; } for (let i = N; i < len; i++) d[i] = 0.4975 * (d[i - N] + d[i - N + 1 > 0 ? i - N + 1 : 0]); plucks.set(k, buf); }
  const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = buf; g.gain.value = v; s.connect(g); out(g, rev); s.start(T(at));
}
/* مقطع ضحك/كلام بمرشحات حنجرة */
function voice(f, at, d, F, v = 0.25) {
  const t = T(at), o = ac.createOscillator(), g = ac.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(f * 1.1, t); o.frequency.exponentialRampToValueAtTime(f * 0.82, t + d); env(g, t, 0.015, v, d);
  F.forEach((x, i) => { const b = ac.createBiquadFilter(); b.type = 'bandpass'; b.frequency.value = x; b.Q.value = 7; const m = ac.createGain(); m.gain.value = [1, 0.6, 0.3][i]; o.connect(b); b.connect(m); m.connect(g); });
  out(g, 0.5); o.start(t); o.stop(t + d + 0.1);
}

const FX = {
  tap() { tone({ f: 520, to: 760, d: 0.06, v: 0.12, type: 'triangle' }); },
  back() { tone({ f: 560, to: 300, d: 0.09, v: 0.12, type: 'triangle' }); },
  select() { tone({ f: 330, d: 0.05, v: 0.16, type: 'square', lp: [1800, 500] }); tone({ f: 495, at: 0.05, d: 0.09, v: 0.14, type: 'square', lp: [2200, 500] }); },
  hmm() { voice(120, 0, 0.32, [300, 900, 2200], 0.28); },
  coin(i = 0) { tone({ f: 988, d: 0.05, v: 0.09, type: 'square', at: i * 0.06 }); tone({ f: 1319, d: 0.2, v: 0.09, type: 'square', at: i * 0.06 + 0.05, rev: 0.2 }); },
  charge() { tone({ f: 120, to: 1400, d: 0.32, v: 0.16, type: 'sawtooth', lp: [400, 6000] }); noise({ f: 500, to: 7000, d: 0.32, v: 0.07 }); },
  laser() { tone({ f: 2100, to: 110, d: 0.34, v: 0.28, type: 'sawtooth', lp: [7000, 500], rev: 0.3 }); tone({ f: 1060, to: 60, d: 0.4, v: 0.22, type: 'square', lp: [4000, 300] }); noise({ f: 6000, to: 400, d: 0.3, v: 0.16 }); },
  hit(p = 1) { tone({ f: 190 * p, to: 42, d: 0.22, v: 0.55, type: 'sine' }); noise({ f: 1700, to: 200, d: 0.16, v: 0.4, type: 'lowpass' }); },
  crit() { this.hit(1.4); [784, 1175, 1568].forEach((f, i) => tone({ f, at: 0.03 * i, d: 0.24, v: 0.12, type: 'square', rev: 0.5 })); },
  hurt() { tone({ f: 300, to: 70, d: 0.3, v: 0.35, type: 'sawtooth', lp: [1500, 200] }); noise({ f: 500, to: 120, d: 0.3, v: 0.4, type: 'lowpass' }); },
  boom() { tone({ f: 130, to: 24, d: 1.2, v: 0.8 }); noise({ f: 3800, to: 70, d: 1.5, v: 0.75, type: 'lowpass', rev: 0.6 }); noise({ f: 900, to: 200, d: 0.5, v: 0.35, at: 0.06 }); for (let i = 0; i < 7; i++) noise({ f: rand(1200, 4000), d: 0.05, v: 0.12, at: 0.45 + i * rand(0.06, 0.14), q: 4 }); },
  snip() { noise({ f: 5200, d: 0.03, v: 0.4, q: 3 }); noise({ f: 3400, d: 0.05, v: 0.35, q: 3, at: 0.05 }); tone({ f: 2600, to: 1500, d: 0.05, v: 0.1, type: 'square', at: 0.05 }); },
  defuse() { [523, 659, 784, 1047].forEach((f, i) => tone({ f, at: i * 0.07, d: 0.22, v: 0.14, type: 'triangle', rev: 0.4 })); },
  tick(hot) { tone({ f: hot ? 1250 : 880, d: 0.035, v: hot ? 0.2 : 0.12, type: 'square', lp: [3000, 1200] }); },
  alarm() { for (let i = 0; i < 3; i++) { tone({ f: 740, at: i * 0.32, d: 0.14, v: 0.17, type: 'square', lp: [2600, 1600] }); tone({ f: 554, at: i * 0.32 + 0.16, d: 0.14, v: 0.17, type: 'square', lp: [2600, 1600] }); } },
  clap() { for (let i = 0; i < 46; i++) { const at = Math.pow(Math.random(), 0.8) * 1.7; noise({ f: rand(900, 2300), d: rand(0.02, 0.06), v: rand(0.05, 0.16), at, q: 1.4, rev: 0.25 }); } for (let i = 0; i < 3; i++) tone({ f: rand(1600, 2100), to: rand(2400, 2900), at: rand(0, 0.7), d: 0.22, v: 0.045, vib: [28, 60] }); },
  crickets() { for (let k = 0; k < 4; k++) for (let i = 0; i < 3; i++) tone({ f: 4300 + (k % 2) * 260, at: k * 0.5 + i * 0.055, d: 0.03, v: 0.06, vib: [90, 300] }); },
  evil() { [0, 0.17, 0.34, 0.51, 0.72].forEach((t, i) => voice(165 - i * 9, t, i === 4 ? 0.42 : 0.12, [720, 1150, 2500], 0.38)); },
  caw() { [0, 0.24].forEach((t) => { tone({ f: 620, to: 390, at: t, d: 0.17, v: 0.13, type: 'sawtooth', lp: [2600, 900], vib: [55, 130] }); noise({ f: 1500, to: 900, at: t, d: 0.16, v: 0.12, q: 2 }); }); },
  objection() { noise({ f: 300, to: 5500, d: 0.16, v: 0.3 }); [98, 147, 196, 294].forEach((f) => tone({ f, at: 0.14, d: 0.9, v: 0.14, type: 'sawtooth', lp: [5000, 400], rev: 0.6 })); tone({ f: 80, to: 32, at: 0.14, d: 0.5, v: 0.6 }); },
  gavel() { [0, 0.24].forEach((t) => { tone({ f: 260, to: 120, at: t, d: 0.09, v: 0.5, type: 'triangle' }); noise({ f: 1500, d: 0.04, v: 0.4, at: t, q: 1, rev: 0.5 }); }); },
  whoosh() { noise({ f: 300, to: 2600, d: 0.22, v: 0.16, a: 0.08 }); },
  freeze() { [2093, 2637, 3136, 3951].forEach((f, i) => tone({ f, at: i * 0.05, d: 0.7, v: 0.05, rev: 0.9 })); noise({ f: 8000, to: 3000, d: 0.6, v: 0.06, rev: 0.5 }); },
  ambush() { [220, 233, 311].forEach((f) => tone({ f, d: 1, v: 0.12, type: 'sawtooth', lp: [2800, 300], rev: 0.6 })); tone({ f: 60, to: 36, d: 0.8, v: 0.6 }); },
  win() { const m = [[523, 0], [659, 0.12], [784, 0.24], [1047, 0.36], [784, 0.54], [1047, 0.66]]; m.forEach(([f, t], i) => { tone({ f, at: t, d: i === 5 ? 0.9 : 0.16, v: 0.16, type: 'square', lp: [3800, 1400], rev: 0.4 }); tone({ f: f / 2, at: t, d: i === 5 ? 0.9 : 0.16, v: 0.14, type: 'triangle' }); }); },
  lose() { [392, 370, 349, 277].forEach((f, i) => tone({ f, at: i * 0.24, d: i === 3 ? 0.9 : 0.2, v: 0.2, type: 'sawtooth', lp: [1300, 400], vib: i === 3 ? [5, 9] : null, rev: 0.3 })); },
  static_() { noise({ f: 2400, d: 0.35, v: 0.13, q: 0.6 }); tone({ f: 900, to: 2100, d: 0.3, v: 0.03 }); },
  step() { noise({ f: rand(260, 420), to: 120, d: 0.05, v: 0.1, type: 'lowpass' }); noise({ f: rand(2600, 3600), d: 0.02, v: 0.025 }); },
  jump() { tone({ f: 260, to: 720, d: 0.2, v: 0.16, type: 'triangle' }); noise({ f: 500, to: 3200, d: 0.2, v: 0.08, a: 0.03 }); },
  land() { tone({ f: 120, to: 48, d: 0.12, v: 0.32 }); noise({ f: 900, to: 180, d: 0.1, v: 0.16, type: 'lowpass' }); },
  slide() { noise({ f: 1500, to: 420, d: 0.55, v: 0.2, a: 0.03, q: 0.8 }); noise({ f: 5200, to: 2600, d: 0.45, v: 0.05 }); },
  lane() { noise({ f: 700, to: 2400, d: 0.11, v: 0.07, a: 0.03 }); },
  gold(n = 0) { const k = Math.pow(2, [0, 2, 4, 7, 9, 12, 14, 16][Math.min(7, n)] / 12); tone({ f: 988 * k, d: 0.05, v: 0.07, type: 'square' }); tone({ f: 1319 * k, at: 0.045, d: 0.15, v: 0.07, type: 'square', rev: 0.15 }); },
  magnet() { tone({ f: 180, to: 520, d: 0.7, v: 0.14, type: 'sawtooth', lp: [600, 3200], vib: [14, 60] }); [659, 988, 1319].forEach((f, i) => tone({ f, at: 0.1 + i * 0.08, d: 0.3, v: 0.09, type: 'triangle', rev: 0.5 })); },
  jet() { noise({ f: 200, to: 2400, d: 1.3, v: 0.4, a: 0.15, type: 'lowpass', rev: 0.3 }); tone({ f: 70, to: 260, d: 1.1, v: 0.26, type: 'sawtooth', lp: [300, 1600] }); },
  boost() { tone({ f: 160, to: 1900, d: 0.7, v: 0.16, type: 'sawtooth', lp: [500, 7000], rev: 0.4 }); noise({ f: 400, to: 8000, d: 0.8, v: 0.2, a: 0.1 }); tone({ f: 90, to: 40, d: 0.5, v: 0.5 }); },
  gateOk() { [659, 831, 988, 1319, 1661].forEach((f, i) => { tone({ f, at: i * 0.055, d: 0.35, v: 0.13, type: 'square', lp: [4200, 1200], rev: 0.5 }); tone({ f: f * 2, at: i * 0.055, d: 0.2, v: 0.04, rev: 0.6 }); }); },
  gateNo() { tone({ f: 170, to: 38, d: 0.55, v: 0.6, type: 'sawtooth', lp: [1600, 120] }); for (let i = 0; i < 9; i++) tone({ f: rand(1800, 5200), at: rand(0, 0.3), d: rand(0.05, 0.22), v: 0.05, type: 'triangle', rev: 0.5 }); noise({ f: 4200, to: 300, d: 0.5, v: 0.4 }); },
  crash() { tone({ f: 150, to: 36, d: 0.35, v: 0.65 }); noise({ f: 2600, to: 160, d: 0.38, v: 0.5, type: 'lowpass' }); [410, 623, 1130].forEach((f) => tone({ f, d: 0.32, v: 0.06, type: 'square', lp: [3500, 400], rev: 0.4 })); },
  smash() { noise({ f: 3400, to: 300, d: 0.25, v: 0.3 }); tone({ f: 240, to: 60, d: 0.2, v: 0.4 }); },
  meteor() { tone({ f: 95, to: 26, d: 0.7, v: 0.5 }); noise({ f: 1400, to: 90, d: 0.7, v: 0.34, type: 'lowpass', rev: 0.5 }); },
  storm() { noise({ f: 260, to: 900, d: 2.2, v: 0.22, a: 0.7, q: 0.7, rev: 0.6 }); noise({ f: 700, to: 240, d: 2, v: 0.12, a: 0.9, at: 0.5, q: 1.2 }); },
  golden() { [523, 659, 784, 1047, 1319, 1568].forEach((f, i) => tone({ f, at: i * 0.09, d: 0.6, v: 0.1, type: 'triangle', rev: 0.9 })); },
  shield() { [392, 587, 784].forEach((f, i) => tone({ f, to: f * 1.5, at: i * 0.05, d: 0.45, v: 0.12, type: 'triangle', rev: 0.7 })); noise({ f: 3000, to: 6500, d: 0.4, v: 0.05 }); },
  block() { tone({ f: 880, to: 220, d: 0.35, v: 0.24, type: 'triangle', rev: 0.6 }); for (let i = 0; i < 8; i++) tone({ f: rand(2200, 6000), at: rand(0, 0.25), d: rand(0.05, 0.2), v: 0.05, type: 'triangle', rev: 0.6 }); },
  dice() { for (let i = 0; i < 7; i++) { const at = i * 0.075 + rand(0, 0.03); noise({ f: rand(1500, 2800), d: 0.03, v: 0.3, at, q: 3 }); tone({ f: rand(300, 460), to: 180, at, d: 0.04, v: 0.12, type: 'triangle' }); } },
  hop() { tone({ f: 420, to: 640, d: 0.07, v: 0.12, type: 'triangle' }); },
  climb(i = 0) { tone({ f: 440 * Math.pow(2, i / 6), d: 0.12, v: 0.13, type: 'square', lp: [3000, 900] }); },
  hiss() { noise({ f: 6500, to: 3800, d: 0.7, v: 0.2, a: 0.05, q: 0.8 }); tone({ f: 520, to: 90, at: 0.15, d: 0.7, v: 0.16, type: 'sawtooth', lp: [1500, 300], vib: [9, 40] }); },
  flip() { tone({ f: 500, to: 900, d: 0.06, v: 0.12, type: 'triangle' }); noise({ f: 3200, d: 0.03, v: 0.12, q: 2 }); },
  bank() { for (let i = 0; i < 6; i++) this.coin(i * 0.9); [784, 1047, 1319].forEach((f, i) => tone({ f, at: 0.1 + i * 0.08, d: 0.4, v: 0.1, type: 'triangle', rev: 0.5 })); },
  star(i = 0) { tone({ f: [659, 831, 988][i] || 988, d: 0.4, v: 0.18, type: 'triangle', rev: 0.6 }); tone({ f: ([659, 831, 988][i] || 988) * 2, d: 0.3, v: 0.07, rev: 0.6 }); },
};
export const sfx = new Proxy(FX, { get: (t, k) => (...a) => { if (!ready()) return; try { t[k].apply(t, a); } catch { /* الصوت مو سبب نوقف اللعبة */ } } });

/* ثرثرة الشخصيات: صوت خفيف لكل حرف */
export function blip(who) { if (!ready()) return; const c = { fan: [290, [640, 1200, 2400]], det: [135, [420, 950, 2200]], evil: [178, [560, 1500, 2700]], a: [150, [500, 1050, 2300]], b: [235, [650, 1400, 2500]] }[who]; if (c) voice(c[0] * rand(0.88, 1.16), 0, 0.045, c[1], 0.11); }

/* ---------- موسيقى: مقام حجاز على العود، وتوتر يتسارع مع العد التنازلي ---------- */
const HJ = [146.8, 155.6, 185, 196, 220, 233.1, 261.6, 293.7, 311.1, 370];
const HUB = [0, -1, 2, 3, 4, -1, 3, 2, 1, -1, 2, 0, -1, 4, 5, 4, 7, -1, 6, 5, 4, -1, 3, 4, 2, -1, 3, 2, 1, 2, 0, -1];
export const setTension = (v) => { if (music) music.tension = v; };
export function playMusic(kind) {
  if (music && music.kind === kind) return; stopMusic(); music = { kind, step: 0, next: 0, tension: 0 };
  music.id = setInterval(() => {
    if (!ready() || !music) return; const m = music; if (m.next < ac.currentTime) m.next = ac.currentTime + 0.05;
    while (m.next < ac.currentTime + 0.25) {
      const at = m.next - ac.currentTime, i = m.step++;
      if (m.kind === 'hub') { const n = HUB[i % HUB.length]; if (n >= 0) pluck(HJ[n], at, 0.16, 0.7); if (i % 8 === 0) tone({ f: 73.4, at, d: 0.5, v: 0.1, type: 'triangle' }); if (i % 8 === 4 || i % 8 === 6) noise({ f: 900, d: 0.03, v: 0.035, at, q: 2 }); m.next += 0.24; }
      else if (m.kind === 'battle') { const b = [0, 0, 3, 0, 4, 0, 3, 1][i % 8]; tone({ f: HJ[b] / 2, at, d: 0.11, v: 0.13, type: 'square', lp: [900, 260] }); if (i % 4 === 0) tone({ f: 120, to: 42, at, d: 0.12, v: 0.3 }); if (i % 4 === 2) noise({ f: 2200, d: 0.05, v: 0.08, at }); if (i % 16 === 14) pluck(HJ[7], at, 0.12); if (i % 16 === 15) pluck(HJ[8], at, 0.12); m.next += 0.17 - m.tension * 0.035; }
      else if (m.kind === 'run') { /* دربكة سريعة + عود + باص، ويزيد الإيقاع مع السرعة */ const k = i % 16, bar = (i >> 4) % 4, root = [0, 0, 3, 1][bar]; if ([0, 6, 10].includes(k)) tone({ f: 128, to: 46, at, d: 0.13, v: 0.34 }); if ([4, 12].includes(k)) noise({ f: 1900, d: 0.07, v: 0.13, at, q: 0.8, rev: 0.15 }); if (k % 2) noise({ f: 7200, d: 0.018, v: 0.03, at }); if (k % 4 === 2 || k % 8 === 7) tone({ f: HJ[root] / 2, at, d: 0.12, v: 0.14, type: 'square', lp: [700, 220] }); if (k === 0) tone({ f: HJ[root] / 2, at, d: 0.2, v: 0.16, type: 'square', lp: [900, 200] }); const r = [4, -1, 5, 4, -1, 3, 2, -1, 3, -1, 4, 2, -1, 1, 0, -1, 7, -1, 8, 7, -1, 5, 4, -1, 5, 6, -1, 5, 4, 3, 2, -1][i % 32]; if (r >= 0 && ((i >> 6) & 1 || bar > 1)) pluck(HJ[r], at, 0.12, 0.4); m.next += 0.118 - m.tension * 0.022; }
      else if (m.kind === 'bomb') { tone({ f: i % 2 ? 55 : 58.3, at, d: 0.16, v: 0.16 + m.tension * 0.1, type: 'sawtooth', lp: [300 + m.tension * 900, 120] }); if (m.tension > 0.5 && i % 2 === 0) tone({ f: 311 + m.tension * 160, at, d: 0.05, v: 0.05 }); m.next += 0.42 - m.tension * 0.27; }
      else if (m.kind === 'court') { const n = [0, 2, 4, 2, 5, 4, 2, 1][i % 8]; tone({ f: HJ[n], at, d: 0.2, v: 0.06, type: 'triangle', rev: 0.4 }); if (i % 8 === 0) tone({ f: 73.4, at, d: 0.7, v: 0.12, type: 'sawtooth', lp: [400, 150] }); if (i % 2) noise({ f: 6000, d: 0.02, v: 0.03, at }); m.next += 0.25; }
      else { const n = [0, 4, 2, 5][(i >> 2) % 4]; if (i % 4 === 0) pluck(HJ[n], at, 0.07, 0.9); m.next += 0.5; }
    }
  }, 80);
}
export function stopMusic() { if (music) { clearInterval(music.id); music = null; } }
export function toggleMute() { S.opt.mute = !S.opt.mute; save(); boot(); if (master) master.gain.setTargetAtTime(S.opt.mute ? 0 : 0.8, ac.currentTime, 0.02); if (S.opt.mute && window.speechSynthesis) speechSynthesis.cancel(); return S.opt.mute; }
