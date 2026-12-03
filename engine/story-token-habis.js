// "Mati Lampu, Ternyata Token Habis" (gaya sinematik baru) -- mati lampu, HP Asep 3%, Darman bangga lilin 2009 (bengkok kayak pisang),
// Mang Ujang: "cuma rumah ini yang gelap" -> token habis 3 hari, bunyi tit-tit dikira "jangkrik digital" -> beli token pakai HP (1%, mati) -> lilin patah: "pisangnya patah".
// Set baru "gang malam" di main.js (worldAt gang:1): tetangga terang, No.17 gelap, meteran token dengan LED. Kegelapan + cahaya HP/lilin digambar di overlay (darkness()).
// Kostum baru: asepPiyama, darmanSarungIjo, ibuHandukKepala. FX baru: fxLilin.
import { M, camFromKeys, idle, blinkAt, q, clamp, lerp, ramp } from './motion.js';
import { VIS } from './visemes.js';
export const TOTAL = 1585;
const LINES = [["A", 15, 107], ["I", 122, 211], ["D", 229, 390], ["A", 400, 465], ["U", 483, 596], ["I", 623, 711], ["D", 735, 883], ["I", 895, 982], ["D", 1003, 1179], ["I", 1212, 1274], ["A", 1286, 1366], ["D", 1396, 1464], ["A", 1491, 1551]];
const TXT = ["MATI LAMPU... HP AKU TIGA PERSEN.", "SEP! MATIIN HP! HEMAT BATERAI BUAT SENTER!", "TENANG. BAPAK UDAH SIAPIN LILIN... DARI TAHUN DUA RIBU SEMBILAN.", "PAK, LILINNYA UDAH BENGKOK KAYAK PISANG.", "BU, SATU GANG TERANG SEMUA. CUMA RUMAH INI YANG GELAP.",
  "PAK... TOKEN LISTRIK UDAH DIISI BELUM?", "OH... YANG BUNYI TIT-TIT DARI HARI SENIN ITU... TOKEN?", "TIGA HARI, PAK?! BAPAK KIRA ITU BUNYI APA?!", "BAPAK KIRA... JANGKRIK. JANGKRIK ZAMAN SEKARANG KAN UDAH DIGITAL.", "SEP! BELI TOKEN SEKARANG!",
  "BU... BELINYA PAKAI HP.", "TENANG. MASIH ADA LILIN.", "...PISANGNYA PATAH, PAK."];
const speaks = (f, who) => LINES.some(([w, a, b]) => w === who && f >= a - 2 && f <= b + 2);
const talk = (f, who, expr) => { if (!speaks(f, who)) return expr; const v = VIS[f] || 'X'; return v !== 'X' ? expr + '_v' + v : expr; };
export const CARD = 1545;
const HPOFF = 1372, BREAK = 1470;
const SH = [['hp', 0, 218], ['teras', 219, 398], ['lilinFG', 399, 475], ['gang', 476, 616], ['ibuCuriga', 617, 725], ['darman', 726, 890], ['lowIbu', 891, 990], ['darmanCU', 991, 1185],
  ['reaksi', 1186, 1280], ['hp2', 1281, 1385], ['lilinCU', 1386, 1585]];
const where = (id) => (id.startsWith('hp') ? 'kamar' : 'rumah');
export const SHOTS = SH.map(([id, a, b]) => ({ id, a, b, light: where(id) === 'kamar' ? 'gelap' : 'malam' }));
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
export const LIGHTS = {
  gelap: { az: 60, el: 50, sky: '#6a78b8', ground: '#2a2638', hemi: 0.8, sun: '#c8d0ff', sunI: 1.2, fog: '#10142a', fogNear: 30, fogFar: 160, skyTop: '#060a24', skyHor: '#1a2448', sat: 1.0, vig: 0.45, gain: '#dfe4ff', shadowExt: 9 },
  malam: { az: 60, el: 45, sky: '#7a88c8', ground: '#2a2638', hemi: 0.95, sun: '#ffd8a8', sunI: 1.7, fog: '#141c3a', fogNear: 30, fogFar: 160, skyTop: '#060a24', skyHor: '#22305e', sat: 1.05, vig: 0.42, gain: '#eee8ff', shadowExt: 9 } };
