// TES GAYA SINEMATIK BARU (Rumah Mode Darurat, 19 dtk pertama): shot lebih panjang, 3 kalimat dalam 1 shot, reaksi pendengar di frame,
// low angle (Ibu berkuasa), high angle (Asep kecil), Darman di foreground + Ibu masuk dari belakang (kedalaman + pindah fokus), jeda sebelum punchline & tahan reaksi.
import { M, camFromKeys, idle, blinkAt, q, clamp, lerp, ramp } from './motion.js';
import { VIS } from './visemes.js';
export const TOTAL = 600;
const LINES = [["I", 15, 79], ["D", 94, 169], ["I", 181, 306], ["I", 324, 383], ["A", 410, 526]];
const TXT = ["SEP! TANTE OTW! SEPULUH MENIT LAGI!", "YA UDAH, SANTAI AJA, BU.", "SANTAI?! RUMAH KAYAK KAPAL PECAH! MODE DARURAT!", "SEMUA BARANG... MASUKIN KAMAR ASEP!", "BU, ITU KAMAR, BUKAN GUDANG!"];
const speaks = (f, who) => LINES.some(([w, a, b]) => w === who && f >= a - 2 && f <= b + 2);
const talk = (f, who, expr) => { if (!speaks(f, who)) return expr; const v = VIS[f] || 'X'; return v !== 'X' ? expr + '_v' + v : expr; };
export const CARD = 9999;
const SH = [['hook', 0, 88], ['depth', 89, 318], ['lowIbu', 319, 399], ['asep', 400, 532], ['kamarHigh', 533, 600]];
const where = (id) => (['asep', 'kamarHigh'].includes(id) ? 'kamar' : 'rumah');
export const SHOTS = SH.map(([id, a, b]) => ({ id, a, b, light: where(id) === 'kamar' ? 'dalam' : 'pagi' }));
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
export const LIGHTS = {
  dalam: { az: 60, el: 52, sky: '#fff2e0', ground: '#5a4a48', hemi: 1.45, sun: '#ffe8c8', sunI: 2.3, fog: '#e8dcc8', fogNear: 40, fogFar: 260, skyTop: '#6aa8f0', skyHor: '#ffe8d0', sat: 1.12, vig: 0.3, gain: '#fff2e0', shadowExt: 10 },
  pagi: { az: 120, el: 40, sky: '#fff4e0', ground: '#5a4a48', hemi: 1.4, sun: '#fff2d8', sunI: 2.6, fog: '#e8e0c8', fogNear: 40, fogFar: 240, skyTop: '#5aa0f0', skyHor: '#fff0d0', sat: 1.12, vig: 0.26, gain: '#fff6e8', shadowExt: 10 } };
export const lightFor = (S) => ({ ...LIGHTS[S.light] });
const RX = -40, HR = 240, SW = 0.53;
const AS = [RX - 0.2, 0.5, -0.2];
const DF = [HR - 0.45, SW, 2.3];                 // Darman di depan (foreground)
const IB0 = [HR + 1.25, SW, -0.6], IB1 = [HR + 0.35, SW, 0.6], WA = 172, WB = 228; // Ibu jalan masuk dari belakang
const ibPos = (f) => { if (f < 89) return [HR + 0.6, SW, 1.0]; if (f >= 319) return IB1; const t = clamp((f - WA) / (WB - WA)); return [lerp(IB0[0], IB1[0], t), SW, lerp(IB0[2], IB1[2], t)]; };
const K = (pos, look, fov) => ({ pos, look, fov });
const CAMS = {
  hook: [{ f: 0, ...K([HR + 0.75, 1.45, 3.7], [HR + 0.6, 2.15, 1.0], 38) }, { f: 88, ...K([HR + 0.7, 1.5, 3.3], [HR + 0.6, 2.17, 1.0], 37) }],          // low angle, dorong pelan
  depth: [{ f: 0, ...K([HR - 0.2, 1.9, 5.6], [HR - 0.02, 1.85, 1.2], 40) }, { f: 229, ...K([HR - 0.1, 1.88, 4.9], [HR + 0.05, 1.88, 1.0], 40) }],   // foreground Darman, Ibu masuk
  lowIbu: [{ f: 0, ...K([IB1[0] - 0.25, 1.2, IB1[2] + 3.4], [IB1[0], 2.05, IB1[2]], 40) }, { f: 80, ...K([IB1[0] - 0.2, 1.25, IB1[2] + 2.9], [IB1[0], 2.1, IB1[2]], 39) }],
  asep: [{ f: 0, ...K([AS[0] + 0.35, 1.7, AS[2] + 3.4], [AS[0] - 0.1, 1.85, AS[2]], 42) }, { f: 132, ...K([AS[0] + 0.3, 1.72, AS[2] + 2.9], [AS[0] - 0.1, 1.88, AS[2]], 41) }],
  kamarHigh: [{ f: 0, ...K([AS[0] + 0.5, 3.7, AS[2] + 3.4], [AS[0] - 0.35, 0.95, AS[2] - 0.3], 46) }, { f: 67, ...K([AS[0] + 0.45, 3.6, AS[2] + 3.6], [AS[0] - 0.35, 0.95, AS[2] - 0.3], 46) }] };
