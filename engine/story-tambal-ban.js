// "Cuma Tambal Ban, Kang" (gaya sinematik baru; rotasi: tokoh baru Kang Oli + Ucup cameo, set baru bengkel motor x=1500 sore, tag di jalan depan rumah No.17 magrib).
// Eskalasi: Asep dorong motor kempes mau ngapel -> Kang Oli periksa "detak mesin" pakai stetoskop (motor BIRU, bukan motor Asep) -> diagnosis "komplikasi"
// -> montase bongkar total, nota naik -> "bannya aman, masalahnya semuanya" (Rp4.750.000) -> twist: motor Asep yang MERAH, yang dibongkar motor Ucup
// -> Ucup: "kenapa tinggal setang?!" -> stetoskop ke dada Ucup -> callback jalan pulang: Ucup bawa setang, Asep dorong motor kempes "yang penting bannya aman".
import { M, camFromKeys, idle, blinkAt, q, clamp, lerp, ramp } from './motion.js';
import { VIS } from './visemes.js';
export const TOTAL = 1494;
const LINES = [['A', 12, 75], ['K', 87, 164], ['A', 191, 280], ['K', 295, 437], ['A', 509, 584], ['K', 602, 706], ['A', 748, 852], ['K', 870, 927], ['U', 963, 1077], ['K', 1092, 1175], ['U', 1214, 1330], ['A', 1345, 1456]];
const TXT = ['KANG! TAMBAL BAN, KANG! BURU-BURU, MAU NGAPEL!', 'SEBENTAR. SAYA PERIKSA DULU... DETAK MESINNYA.', 'KANG... ITU MOTOR, BUKAN PASIEN.', 'WAH... INI MAH KOMPLIKASI. BUSINYA LEMAH, RANTAINYA STRES.',
  'KANG! URANG CUMA MAU TAMBAL BAN!', 'BANNYA AMAN. MASALAHNYA... SEMUANYA.', 'KANG... MOTOR URANG MAH YANG MERAH. ITU MOTOR SIAPA?', 'LHO. SAYA KIRA YANG BIRU.',
  'KANG! MOTOR URANG KENAPA TINGGAL SETANG?!', 'TENANG, CUP. INI CUMA... KOMPLIKASI.', 'SEP... URANG PULANG BAWA SETANG DOANG.', 'SABAR, CUP. YANG PENTING... BANNYA AMAN.'];
const speaks = (f, who) => LINES.some(([w, a, b]) => w === who && f >= a - 2 && f <= b + 2);
const talk = (f, who, expr) => { if (!speaks(f, who)) return expr; const v = VIS[f] || 'X'; return v !== 'X' ? expr + '_v' + v : expr; };
export const CARD = 1468;
const STET = 140, MON = 440, MONE = 508, TOT = 690, SALAH = 878, UCIN = 930, STET2 = 1100, JLN = 1185;
const SH = [['buka', 0, 86], ['stet', 87, 190], ['pasien', 191, 294], ['diagnosa', 295, 437], ['montase', 438, 508], ['protes', 509, 601], ['semuanya', 602, 706], ['reaksi', 707, 747],
  ['merah', 748, 869], ['lho', 870, 950], ['ucup', 951, 1091], ['komplikasi', 1092, 1184], ['jalan', 1185, 1494]];
export const SHOTS = SH.map(([id, a, b]) => ({ id, a, b, light: id === 'jalan' ? 'magrib' : 'sore' }));
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
export const LIGHTS = {
  sore: { az: 235, el: 32, sky: '#ffe8c8', ground: '#5a4a40', hemi: 1.35, sun: '#ffd8a0', sunI: 2.3, fog: '#f0d8b8', fogNear: 40, fogFar: 200, skyTop: '#6a9ae0', skyHor: '#ffe0b0', sat: 1.1, vig: 0.26, gain: '#fff4e4', shadowExt: 9 },
  magrib: { az: 250, el: 12, sky: '#ffb890', ground: '#4a3438', hemi: 1.15, sun: '#ff9a60', sunI: 2.0, fog: '#c88a7a', fogNear: 40, fogFar: 180, skyTop: '#3a3a8a', skyHor: '#ff9a6a', sat: 1.12, vig: 0.34, gain: '#ffe8dc', shadowExt: 10 } };
