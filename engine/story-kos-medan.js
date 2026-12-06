// "Kos Bareng Anak Medan" (gaya sinematik baru; rotasi: tokoh baru Bang Togar, set baru kos-kosan x=1700 malam + pagi seminggu kemudian, Ucup cameo).
// Togar teriak "siapa parkir kereta" -> Asep: kereta?! (kereta = motor) -> "Abang marah?" "MARAH APA?! AKU NGOMONG BIASA INI!" -> telepon Mamak: lembut banget
// -> "ternyata bisa pelan?" "ITU MAMAK AKU!" -> ke pajak (pajak = pasar, Asep: belum punya NPWP) -> seminggu kemudian Asep teriak logat Medan ke penghuni baru Ucup: "Kereta?! Di kosan ada kereta?!"
import { M, camFromKeys, idle, blinkAt, q, clamp, lerp, ramp } from './motion.js';
import { VIS } from './visemes.js';
export const TOTAL = 1489;
const LINES = [['T', 12, 77], ['A', 89, 188], ['T', 201, 303], ['A', 348, 445], ['T', 458, 539], ['T', 572, 732], ['A', 756, 826], ['T', 847, 882], ['T', 927, 1000], ['A', 1012, 1082], ['T', 1095, 1191], ['A', 1251, 1340], ['U', 1356, 1430]];
const TXT = ['WOI! SIAPA YANG PARKIR KERETA DI DEPAN PINTU?!', 'KERETA?! BANG, URANG MAH CUMA BAWA MOTOR...', 'IYA, ITULAH KERETAMU! PINDAHKAN SIKIT, AKU MAU LEWAT!', 'BANG... ABANG MARAH, YA? URANG MINTA MAAF...',
  'MARAH APA?! AKU NGOMONG BIASA INI!', 'IYA, MAK... SUDAH MAKAN, MAK... IYA... TOGAR SAYANG MAMAK...', 'BANG... TERNYATA BISA PELAN?', 'ITU MAMAK AKU!', 'AYO, KITA KE PAJAK! LAPAR AKU!',
  'KE PAJAK?! BANG, URANG TEH BELUM PUNYA NPWP...', 'PAJAK ITU PASAR, LAE! MACAM MANA KAU INI!', 'WOI, LAE! SIAPA YANG PARKIR KERETA DI DEPAN PINTU?!', 'KERETA?! DI KOSAN ADA KERETA?!'];
const speaks = (f, who) => LINES.some(([w, a, b]) => w === who && f >= a - 2 && f <= b + 2);
const talk = (f, who, expr) => { if (!speaks(f, who)) return expr; const v = VIS[f] || 'X'; return v !== 'X' ? expr + '_v' + v : expr; };
export const CARD = 1462;
const MOVE = 303, MOVEE = 348, RING = 545, PUNCH = 847, PAGI = 1192;
const SH = [['teriak', 0, 80], ['ngintip', 81, 200], ['kereta', 201, 347], ['maaf', 348, 445], ['marah', 446, 556], ['mamak', 557, 740], ['pelan', 741, 846], ['mamakaku', 847, 883], ['reaksi', 884, 926],
  ['pajak', 927, PAGI - 1], ['pagi', PAGI, 1250], ['tiru', 1251, 1345], ['ucup', 1346, 1430], ['akhir', 1431, 1489]];
export const SHOTS = SH.map(([id, a, b]) => ({ id, a, b, light: a >= PAGI ? 'pagi' : 'malam' }));
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
export const LIGHTS = {
  malam: { az: 200, el: 35, sky: '#a8b8e0', ground: '#3a3444', hemi: 1.15, sun: '#eef2ff', sunI: 1.5, fog: '#283050', fogNear: 30, fogFar: 120, skyTop: '#0c1230', skyHor: '#26346a', sat: 1.05, vig: 0.34, gain: '#f4f6ff', shadowExt: 9 },
  pagi: { az: 125, el: 48, sky: '#eaf4ff', ground: '#5a5048', hemi: 1.45, sun: '#fff2dc', sunI: 2.2, fog: '#e4eef4', fogNear: 40, fogFar: 200, skyTop: '#5a9ae8', skyHor: '#d8ecff', sat: 1.08, vig: 0.22, gain: '#fffaf0', shadowExt: 9 } };
