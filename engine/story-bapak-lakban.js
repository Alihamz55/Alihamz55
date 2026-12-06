// "Bapak Bisa Benerin Sendiri" (gaya sinematik baru; rotasi: Pak Darman + rumah, setelah 6 episode di luar rumah).
// Eskalasi: keran muncrat -> Bapak nolak panggil tukang -> kotak perkakas isinya lakban semua -> keran dililit lakban (beres) -> pipa bawah muncrat
// -> montase 22 gulung: dapur penuh lakban, Asep ikut dilakban ke tembok ("kamu bocor juga, ngomong terus") -> Asep tutup keran utama: KLIK, beres tanpa lakban
// -> Bapak ceramah "masalah apa pun..." -> Asep lakban mulut Bapak (gulung ke-23) -> tag halaman: Bapak "mmmh!" = "beliin lakban lagi".
import { M, camFromKeys, idle, blinkAt, q, clamp, lerp, ramp } from './motion.js';
import { VIS } from './visemes.js';
export const TOTAL = 1538;
const LINES = [['A', 12, 89], ['D', 104, 215], ['A', 266, 321], ['D', 336, 442], ['A', 484, 601], ['D', 616, 710], ['A', 788, 854], ['D', 869, 975], ['A', 1011, 1094], ['D', 1151, 1313], ['A', 1322, 1388], ['D', 1433, 1500]];
const TXT = ['PAAAK! KERANNYA MUNCRAT! PANGGIL TUKANG AJA, PAK!', 'TUKANG? SEP... BAPAK INI TUKANG DARI LAHIR.', 'PAK... ISINYA LAKBAN SEMUA.', 'LAKBAN ITU OBAT SEGALA KERUSAKAN, SEP.',
  'EH, BERHENTI! ...PAK, SEKARANG PIPA BAWAHNYA YANG MUNCRAT!', 'TENANG. MASIH ADA DUA PULUH DUA GULUNG.', 'PAK... KOK ASEP IKUT DILAKBAN?', 'KAMU TADI BOCOR JUGA. NGOMONG TERUS.',
  'PAK... KENAPA NGGAK TUTUP KERAN UTAMA AJA?', 'NAH, KAN. ITU JUGA BERKAT LAKBAN BAPAK. INGET, SEP, MASALAH APA PUN DI DUNIA INI...', 'BENER, PAK. LAKBAN EMANG AMPUH.', 'MMMH! MMMH MMH MMMH!'];
const MUTE = 1306;   // mulut Bapak dilakban
const speaks = (f, who) => LINES.some(([w, a, b]) => w === who && f >= a - 2 && f <= b + 2);
const talk = (f, who, expr) => { if (!speaks(f, who) || (who === 'D' && f >= MUTE)) return expr; const v = VIS[f] || 'X'; return v !== 'X' ? expr + '_v' + v : expr; };
export const CARD = 1512;
const TAPE1 = 425, PIPE = 540, MON = 712, MONE = 787, ASEPT = 776, VALVE = 1100;
const SH = [['hook', 0, 103], ['darman', 104, 215], ['kotak', 216, 265], ['isinya', 266, 335], ['obat', 336, 483], ['pipa', 484, 615], ['gulung', 616, 709], ['montase', 710, 787],
  ['dilakban', 788, 868], ['bocor', 869, 975], ['reaksi', 976, 1010], ['keran', 1011, 1150], ['ceramah', 1151, 1321], ['ampuh', 1322, 1400], ['halaman', 1401, 1538]];
export const SHOTS = SH.map(([id, a, b]) => ({ id, a, b, light: id === 'halaman' ? 'sore' : 'pagi' }));
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
export const LIGHTS = {
  pagi: { az: 120, el: 40, sky: '#fff4e0', ground: '#5a4a48', hemi: 1.35, sun: '#fff2d8', sunI: 2.4, fog: '#e8e0c8', fogNear: 40, fogFar: 200, skyTop: '#5aa0f0', skyHor: '#fff0d0', sat: 1.1, vig: 0.26, gain: '#fff6e8', shadowExt: 9 },
  sore: { az: 250, el: 20, sky: '#ffd8b0', ground: '#6a4a38', hemi: 1.3, sun: '#ffb878', sunI: 2.4, fog: '#f0c8a0', fogNear: 40, fogFar: 200, skyTop: '#5a7ad0', skyHor: '#ffc890', sat: 1.12, vig: 0.28, gain: '#fff0e0', shadowExt: 10 } };
