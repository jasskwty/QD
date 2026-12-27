/* محرك المؤثرات: زمن بطيء (Hitstop)، نوابض (Springs)، اهتزاز كاميرا، وجزيئات على Canvas واحد */
import { REDUCED, rand, clamp } from './core.js';
let cv, cx, W = 0, H = 0, D = 1, last = 0, on = false, trauma = 0, cam = null, scale = 1, stopUntil = 0, slowUntil = 0, slowV = 1, shaken = false;
const P = [], beams = [], springs = new Set(), LIMIT = 520;

export function initFx(canvas) { cv = canvas; cx = cv.getContext('2d'); resize(); addEventListener('resize', resize); }
function resize() { D = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight; cv.width = W * D; cv.height = H * D; }
export const setCamera = (n) => { if (cam) cam.style.transform = ''; cam = n; };
function run() { if (!on) { on = true; last = performance.now(); requestAnimationFrame(frame); } }

function frame(now) {
  let raw = Math.min(0.05, (now - last) / 1000); last = now;
  scale = now < stopUntil ? 0.02 : now < slowUntil ? slowV : Math.min(1, scale + raw * 5);
  document.documentElement.classList.toggle('hitstop', now < stopUntil);
  const dt = raw * scale;
  for (const s of springs) s.step(dt);
  if (cam) {
    trauma = Math.max(0, trauma - raw * 1.7); const k = trauma * trauma;
    if (k > 0.0005) { shaken = true; const t = now / 1000; cam.style.transform = `translate3d(${(Math.sin(t * 71) + Math.sin(t * 43)) * 13 * k}px,${(Math.sin(t * 59 + 1) + Math.sin(t * 83)) * 11 * k}px,0) rotate(${Math.sin(t * 37) * 1.7 * k}deg)`; }
    else if (shaken) { shaken = false; cam.style.transform = ''; }
  }
  cx.setTransform(D, 0, 0, D, 0, 0); cx.clearRect(0, 0, W, H);
  for (let i = beams.length - 1; i >= 0; i--) { const b = beams[i]; b.t += dt; if (b.t >= b.d) beams.splice(i, 1); else drawBeam(b); }
  for (let i = P.length - 1; i >= 0; i--) {
    const p = P[i]; p.t += dt; if (p.t < 0) continue; if (p.t >= p.d) { P[i] = P[P.length - 1]; P.pop(); continue; }
    p.vy += p.g * dt; const f = Math.pow(p.f, dt * 60); p.vx *= f; p.vy *= f; p.x += p.vx * dt; p.y += p.vy * dt; p.r += p.vr * dt; draw(p, p.t / p.d);
  }
  cx.globalAlpha = 1; cx.globalCompositeOperation = 'source-over';
  let busy = P.length || beams.length || trauma > 0 || scale < 1; if (!busy) for (const s of springs) if (!s.rest) { busy = true; break; }
  if (busy) requestAnimationFrame(frame); else { on = false; document.documentElement.classList.remove('hitstop'); }
}
function draw(p, k) {
  const a = p.k === 'smoke' ? Math.sin(Math.PI * Math.min(1, k * 1.15 + 0.08)) * 0.75 : k < 0.7 ? 1 : 1 - (k - 0.7) / 0.3; cx.globalAlpha = clamp(a, 0, 1); cx.fillStyle = p.c;
  switch (p.k) {
    case 'spark': { cx.globalCompositeOperation = 'lighter'; const l = Math.hypot(p.vx, p.vy) || 1, n = Math.min(34, l * 0.045), ux = p.vx / l, uy = p.vy / l; cx.strokeStyle = p.c; cx.lineWidth = p.s * (1 - k); cx.lineCap = 'round'; cx.beginPath(); cx.moveTo(p.x, p.y); cx.lineTo(p.x - ux * n, p.y - uy * n); cx.stroke(); cx.globalCompositeOperation = 'source-over'; break; }
    case 'ring': cx.strokeStyle = p.c; cx.lineWidth = p.w * (1 - k); cx.globalAlpha = 1 - k; cx.beginPath(); cx.arc(p.x, p.y, p.s * (1 - Math.pow(1 - k, 3)), 0, 7); cx.stroke(); break;
    case 'smoke': { const r = p.s * (0.45 + k * 0.9); cx.beginPath(); cx.arc(p.x, p.y, r, 0, 7); cx.fill(); cx.globalAlpha *= 0.35; cx.fillStyle = '#fff'; cx.beginPath(); cx.arc(p.x - r * 0.25, p.y - r * 0.3, r * 0.5, 0, 7); cx.fill(); break; }
    case 'chunk': case 'conf': cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r); if (p.k === 'conf') cx.scale(1, Math.cos(p.r * 2.3)); if (p.k === 'chunk') { cx.beginPath(); cx.moveTo(-p.s, -p.s * 0.5); cx.lineTo(p.s * 0.3, -p.s); cx.lineTo(p.s, p.s * 0.2); cx.lineTo(-p.s * 0.2, p.s); cx.closePath(); cx.fill(); cx.lineWidth = 2.5; cx.strokeStyle = '#1a1230'; cx.stroke(); } else cx.fillRect(-p.s, -p.s * 0.55, p.s * 2, p.s * 1.1); cx.restore(); break;
    case 'coin': { const w = Math.abs(Math.cos(p.r)) * p.s; cx.beginPath(); cx.ellipse(p.x, p.y, w + 1, p.s, 0, 0, 7); cx.fillStyle = '#ffc62e'; cx.fill(); cx.lineWidth = 2.5; cx.strokeStyle = '#7a4300'; cx.stroke(); cx.beginPath(); cx.ellipse(p.x, p.y, w * 0.5, p.s * 0.55, 0, 0, 7); cx.strokeStyle = '#fff2b0'; cx.stroke(); break; }
    case 'feather': cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r); cx.beginPath(); cx.moveTo(-p.s, 0); cx.quadraticCurveTo(0, -p.s * 0.6, p.s, 0); cx.quadraticCurveTo(0, p.s * 0.6, -p.s, 0); cx.fill(); cx.strokeStyle = '#6d5a94'; cx.lineWidth = 1.5; cx.beginPath(); cx.moveTo(-p.s, 0); cx.lineTo(p.s, 0); cx.stroke(); cx.restore(); break;
    case 'text': { const s = p.s * (k < 0.12 ? 0.4 + (k / 0.12) * 0.9 : k < 0.2 ? 1.3 - ((k - 0.12) / 0.08) * 0.3 : 1); cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r); cx.font = `${s}px Lalezar, Rubik, sans-serif`; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.direction = 'rtl'; cx.lineJoin = 'round'; cx.lineWidth = s * 0.24; cx.strokeStyle = '#1a1230'; cx.strokeText(p.txt, 0, 0); cx.fillText(p.txt, 0, 0); cx.restore(); break; }
    default: cx.beginPath(); cx.arc(p.x, p.y, p.s * (1 - k * 0.6), 0, 7); cx.fill();
  }
}
function drawBeam(b) {
  const k = b.t / b.d, grow = clamp(k / 0.16, 0, 1), fade = k > 0.55 ? 1 - (k - 0.55) / 0.45 : 1, x2 = b.x1 + (b.x2 - b.x1) * grow, y2 = b.y1 + (b.y2 - b.y1) * grow, w = b.w * fade * (0.9 + 0.1 * Math.sin(b.t * 90));
  cx.save(); cx.globalCompositeOperation = 'lighter'; cx.lineCap = 'round';
  for (const [m, c, a] of [[3.4, b.c, 0.16], [2.1, b.c, 0.3], [1.15, b.c, 0.95], [0.5, '#ffffff', 1]]) { cx.globalAlpha = a * fade; cx.strokeStyle = c; cx.lineWidth = w * m; cx.beginPath(); cx.moveTo(b.x1, b.y1); cx.lineTo(x2, y2); cx.stroke(); }
  const g = cx.createRadialGradient(x2, y2, 0, x2, y2, w * 5); g.addColorStop(0, '#fff'); g.addColorStop(0.3, b.c); g.addColorStop(1, 'rgba(0,0,0,0)'); cx.globalAlpha = fade * 0.85; cx.fillStyle = g; cx.beginPath(); cx.arc(x2, y2, w * 5, 0, 7); cx.fill(); cx.restore();
}
function add(o) { if (P.length >= LIMIT && o.k !== 'text') return; P.push(Object.assign({ k: 'dot', x: 0, y: 0, vx: 0, vy: 0, g: 0, f: 1, t: 0, d: 1, s: 6, r: 0, vr: 0, c: '#fff' }, o)); }
const N = (n) => Math.round(REDUCED ? n * 0.35 : n);
const burst = (n, x, y, lo, hi, fn) => { for (let i = 0; i < N(n); i++) { const a = rand(0, 6.283), v = rand(lo, hi); add(fn(Math.cos(a) * v, Math.sin(a) * v, x, y)); } run(); };