export const lightFor = (S) => ({ ...LIGHTS[S.light] });
const KX = 1700, FL = 0.5;
const TP = [KX + 0.35, FL, -0.5], AP0 = [KX - 1.55, FL, -0.95], AP1 = [KX - 1.3, FL, -0.4], AP2 = [KX + 1.65, FL, -0.15];
const TQ = [KX + 1.2, FL, -1.0], AQ = [KX - 1.05, FL, -0.4], UQ = [KX + 0.1, FL, 0.25];   // pagi
const MOT0 = [KX + 1.35, FL, -0.85], MOT1 = [KX + 2.45, FL, -0.65], MOTP = [KX - 2.7, FL, -0.75];
const K = (pos, look, fov) => ({ pos, look, fov });
const CAMS = {
  teriak: [{ f: 0, ...K([TP[0] - 0.4, 1.3, 2.0], [TP[0], 2.1, TP[2]], 50) }, { f: 80, ...K([TP[0] - 0.4, 1.3, 1.75], [TP[0], 2.1, TP[2]], 49) }],   // low: Togar berkuasa
  ngintip: [{ f: 0, ...K([KX - 0.55, 1.85, 4.4], [KX - 0.55, 1.5, -0.7], 54) }, { f: 119, ...K([KX - 0.55, 1.85, 4.2], [KX - 0.55, 1.5, -0.7], 54) }],
  kereta: [{ f: 0, ...K([KX + 0.55, 1.9, 5.0], [KX + 0.55, 1.45, -0.7], 56) }, { f: 146, ...K([KX + 0.65, 1.9, 4.8], [KX + 0.65, 1.45, -0.7], 56) }],
  maaf: [{ f: 0, ...K([AP2[0] - 0.2, 3.2, AP2[2] + 2.1], [AP2[0], 1.8, AP2[2]], 44) }, { f: 97, ...K([AP2[0] - 0.2, 3.2, AP2[2] + 1.9], [AP2[0], 1.8, AP2[2]], 44) }],   // high: Asep takut
  marah: [{ f: 0, ...K([TP[0] + 0.35, 1.3, 2.1], [TP[0], 2.1, TP[2]], 48) }, { f: 110, ...K([TP[0] + 0.35, 1.3, 1.8], [TP[0], 2.1, TP[2]], 47) }],
  mamak: [{ f: 0, ...K([KX + 1.0, 1.85, 3.6], [KX + 1.0, 1.55, -0.4], 50) }, { f: 183, ...K([KX + 1.0, 1.85, 3.1], [KX + 1.0, 1.55, -0.4], 49) }],
  pelan: [{ f: 0, ...K([AP2[0] - 0.35, 1.95, AP2[2] + 2.3], [AP2[0], 1.95, AP2[2]], 42) }, { f: 105, ...K([AP2[0] - 0.35, 1.95, AP2[2] + 2.15], [AP2[0], 1.95, AP2[2]], 42) }],
  mamakaku: [{ f: 0, ...K([TP[0] + 0.3, 1.35, 2.2], [TP[0], 2.1, TP[2]], 46) }, { f: 36, ...K([TP[0] + 0.3, 1.35, 1.9], [TP[0], 2.1, TP[2]], 44) }],
  reaksi: [{ f: 0, ...K([AP2[0] - 0.1, 3.3, AP2[2] + 2.0], [AP2[0], 1.75, AP2[2]], 44) }, { f: 42, ...K([AP2[0] - 0.1, 3.3, AP2[2] + 1.9], [AP2[0], 1.75, AP2[2]], 44) }],
  pajak: [{ f: 0, ...K([KX + 1.0, 1.85, 3.9], [KX + 1.0, 1.5, -0.4], 50) }, { f: 264, ...K([KX + 1.0, 1.85, 3.4], [KX + 1.0, 1.5, -0.4], 49) }],
  pagi: [{ f: 0, ...K([KX - 0.05, 1.75, 4.4], [KX - 0.05, 1.4, -0.6], 58) }, { f: 58, ...K([KX - 0.05, 1.75, 4.2], [KX - 0.05, 1.4, -0.6], 58) }],
  tiru: [{ f: 0, ...K([AQ[0] + 0.4, 1.3, AQ[2] + 2.2], [AQ[0], 2.05, AQ[2]], 48) }, { f: 94, ...K([AQ[0] + 0.4, 1.3, AQ[2] + 1.9], [AQ[0], 2.05, AQ[2]], 47) }],   // low: Asep sok galak
  ucup: [{ f: 0, ...K([UQ[0] - 0.3, 1.95, UQ[2] + 2.3], [UQ[0], 1.9, UQ[2]], 42) }, { f: 84, ...K([UQ[0] - 0.3, 1.95, UQ[2] + 2.0], [UQ[0], 1.9, UQ[2]], 42) }],
  akhir: [{ f: 0, ...K([KX - 0.05, 1.75, 4.4], [KX - 0.05, 1.4, -0.6], 58) }, { f: 58, ...K([KX - 0.05, 1.75, 4.2], [KX - 0.05, 1.4, -0.6], 58) }] };