export const lightFor = (S) => ({ ...LIGHTS[S.light] });
const KX = 480, HR = 240, FL = 0.5, SW = 0.53, CT = 1.48;
const FAU = [KX + 0.1, CT, -1.45], PIPEP = [KX + 0.1, FL, -1.27], VAL = [KX + 3.02, FL + 0.35, -2.12];
const AP0 = [KX + 0.6, FL, -0.7], AW = [KX + 2.6, FL, -1.95];
const DP0 = [KX - 0.75, FL, -0.45], DM1 = [KX - 0.35, FL, -0.8], DM2 = [KX + 0.55, FL, -0.5], DN = [KX + 1.85, FL, -1.5];
const AH = [HR - 0.55, SW, 0.9], DH = [HR + 0.5, SW, 0.85];
const K = (pos, look, fov) => ({ pos, look, fov });
const CAMS = {
  hook: [{ f: 0, ...K([KX + 0.95, 1.95, 2.1], [KX + 0.35, 1.9, -0.9], 46) }, { f: 103, ...K([KX + 0.9, 1.95, 1.8], [KX + 0.35, 1.9, -0.9], 45) }],
  darman: [{ f: 0, ...K([DP0[0] + 0.3, 1.3, 2.2], [DP0[0], 2.15, DP0[2]], 44) }, { f: 111, ...K([DP0[0] + 0.3, 1.3, 1.9], [DP0[0], 2.15, DP0[2]], 43) }],   // low: Bapak sok ahli
  kotak: [{ f: 0, ...K([KX - 0.42, 1.55, 0.85], [KX - 0.45, FL + 0.22, -0.15], 40) }, { f: 49, ...K([KX - 0.42, 1.5, 0.75], [KX - 0.45, FL + 0.22, -0.15], 39) }],
  isinya: [{ f: 0, ...K([KX - 0.05, 1.95, 3.7], [KX - 0.05, 1.8, -0.6], 46) }, { f: 69, ...K([KX - 0.05, 1.95, 3.5], [KX - 0.05, 1.8, -0.6], 46) }],
  obat: [{ f: 0, ...K([KX + 0.15, 1.95, 3.1], [KX + 0.05, 1.8, -1.0], 46) }, { f: 147, ...K([KX + 0.15, 1.95, 2.7], [KX + 0.05, 1.8, -1.0], 45) }],
  pipa: [{ f: 0, ...K([KX + 0.15, 2.0, 4.4], [KX + 0.15, 1.5, -0.9], 50) }, { f: 131, ...K([KX + 0.15, 2.0, 4.2], [KX + 0.15, 1.5, -0.9], 50) }],
  gulung: [{ f: 0, ...K([DM1[0] + 0.25, 1.25, DM1[2] + 2.1], [DM1[0], 2.2, DM1[2]], 44) }, { f: 93, ...K([DM1[0] + 0.25, 1.25, DM1[2] + 1.8], [DM1[0], 2.2, DM1[2]], 43) }],
  montase: [{ f: 0, ...K([KX + 0.4, 3.0, 5.6], [KX + 0.5, 1.45, -1.2], 56) }, { f: 77, ...K([KX + 0.4, 3.0, 5.3], [KX + 0.5, 1.45, -1.2], 56) }],
  dilakban: [{ f: 0, ...K([AW[0] - 0.3, 3.1, AW[2] + 2.5], [AW[0], 1.6, AW[2]], 44) }, { f: 80, ...K([AW[0] - 0.3, 3.0, AW[2] + 2.3], [AW[0], 1.6, AW[2]], 43) }],   // high: Asep kasihan
  bocor: [{ f: 0, ...K([DM2[0] - 0.2, 1.75, DM2[2] + 2.4], [DM2[0], 2.05, DM2[2]], 42) }, { f: 106, ...K([DM2[0] - 0.2, 1.75, DM2[2] + 2.1], [DM2[0], 2.05, DM2[2]], 41) }],
  reaksi: [{ f: 0, ...K([AW[0] - 0.45, 2.0, AW[2] + 2.1], [AW[0], 2.05, AW[2]], 40) }, { f: 34, ...K([AW[0] - 0.45, 2.0, AW[2] + 1.9], [AW[0], 2.05, AW[2]], 39) }],
  keran: [{ f: 0, ...K([KX + 1.2, 1.95, 3.3], [KX + 1.45, 1.6, -1.4], 54) }, { f: 139, ...K([KX + 1.2, 1.95, 3.0], [KX + 1.45, 1.6, -1.4], 53) }],
  ceramah: [{ f: 0, ...K([KX + 2.0, 1.95, 2.0], [KX + 2.15, 1.95, -1.7], 48) }, { f: 170, ...K([KX + 2.05, 1.95, 1.6], [KX + 2.2, 1.95, -1.7], 46) }],
  ampuh: [{ f: 0, ...K([KX + 2.15, 2.0, 0.35], [KX + 2.2, 2.0, -1.8], 54) }, { f: 78, ...K([KX + 2.15, 2.0, 0.15], [KX + 2.2, 2.0, -1.8], 53) }],
  halaman: [{ f: 0, ...K([HR, 2.0, 4.6], [HR, 1.9, 0.8], 46) }, { f: 137, ...K([HR, 2.0, 4.1], [HR, 1.9, 0.8], 45) }] };
const KICKS = [{ f: PIPE, a: 0.04 }, { f: MUTE, a: 0.045 }];
export const camAt = (f) => { const S = shotAt(f), keys = CAMS[S.id].map((k) => ({ ...k, f: S.a + k.f }));
  const c = camFromKeys(keys, f, { kicks: KICKS, creep: 0 });
  c.pos = [c.pos[0] + q(0.006 * Math.sin(f * 0.19) + 0.003 * Math.sin(f * 0.51), 4), c.pos[1] + q(0.005 * Math.sin(f * 0.33 + 1), 4), c.pos[2]];
  c.roll = 0; c.flash = 0; return c; };
const dist = (a, b_) => Math.hypot(a[0] - b_[0], a[1] - b_[1], a[2] - b_[2]);
export const dofAt = (f) => { const C = camAt(f), id = shotAt(f).id; return { focus: dist(C.pos, C.look), cinf: ['hook', 'darman', 'gulung', 'bocor', 'reaksi', 'ampuh'].includes(id) ? 8 : 3 }; };
export const worldAt = (f) => ({ curtain: 1, night: false, noBig: true, laugh: 0, krlMove: 0, rideOn: 0 });