export const fx = {
  shake(v = 0.5) { if (REDUCED) return; trauma = Math.min(1, trauma + v); run(); },
  stop(ms = 90) { if (REDUCED) return; stopUntil = performance.now() + ms; run(); },
  slow(v = 0.2, ms = 700) { if (REDUCED) return; slowV = v; slowUntil = performance.now() + ms; run(); },
  beam(x1, y1, x2, y2, c = '#39e6ff', w = 13) { beams.push({ x1, y1, x2, y2, c, w, t: 0, d: 0.42 }); run(); },
  sparks(x, y, c = ['#fff6c2', '#ffc62e', '#ff7a3d'], n = 26, pow = 640) { burst(n, x, y, pow * 0.25, pow, (vx, vy, X, Y) => ({ k: 'spark', x: X, y: Y, vx, vy, g: 700, f: 0.965, d: rand(0.35, 0.8), s: rand(3, 6), c: c[(Math.random() * c.length) | 0] })); },
  chunks(x, y, c, n = 16, pow = 560) { burst(n, x, y, pow * 0.3, pow, (vx, vy, X, Y) => ({ k: 'chunk', x: X, y: Y, vx, vy: vy - 220, g: 1500, f: 0.99, d: rand(0.8, 1.5), s: rand(6, 17), r: rand(0, 6), vr: rand(-9, 9), c: c[(Math.random() * c.length) | 0] })); },
  ring(x, y, c = '#fff', s = 170, w = 16) { add({ k: 'ring', x, y, c, s, w, d: 0.5 }); run(); },
  smoke(x, y, n = 14, c = ['#3b3444', '#574e63', '#776d80'], size = 60) { burst(n, x, y, 20, 240, (vx, vy, X, Y) => ({ k: 'smoke', x: X + vx * 0.2, y: Y + vy * 0.2, vx, vy: vy - 70, g: -60, f: 0.95, d: rand(0.9, 2), s: rand(size * 0.4, size), c: c[(Math.random() * c.length) | 0], t: -rand(0, 0.15) })); },
  ash(n = 60) { for (let i = 0; i < N(n); i++) add({ k: 'dot', x: rand(0, W), y: rand(-H * 0.5, -10), vx: rand(-20, 20), vy: rand(60, 170), d: rand(3, 6), s: rand(1.5, 4.5), c: ['#28222e', '#4c4454', '#ff7a3d'][(Math.random() * 3) | 0] }); run(); },
  feathers(x, y, n = 16) { burst(n, x, y, 80, 420, (vx, vy, X, Y) => ({ k: 'feather', x: X, y: Y, vx, vy: vy - 120, g: 260, f: 0.95, d: rand(1.2, 2.2), s: rand(9, 20), r: rand(0, 6), vr: rand(-4, 4), c: '#2b2145' })); },
  confetti(n = 110) { const C = ['#ffc62e', '#ff4f5e', '#26c6a6', '#4b8bff', '#fff', '#c56bff']; for (let i = 0; i < N(n); i++) { const L = i % 2; add({ k: 'conf', x: L ? -10 : W + 10, y: H * rand(0.45, 0.8), vx: (L ? 1 : -1) * rand(180, 900), vy: rand(-1150, -420), g: 1050, f: 0.985, d: rand(1.8, 3.2), s: rand(5, 10), r: rand(0, 6), vr: rand(-8, 8), c: C[i % C.length], t: -rand(0, 0.35) }); } run(); },
  firework(x, y) { const c = ['#ffc62e', '#ff4f5e', '#39e6ff', '#7dff8a'][(Math.random() * 4) | 0]; this.ring(x, y, c, 110, 7); this.sparks(x, y, [c, '#fff'], 34, 520); },
  coins(x, y, n = 10) { burst(n, x, y, 120, 420, (vx, vy, X, Y) => ({ k: 'coin', x: X, y: Y, vx, vy: vy - 380, g: 1500, f: 0.99, d: rand(0.8, 1.3), s: rand(9, 14), r: rand(0, 6), vr: rand(6, 14) })); },
  num(x, y, txt, c = '#fff', s = 54) { add({ k: 'text', x: clamp(x, 60, W - 60), y, txt, c, s, vx: rand(-40, 40), vy: -230, g: 190, f: 0.97, d: 1.05, r: rand(-0.12, 0.12) }); run(); },
  flash(c = '#fff', ms = 260) { const f = document.createElement('div'); f.className = 'flash'; f.style.cssText = `background:${c};--fd:${ms}ms;--fo:${REDUCED ? 0.25 : 1}`; document.body.append(f); f.addEventListener('animationend', () => f.remove()); },
  clear() { P.length = 0; beams.length = 0; },
};