const KICKS = [{ f: 470, a: 0.04 }, { f: PUNCH + 2, a: 0.05 }];
export const camAt = (f) => { const S = shotAt(f);
  const keys = CAMS[S.id].map((k) => ({ ...k, f: S.a + k.f })); const c = camFromKeys(keys, f, { kicks: KICKS, creep: 0 });
  c.pos = [c.pos[0] + q(0.006 * Math.sin(f * 0.19) + 0.003 * Math.sin(f * 0.51), 4), c.pos[1] + q(0.005 * Math.sin(f * 0.33 + 1), 4), c.pos[2]];
  c.roll = 0; c.flash = 0; return c; };
const dist = (a, b_) => Math.hypot(a[0] - b_[0], a[1] - b_[1], a[2] - b_[2]);
export const dofAt = (f) => { const C = camAt(f), id = shotAt(f).id; return { focus: dist(C.pos, C.look), cinf: ['teriak', 'marah', 'pelan', 'mamakaku', 'tiru', 'ucup'].includes(id) ? 8 : 3 }; };
export const worldAt = (f) => ({ curtain: 1, night: false, noBig: true, laugh: 0, krlMove: 0, rideOn: 0 });

// ---------------- tokoh ----------------
const R = (T, who, o, pos, extra = {}) => ({ key: who + JSON.stringify(o) + (extra.roll || '') + (extra.s || ''), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], ...extra });
const nod = (f, seed, a = 3) => a * Math.sin(f * 0.07 + seed) + 0.5 * a * Math.sin(f * 0.023 + seed * 2);
const walkBob = (w, a = 0.022) => q(a * (0.5 - 0.5 * Math.cos(4 * Math.PI * w)), 3);
const wk = (f, f0, C, o) => { const w = ((f - f0) / C) % 1; return { L: 'swing', R: 'swing', walk: w, bob: walkBob(w), ...o }; };
const A = 'asepAnakKos', T_ = 'bangTogar', U = 'ucupPindahan';
const L3 = (a, b_, u) => [lerp(a[0], b_[0], u), lerp(a[1], b_[1], u), lerp(a[2], b_[2], u)];
const asepPos = (f) => {
  if (f >= PAGI) return [...AQ];
  if (f < 81) return [...AP0];
  if (f < 100) return L3(AP0, AP1, M.smooth(clamp((f - 81) / 19)));
  if (f < MOVE) return [...AP1];
  if (f < 325) return L3(AP1, [KX + 0.75, FL, 0.0], clamp((f - MOVE) / 22));
  if (f < MOVEE) return L3([KX + 0.75, FL, 0.0], AP2, M.smooth(clamp((f - 325) / 23)));
  return [...AP2];
};
const motPos = (f) => (f >= PAGI ? MOTP : f < 325 ? MOT0 : L3(MOT0, MOT1, M.smooth(clamp((f - 325) / 23))));
const asepPose = (f) => {
  if (f >= PAGI) { if (f < 1251) return { L: 'hip', R: 'hip', expr: 'smile_closed', facing: 1, look: 1, sarung: '#8a2a2a', plaid: '#4a1010' };
    if (f < 1346) return { L: 'hip', R: 'point', expr: 'stern', facing: 1, look: 1, sarung: '#8a2a2a', plaid: '#4a1010' };
    return { L: 'hip', R: 'hip', expr: f >= 1431 ? 'grin' : 'stern', facing: 1, look: 1, sarung: '#8a2a2a', plaid: '#4a1010' }; }
  if (f < 81) return { L: 'cheek', R: 'hang', expr: 'shock', facing: 1, look: 1 };
  if (f < 100) return wk(f, 81, 22, { expr: 'nervous', facing: 1, look: 1 });
  if (f < 201) return { L: 'hang', R: f < 140 ? 'point' : 'hip', expr: 'dazed', facing: 1, look: 1 };
  if (f < MOVE) return { L: 'cheek', R: 'hang', expr: 'nervous', facing: 1, look: 1 };
  if (f < 325) return wk(f, MOVE, 12, { expr: 'nervous', facing: 1, look: 1 });
  if (f < MOVEE) return { ...wk(f, 325, 14, {}), L: 'reach', R: 'reach', expr: 'pained', facing: 1, look: 1 };
  if (f < 446) return { L: 'cheek', R: 'cheek', expr: 'nervous', facing: -1, look: -1 };
  if (f < 557) return { L: 'shield', R: 'shield', expr: 'shock', facing: -1, look: -1, headTilt: -8 };
  if (f < 741) return { L: 'hang', R: 'hang', expr: 'dazed', facing: -1, look: -1, headTilt: f > 640 ? 6 : 0 };
  if (f < 847) return { L: 'point', R: 'hang', expr: 'squint', facing: -1, look: -1 };
  if (f < 927) return { L: 'shield', R: 'shield', expr: 'shock', facing: -1, look: -1, headTilt: -10 };
  if (f < 1095) return { L: 'cheek', R: 'cheek', expr: 'nervous', facing: -1, look: -1 };
  return { L: 'hang', R: 'hang', expr: 'dazed', facing: -1, look: -1 };
};
const togarPos = (f) => (f >= PAGI ? [...TQ] : [...TP]);
const togarPose = (f) => {
  if (f >= PAGI) return { L: 'hip', R: f >= 1431 ? 'up' : 'cheek', expr: f >= 1431 ? 'grin' : 'smile_closed', facing: -1, look: -1 };
  if (f < 81) return { L: 'hip', R: 'point', expr: 'stern', facing: -1, look: -1 };
  if (f < 201) return { L: 'hip', R: 'hip', expr: 'stern', facing: -1, look: -1 };
  if (f < MOVE) return { L: 'hip', R: 'point', expr: 'stern', facing: 1, look: 1 };
  if (f < 446) return { L: 'cross', R: 'cross', expr: 'stern', facing: 1, look: 1 };
  if (f < RING) return { L: 'up', R: 'up', expr: 'stern', facing: 1, look: 1 };
  if (f < 741) return { L: 'hip', R: 'cheek', expr: 'smile_closed', facing: 0, look: 0, headTilt: 8, blink: f > RING + 20 ? 1 : undefined };   // telepon Mamak: lembut
  if (f < PUNCH) return { L: 'hip', R: 'cheek', expr: 'smile_closed', facing: 0, look: 1, headTilt: 6 };
  if (f < 927) return { L: 'up', R: 'point', expr: 'stern', facing: 1, look: 1 };
  if (f < 1095) return { L: 'hip', R: 'up', expr: 'grin', facing: 1, look: 1 };
  return { L: 'cheek', R: 'hip', expr: 'grin', facing: 1, look: 1 };
};
const ucupPos = (f) => { if (f < PAGI) return null; const u = M.smooth(clamp((f - PAGI) / 40)); return L3([KX + 3.2, FL, 1.1], UQ, u); };
const ucupPose = (f) => { if (f < PAGI + 40) return wk(f, PAGI, 26, { expr: 'smile_closed', facing: -1, look: -1, L: 'lift', R: 'lift' });
  if (f < 1356) return { L: 'lift', R: 'lift', expr: f < 1251 ? 'smile_closed' : 'shock', facing: -1, look: -1 };
  return { L: 'lift', R: 'lift', expr: 'shock', facing: -1, look: -1, headTilt: -6 }; };