// ---------------- tokoh ----------------
const R = (T, who, o, pos, extra = {}) => ({ key: who + JSON.stringify(o) + (extra.roll || '') + (extra.s || ''), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], ...extra });
const nod = (f, seed, a = 3) => a * Math.sin(f * 0.07 + seed) + 0.5 * a * Math.sin(f * 0.023 + seed * 2);
const walkBob = (w, a = 0.022) => q(a * (0.5 - 0.5 * Math.cos(4 * Math.PI * w)), 3);
const A = 'asepBasahKuyup', D = 'darmanTukangLakban';
// montase: Bapak loncat-loncat ngelakban (jump cut)
const MSPOT = [[KX - 1.3, -0.75, 1], [KX + 0.8, -0.8, 1], [KX - 0.4, -0.7, -1], [KX + 1.5, -0.6, 1], [KX - 2.2, -0.4, -1], [KX + 0.2, -0.55, 1], [KX + 1.9, -1.1, 1], [KX + 0.55, -0.5, 1]];
const darPos = (f) => {
  if (f >= 1401) return [...DH];
  if (f < 30) return [KX - 2.4, FL, DP0[2]];
  if (f < 95) { const u = M.smooth(clamp((f - 30) / 65)); return [lerp(KX - 2.4, DP0[0], u), FL, DP0[2]]; }
  if (f < 336) return [...DP0];
  if (f < 360) { const u = M.smooth(clamp((f - 336) / 24)); return [lerp(DP0[0], DM1[0], u), FL, lerp(DP0[2], DM1[2], u)]; }
  if (f < MON) return [...DM1];
  if (f < MONE) { const k = Math.min(MSPOT.length - 1, Math.floor((f - MON) / 10)); return [MSPOT[k][0], FL, MSPOT[k][1]]; }
  if (f < 1158) return [...DM2];
  if (f < 1198) { const u = M.smooth(clamp((f - 1158) / 40)); return [lerp(DM2[0], DN[0], u), FL, lerp(DM2[2], DN[2], u)]; }
  return [...DN];
};
const asepPos = (f) => (f >= 1401 ? [...AH] : f >= ASEPT - 2 ? [...AW] : [...AP0]);
const hop = (f, a, n = 10, h = 0.12) => (f >= a && f < a + n ? h * Math.sin(Math.PI * (f - a) / n) : 0);
const asepPose = (f) => {
  if (f >= 1401) return { L: 'hang', R: 'hang', expr: f < 1433 ? 'smile_closed' : 'squint', facing: 1, look: 1 };
  if (f < 104) return { L: 'up', R: 'cheek', expr: 'shock', facing: -1, look: -1, headTilt: -6, bob: q(0.01 * Math.sin(f * 1.3), 3) };
  if (f < 266) return { L: 'hang', R: 'hang', expr: 'nervous', facing: -1, look: -1 };
  if (f < 336) return { L: 'hip', R: 'point', expr: 'dazed', facing: -1, look: -1 };
  if (f < TAPE1) return { L: 'hip', R: 'hip', expr: 'squint', facing: -1, look: -1 };
  if (f < 484) return { L: 'up', R: 'up', expr: f < 440 ? 'shock' : 'grin', facing: -1, look: -1 };
  if (f < PIPE) return { L: 'up', R: 'hip', expr: 'grin', facing: -1, look: -1 };
  if (f < 616) return { L: 'up', R: 'up', expr: 'shock', facing: -1, look: -1, bob: q(hop(f, PIPE, 12, 0.18), 3) };
  if (f < ASEPT - 2) return { L: 'cheek', R: 'cheek', expr: 'nervous', facing: -1, look: -1 };
  if (f < 869) return { L: 'hang', R: 'hang', expr: 'sad', facing: -1, look: -1 };
  if (f < 976) return { L: 'hang', R: 'hang', expr: 'squint', facing: -1, look: -1 };
  if (f < 1011) return { L: 'hang', R: 'hang', expr: 'dazed', facing: 0, look: 0, blink: f >= 995 && f < 999 ? 1 : undefined };
  if (f < 1060) return { L: 'hang', R: 'point', expr: 'nervous', facing: -1, look: -1 };
  if (f < VALVE - 12) return { L: 'hang', R: 'point', expr: 'smile_closed', facing: 1, look: 1 };
  if (f < VALVE + 8) return { L: 'hang', R: 'reach', expr: 'squint', facing: 1, look: 1 };
  if (f < 1151) return { L: 'hang', R: 'hang', expr: 'smile_closed', facing: -1, look: -1 };
  if (f < MUTE - 14) return { L: 'hang', R: 'hang', expr: 'squint', facing: -1, look: -1, headTilt: -4 };
  if (f < MUTE + 6) return { L: 'reach', R: 'hang', expr: 'stern', facing: -1, look: -1 };
  return { L: 'hip', R: 'hang', expr: 'grin', facing: 0, look: -1 };
};
const darPose = (f) => {
  if (f >= 1401) { const fl = f >= 1433 && f < 1500; return { L: fl ? (Math.floor(f / 9) % 2 ? 'up' : 'point') : 'hip', R: fl ? 'hip' : 'hip', expr: 'stern', facing: -1, look: -1, bob: fl ? q(0.01 * Math.abs(Math.sin(f * 0.5)), 3) : 0 }; }
  if (f >= 30 && f < 95) { const w = ((f - 30) / 34) % 1; return { L: 'swing', R: 'swing', walk: w, bob: walkBob(w), expr: 'stern', facing: 1, look: 1 }; }
  if (f < 104) return { L: 'hip', R: 'hip', expr: 'stern', facing: 1, look: 1 };
  if (f < 216) return { L: 'hip', R: f < 150 ? 'hip' : 'up', expr: 'smug', facing: 1, look: 1 };
  if (f < 266) return { L: 'reach', R: 'reach', expr: 'smug', facing: 1, look: 1, headTilt: 8 };
  if (f < 336) return { L: 'hip', R: 'hip', expr: 'smug', facing: 1, look: 1 };
  if (f < 360) { const w = ((f - 336) / 34) % 1; return { L: 'swing', R: 'swing', walk: w, bob: walkBob(w), expr: 'stern', facing: 1, look: 1 }; }
  if (f < 440) return { L: 'reach', R: 'reach', expr: 'stern', facing: 1, look: 1, bob: q(0.01 * Math.sin(f * 0.9), 3) };
  if (f < PIPE) return { L: 'hip', R: 'up', expr: 'smug', facing: 1, look: 1 };
  if (f < 616) return { L: 'up', R: 'up', expr: 'shock', facing: 1, look: 1 };
  if (f < MON) return { L: 'hip', R: 'up', expr: 'smug', facing: 1, look: 1 };
  if (f < MONE) { const k = Math.min(MSPOT.length - 1, Math.floor((f - MON) / 10)); return { L: 'reach', R: (f % 6) < 3 ? 'reach' : 'up', expr: 'stern', facing: MSPOT[k][2], look: MSPOT[k][2] }; }
  if (f < 1011) return { L: 'hip', R: 'hip', expr: f < 869 ? 'smug' : 'stern', facing: 1, look: 1 };
  if (f < VALVE + 4) return { L: 'cross', R: 'cross', expr: 'squint', facing: 1, look: 1 };
  if (f < 1158) return { L: 'hang', R: 'hang', expr: f < VALVE + 22 ? 'shock' : 'nervous', facing: 1, look: 1 };
  if (f < 1198) { const w = ((f - 1158) / 34) % 1; return { L: 'swing', R: 'swing', walk: w, bob: walkBob(w), expr: 'smug', facing: 1, look: 1 }; }
  if (f < MUTE) return { L: 'hip', R: 'up', expr: 'smug', facing: 1, look: 1, blink: f > 1240 && f < 1290 ? 1 : undefined };
  return { L: 'up', R: 'up', expr: 'shock', facing: 1, look: 1, bob: q(0.008 * Math.abs(Math.sin(f * 0.6)), 3) };
};
export const actorsAt = (f, T) => {
  const out = [], gnd = f >= 1401 ? SW : FL;
  const add = (who, o, seed, pos, spk, extra = {}) => { const i = idle(f, seed);
    out.push(R(T, who, { seed, blink: o.blink ?? blinkAt(f, seed), facing: 0, look: 0, ...o, expr: spk ? talk(f, spk, o.expr) : o.expr, bob: q((o.bob || 0) + (o.walk !== undefined ? 0 : i.bob), 3), tilt: q((o.tilt || 0) + i.tilt, 1), headTilt: q((o.headTilt || 0) + i.headTilt + (o.walk !== undefined ? 0 : nod(f, seed, 2.5)), 1) }, pos, { ground: gnd, ...extra })); };
  add(A, asepPose(f), 5, asepPos(f), 'A');
  add(D, darPose(f), 7, darPos(f), 'D');
  return out;
};