export const lightFor = (S) => ({ ...LIGHTS[S.light] });
const BX = 1500, HR = 240, FL = 0.5, SW = 0.53;
const MB = [BX + 1.0, FL, -1.0], KP = [BX + 1.95, FL, -0.75], KP2 = [BX + 2.05, FL, -0.25], UP = [BX + 2.75, FL, 0.0];
const AP = [BX - 0.35, FL, 0.15];
const K = (pos, look, fov) => ({ pos, look, fov });
// jalan pulang (magrib): rombongan bergerak ke kanan
const gx = (f) => lerp(HR - 2.6, HR + 0.4, clamp((f - JLN) / (TOTAL - JLN)));
const CAMS = {
  buka: [{ f: 0, ...K([BX - 3.5, 1.9, 4.9], [BX - 3.2, 1.45, 0.3], 54) }, { f: 86, ...K([BX - 0.6, 1.95, 5.2], [BX - 0.3, 1.4, -0.7], 54) }],
  stet: [{ f: 0, ...K([BX + 1.15, 1.8, 3.3], [BX + 1.3, 1.4, -0.9], 46) }, { f: 103, ...K([BX + 1.15, 1.8, 2.9], [BX + 1.3, 1.4, -0.9], 45) }],
  pasien: [{ f: 0, ...K([BX + 0.6, 1.9, 4.3], [BX + 0.75, 1.55, -0.6], 50) }, { f: 103, ...K([BX + 0.6, 1.9, 4.1], [BX + 0.75, 1.55, -0.6], 50) }],
  diagnosa: [{ f: 0, ...K([KP[0] - 0.35, 1.25, 1.5], [KP[0], 2.1, KP[2]], 46) }, { f: 142, ...K([KP[0] - 0.35, 1.25, 1.2], [KP[0], 2.1, KP[2]], 45) }],   // low: Kang sok ahli
  montase: [{ f: 0, ...K([BX + 0.6, 3.1, 5.8], [BX + 0.6, 1.0, -1.0], 54) }, { f: 70, ...K([BX + 0.6, 3.1, 5.5], [BX + 0.6, 1.0, -1.0], 54) }],
  protes: [{ f: 0, ...K([BX + 0.75, 1.9, 3.6], [BX + 0.8, 1.6, -0.5], 50) }, { f: 92, ...K([BX + 0.75, 1.9, 3.4], [BX + 0.8, 1.6, -0.5], 50) }],
  semuanya: [{ f: 0, ...K([KP[0] - 0.4, 1.95, KP[2] + 2.1], [KP[0], 2.05, KP[2]], 40) }, { f: 104, ...K([KP[0] - 0.4, 1.95, KP[2] + 1.7], [KP[0], 2.05, KP[2]], 39) }],
  reaksi: [{ f: 0, ...K([AP[0], 2.9, AP[2] + 2.0], [AP[0], 1.85, AP[2]], 42) }, { f: 40, ...K([AP[0], 2.9, AP[2] + 1.85], [AP[0], 1.85, AP[2]], 42) }],   // high: Asep kalah
  merah: [{ f: 0, ...K([BX - 0.4, 2.2, 5.4], [BX - 0.4, 1.3, -0.7], 56) }, { f: 121, ...K([BX - 0.4, 2.2, 5.1], [BX - 0.4, 1.3, -0.7], 55) }],
  lho: [{ f: 0, ...K([KP[0] - 0.35, 1.9, KP[2] + 2.1], [KP[0], 2.05, KP[2]], 40) }, { f: 80, ...K([KP[0] - 0.35, 1.9, KP[2] + 2.0], [KP[0], 2.05, KP[2]], 40) }],
  ucup: [{ f: 0, ...K([BX + 1.9, 1.9, 4.2], [BX + 2.0, 1.5, -0.4], 52) }, { f: 140, ...K([BX + 1.9, 1.9, 3.8], [BX + 2.0, 1.5, -0.4], 51) }],
  komplikasi: [{ f: 0, ...K([BX + 2.4, 1.9, 2.7], [BX + 2.4, 1.9, -0.2], 46) }, { f: 92, ...K([BX + 2.4, 1.9, 2.4], [BX + 2.4, 1.9, -0.2], 45) }] };
const KICKS = [{ f: TOT, a: 0.045 }, { f: SALAH, a: 0.04 }];
export const camAt = (f) => { const S = shotAt(f);
  let c; if (S.id === 'jalan') { const x = gx(f) - 0.1; c = { pos: [x, 2.0, 5.0], look: [x, 1.5, 0.9], fov: 50 }; }
  else { const keys = CAMS[S.id].map((k) => ({ ...k, f: S.a + k.f })); c = camFromKeys(keys, f, { kicks: KICKS, creep: 0 }); }
  c.pos = [c.pos[0] + q(0.006 * Math.sin(f * 0.19) + 0.003 * Math.sin(f * 0.51), 4), c.pos[1] + q(0.005 * Math.sin(f * 0.33 + 1), 4), c.pos[2]];
  c.roll = 0; c.flash = 0; return c; };