export const actorsAt = (f, T) => {
  const out = [];
  const add = (who, o, seed, pos, spk, extra = {}) => { if (!pos) return; const i = idle(f, seed);
    out.push(R(T, who, { seed, blink: o.blink ?? blinkAt(f, seed), facing: 0, look: 0, ...o, expr: spk ? talk(f, spk, o.expr) : o.expr, bob: q((o.bob || 0) + (o.walk !== undefined ? 0 : i.bob), 3), tilt: q((o.tilt || 0) + i.tilt, 1), headTilt: q((o.headTilt || 0) + i.headTilt + (o.walk !== undefined ? 0 : nod(f, seed, 2.5)), 1) }, pos, { ground: FL, ...extra })); };
  add(A, asepPose(f), 5, asepPos(f), 'A');
  add(T_, togarPose(f), 17, togarPos(f), 'T');
  add(U, ucupPose(f), 11, ucupPos(f), 'U');
  return out;
};

// ---------------- properti (kanvas 600x1000, jangkar bawah-tengah; tinggi kanvas ≈ 2×s meter) ----------------
const ink = '#14101a';
const motor = (p, T, col, st, flat) => { const g = p.g;
  if (st === 0) T.fxSkuter(p, col);
  else { for (const x of [150, 450]) { p.ell(x, 900, 62, 62, '#22201e', 10); p.ell(x, 900, 26, 26, '#c9cfd6', 6); }
    p.stroke([[150, 900], [260, 800], [400, 800], [450, 900]], 14, '#5a5a64'); p.stroke([[400, 800], [460, 640]], 14, '#5a5a64'); p.stroke([[420, 640], [500, 640]], 14, '#2a2a32'); }
  if (flat) { g.clearRect(70, 864, 160, 110); g.save(); g.strokeStyle = ink; g.lineWidth = 9; g.fillStyle = '#22201e'; g.beginPath(); g.ellipse(150, 940, 86, 30, 0, 0, 7); g.fill(); g.stroke();
    g.fillStyle = '#c9cfd6'; g.beginPath(); g.ellipse(150, 930, 26, 20, 0, 0, 7); g.fill(); g.stroke(); g.restore(); } };