// ---------------- properti (kanvas 600x1000, jangkar bawah-tengah; tinggi kanvas ≈ 2×s meter) ----------------
const ink = '#14101a', TAPE = '#26262c', TAPEH = '#4a4a54';
const strip = (g, x0, y0, x1, y1, w) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); g.save(); g.translate(x0, y0); g.rotate(a);
  g.fillStyle = TAPE; g.strokeStyle = ink; g.lineWidth = 7; g.beginPath(); g.moveTo(0, -w / 2);
  for (let x = 0; x <= L; x += L / 6) g.lineTo(x, -w / 2 + (x > 0 && x < L ? 0 : 0)); g.lineTo(L + 10, -w / 4); g.lineTo(L - 6, 0); g.lineTo(L + 10, w / 4); g.lineTo(L, w / 2);
  g.lineTo(0, w / 2); g.lineTo(-10, w / 4); g.lineTo(6, 0); g.lineTo(-10, -w / 4); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = TAPEH; g.fillRect(8, -w / 2 + 7, L - 16, w * 0.16); g.restore(); };
const keran = (p, taped) => { const g = p.g; g.save(); g.lineJoin = 'round'; g.strokeStyle = ink; g.lineWidth = 14;
  g.fillStyle = '#c8ccd4'; g.beginPath(); g.roundRect(230, 900, 140, 100, 20); g.fill(); g.stroke();
  g.beginPath(); g.roundRect(270, 520, 60, 400, 26); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(275, 560); g.quadraticCurveTo(300, 420, 470, 470); g.lineTo(470, 540); g.quadraticCurveTo(340, 500, 330, 580); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#d8322f'; g.beginPath(); g.roundRect(240, 640, 120, 50, 18); g.fill(); g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.6)'; g.fillRect(282, 600, 12, 290);
  if (taped) { g.fillStyle = TAPE; g.beginPath(); g.ellipse(390, 500, 150, 120, -0.2, 0, 7); g.fill(); g.stroke();
    strip(g, 230, 420, 560, 560, 70); strip(g, 260, 600, 540, 400, 70); strip(g, 300, 380, 480, 640, 60); }
  g.restore(); };