const dist = (a, b_) => Math.hypot(a[0] - b_[0], a[1] - b_[1], a[2] - b_[2]);
export const dofAt = (f) => { const C = camAt(f), id = shotAt(f).id; return { focus: dist(C.pos, C.look), cinf: ['diagnosa', 'semuanya', 'reaksi', 'lho'].includes(id) ? 8 : 3 }; };
export const worldAt = (f) => ({ curtain: 1, night: false, noBig: true, laugh: 0, krlMove: 0, rideOn: 0 });

// ---------------- tokoh ----------------
const R = (T, who, o, pos, extra = {}) => ({ key: who + JSON.stringify(o) + (extra.roll || '') + (extra.s || ''), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], ...extra });
const nod = (f, seed, a = 3) => a * Math.sin(f * 0.07 + seed) + 0.5 * a * Math.sin(f * 0.023 + seed * 2);
const walkBob = (w, a = 0.022) => q(a * (0.5 - 0.5 * Math.cos(4 * Math.PI * w)), 3);
const wk = (f, f0, C, o) => { const w = ((f - f0) / C) % 1; return { L: 'swing', R: 'swing', walk: w, bob: walkBob(w), ...o }; };
const A = 'asepNgapelDorong', KO = 'kangOli', U = 'ucupKaosOranye';
// motor merah (Asep): didorong masuk dari jalan
const redX = (f) => (f < 70 ? lerp(BX - 3.1, BX - 1.25, M.smooth(clamp(f / 70))) : BX - 1.25);
const redZ = (f) => (f < 70 ? lerp(1.2, -0.35, M.smooth(clamp(f / 70))) : -0.35);
const asepPos = (f) => {
  if (f >= JLN) return [gx(f), SW, 0.95];
  if (f < 70) return [redX(f) - 0.75, FL, redZ(f) + 0.35];
  if (f < 100) { const u = M.smooth(clamp((f - 70) / 30)); return [lerp(redX(70) - 0.75, AP[0], u), FL, lerp(0.0, AP[2], u)]; }
  return [...AP];
};
const asepPose = (f) => {
  if (f >= JLN) return wk(f, JLN, 30, { expr: f < 1345 ? 'smile_closed' : 'grin', facing: 1, look: f >= 1345 ? -1 : 1, L: 'reach', R: 'reach' });   // dorong motor
  if (f < 70) return { ...wk(f, 0, 24, {}), L: 'reach', R: 'reach', expr: 'grin', facing: 1, look: 1 };
  if (f < 100) return wk(f, 70, 24, { expr: 'grin', facing: 1, look: 1 });
  if (f < 191) return { L: 'hip', R: 'hip', expr: f < STET ? 'smile_closed' : 'squint', facing: 1, look: 1 };
  if (f < 295) return { L: 'hip', R: 'point', expr: 'dazed', facing: 1, look: 1 };
  if (f < MON) return { L: 'cheek', R: 'hang', expr: 'nervous', facing: 1, look: 1 };
  if (f < MONE) return { L: 'cheek', R: 'cheek', expr: 'shock', facing: 1, look: 1 };
  if (f < 602) return { L: 'up', R: 'up', expr: 'pained', facing: 1, look: 1 };
  if (f < TOT) return { L: 'hang', R: 'hang', expr: 'nervous', facing: 1, look: 1 };
  if (f < 748) return { L: 'cheek', R: 'cheek', expr: 'shock', facing: 0, look: 0 };
  if (f < 790) return { L: 'hang', R: 'hang', expr: 'dazed', facing: -1, look: -1, headTilt: 5 };   // lirik motor merah
  if (f < 870) return { L: 'point', R: 'hip', expr: 'nervous', facing: -1, look: -1 };
  if (f < 963) return { L: 'hang', R: 'hang', expr: 'squint', facing: 1, look: 1 };
  if (f < 1092) return { L: 'cheek', R: 'hang', expr: 'nervous', facing: 1, look: 1 };
  return { L: 'hang', R: 'hang', expr: 'squint', facing: 1, look: 1 };
};
// montase: Kang loncat-loncat ngebongkar (jump cut)
const MSPOT = [[BX + 1.75, -0.7, -1], [BX + 0.35, -0.75, 1], [BX + 1.6, -1.6, -1], [BX + 0.5, -0.6, 1], [BX + 1.8, -0.55, -1], [BX + 1.4, -0.8, -1], [BX + 1.95, -0.75, -1]];
const kangPos = (f) => {
  if (f >= MON && f < MONE) { const k = Math.min(MSPOT.length - 1, Math.floor((f - MON) / 10)); return [MSPOT[k][0], FL, MSPOT[k][1]]; }
  if (f >= 1077 && f < 1092) { const u = M.smooth(clamp((f - 1077) / 15)); return [lerp(KP[0], KP2[0], u), FL, lerp(KP[2], KP2[2], u)]; }
  if (f >= 1092 && f < JLN) return [...KP2];
  return [...KP];
};
const kangPose = (f) => {
  if (f < 87) return { L: 'hip', R: 'hip', expr: 'smile_closed', facing: -1, look: -1 };
  if (f < STET) return { L: 'hip', R: 'up', expr: 'squint', facing: -1, look: -1 };
  if (f < 295) return { L: 'reach', R: 'hang', expr: 'squint', facing: -1, look: -1, headTilt: 6, blink: f > 170 && f < 190 ? 1 : undefined };
  if (f < MON) return { L: 'hip', R: f < 370 ? 'temple' : 'point', expr: 'stern', facing: -1, look: -1 };
  if (f < MONE) { const k = Math.floor((f - MON) / 10); return { L: 'reach', R: (f % 6) < 3 ? 'reach' : 'up', expr: 'stern', facing: MSPOT[Math.min(k, MSPOT.length - 1)][2], look: MSPOT[Math.min(k, MSPOT.length - 1)][2] }; }
  if (f < 602) return { L: 'cross', R: 'cross', expr: 'smile_closed', facing: -1, look: -1 };
  if (f < 707) return { L: 'hip', R: 'hip', expr: 'stern', facing: 0, look: -1 };
  if (f < 870) return { L: 'hip', R: 'hip', expr: f < 800 ? 'smile_closed' : 'squint', facing: -1, look: -1 };
  if (f < 963) return { L: 'hang', R: 'hang', expr: 'dazed', facing: 0, look: 0, blink: f > 935 && f < 940 ? 1 : undefined };
  if (f < 1077) return { L: 'hang', R: 'hang', expr: 'nervous', facing: 1, look: 1 };
  if (f < 1092) return wk(f, 1077, 30, { expr: 'squint', facing: 1, look: 1 });
  return { L: 'reach', R: 'hip', expr: 'smile_closed', facing: 1, look: 1 };
};
const ucupPos = (f) => {
  if (f >= JLN) return [gx(f) - 0.85, SW, 0.75];
  if (f < UCIN) return null;
  const u = M.smooth(clamp((f - UCIN) / 33)); return [lerp(BX + 4.4, UP[0], u), FL, lerp(2.2, UP[2], u)];
};
const ucupPose = (f) => {
  if (f >= JLN) return wk(f, JLN, 34, { expr: 'sad', facing: 1, look: 1, L: 'lift', R: 'lift', headTilt: -6 });
  if (f < UCIN + 33) return wk(f, UCIN, 26, { expr: 'smile_closed', facing: -1, look: -1 });
  if (f < 963) return { L: 'hang', R: 'hang', expr: 'shock', facing: -1, look: -1 };
  if (f < 1092) return { L: 'cheek', R: 'cheek', expr: 'shock', facing: -1, look: -1 };
  return { L: 'hang', R: 'hang', expr: 'sad', facing: -1, look: -1 };
};
export const actorsAt = (f, T) => {
  const out = [], gnd = f >= JLN ? SW : FL;
  const add = (who, o, seed, pos, spk, extra = {}) => { if (!pos) return; const i = idle(f, seed);
    out.push(R(T, who, { seed, blink: o.blink ?? blinkAt(f, seed), facing: 0, look: 0, ...o, expr: spk ? talk(f, spk, o.expr) : o.expr, bob: q((o.bob || 0) + (o.walk !== undefined ? 0 : i.bob), 3), tilt: q((o.tilt || 0) + i.tilt, 1), headTilt: q((o.headTilt || 0) + i.headTilt + (o.walk !== undefined ? 0 : nod(f, seed, 2.5)), 1) }, pos, { ground: gnd, ...extra })); };
  add(A, asepPose(f), 5, asepPos(f), 'A');
  if (f < JLN) add(KO, kangPose(f), 9, kangPos(f), 'K');
  add(U, ucupPose(f), 11, ucupPos(f), 'U');
  return out;
};