const gelas = (p, isi) => { const g = p.g; g.save(); g.lineJoin = 'round'; g.strokeStyle = ink; g.lineWidth = 22;
  g.fillStyle = '#e8eef0'; g.beginPath(); g.ellipse(300, 975, 230, 34, 0, 0, 7); g.fill(); g.stroke();
  if (isi > 0) { const top = 960 - 600 * isi; g.fillStyle = '#4a2a18'; g.beginPath(); g.moveTo(140, top); g.lineTo(460, top); g.lineTo(430, 955); g.lineTo(170, 955); g.closePath(); g.fill(); g.fillStyle = '#8a5a3a'; g.fillRect(150, top, 300, 26); }
  g.fillStyle = 'rgba(230,245,250,0.35)'; g.beginPath(); g.moveTo(120, 330); g.lineTo(480, 330); g.lineTo(440, 960); g.lineTo(160, 960); g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = 16; g.beginPath(); g.moveTo(190, 380); g.lineTo(210, 900); g.stroke(); g.restore(); };
const hp = (p) => { const g = p.g; g.save(); g.strokeStyle = ink; g.lineWidth = 30; g.fillStyle = '#2a2c34'; g.beginPath(); g.roundRect(170, 200, 260, 760, 50); g.fill(); g.stroke();
  g.fillStyle = '#7ab8ff'; g.beginPath(); g.roundRect(205, 260, 190, 600, 20); g.fill(); g.restore(); };