const pipa = (p, taped) => { const g = p.g; g.save(); g.strokeStyle = ink; g.lineWidth = 14; g.fillStyle = '#b8bcc4';
  g.beginPath(); g.roundRect(255, 40, 90, 960, 30); g.fill(); g.stroke(); g.fillStyle = '#9aa0aa'; g.beginPath(); g.roundRect(225, 470, 150, 90, 20); g.fill(); g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.5)'; g.fillRect(272, 80, 14, 860);
  if (taped) { g.fillStyle = TAPE; g.beginPath(); g.ellipse(300, 515, 170, 140, 0, 0, 7); g.fill(); g.stroke(); strip(g, 110, 430, 490, 600, 80); strip(g, 120, 620, 480, 420, 80); }
  g.restore(); };
const kotak = (p, open) => { const g = p.g; g.save(); g.lineJoin = 'round'; g.strokeStyle = ink; g.lineWidth = 14;
  if (open) { g.fillStyle = '#a82820'; g.beginPath(); g.moveTo(60, 520); g.lineTo(110, 180); g.lineTo(490, 180); g.lineTo(540, 520); g.closePath(); g.fill(); g.stroke(); }
  g.fillStyle = '#d8322f'; g.beginPath(); g.roundRect(40, 560, 520, 440, 30); g.fill(); g.stroke();
  if (open) { for (let r = 0; r < 2; r++) for (let k = 0; k < 4; k++) { const x = 120 + k * 120 + (r ? 60 : 0), y = 560 - r * 70; if (r && k === 3) continue;
      g.fillStyle = TAPE; g.beginPath(); g.ellipse(x, y, 62, 46, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#e8d8b8'; g.beginPath(); g.ellipse(x, y, 26, 18, 0, 0, 7); g.fill(); g.stroke();
      g.fillStyle = TAPEH; g.fillRect(x - 40, y - 34, 40, 8); } }
  else { g.fillStyle = '#a82820'; g.beginPath(); g.roundRect(40, 480, 520, 110, 26); g.fill(); g.stroke(); g.fillStyle = '#4a4a54'; g.beginPath(); g.roundRect(220, 400, 160, 70, 30); g.fill(); g.stroke(); }
  g.fillStyle = '#f2c232'; g.beginPath(); g.roundRect(250, 640, 100, 60, 10); g.fill(); g.stroke();
  g.restore(); };
const rol = (p) => { const g = p.g; g.save(); g.strokeStyle = ink; g.lineWidth = 18; g.fillStyle = TAPE; g.beginPath(); g.arc(300, 620, 260, 0, 7); g.fill(); g.stroke();
  g.fillStyle = '#e8d8b8'; g.beginPath(); g.arc(300, 620, 110, 0, 7); g.fill(); g.stroke(); g.strokeStyle = TAPEH; g.lineWidth = 22; g.beginPath(); g.arc(300, 620, 200, 3.6, 4.6); g.stroke();
  g.fillStyle = TAPE; g.strokeStyle = ink; g.lineWidth = 12; g.beginPath(); g.moveTo(540, 640); g.lineTo(560, 960); g.lineTo(520, 930); g.lineTo(490, 970); g.lineTo(470, 640); g.closePath(); g.fill(); g.stroke(); g.restore(); };
const tapeX = (p, kind) => { const g = p.g; g.save();
  if (kind === 0) { strip(g, 70, 300, 530, 900, 90); strip(g, 70, 900, 530, 300, 90); }
  else if (kind === 1) { strip(g, 40, 500, 560, 560, 100); strip(g, 60, 700, 540, 640, 100); }
  else { strip(g, 120, 200, 480, 960, 90); strip(g, 60, 620, 560, 520, 90); strip(g, 100, 860, 520, 820, 80); }
  g.restore(); };
const lakbanBadan = (p, torn) => { const g = p.g; g.save();   // Asep dilakban ke tembok: 3 lajur, tangan kanan bebas
  strip(g, 0, 470, 600, 440, 70); if (!torn) strip(g, 10, 600, 590, 625, 70); strip(g, 20, 870, 580, 850, 70); g.restore(); };
const mulut = (p) => { const g = p.g; g.save(); strip(g, 90, 500, 510, 490, 150); strip(g, 140, 560, 460, 430, 70); g.restore(); };
const stopKran = (p, ang) => { const g = p.g; g.save(); g.strokeStyle = ink; g.lineWidth = 14; g.fillStyle = '#b8bcc4';
  g.beginPath(); g.roundRect(265, 0, 70, 1000, 24); g.fill(); g.stroke();
  g.fillStyle = '#9aa0aa'; g.beginPath(); g.roundRect(215, 380, 170, 160, 30); g.fill(); g.stroke();
  g.translate(300, 300); g.rotate(ang); g.strokeStyle = ink; g.lineWidth = 14; g.fillStyle = '#d8322f';
  g.beginPath(); g.arc(0, 0, 170, 0, 7); g.arc(0, 0, 110, 0, 7, true); g.fill('evenodd'); g.stroke();
  for (let k = 0; k < 4; k++) { g.save(); g.rotate(k * Math.PI / 2); g.fillRect(-18, 0, 36, 120); g.strokeRect(-18, 0, 36, 120); g.restore(); }
  g.beginPath(); g.arc(0, 0, 40, 0, 7); g.fill(); g.stroke(); g.restore(); };
// lakban montase: [frame muncul, pos, s, jenis]
const TP = [[MON + 2, [KX + 0.1, FL + 0.25, -1.22], 0.2, 0], [MON + 6, [KX + 0.85, 1.6, -1.33], 0.28, 0], [MON + 10, [KX - 1.4, CT + 0.02, -1.35], 0.22, 1], [MON + 14, [KX - 0.9, FL + 0.15, -1.29], 0.3, 2],
  [MON + 18, [KX + 1.3, FL + 0.15, -1.29], 0.3, 0], [MON + 22, [KX - 0.1, 2.3, -2.15], 0.5, 0], [MON + 26, [KX - 0.35, CT, -1.5], 0.17, 1], [MON + 30, [KX + 1.35, FL + 0.16, 0.2], 0.2, 0],
  [MON + 34, [KX + 2.2, 2.72, -2.05], 0.25, 1], [MON + 38, [KX - 2.9, 1.0, -0.6], 0.4, 2], [MON + 41, [KX - 1.9, FL + 0.1, -1.29], 0.3, 0], [MON + 44, [KX - 0.8, CT + 0.02, -1.85], 0.2, 2],
  [MON + 47, [KX + 1.35, 3.75, 0.15], 0.15, 1], [MON + 50, [KX + 0.4, FL + 0.6, -1.29], 0.25, 1], [MON + 53, [KX - 2.4, 2.4, -2.15], 0.4, 0], [MON + 56, [KX + 0.9, 2.05, -1.33], 0.2, 1],
  [MON + 59, [KX - 1.4, FL + 0.5, -1.29], 0.25, 2], [MON + 62, [KX + 3.1, 1.7, -0.8], 0.35, 0], [MON + 64, [KX - 0.2, FL + 0.02, -0.3], 0.3, 1], [MON + 66, [KX - 1.0, 3.2, -2.15], 0.3, 2]];
export const tapesAt = (f) => 1 * (f >= TAPE1) + TP.filter(([a]) => f >= a).length + (f >= ASEPT ? 1 : 0) + (f >= MUTE ? 1 : 0);
const FXC = (key, draw, pos, s, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: false, order: 9, ...extra });
const handPos = (P, side, up) => [P[0] + side * 0.36, P[1] + (up ? 1.55 : 0.95), P[2] + 0.12];
export const fxAt = (f, T) => { const out = [];
  if (f >= 1401) {   // halaman: mulut Bapak masih dilakban + sisa lakban di baju Asep
    const P = darPos(f); out.push(FXC('mulutH', mulut, [P[0] - 0.02, P[1] + 1.2, P[2] + 0.2], 0.22, { order: 14 }));
    out.push(FXC('sisaA', (p) => tapeX(p, 1), [AH[0], AH[1] + 0.75, AH[2] + 0.2], 0.22, { order: 13 }));
    return out; }
  out.push(FXC('keran' + (f >= TAPE1 ? 1 : 0), (p) => keran(p, f >= TAPE1), FAU, 0.25, { order: 8 }));
  if (f >= PIPE - 30) out.push(FXC('pipa' + (f >= TP[0][0] ? 1 : 0), (p) => pipa(p, f >= TP[0][0]), PIPEP, 0.42, { order: 8 }));
  const ang = f < VALVE - 6 ? 0 : -1.6 * M.smooth(clamp((f - VALVE + 6) / 12));
  out.push(FXC('val' + q(ang, 2), (p) => stopKran(p, ang), VAL, 0.32, { order: 8 }));
  // kotak perkakas di lantai (dibuka 222), lalu tetap di lantai
  if (f >= 104) out.push(FXC('kotak' + (f >= 222 ? 1 : 0), (p) => kotak(p, f >= 222), [KX - 0.45, FL, -0.15], 0.22, { order: 9 }));
  for (const [a, pos, s, kind] of TP) if (f >= a) { const k = clamp((f - a) / 4); out.push(FXC('tp' + a + '_' + q(k, 2), (p) => tapeX(p, kind), pos, s * (0.6 + 0.4 * M.back(k)), { order: 9 })); }
  if (f >= ASEPT) { const torn = f >= VALVE - 14; out.push(FXC('badan' + torn, (p) => lakbanBadan(p, torn), [AW[0], FL + 0.05, AW[2] + 0.22], 0.85, { order: 13 })); }
  // gulungan lakban di tangan Bapak
  const P = darPos(f), dp = darPose(f);
  if (f >= 360 && f < 440) out.push(FXC('rolA', rol, [FAU[0] - 0.08, CT + 0.1, FAU[2] + 0.35], 0.07, { order: 12 }));
  if ((f >= 440 && f < PIPE) || (f >= 616 && f < MON)) out.push(FXC('rolB', rol, handPos(P, 1, true), 0.08, { order: 12 }));
  if (f >= MON && f < MONE) out.push(FXC('rolM' + (f % 6 < 3), rol, handPos(P, dp.facing, (f % 6) >= 3), 0.08, { order: 12 }));
  if (f >= MUTE) { const k = clamp((f - MUTE) / 3); out.push(FXC('mulut' + q(k, 2), mulut, [P[0] + 0.02, P[1] + 1.2, P[2] + 0.2], 0.22 * (0.7 + 0.3 * k), { order: 14 })); }
  if (f >= MUTE - 8 && f < MUTE) out.push(FXC('rolC', rol, [P[0] + 0.3, P[1] + 1.35, P[2] + 0.25], 0.07, { order: 14 }));
  return out; };