// ---------------- properti (kanvas 600x1000, jangkar bawah-tengah; tinggi kanvas ≈ 2×s meter) ----------------
const ink = '#14101a';
// motor: st 0 utuh, 1 tanpa bodi (rangka + roda + jok), flat = ban belakang kempes
const motor = (p, T, col, st, flat) => { const g = p.g;
  if (st === 0) T.fxSkuter(p, col);
  else { for (const x of [150, 450]) { p.ell(x, 900, 62, 62, '#22201e', 10); p.ell(x, 900, 26, 26, '#c9cfd6', 6); }
    p.stroke([[150, 900], [260, 800], [400, 800], [450, 900]], 14, '#5a5a64'); p.stroke([[400, 800], [460, 640]], 14, '#5a5a64'); p.stroke([[420, 640], [500, 640]], 14, '#2a2a32'); }
  if (flat) { g.clearRect(70, 864, 160, 110); g.save(); g.strokeStyle = ink; g.lineWidth = 9; g.fillStyle = '#22201e'; g.beginPath(); g.ellipse(150, 940, 86, 30, 0, 0, 7); g.fill(); g.stroke();
    g.fillStyle = '#c9cfd6'; g.beginPath(); g.ellipse(150, 930, 26, 20, 0, 0, 7); g.fill(); g.stroke(); g.restore(); } };