const kardus = (p) => { const g = p.g; g.save(); g.strokeStyle = ink; g.lineWidth = 14; g.lineJoin = 'round'; g.fillStyle = '#c8945a'; g.beginPath(); g.rect(60, 520, 480, 440); g.fill(); g.stroke();
  g.fillStyle = '#b07a42'; g.beginPath(); g.moveTo(60, 520); g.lineTo(150, 450); g.lineTo(450, 450); g.lineTo(540, 520); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#e8d8a8'; g.fillRect(250, 520, 100, 440); g.fillStyle = '#2a2630'; g.font = '700 70px Fredoka, sans-serif'; g.textAlign = 'center'; g.fillText('BAJU', 300, 780); g.restore(); };
const FXC = (key, draw, pos, s, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: false, order: 9, ...extra });
export const fxAt = (f, T) => { const out = [];
  const mp = motPos(f); out.push(FXC('motor' + (f >= PAGI), (p) => motor(p, T, f >= PAGI ? '#3a8a5a' : '#2f6ab8', 0, 0), mp, 1.05, { order: 8 }));
  if (f >= RING - 8 && f < 846) { const P = togarPos(f); out.push(FXC('hp', hp, [P[0] + 0.24, FL + 1.38, P[2] + 0.12], 0.08, { order: 14 })); }
  if (f >= PAGI) { const P = ucupPos(f); out.push(FXC('kardus', kardus, [P[0], FL + 0.72, P[2] + 0.18], 0.32, { order: 14 }));
    out.push(FXC('gT' + (f >= 1431), (p) => gelas(p, 0.6), [TQ[0] - 0.3, FL + 1.02, TQ[2] + 0.2], 0.1, { order: 14 })); }
  return out; };

// ---------------- overlay ----------------
const sub = (a, b_) => [a[0] - b_[0], a[1] - b_[1], a[2] - b_[2]], dot = (a, b_) => a[0] * b_[0] + a[1] * b_[1] + a[2] * b_[2];
const cross = (a, b_) => [a[1] * b_[2] - a[2] * b_[1], a[2] * b_[0] - a[0] * b_[2], a[0] * b_[1] - a[1] * b_[0]], norm = (a) => { const l = Math.hypot(...a); return [a[0] / l, a[1] / l, a[2] / l]; };
const proj = (f, P) => { const C = camAt(f), fw = norm(sub(C.look, C.pos)), rt = norm(cross(fw, [0, 1, 0])), up = cross(rt, fw), d = sub(P, C.pos), z = dot(d, fw);
  const th = Math.tan((C.fov || 40) * Math.PI / 360); return [540 + 540 * dot(d, rt) / (z * th * 0.5625), 960 - 960 * dot(d, up) / (z * th), z, 960 / (z * th)]; };
const pop = (f, a, n = 6) => (f < a ? 0 : q(M.back(clamp((f - a) / n)), 2));
const outk = (f, b_, n = 5) => q(1 - M.smooth(ramp(f, b_ - n, b_)), 2);
const popk = (f, a, b_) => (f < a || f >= b_ ? 0 : Math.min(pop(f, a), outk(f, b_)));
const SPK = { T: ['#ff6a5a', 'BANG TOGAR'], A: ['#5dff8a', 'ASEP'], U: ['#7ab8ff', 'UCUP'] };
const put = (g, cx, cy, sc, k, fn) => { if (k <= 0.01) return; g.save(); g.translate(cx, cy); g.scale(sc * k, sc * k); g.translate(-300, -500); fn({ g }); g.restore(); };
const font = (g, px, w = 700) => { g.font = `${w} ${px}px Fredoka, sans-serif`; };
const label = (g, f, a, b_, txt_, bg, y = 480, x = 540, sz = 52) => { const k = popk(f, a, b_); if (k <= 0.01) return; g.save(); g.translate(x, y); g.scale(k, k); g.rotate(-0.03); font(g, sz); g.textAlign = 'center'; g.textBaseline = 'middle';
  const w = g.measureText(txt_).width + 70; g.fillStyle = bg; g.strokeStyle = '#14101a'; g.lineWidth = 7; g.beginPath(); g.roundRect(-w / 2, -sz * 0.95, w, sz * 1.9, 22); g.fill(); g.stroke(); g.fillStyle = '#ffffff'; g.fillText(txt_, 0, 3); g.restore(); };