// ---------------- overlay ----------------
const sub = (a, b_) => [a[0] - b_[0], a[1] - b_[1], a[2] - b_[2]], dot = (a, b_) => a[0] * b_[0] + a[1] * b_[1] + a[2] * b_[2];
const cross = (a, b_) => [a[1] * b_[2] - a[2] * b_[1], a[2] * b_[0] - a[0] * b_[2], a[0] * b_[1] - a[1] * b_[0]], norm = (a) => { const l = Math.hypot(...a); return [a[0] / l, a[1] / l, a[2] / l]; };
const proj = (f, P) => { const C = camAt(f), fw = norm(sub(C.look, C.pos)), rt = norm(cross(fw, [0, 1, 0])), up = cross(rt, fw), d = sub(P, C.pos), z = dot(d, fw);
  const th = Math.tan((C.fov || 40) * Math.PI / 360); return [540 + 540 * dot(d, rt) / (z * th * 0.5625), 960 - 960 * dot(d, up) / (z * th), z, 960 / (z * th)]; };
const TIP = [FAU[0] + 0.07, CT + 0.27, FAU[2] + 0.05], JOINT = [PIPEP[0], FL + 0.45, PIPEP[2] + 0.06];
const spray = (g, f, P0, V, str, seed, n = 34) => { if (str <= 0.01) return; g.save();
  for (let k = 0; k < n; k++) { const a = ((f * 0.06 + k / n + seed * 0.37) % 1), t = a * 0.55, sp = 1 + 0.25 * Math.sin(k * 12.9 + seed), sd = 0.18 * Math.sin(k * 7.7 + seed);
    const P = [P0[0] + (V[0] + sd) * t * sp, P0[1] + V[1] * t * sp - 4.9 * t * t, P0[2] + (V[2] + sd * 0.6) * t * sp], [x, y, z, sc] = proj(f, P); if (z < 0.2) continue;
    const r = Math.max(2, str * (0.018 + 0.012 * (k % 3)) * sc);
    g.globalAlpha = 0.85 * (1 - a * 0.6); g.fillStyle = '#7ac8ff'; g.strokeStyle = 'rgba(20,40,80,0.55)'; g.lineWidth = 2; g.beginPath(); g.ellipse(x, y, r, r * 1.25, 0, 0, 7); g.fill(); g.stroke();
    g.fillStyle = '#ffffff'; g.beginPath(); g.arc(x - r * 0.3, y - r * 0.35, r * 0.3, 0, 7); g.fill(); }
  g.restore(); };