/* نابض: يحرك عنصر (x,y,scaleX,scaleY,rot) بفيزياء حقيقية ويتأثر بالزمن البطيء */
export class Spring {
  constructor(node, k = 230, c = 15) { this.n = node; this.k = k; this.c = c; this.v = { x: 0, y: 0, sx: 1, sy: 1, r: 0 }; this.to = { ...this.v }; this.vel = { x: 0, y: 0, sx: 0, sy: 0, r: 0 }; this.rest = true; springs.add(this); }
  set(t) { Object.assign(this.to, t); this.rest = false; run(); return this; }
  jump(t) { Object.assign(this.v, t); this.rest = false; run(); return this; }
  kick(t) { for (const i in t) this.vel[i] += t[i]; this.rest = false; run(); return this; }
  step(dt) {
    if (this.rest) return; if (!this.n.isConnected && this.was) { springs.delete(this); return; } if (this.n.isConnected) this.was = 1;
    let e = 0; const n = Math.max(1, Math.ceil(dt / 0.008)), h = dt / n;
    for (const i in this.v) { for (let j = 0; j < n; j++) { this.vel[i] += (-this.k * (this.v[i] - this.to[i]) - this.c * this.vel[i]) * h; this.v[i] += this.vel[i] * h; } const w = i === 'x' || i === 'y' ? 1 : 100; e += Math.abs(this.v[i] - this.to[i]) * w + Math.abs(this.vel[i]) * w * 0.05; }
    if (e < 0.15) { this.v = { ...this.to }; this.rest = true; } const v = this.v; this.n.style.transform = `translate3d(${v.x.toFixed(2)}px,${v.y.toFixed(2)}px,0) rotate(${v.r.toFixed(2)}deg) scale(${v.sx.toFixed(3)},${v.sy.toFixed(3)})`;
  }
}
export const center = (n, fy = 0.5) => { const r = n.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height * fy]; };