const bigText = (g, f, a, b_, txt_, col, y = 820, sz = 96) => { const k = popk(f, a, b_); if (k <= 0.01) return; g.save(); g.translate(540, y); g.scale(k, k); g.rotate(-0.05); font(g, sz); g.textAlign = 'center'; g.textBaseline = 'middle';
  g.lineWidth = 16; g.strokeStyle = '#14101a'; g.strokeText(txt_, 0, 0); g.fillStyle = col; g.fillText(txt_, 0, 0); g.restore(); };
// meteran volume (kiri atas)
const VOL = [[12, 77, 100], [201, 303, 96], [458, 539, 112], [572, 732, 5], [847, 882, 120], [927, 1191, 98]];
const volAt = (f) => { for (const [a, b_, v] of VOL) if (f >= a - 3 && f <= b_ + 8) return v; return 0; };
const meter = (g, f) => { if (f < 10 || f >= PAGI) return; const v = volAt(f), k = pop(f, 10); g.save(); g.translate(40, 150); g.scale(k, k);
  g.fillStyle = '#fffbea'; g.strokeStyle = '#14101a'; g.lineWidth = 6; g.beginPath(); g.roundRect(0, 0, 440, 150, 18); g.fill(); g.stroke();
  font(g, 30); g.fillStyle = '#2a2630'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('🔊 VOLUME TOGAR', 20, 34);
  const w = 400 * Math.min(1, v / 120), jit = v > 50 ? 8 * Math.sin(f * 1.7) : 0; g.fillStyle = '#e8e0cc'; g.fillRect(20, 62, 400, 34);
  g.fillStyle = v > 90 ? '#d8322f' : v > 0 ? '#3aa86a' : '#bbb'; g.fillRect(20, 62, Math.max(0, w + jit), 34); g.strokeRect(20, 62, 400, 34);
  font(g, 26, 600); g.fillStyle = v > 90 ? '#d8322f' : '#3aa86a';
  g.fillText(v === 0 ? '...' : v <= 10 ? v + ' dB • MODE MAMAK 🥺' : v + ' dB • ' + (f >= 458 && f < 560 ? 'NGOMONG BIASA' : 'BIASA AJA'), 20, 124); g.restore(); };
// kamus Medan (kanan atas): tebakan Asep dicoret, arti asli muncul
const KAMUS = [['KERETA', 'KERETA API 🚆', 'MOTOR 🛵', 100, 215], ['PAJAK', 'PAJAK NEGARA 💸', 'PASAR 🛒', 1015, 1110], ['LAE', '???', 'SAUDARA 🤝', 1120, 1150]];
const kamus = (g, f) => { if (f < 100 || f >= PAGI) return; const rows = KAMUS.filter((r) => f >= r[3]), k = pop(f, 100); g.save(); g.translate(1040, 150); g.scale(k, k); g.rotate(0.02);
  const w = 470, h = 70 + rows.length * 92; g.fillStyle = '#fffbea'; g.strokeStyle = '#14101a'; g.lineWidth = 6; g.beginPath(); g.roundRect(-w, 0, w, h, 18); g.fill(); g.stroke();
  g.fillStyle = '#d8322f'; g.beginPath(); g.roundRect(-w, 0, w, 56, [18, 18, 0, 0]); g.fill(); font(g, 30); g.fillStyle = '#fff'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('📖 KAMUS MEDAN', -w + 18, 30);
  rows.forEach(([kata, salah, benar, a, b_], i) => { const y = 92 + i * 92; font(g, 30); g.fillStyle = '#2a2630'; g.fillText(kata + ' =', -w + 18, y);
    font(g, 26, 600); const ok = f >= b_; g.fillStyle = ok ? '#9a929a' : '#2a2630'; g.fillText(salah + (ok ? ' ❌' : ''), -w + 190, y - 18);
    if (ok) { const tw = g.measureText(salah).width; g.strokeStyle = '#d8322f'; g.lineWidth = 4; g.beginPath(); g.moveTo(-w + 186, y - 18); g.lineTo(-w + 194 + tw, y - 18); g.stroke();
      font(g, 28); g.fillStyle = '#3aa86a'; g.fillText(benar + ' ✅', -w + 190, y + 20); } });
  g.restore(); };