const setang = (p, pole = true) => { const g = p.g; g.save(); g.lineCap = 'round'; g.strokeStyle = ink; g.lineWidth = 34;
  if (pole) { g.beginPath(); g.moveTo(300, 1000); g.lineTo(300, 520); g.stroke(); g.strokeStyle = '#6a6a74'; g.lineWidth = 20; g.beginPath(); g.moveTo(300, 990); g.lineTo(300, 520); g.stroke(); }
  g.strokeStyle = ink; g.lineWidth = 40; g.beginPath(); g.moveTo(90, 470); g.quadraticCurveTo(300, 540, 510, 470); g.stroke(); g.strokeStyle = '#3a3a44'; g.lineWidth = 26; g.beginPath(); g.moveTo(90, 470); g.quadraticCurveTo(300, 540, 510, 470); g.stroke();
  g.strokeStyle = ink; g.lineWidth = 12; g.fillStyle = '#2a2a32'; for (const x of [90, 510]) { g.beginPath(); g.roundRect(x - 40, 440, 80, 60, 18); g.fill(); g.stroke(); }
  for (const s of [-1, 1]) { g.beginPath(); g.moveTo(300 + s * 140, 500); g.lineTo(300 + s * 190, 300); g.stroke(); g.fillStyle = '#c9e4f4'; g.beginPath(); g.ellipse(300 + s * 195, 270, 50, 38, 0, 0, 7); g.fill(); g.stroke(); }
  g.fillStyle = '#ffe08a'; g.beginPath(); g.ellipse(300, 560, 60, 44, 0, 0, 7); g.fill(); g.stroke(); g.restore(); };