export const lightFor = (S) => ({ ...LIGHTS[S.light] });
const RX = -40, HR = 240, SW = 0.53;
const AK = [RX - 0.2, 0.5, -0.2];
const AS = [HR - 0.25, SW, 1.0], DM = [HR + 0.45, SW, 1.05], IB = [HR + 1.15, SW, 0.95];
const UJ0 = HR + 5.2, UJ1 = HR + 2.9, UJZ = 2.5, UJA = 478, UJB = 540;
const ujX = (f) => lerp(UJ0, UJ1, clamp((f - UJA) / (UJB - UJA)));
const LIL = [DM[0] + 0.32, 1.5, DM[2] + 0.28]; // lilin di tangan Darman
const K = (pos, look, fov) => ({ pos, look, fov });
const cuH = (P, h, d, side, fov = 40) => [{ f: 0, ...K([P[0] + side, h, P[2] + d], [P[0], h + 0.05, P[2]], fov) }, { f: 150, ...K([P[0] + side * 0.85, h, P[2] + d * 0.88], [P[0], h + 0.06, P[2]], fov) }];
const CAMS = {
  hp: [{ f: 0, ...K([AK[0] + 0.15, 1.6, AK[2] + 2.6], [AK[0], 2.0, AK[2]], 38) }, { f: 218, ...K([AK[0] + 0.1, 1.65, AK[2] + 2.15], [AK[0], 2.02, AK[2]], 37) }],
  hp2: [{ f: 0, ...K([AS[0] + 0.1, 1.65, AS[2] + 2.5], [AS[0], 2.0, AS[2]], 38) }, { f: 104, ...K([AS[0] + 0.05, 1.68, AS[2] + 2.1], [AS[0], 2.02, AS[2]], 37) }],
  teras: [{ f: 0, ...K([HR + 0.45, 4.0, 7.6], [HR + 0.45, 1.25, 1.0], 46) }, { f: 179, ...K([HR + 0.45, 3.5, 6.6], [HR + 0.45, 1.4, 1.0], 44) }],     // high angle: keluarga kecil di rumah gelap
  lilinFG: [{ f: 0, ...K([HR + 1.0, 1.65, 2.7], [HR + 0.05, 1.85, 1.0], 44) }, { f: 76, ...K([HR + 0.95, 1.65, 2.5], [HR + 0.05, 1.86, 1.0], 43) }],
  gang: [{ f: 0, ...K([HR + 4.0, 2.3, 8.6], [HR + 4.2, 2.0, -1.0], 48) }, { f: 140, ...K([HR + 3.8, 2.3, 8.0], [HR + 4.0, 2.0, -1.0], 48) }],
  ibuCuriga: cuH(IB, 2.1, 3.3, -0.35), darman: cuH(DM, 2.1, 3.6, 0.3, 42),
  lowIbu: [{ f: 0, ...K([IB[0] - 0.2, 1.2, IB[2] + 3.2], [IB[0], 2.05, IB[2]], 40) }, { f: 99, ...K([IB[0] - 0.15, 1.25, IB[2] + 2.8], [IB[0], 2.1, IB[2]], 39) }],
  darmanCU: [{ f: 0, ...K([DM[0] - 0.15, 2.05, DM[2] + 2.6], [DM[0], 2.12, DM[2]], 38) }, { f: 194, ...K([DM[0] - 0.1, 2.07, DM[2] + 2.1], [DM[0], 2.14, DM[2]], 37) }],
  reaksi: [{ f: 0, ...K([HR + 0.45, 2.15, 6.6], [HR + 0.45, 1.95, 1.0], 44) }, { f: 94, ...K([HR + 0.45, 2.15, 6.3], [HR + 0.45, 1.96, 1.0], 44) }],
  lilinCU: [{ f: 0, ...K([DM[0] + 0.1, 1.9, DM[2] + 2.3], [DM[0] + 0.15, 1.85, DM[2]], 38) }, { f: 199, ...K([DM[0] + 0.1, 1.9, DM[2] + 1.9], [DM[0] + 0.15, 1.85, DM[2]], 37) }] };