const KICKS = [{ f: 290, a: 0.04 }, { f: 508, a: 0.05 }];
export const camAt = (f) => { const S = shotAt(f), keys = CAMS[S.id].map((k) => ({ ...k, f: S.a + k.f }));
  const c = camFromKeys(keys, f, { kicks: KICKS, creep: 0 });
  c.pos = [c.pos[0] + q(0.008 * Math.sin(f * 0.043) + 0.004 * Math.sin(f * 0.11), 4), c.pos[1] + q(0.006 * Math.sin(f * 0.057 + 1), 4), c.pos[2]];
  c.flash = f < 6 ? 0.9 * (1 - f / 6) : 0; return c; };
const dist = (a, b_) => Math.hypot(a[0] - b_[0], a[1] - b_[1], a[2] - b_[2]);
export const dofAt = (f) => { const C = camAt(f), id = shotAt(f).id;
  if (id === 'depth') { const dD = dist(C.pos, [DF[0], 2.0, DF[2]]), P = ibPos(f), dI = dist(C.pos, [P[0], 2.0, P[2]]), t = M.smooth(clamp((f - 176) / 26)); return { focus: lerp(dD, dI, t), cinf: 7 }; }
  return { focus: dist(C.pos, C.look), cinf: id === 'kamarHigh' ? 3 : 7 }; };
export const worldAt = () => ({ curtain: 1, night: false, noBig: true, laugh: 0 });

const R = (T, who, o, pos, extra = {}) => ({ key: who + JSON.stringify(o), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], ...extra });
const nod = (f, seed, a = 4) => a * Math.sin(f * 0.07 + seed) + 0.5 * a * Math.sin(f * 0.023 + seed * 2);
const ibPose = (f) => {
  if (f < 89) return { L: f < 34 ? 'hang' : 'cheek', R: 'text', expr: f < 24 ? 'neutral' : 'shock', blink: f > 24 ? 0 : undefined };
  if (f < WA) return { L: 'hang', R: 'text', expr: f < 150 ? 'neutral' : 'squint', facing: -1, look: -1 };
  if (f < WB) { const w = ((f - WA) / 24) % 1; return { L: 'swing', R: 'swing', walk: q(w, 3), facing: -1, look: -1, expr: 'stern', bob: q(0.022 * (0.5 - 0.5 * Math.cos(4 * Math.PI * w)), 3), headTilt: q(3 * Math.sin(2 * Math.PI * (w - 0.12)), 1) }; }
  if (f < 268) return { L: 'hip', R: 'point', expr: 'stern', facing: -1, look: -1 };
  if (f < 319) return { L: 'up', R: 'up', expr: 'shock', shake: f < 300 ? 1 : 0, blink: 0 };
  return { L: 'hip', R: f < 352 ? 'hang' : 'point', expr: f < 352 ? 'squint' : 'stern', headTilt: f < 352 ? -6 : 3 };   // jeda... lalu menunjuk
};
const dmPose = (f) => {
  if (f < 172) return { L: 'text', R: 'text', expr: f < 94 ? 'neutral' : 'smug', koran: 1, headTilt: -4 };
  if (f < 268) return { L: 'text', R: 'text', expr: 'nervous', koran: 1, facing: 1, look: 1 };   // melirik Ibu yang datang
  return { L: 'text', R: 'text', expr: 'shock', koran: 1, blink: 0, facing: 1, look: 1 };          // reaksi "MODE DARURAT"
};
const asPose = (f) => (f < 533 ? { L: 'hang', R: 'hang', expr: f < 490 ? 'stern' : 'shock', headTilt: -5 } : { L: 'hang', R: 'hang', expr: 'sad', headTilt: -10 });
export const actorsAt = (f, T) => {
  const out = [];
  const add = (who, o0, seed, pos, spk) => { const { shake, koran, ...o } = o0, i = idle(f, seed), tl = shake ? q(3 * Math.sin(f * 0.9), 1) : 0;
    out.push(R(T, who, { seed, blink: o.blink ?? blinkAt(f, seed), facing: 0, look: 0, ...o, expr: talk(f, spk, o.expr), bob: q((o.bob || 0) + i.bob, 3), tilt: q((o.tilt || 0) + i.tilt + tl, 1), headTilt: q((o.headTilt || 0) + i.headTilt + nod(f, seed), 1) }, pos, { ground: pos[1] })); };
  const id = shotAt(f).id;
  if (where(id) === 'kamar') add('asepBeberes', asPose(f), 5, AS, 'A');
  else { add('ibuDasterRol', ibPose(f), 6, ibPos(f), 'I'); if (id === 'depth') add('darmanPolo', dmPose(f), 3, DF, 'D'); }
  return out;
};
const FXC = (key, draw, pos, s, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: true, order: 7, ...extra });
const LBL = ['BAJU', 'PIRING', 'SEPATU', '', 'KORAN', 'MAINAN', '', 'SETRIKAAN'];
const KP = [[-0.95, 0, -0.75], [-1.45, 0, -0.55], [-0.95, 0.42, -0.75], [0.75, 0, -0.8], [-1.45, 0.42, -0.55], [0.75, 0.42, -0.8], [-1.2, 0.84, -0.65], [-1.95, 0, -0.4]];
export const fxAt = (f, T) => { const out = [], id = shotAt(f).id;
  if (where(id) === 'kamar') { const n = id === 'kamarHigh' ? 8 : 5;
    for (let i = 0; i < n; i++) { const [dx, dy, dz] = KP[i]; out.push(FXC('k' + i, (p) => T.fxKardus(p, LBL[i]), [AS[0] + dx, AS[1] + dy, AS[2] + dz], 0.5, { order: 5 })); }
    out.push(FXC('kh', (p) => T.fxKardus(p, 'SAPU'), [AS[0], 0.95, AS[2] + 0.45], 0.38, { order: 9 })); return out; }
  if (id === 'depth') out.push(FXC('koran', (p) => T.fxKoran(p), [DF[0] + 0.02, 1.05, DF[2] + 0.3], 0.62, { order: 9 }));
  return out; };