const onderdil = (p, kind) => { const g = p.g; g.save(); g.lineJoin = 'round'; g.strokeStyle = ink; g.lineWidth = 10;
  const tire = (x, y, r) => { g.fillStyle = '#22201e'; g.beginPath(); g.ellipse(x, y, r, r * 0.42, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#c9cfd6'; g.beginPath(); g.ellipse(x, y - 4, r * 0.4, r * 0.17, 0, 0, 7); g.fill(); g.stroke(); };
  if (kind === 0) { tire(200, 940, 120); tire(230, 870, 115); g.fillStyle = '#2f5aa8'; g.beginPath(); g.moveTo(330, 980); g.lineTo(360, 760); g.lineTo(560, 790); g.lineTo(580, 980); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#2a2a32'; g.beginPath(); g.roundRect(60, 760, 260, 70, 30); g.fill(); g.stroke(); }
  else { g.fillStyle = '#9aa2ac'; g.beginPath(); g.roundRect(60, 840, 260, 150, 20); g.fill(); g.stroke(); for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(80 + k * 60, 840); g.lineTo(80 + k * 60, 990); g.stroke(); }
    g.fillStyle = '#5a5a64'; g.beginPath(); g.roundRect(340, 900, 240, 70, 35); g.fill(); g.stroke(); g.fillStyle = '#2f5aa8'; g.beginPath(); g.ellipse(430, 860, 110, 50, -0.2, 0, 7); g.fill(); g.stroke();
    g.strokeStyle = '#3a3a44'; g.lineWidth = 12; g.beginPath(); for (let k = 0; k < 20; k++) g.lineTo(100 + k * 22, 990 - 18 * Math.abs(Math.sin(k * 0.6))); g.stroke();
    g.strokeStyle = ink; g.lineWidth = 8; g.fillStyle = '#c9cfd6'; for (const [x, y] of [[320, 990], [380, 985], [250, 988], [520, 990]]) { g.beginPath(); g.arc(x, y - 10, 12, 0, 7); g.fill(); g.stroke(); } }
  g.restore(); };
const kunci = (p) => { const g = p.g; g.save(); g.translate(300, 600); g.rotate(-0.6); g.strokeStyle = ink; g.lineWidth = 16; g.fillStyle = '#b8bcc4';
  g.beginPath(); g.roundRect(-40, -260, 80, 460, 30); g.fill(); g.stroke(); g.beginPath(); g.arc(0, -300, 90, 0.6, Math.PI * 2 - 0.6 + Math.PI * 0.0); g.lineTo(0, -300); g.closePath(); g.fill(); g.stroke(); g.restore(); };
const FXC = (key, draw, pos, s, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: false, order: 9, ...extra });
const MS = 1.05;
export const fxAt = (f, T) => { const out = [];
  if (f >= JLN) {   // jalan pulang: motor merah kempes didorong + Ucup bawa setang
    const x = gx(f); out.push(FXC('mJ', (p) => motor(p, T, '#c0302c', 0, 1), [x + 0.75, SW, 0.75], MS, { order: 8 }));
    const w = ((f - JLN) / 34) % 1; out.push(FXC('stJ' + q(w, 1), (p) => setang(p, false), [x - 0.85, SW + 0.62 + 0.02 * Math.sin(w * 6.28), 1.05], 0.56, { order: 14 }));
    return out; }
  out.push(FXC('mR', (p) => motor(p, T, '#c0302c', 0, 1), [redX(f), FL, redZ(f)], MS, { order: 8 }));
  const st = f < MON + 18 ? 0 : f < MON + 40 ? 1 : 2;
  if (st < 2) out.push(FXC('mB' + st, (p) => motor(p, T, '#2f5aa8', st, 0), MB, MS, { order: 8 }));
  else out.push(FXC('setang', (p) => setang(p, true), [MB[0] + 0.25, FL, MB[2]], 0.72, { order: 8 }));
  if (f >= MON + 18) out.push(FXC('pile0', (p) => onderdil(p, 0), [MB[0] - 0.55, FL, MB[2] + 0.55], 0.5, { order: 9 }));
  if (f >= MON + 40) out.push(FXC('pile1', (p) => onderdil(p, 1), [MB[0] + 0.75, FL, MB[2] + 0.75], 0.45, { order: 9 }));
  if (f >= MON && f < MONE) { const P = kangPos(f), k = Math.min(MSPOT.length - 1, Math.floor((f - MON) / 10)); out.push(FXC('kunci' + (f % 6 < 3), kunci, [P[0] + MSPOT[k][2] * 0.38, FL + 1.0, P[2] + 0.15], 0.16, { order: 13 })); }
  return out; };

// ---------------- overlay ----------------
const sub = (a, b_) => [a[0] - b_[0], a[1] - b_[1], a[2] - b_[2]], dot = (a, b_) => a[0] * b_[0] + a[1] * b_[1] + a[2] * b_[2];
const cross = (a, b_) => [a[1] * b_[2] - a[2] * b_[1], a[2] * b_[0] - a[0] * b_[2], a[0] * b_[1] - a[1] * b_[0]], norm = (a) => { const l = Math.hypot(...a); return [a[0] / l, a[1] / l, a[2] / l]; };
const proj = (f, P) => { const C = camAt(f), fw = norm(sub(C.look, C.pos)), rt = norm(cross(fw, [0, 1, 0])), up = cross(rt, fw), d = sub(P, C.pos), z = dot(d, fw);
  const th = Math.tan((C.fov || 40) * Math.PI / 360); return [540 + 540 * dot(d, rt) / (z * th * 0.5625), 960 - 960 * dot(d, up) / (z * th), z, 960 / (z * th)]; };
// stetoskop: dari leher Kang ke titik periksa (motor biru / dada Ucup)
const stetoskop = (g, f) => { let tgt = null; const P = kangPos(f);
  if (f >= STET && f < 295) tgt = [MB[0] + 0.15, FL + 0.75, MB[2] + 0.2];
  if (f >= STET2 && f < JLN) tgt = [UP[0] - 0.05, FL + 1.25, UP[2] + 0.15];
  if (!tgt) return; const n = [P[0] + (f >= STET2 ? 0.05 : -0.05), FL + 1.42, P[2] + 0.14], h = [P[0] + (f >= STET2 ? 0.35 : -0.38), FL + 1.05, P[2] + 0.25];
  const [ax, ay, az, sa] = proj(f, n), [bx, by, bz, sb] = proj(f, tgt), [hx, hy] = proj(f, h); if (az < 0.2 || bz < 0.2) return;
  g.save(); g.lineCap = 'round'; g.strokeStyle = '#14101a'; g.lineWidth = Math.max(4, sa * 0.028); g.beginPath(); g.moveTo(ax, ay); g.quadraticCurveTo(hx, hy + sa * 0.25, bx, by); g.stroke();
  g.strokeStyle = '#3a3a48'; g.lineWidth = Math.max(2, sa * 0.016); g.beginPath(); g.moveTo(ax, ay); g.quadraticCurveTo(hx, hy + sa * 0.25, bx, by); g.stroke();
  const r = Math.max(8, sb * 0.045); g.fillStyle = '#c9cfd6'; g.strokeStyle = '#14101a'; g.lineWidth = 4; g.beginPath(); g.arc(bx, by, r, 0, 7); g.fill(); g.stroke(); g.restore(); };
const pop = (f, a, n = 6) => (f < a ? 0 : q(M.back(clamp((f - a) / n)), 2));
const outk = (f, b_, n = 5) => q(1 - M.smooth(ramp(f, b_ - n, b_)), 2);
const popk = (f, a, b_) => (f < a || f >= b_ ? 0 : Math.min(pop(f, a), outk(f, b_)));
const SPK = { A: ['#5dff8a', 'ASEP'], K: ['#ff9a4a', 'KANG OLI'], U: ['#7ab8ff', 'UCUP'] };
const put = (g, cx, cy, sc, k, fn) => { if (k <= 0.01) return; g.save(); g.translate(cx, cy); g.scale(sc * k, sc * k); g.translate(-300, -500); fn({ g }); g.restore(); };
const font = (g, px, w = 700) => { g.font = `${w} ${px}px Fredoka, sans-serif`; };
const label = (g, f, a, b_, txt_, bg, y = 480, x = 540, sz = 52) => { const k = popk(f, a, b_); if (k <= 0.01) return; g.save(); g.translate(x, y); g.scale(k, k); g.rotate(-0.03); font(g, sz); g.textAlign = 'center'; g.textBaseline = 'middle';
  const w = g.measureText(txt_).width + 70; g.fillStyle = bg; g.strokeStyle = '#14101a'; g.lineWidth = 7; g.beginPath(); g.roundRect(-w / 2, -sz * 0.95, w, sz * 1.9, 22); g.fill(); g.stroke(); g.fillStyle = '#ffffff'; g.fillText(txt_, 0, 3); g.restore(); };
const bigText = (g, f, a, b_, txt_, col, y = 820, sz = 96) => { const k = popk(f, a, b_); if (k <= 0.01) return; g.save(); g.translate(540, y); g.scale(k, k); g.rotate(-0.05); font(g, sz); g.textAlign = 'center'; g.textBaseline = 'middle';
  g.lineWidth = 16; g.strokeStyle = '#14101a'; g.strokeText(txt_, 0, 0); g.fillStyle = col; g.fillText(txt_, 0, 0); g.restore(); };
// nota bengkel (kiri atas): baris muncul satu-satu
const NOTA = [[165, 'PERIKSA DETAK MESIN', 150], [380, 'BUSI LEMAH', 85], [410, 'RANTAI STRES', 320], [MON + 6, 'TERAPI KARBU', 650], [MON + 18, 'GANTI KAMPAS', 210],
  [MON + 30, 'TURUN MESIN', 1900], [MON + 42, 'KONSELING ONDERDIL', 400], [MON + 54, 'BONGKAR TOTAL', 1035]];
const rp = (n) => n.toLocaleString('id-ID');
const nota = (g, f) => { if (f < 165 || f >= JLN) return; const rows = NOTA.filter(([a]) => f >= a), k = pop(f, 165); g.save(); g.translate(40, 150); g.scale(k, k); g.rotate(-0.02);
  const H = 96 + rows.length * 44 + (f >= TOT ? 70 : 0) + (f >= 650 ? 44 : 0);
  g.fillStyle = '#fffbea'; g.strokeStyle = '#14101a'; g.lineWidth = 6; g.beginPath(); g.roundRect(0, 0, 470, H, 16); g.fill(); g.stroke();
  font(g, 34); g.fillStyle = '#2f5aa8'; g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillText('NOTA BENGKEL', 22, 36); g.fillStyle = '#c8c0a8'; g.fillRect(20, 62, 430, 3);
  font(g, 26, 600); rows.forEach(([a, t, v], i) => { const y = 92 + i * 44, nw = f < a + 6; g.fillStyle = nw ? '#d8322f' : '#2a2630'; g.textAlign = 'left'; g.fillText(t, 22, y); g.textAlign = 'right'; g.fillText(rp(v * 1000), 450, y); });
  let y = 92 + rows.length * 44;
  if (f >= 650) { font(g, 26, 700); g.fillStyle = '#3aa86a'; g.textAlign = 'left'; g.fillText('TAMBAL BAN', 22, y); g.textAlign = 'right'; g.fillText('GRATIS ✨', 450, y); y += 44; }
  if (f >= TOT) { g.fillStyle = '#14101a'; g.fillRect(20, y - 16, 430, 3); font(g, 38); g.fillStyle = '#d8322f'; g.textAlign = 'left'; g.fillText('TOTAL', 22, y + 22); g.textAlign = 'right'; g.fillText('Rp' + rp(4750000), 450, y + 22); }
  if (f >= SALAH) { const s = pop(f, SALAH, 5); g.save(); g.translate(235, H / 2); g.rotate(-0.28); g.scale(1.6 - 0.6 * s, 1.6 - 0.6 * s); g.globalAlpha = Math.min(1, s * 1.2);
    g.strokeStyle = '#d8322f'; g.lineWidth = 10; g.beginPath(); g.roundRect(-200, -55, 400, 110, 14); g.stroke(); font(g, 62); g.fillStyle = '#d8322f'; g.textAlign = 'center'; g.fillText('SALAH MOTOR', 0, 4); g.restore(); }
  g.restore(); };
const speed = (g, f) => { if (f < MON || f >= MONE) return; g.save(); g.strokeStyle = 'rgba(255,255,255,0.55)'; g.lineWidth = 6;
  for (let k = 0; k < 14; k++) { const y = (k * 137 + f * 53) % 1920, x = (k * 389) % 1080; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 160, y); g.stroke(); } g.restore(); };