const KICKS = [{ f: 1150, a: 0.05 }];
export const camAt = (f) => { const S = shotAt(f), keys = CAMS[S.id].map((k) => ({ ...k, f: S.a + k.f }));
  const c = camFromKeys(keys, f, { kicks: KICKS, creep: 0 });
  c.pos = [c.pos[0] + q(0.008 * Math.sin(f * 0.043) + 0.004 * Math.sin(f * 0.11), 4), c.pos[1] + q(0.006 * Math.sin(f * 0.057 + 1), 4), c.pos[2]];
  c.flash = 0; return c; };
const dist = (a, b_) => Math.hypot(a[0] - b_[0], a[1] - b_[1], a[2] - b_[2]);
export const dofAt = (f) => { const C = camAt(f), id = shotAt(f).id;
  if (id === 'lilinFG') return { focus: dist(C.pos, [AS[0], 2.0, AS[2]]), cinf: 8 };
  return { focus: dist(C.pos, C.look), cinf: ['teras', 'gang', 'reaksi'].includes(id) ? 3 : 7 }; };
export const worldAt = (f) => ({ curtain: 1, night: true, noBig: true, laugh: 0, gang: 1, led: 1, blackout: 1 });

const R = (T, who, o, pos, extra = {}) => ({ key: who + JSON.stringify(o), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], ...extra });
const nod = (f, seed, a = 4) => a * Math.sin(f * 0.07 + seed) + 0.5 * a * Math.sin(f * 0.023 + seed * 2);
const asPose = (f) => {
  if (f < 219) return { L: 'hang', R: 'text', expr: f < 60 ? 'neutral' : f < 122 ? 'sad' : 'squint', headTilt: -6 };
  if (f < 1186) return { L: 'hang', R: 'text', expr: f < 400 ? 'neutral' : f < 470 ? 'smug' : f < 1003 ? 'nervous' : 'squint', facing: f >= 400 && f < 470 ? 1 : 0, look: f >= 400 && f < 470 ? 1 : 0 };
  if (f < 1281) return { L: 'temple', R: 'text', expr: 'sad', headTilt: -8 };   // tepok jidat
  if (f < HPOFF) return { L: 'hang', R: 'text', expr: f < 1330 ? 'neutral' : 'sad', headTilt: -5 };
  return { L: 'hang', R: 'text', expr: 'cry', headTilt: -8 };
};
const dmPose = (f) => {
  if (f < 399) return { L: 'hip', R: 'lift', expr: f < 330 ? 'smug' : 'smile_closed', headTilt: 5 };
  if (f < 617) return { L: 'hip', R: 'lift', expr: f < 470 ? 'squint' : 'neutral' };
  if (f < 891) return { L: 'hang', R: 'lift', expr: f < 735 ? 'nervous' : f < 820 ? 'neutral' : 'shock', facing: f < 735 ? 1 : 0, look: f < 735 ? 1 : 0 };
  if (f < 1003) return { L: 'hang', R: 'lift', expr: 'nervous', blink: 0 };
  if (f < 1186) return { L: f < 1080 ? 'hang' : 'point', R: 'lift', expr: f < 1080 ? 'neutral' : 'smug', headTilt: f < 1080 ? -4 : 6 };   // serius menjelaskan
  if (f < 1386) return { L: 'hang', R: 'lift', expr: 'smile_closed' };
  return { L: 'hip', R: 'lift', expr: f < BREAK ? 'smug' : 'shock', blink: f > BREAK ? 0 : undefined };
};
const ibPose = (f) => {
  if (f < 617) return { L: 'hip', R: 'hang', expr: f < 520 ? 'stern' : 'squint', facing: f >= 483 && f < 600 ? 1 : 0, look: f >= 483 && f < 600 ? 1 : 0 };
  if (f < 891) return { L: 'hip', R: 'hang', expr: f < 735 ? 'squint' : 'stern', facing: -1, look: -1, headTilt: -4 };
  if (f < 991) return { L: 'up', R: 'point', expr: 'shock', shake: f < 930 ? 1 : 0, facing: -1, look: -1 };
  if (f < 1212) return { L: 'hip', R: 'hang', expr: 'stern', facing: -1, look: -1, blink: 0 };     // tatapan datar ke Darman (tahan reaksi)
  return { L: 'hip', R: 'point', expr: 'stern', facing: -1, look: -1 };
};
export const actorsAt = (f, T) => {
  const out = [];
  const add = (who, o0, seed, pos, spk) => { const { shake, ...o } = o0, i = idle(f, seed), tl = shake ? q(3 * Math.sin(f * 0.9), 1) : 0;
    out.push(R(T, who, { seed, blink: o.blink ?? blinkAt(f, seed), facing: 0, look: 0, ...o, expr: talk(f, spk, o.expr), bob: q((o.bob || 0) + i.bob, 3), tilt: q((o.tilt || 0) + i.tilt + tl, 1), headTilt: q((o.headTilt || 0) + i.headTilt + nod(f, seed), 1) }, pos, { ground: pos[1] })); };
  if (where(shotAt(f).id) === 'kamar' && f < 219) { add('asepPiyama', asPose(f), 5, AK, 'A'); return out; }
  add('asepPiyama', asPose(f), 5, AS, 'A'); add('darmanSarungIjo', dmPose(f), 3, DM, 'D'); add('ibuHandukKepala', ibPose(f), 6, IB, 'I');
  if (f >= UJA && f < 617) { const walking = f < UJB, w = ((f - UJA) / 30) % 1;
    add('ujang', walking ? { L: 'swing', R: 'swing', walk: q(w, 3), facing: -1, look: -1, expr: 'smile', bob: q(0.022 * (0.5 - 0.5 * Math.cos(4 * Math.PI * w)), 3) } : { L: 'hang', R: f < 560 ? 'hang' : 'point', expr: 'smile', facing: -1, look: -1 }, 9, [ujX(f), SW, UJZ], 'U'); }
  return out;
};
const FXC = (key, draw, pos, s, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: true, order: 7, ...extra });
export const fxAt = (f, T) => { const out = [];
  if (where(shotAt(f).id) === 'kamar' && f < 219) return out;
  const br = f < BREAK ? 0 : Math.min(1, 0.5 + (f - BREAK) / 8), t = f % 60;
  out.push(FXC('lil' + t + '_' + br, (p) => T.fxLilin(p, f, br), LIL, 0.45, { order: 9, shadow: false }));
  if (f >= UJA && f < 617) out.push(FXC('grb', (p) => T.fxGerobak(p, 'CABAI'), [ujX(f) + 0.85, SW, UJZ - 0.15], 0.85, { order: 3 }));
  return out; };