const waterAt = (f) => { if (f >= VALVE + 4 || f >= 1401) return [];   // [titik, kecepatan, kekuatan]
  const w = [];
  if (f < TAPE1) w.push([TIP, [1.3, 2.0, 2.4], 1]);
  else { const pu = Math.max(0, Math.sin(f * 0.21)) * (f < MON ? 0.45 : 0.6); w.push([[TIP[0] + 0.04, TIP[1] + 0.03, TIP[2]], [0.6, 2.2, 1.2], pu]); w.push([[TIP[0] - 0.05, TIP[1], TIP[2]], [-0.9, 1.8, 1.0], Math.max(0, Math.sin(f * 0.17 + 2)) * 0.4]); }
  if (f >= PIPE && f < TP[0][0]) w.push([JOINT, [1.1, 2.7, 1.8], 1]);
  else if (f >= TP[0][0]) w.push([JOINT, [0.7, 1.6, 1.4], Math.max(0, Math.sin(f * 0.19 + 1)) * 0.5]);
  return w; };
const pop = (f, a, n = 6) => (f < a ? 0 : q(M.back(clamp((f - a) / n)), 2));
const outk = (f, b_, n = 5) => q(1 - M.smooth(ramp(f, b_ - n, b_)), 2);
const popk = (f, a, b_) => (f < a || f >= b_ ? 0 : Math.min(pop(f, a), outk(f, b_)));
const SPK = { A: ['#5dff8a', 'ASEP'], D: ['#ffb84a', 'PAK DARMAN'] };
const put = (g, cx, cy, sc, k, fn) => { if (k <= 0.01) return; g.save(); g.translate(cx, cy); g.scale(sc * k, sc * k); g.translate(-300, -500); fn({ g }); g.restore(); };
const font = (g, px, w = 700) => { g.font = `${w} ${px}px Fredoka, sans-serif`; };
const label = (g, f, a, b_, txt_, bg, y = 480, x = 540, sz = 52) => { const k = popk(f, a, b_); if (k <= 0.01) return; g.save(); g.translate(x, y); g.scale(k, k); g.rotate(-0.03); font(g, sz); g.textAlign = 'center'; g.textBaseline = 'middle';
  const w = g.measureText(txt_).width + 70; g.fillStyle = bg; g.strokeStyle = '#14101a'; g.lineWidth = 7; g.beginPath(); g.roundRect(-w / 2, -sz * 0.95, w, sz * 1.9, 22); g.fill(); g.stroke(); g.fillStyle = '#ffffff'; g.fillText(txt_, 0, 3); g.restore(); };