const tag = (g, f, P, txt_, col, a, b_) => { if (f < a || f >= b_) return; const [x, y, z] = proj(f, P); if (z < 0.2) return; const k = popk(f, a, b_); g.save(); g.translate(x, y); g.scale(k, k); font(g, 34);
  g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(txt_).width + 40; g.fillStyle = col; g.strokeStyle = '#14101a'; g.lineWidth = 5; g.beginPath(); g.roundRect(-w / 2, -30, w, 60, 16); g.fill(); g.stroke();
  g.fillStyle = '#fff'; g.fillText(txt_, 0, 2); g.beginPath(); g.moveTo(-12, 30); g.lineTo(12, 30); g.lineTo(0, 50); g.closePath(); g.fillStyle = col; g.fill(); g.restore(); };
export const overlayAt = (f, g, T) => {
  if (f < CARD) stetoskop(g, f);
  nota(g, f); speed(g, f);
  label(g, f, 168, 192, 'DETAK MESIN: 0 BPM 💔', '#d8322f', 620);
  label(g, f, MON, MONE, '⏩ 15 MENIT KEMUDIAN', '#14101a', 760);
  bigText(g, f, TOT, TOT + 40, 'Rp4.750.000', '#ff6a5a', 760, 110);
  tag(g, f, [BX - 1.25, FL + 1.45, -0.35], 'MOTOR ASEP (KEMPES)', '#c0302c', 790, 870);
  tag(g, f, [MB[0] + 0.25, FL + 1.45, MB[2]], 'MOTOR ... UCUP?', '#2f5aa8', 815, 870);
  label(g, f, 1110, JLN, 'DIAGNOSA: UCUP STRES 🩺', '#2f5aa8', 760, 540, 46);
  label(g, f, JLN, JLN + 50, '⏩ MAGRIB...', '#14101a', 620);
  label(g, f, 1390, CARD, 'BAN: MASIH KEMPES 🫠', '#c0302c', 620);
  if (f >= CARD) { g.fillStyle = '#1d1d26'; g.fillRect(0, 0, 1080, 1920); put(g, 540, 820, 1.2, pop(f, CARD), (p) => T.fxRoundCard(p, 'CUMA TAMBAL BAN', 'NOTA: Rp4.750.000 (BAN BELUM)', '#2f5aa8', 40)); }
  if (f < CARD) for (let n = LINES.length - 1; n >= 0; n--) { const [who, a, b] = LINES[n]; if (f < a - 1 || f > b + 10) continue;
    const W = TXT[n].split(' '), wt = W.map((w) => w.replace(/[^A-Z0-9]/g, '').length + 2), tot = wt.reduce((x, y) => x + y, 0); let acc = 0, idx = 0;
    W.forEach((w, k) => { if (f >= a + (b - a) * acc / tot) idx = k; acc += wt[k]; });
    const [hue, nm] = SPK[who];
    const s0 = Math.floor(idx / 3) * 3, chunk = W.slice(s0, s0 + 3), st0 = a + (b - a) * W.slice(0, s0).reduce((x, w) => x + w.replace(/[^A-Z0-9]/g, '').length + 2, 0) / tot;
    put(g, 540, 1430, 1.75, f < 1 ? 1 : pop(f, st0 - 1, 4), (p) => T.fxBigCap(p, chunk, idx - s0, hue, nm, 1)); break; }
};