// ---- proyeksi titik dunia -> layar (untuk lubang cahaya di kegelapan) ----
const proj = (f, P) => { const C = camAt(f), fw = norm(sub(C.look, C.pos)), rt = norm(cross(fw, [0, 1, 0])), up = cross(rt, fw), d = sub(P, C.pos), z = dot(d, fw);
  const th = Math.tan((C.fov || 40) * Math.PI / 360); return [540 + 540 * dot(d, rt) / (z * th * 0.5625), 960 - 960 * dot(d, up) / (z * th), z]; };
const sub = (a, b_) => [a[0] - b_[0], a[1] - b_[1], a[2] - b_[2]], dot = (a, b_) => a[0] * b_[0] + a[1] * b_[1] + a[2] * b_[2];
const cross = (a, b_) => [a[1] * b_[2] - a[2] * b_[1], a[2] * b_[0] - a[0] * b_[2], a[0] * b_[1] - a[1] * b_[0]], norm = (a) => { const l = Math.hypot(...a); return [a[0] / l, a[1] / l, a[2] / l]; };
let DC = null;
const darkness = (g, f) => { const id = shotAt(f).id; if (f >= CARD) return;
  const holes = [], fl = 1 + 0.06 * Math.sin(f * 1.7) + 0.03 * Math.sin(f * 4.3);
  const addH = (P, r, s = 1) => { const [x, y, z] = proj(f, P); if (z > 0.2) holes.push([x, y, r * 960 / (z * Math.tan((camAt(f).fov || 40) * Math.PI / 360)), s]); };
  let a = 0.72;
  if (id === 'hp' || id === 'hp2') { const P = id === 'hp' ? AK : AS; if (id === 'hp' || f < HPOFF) { addH([P[0] + 0.12, 1.55, P[2] + 0.3], 0.55); addH([P[0], 2.1, P[2] + 0.1], 0.5, 0.8); } a = f >= HPOFF ? 0.9 : 0.62; }
  else { if (f < BREAK) { addH([LIL[0] + 0.05, LIL[1] + 0.25, LIL[2]], 1.1 * fl); addH([DM[0], 2.05, DM[2]], 0.7, 0.7); addH([IB[0], 2.05, IB[2]], 0.6, 0.55); addH([AS[0], 2.05, AS[2]], 0.6, 0.55); } a = id === 'gang' || id === 'teras' ? 0.42 : 0.55; if (f >= BREAK) a = 0.92;
    if (id === 'gang' || id === 'teras') { if (f >= UJA && f < 617) { addH([ujX(f) + 0.9, 1.6, UJZ], 1.0); addH([ujX(f), 2.0, UJZ], 0.7, 0.8); } addH([HR + 6.0, 2.2, -1.3], 1.6); addH([HR + 5.2, 5.5, 1.6], 2.2); } }
  if (!DC) { DC = document.createElement('canvas'); DC.width = 1080; DC.height = 1920; }
  const d = DC.getContext('2d'); d.globalCompositeOperation = 'source-over'; d.clearRect(0, 0, 1080, 1920); d.fillStyle = `rgba(3,5,16,${a})`; d.fillRect(0, 0, 1080, 1920);
  d.globalCompositeOperation = 'destination-out';
  for (const [x, y, r, s] of holes) { const gr = d.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, `rgba(0,0,0,${s})`); gr.addColorStop(0.55, `rgba(0,0,0,${0.75 * s})`); gr.addColorStop(1, 'rgba(0,0,0,0)'); d.fillStyle = gr; d.fillRect(x - r, y - r, 2 * r, 2 * r); }
  g.drawImage(DC, 0, 0);
  // rona hangat lilin / dingin HP
  g.save(); g.globalCompositeOperation = 'lighter';
  for (const [x, y, r] of holes.slice(0, 1)) { const gr = g.createRadialGradient(x, y, 0, x, y, r * 0.8); const warm = !(id === 'hp' || id === 'hp2'); gr.addColorStop(0, warm ? 'rgba(255,150,60,0.18)' : 'rgba(120,170,255,0.16)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
  g.restore(); };

// ---- overlay ----
const pop = (f, a, n = 6) => (f < a ? 0 : q(M.back(clamp((f - a) / n)), 2));
const out_ = (f, b_, n = 5) => q(1 - M.smooth(ramp(f, b_ - n, b_)), 2);
const popk = (f, a, b_) => (f < a || f >= b_ ? 0 : Math.min(pop(f, a), out_(f, b_)));
const JUDGE = [[560, 615, 'CUMA RUMAH INI', '#ffe14a'], [1110, 1184, 'JANGKRIK DIGITAL', '#5dff8a'], [1500, 1544, 'PISANG PATAH', '#ffe14a']];
const SPK = { A: ['#5dff8a', 'ASEP'], D: ['#ffb86b', 'PAK DARMAN'], I: ['#ff8ac0', 'IBU'], U: ['#ffd84a', 'MANG UJANG'] };
const put = (g, cx, cy, sc, k, fn) => { if (k <= 0.01) return; g.save(); g.translate(cx, cy); g.scale(sc * k, sc * k); g.translate(-300, -500); fn({ g }); g.restore(); };
const font = (g, px, w = 700) => { g.font = `${w} ${px}px Fredoka, sans-serif`; };
const rr = (g, x, y, w, h, r, c) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
const txt = (g, s, x, y, px, c, al = 'center') => { font(g, px); g.fillStyle = c; g.textAlign = al; g.fillText(s, x, y); };
const battery = (g, f) => { const show = (f >= 15 && f < 219) || (f >= 1281 && f < HPOFF + 20); if (!show) return; const pct = f < 219 ? 3 : f < 1330 ? 1 : f < HPOFF ? 1 : 0, blink = f % 16 < 8;
  const k = pop(f, f < 219 ? 15 : 1281); g.save(); g.translate(540, 290); g.scale(k, k); rr(g, -190, -60, 380, 120, 30, '#14101a'); g.strokeStyle = '#ff4a4a'; g.lineWidth = 6; g.beginPath(); g.roundRect(-190, -60, 380, 120, 30); g.stroke();
  g.strokeStyle = '#ffffff'; g.lineWidth = 6; g.strokeRect(-150, -28, 120, 56); g.fillStyle = '#ffffff'; g.fillRect(-30, -12, 10, 24); if (pct > 0 && blink) { g.fillStyle = '#ff3a3a'; g.fillRect(-144, -22, 10 + pct * 3, 44); }
  txt(g, pct > 0 ? pct + '%' : 'MATI', 70, 26, 72, pct > 0 ? '#ff5a5a' : '#9aa0a8'); g.restore(); };
const titTit = (g, f) => { if (f < 735 || f >= 890) return; const k = pop(f, 760); g.save(); g.translate(540, 290); g.scale(k, k); rr(g, -300, -62, 600, 124, 30, '#14101a'); g.strokeStyle = '#ffe14a'; g.lineWidth = 6; g.beginPath(); g.roundRect(-300, -62, 600, 124, 30); g.stroke();
  txt(g, '🔔 TIT-TIT SEJAK SENIN', 0, -6, 46, '#ffe14a'); txt(g, 'HARI KE-3', 0, 44, 40, '#ff6a6a'); g.restore(); };
export const overlayAt = (f, g, T) => {
  darkness(g, f);
  battery(g, f); titTit(g, f);
  if (f < 110) put(g, 540, 165, 1.3, popk(f, 0, 110), (p) => T.fxBanner(p, 'MATI LAMPU', '#2a3a8a', '#ffffff', false, f));
  for (const [a, b_, t, fill] of JUDGE) put(g, 540, 530, 0.66, popk(f, a, b_), (p) => T.fxJudge(p, t, fill, '#ff5d8f', f));
  if (f >= CARD) { g.fillStyle = '#05060e'; g.fillRect(0, 0, 1080, 1920); put(g, 540, 820, 1.2, pop(f, CARD), (p) => T.fxRoundCard(p, 'TOKEN HABIS', 'SEKELUARGA IKUT HABIS', '#ffd23a', Math.min(40, f - CARD))); }
  if (f < CARD) for (let n = LINES.length - 1; n >= 0; n--) { const [who, a, b] = LINES[n]; if (f < a - 1 || f > b + 10) continue;
    const W = TXT[n].split(' '), wt = W.map((w) => w.replace(/[^A-Z0-9]/g, '').length + 2), tot = wt.reduce((x, y) => x + y, 0); let acc = 0, idx = 0;
    W.forEach((w, k) => { if (f >= a + (b - a) * acc / tot) idx = k; acc += wt[k]; });
    let [hue, nm] = SPK[who]; if (n === 1) nm = 'IBU (DARI LUAR)';
    const s0 = Math.floor(idx / 3) * 3, chunk = W.slice(s0, s0 + 3), st0 = a + (b - a) * W.slice(0, s0).reduce((x, w) => x + w.replace(/[^A-Z0-9]/g, '').length + 2, 0) / tot;
    put(g, 540, 1430, 1.75, f < 1 ? 1 : pop(f, st0 - 1, 4), (p) => T.fxBigCap(p, chunk, idx - s0, hue, nm, 1)); break; }
};