// panggilan masuk Mamak
const call = (g, f) => { const k = popk(f, RING, 600); if (k <= 0.01) return; g.save(); g.translate(540, 520); g.scale(k, k); const sh = f < 572 ? 6 * Math.sin(f * 2.2) : 0; g.rotate(sh * 0.004);
  g.fillStyle = '#2a2c34'; g.strokeStyle = '#14101a'; g.lineWidth = 6; g.beginPath(); g.roundRect(-250, -90, 500, 180, 30); g.fill(); g.stroke();
  font(g, 30, 600); g.fillStyle = '#c8c8d0'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('📞 PANGGILAN MASUK', 0, -42); font(g, 56); g.fillStyle = '#ff8ac0'; g.fillText('MAMAK ❤️', 0, 26); g.restore(); };
const tag = (g, f, P, txt_, col, a, b_) => { if (f < a || f >= b_) return; const [x, y, z] = proj(f, P); if (z < 0.2) return; const k = popk(f, a, b_); g.save(); g.translate(x, y); g.scale(k, k); font(g, 34);
  g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(txt_).width + 40; g.fillStyle = col; g.strokeStyle = '#14101a'; g.lineWidth = 5; g.beginPath(); g.roundRect(-w / 2, -30, w, 60, 16); g.fill(); g.stroke();
  g.fillStyle = '#fff'; g.fillText(txt_, 0, 2); g.beginPath(); g.moveTo(-12, 30); g.lineTo(12, 30); g.lineTo(0, 50); g.closePath(); g.fillStyle = col; g.fill(); g.restore(); };
export const overlayAt = (f, g, T) => {
  meter(g, f); kamus(g, f); call(g, f);
  label(g, f, PAGI, PAGI + 50, '⏩ SEMINGGU KEMUDIAN...', '#14101a', 620);
  tag(g, f, [MOTP[0], FL + 1.35, MOTP[2]], 'KERETA UCUP 🛵', '#3a8a5a', 1260, 1345);
  label(g, f, 1432, CARD, 'ASEP v2.0: LOGAT MEDAN TERPASANG ✅', '#d8322f', 620, 540, 42);
  if (f >= CARD) { g.fillStyle = '#1d1d26'; g.fillRect(0, 0, 1080, 1920); put(g, 540, 820, 1.2, pop(f, CARD), (p) => T.fxRoundCard(p, 'KOS BARENG ANAK MEDAN', 'KERETA = MOTOR • PAJAK = PASAR', '#d8322f', 40)); }
  if (f < CARD) for (let n = LINES.length - 1; n >= 0; n--) { const [who, a, b] = LINES[n]; if (f < a - 1 || f > b + 10) continue;
    const W = TXT[n].split(' '), wt = W.map((w) => w.replace(/[^A-Z0-9]/g, '').length + 2), tot = wt.reduce((x, y) => x + y, 0); let acc = 0, idx = 0;
    W.forEach((w, k) => { if (f >= a + (b - a) * acc / tot) idx = k; acc += wt[k]; });
    const [hue, nm] = SPK[who];
    const s0 = Math.floor(idx / 3) * 3, chunk = W.slice(s0, s0 + 3), st0 = a + (b - a) * W.slice(0, s0).reduce((x, w) => x + w.replace(/[^A-Z0-9]/g, '').length + 2, 0) / tot;
    put(g, 540, 1430, 1.75, f < 1 ? 1 : pop(f, st0 - 1, 4), (p) => T.fxBigCap(p, chunk, idx - s0, hue, nm, 1)); break; }
};