// ---- overlay ----
const pop = (f, a, n = 6) => (f < a ? 0 : q(M.back(clamp((f - a) / n)), 2));
const out_ = (f, b_, n = 5) => q(1 - M.smooth(ramp(f, b_ - n, b_)), 2);
const popk = (f, a, b_) => (f < a || f >= b_ ? 0 : Math.min(pop(f, a), out_(f, b_)));
const JUDGE = [[540, 598, 'KAMAR = GUDANG', '#ffe14a']];
const SPK = { A: ['#5dff8a', 'ASEP'], D: ['#ffb86b', 'PAK DARMAN'], I: ['#ff8ac0', 'IBU'] };
const put = (g, cx, cy, sc, k, fn) => { if (k <= 0.01) return; g.save(); g.translate(cx, cy); g.scale(sc * k, sc * k); g.translate(-300, -500); fn({ g }); g.restore(); };
const font = (g, px, w = 700) => { g.font = `${w} ${px}px Fredoka, sans-serif`; };
const rr = (g, x, y, w, h, r, c) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
const txt = (g, s, x, y, px, c, al = 'center') => { font(g, px); g.fillStyle = c; g.textAlign = al; g.fillText(s, x, y); };
const secLeft = (f) => Math.max(0, Math.round(600 - (f - 15) / 30 * 6));
const timer = (g, f) => { if (f < 15) return; const k = pop(f, 15), s = secLeft(f), urgent = f > 285, blink = urgent && f % 20 < 10;
  g.save(); g.translate(540, f < 89 ? 300 : 245); g.scale(k, k); rr(g, -210, -62, 420, 124, 30, urgent ? (blink ? '#d8322f' : '#8a1a1a') : '#14101a');
  g.strokeStyle = '#ffffff'; g.lineWidth = 6; g.beginPath(); g.roundRect(-210, -62, 420, 124, 30); g.stroke();
  txt(g, '⏰ ' + Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'), 0, 30, 82, '#ffffff'); g.restore();
  if (urgent) { const k2 = pop(f, 285); g.save(); g.translate(540, 345); g.scale(k2, k2); rr(g, -220, -34, 440, 68, 34, blink ? '#ffe14a' : '#ffffff'); txt(g, '🚨 MODE DARURAT 🚨', 0, 16, 44, '#c0302c'); g.restore(); } };
export const overlayAt = (f, g, T) => {
  timer(g, f);
  if (f < 88) put(g, 540, 165, 1.3, popk(f, 0, 88), (p) => T.fxBanner(p, 'TAMU MAU DATANG', '#c0302c', '#ffffff', false, f));
  for (const [a, b_, t, fill] of JUDGE) put(g, 540, 1080, 0.66, popk(f, a, b_), (p) => T.fxJudge(p, t, fill, '#ff5d8f', f));
  for (let n = LINES.length - 1; n >= 0; n--) { const [who, a, b] = LINES[n]; if (f < a - 1 || f > b + 10) continue;
    const W = TXT[n].split(' '), wt = W.map((w) => w.replace(/[^A-Z0-9]/g, '').length + 2), tot = wt.reduce((x, y) => x + y, 0); let acc = 0, idx = 0;
    W.forEach((w, k) => { if (f >= a + (b - a) * acc / tot) idx = k; acc += wt[k]; });
    const [hue, nm] = SPK[who];
    const s0 = Math.floor(idx / 3) * 3, chunk = W.slice(s0, s0 + 3), st0 = a + (b - a) * W.slice(0, s0).reduce((x, w) => x + w.replace(/[^A-Z0-9]/g, '').length + 2, 0) / tot;
    put(g, 540, 1430, 1.75, f < 1 ? 1 : pop(f, st0 - 1, 4), (p) => T.fxBigCap(p, chunk, idx - s0, hue, nm, 1)); break; }
};