const bigText = (g, f, a, b_, txt_, col, y = 820, sz = 96) => { const k = popk(f, a, b_); if (k <= 0.01) return; g.save(); g.translate(540, y); g.scale(k, k); g.rotate(-0.05); font(g, sz); g.textAlign = 'center'; g.textBaseline = 'middle';
  g.lineWidth = 16; g.strokeStyle = '#14101a'; g.strokeText(txt_, 0, 0); g.fillStyle = col; g.fillText(txt_, 0, 0); g.restore(); };
// penghitung lakban (kanan atas)
const meter = (g, f) => { if (f < TAPE1 || f >= CARD) return; const n = tapesAt(f), k = pop(f, TAPE1); g.save(); g.translate(800, 210); g.scale(k, k);
  const hot = [TAPE1, ASEPT, MUTE, ...TP.map((t) => t[0])].some((x) => f >= x && f < x + 6);
  g.fillStyle = '#14101a'; g.strokeStyle = hot ? '#ffd23a' : '#f4f1ea'; g.lineWidth = 6; g.beginPath(); g.roundRect(-210, -62, 420, 124, 26); g.fill(); g.stroke();
  g.fillStyle = TAPE; g.strokeStyle = '#f4f1ea'; g.lineWidth = 5; g.beginPath(); g.arc(-145, 0, 40, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#e8d8b8'; g.beginPath(); g.arc(-145, 0, 16, 0, 7); g.fill();
  font(g, 30); g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = '#c8c4d0'; g.fillText('LAKBAN TERPAKAI', -88, -24);
  font(g, 58); g.fillStyle = hot ? '#ffd23a' : '#ffffff'; g.fillText(`${n} / 23`, -88, 22); g.restore(); };
const speed = (g, f) => { if (f < MON || f >= MONE) return; g.save(); g.strokeStyle = 'rgba(255,255,255,0.55)'; g.lineWidth = 6;
  for (let k = 0; k < 14; k++) { const y = (k * 137 + f * 53) % 1920, x = (k * 389) % 1080; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 160, y); g.stroke(); } g.restore(); };
export const overlayAt = (f, g, T) => {
  if (f < CARD) for (const [P0, V, s] of waterAt(f)) spray(g, f, P0, V, s, P0[1] * 10, s > 0.9 ? 40 : 16);
  meter(g, f); speed(g, f);
  bigText(g, f, 6, 40, 'CROOOT!', '#7ac8ff', 700, 120);
  label(g, f, 226, 266, 'ISI: LAKBAN 23 GULUNG 😐', '#d8322f', 560);
  label(g, f, 436, 484, 'BERES ✅', '#3aa86a', 520);
  bigText(g, f, PIPE, PIPE + 32, 'CROOOOOT!!', '#7ac8ff', 700, 120);
  label(g, f, MON, MONE, '⏩ 10 MENIT KEMUDIAN', '#14101a', 560);
  label(g, f, ASEPT, ASEPT + 30, '+1 ASEP 😐', '#7a4aa8', 700);
  bigText(g, f, VALVE, VALVE + 22, 'KLIK.', '#ffffff', 700, 110);
  label(g, f, VALVE + 14, 1150, 'AIR MATI ✅  (0 LAKBAN)', '#2f6ac8', 560);
  bigText(g, f, MUTE, MUTE + 20, 'SREEET!', '#ffd23a', 640, 110);
  label(g, f, 1401, 1440, '⏩ SORENYA...', '#14101a', 560);
  label(g, f, 1450, CARD, 'TERJEMAHAN: "SEP, BELIIN LAKBAN LAGI"', '#e08a1a', 560, 540, 40);
  if (f >= CARD) { g.fillStyle = '#1d1d26'; g.fillRect(0, 0, 1080, 1920); put(g, 540, 820, 1.2, pop(f, CARD), (p) => T.fxRoundCard(p, 'BAPAK BISA SENDIRI', 'LAKBAN: 23 GULUNG HABIS', '#d8322f', 40)); }
  if (f < CARD) for (let n = LINES.length - 1; n >= 0; n--) { const [who, a, b] = LINES[n]; if (f < a - 1 || f > b + 10) continue;
    const W = TXT[n].split(' '), wt = W.map((w) => w.replace(/[^A-Z0-9]/g, '').length + 2), tot = wt.reduce((x, y) => x + y, 0); let acc = 0, idx = 0;
    W.forEach((w, k) => { if (f >= a + (b - a) * acc / tot) idx = k; acc += wt[k]; });
    const [hue, nm] = SPK[who];
    const s0 = Math.floor(idx / 3) * 3, chunk = W.slice(s0, s0 + 3), st0 = a + (b - a) * W.slice(0, s0).reduce((x, w) => x + w.replace(/[^A-Z0-9]/g, '').length + 2, 0) / tot;
    put(g, 540, 1430, 1.75, f < 1 ? 1 : pop(f, st0 - 1, 4), (p) => T.fxBigCap(p, chunk, idx - s0, hue, nm, 1)); break; }
};
