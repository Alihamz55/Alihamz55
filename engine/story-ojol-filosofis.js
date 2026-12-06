// "Ojol Filosofis" (gaya sinematik baru; rotasi: tokoh baru Bang Ojol, set baru warung kopi x=1600 pagi + sore).
// Asep telat interview jam 09.00, ojolnya malah ngopi & berfilosofi ("hidup itu kayak kopi") -> gelas ketiga -> "alamatnya mana?" -> "Itu. Sebelah."
// (kantor persis di sebelah warkop, 12 langkah) -> ongkos 15 ribu + kopi 3 gelas -> jalan 12 langkah, interview DITUTUP 09.01 -> sorenya Asep ikut ngopi: "jangan diaduk".
import { M, camFromKeys, idle, blinkAt, q, clamp, lerp, ramp } from './motion.js';
import { VIS } from './visemes.js';
export const TOTAL = 1491;
const LINES = [['A', 12, 142], ['O', 152, 308], ['A', 321, 408], ['O', 420, 560], ['A', 593, 702], ['O', 714, 762], ['A', 773, 825], ['O', 852, 885], ['A', 930, 1013], ['O', 1025, 1181], ['A', 1235, 1327], ['O', 1345, 1454]];
const TXT = ['BANG! INI OJOL PESANAN ASEP? BURU-BURU, BANG, INTERVIEW JAM SEMBILAN!', 'DUDUK DULU, SEP. HIDUP ITU KAYAK KOPI. KALAU DIBURU-BURU... LIDAHNYA KEBAKAR.', 'BANG, YANG KEBAKAR NANTI MASA DEPAN URANG!',
  'MASA DEPAN ITU KAYAK AMPAS KOPI, SEP. JANGAN DIADUK... NANTI NAIK SENDIRI.', 'BANG, ITU UDAH GELAS KETIGA! LIMA MENIT LAGI JAM SEMBILAN!', 'YA UDAH. ALAMATNYA MANA?', 'KANTOR MAJU TERUS, JALAN MAWAR NOMOR DUA!', 'ITU. SEBELAH.',
  'TERUS URANG NUNGGUIN ABANG DUA PULUH MENIT BUAT APA?!', 'ITULAH HIDUP, SEP. YANG DEKET... SERING NGGAK KELIATAN. ONGKOSNYA LIMA BELAS RIBU.', 'BANG... KOPI SATU. JANGAN DIADUK.', 'NAH. SEKARANG KAMU UDAH NGERTI HIDUP, SEP.'];
const speaks = (f, who) => LINES.some(([w, a, b]) => w === who && f >= a - 2 && f <= b + 2);
const talk = (f, who, expr) => { if (!speaks(f, who)) return expr; const v = VIS[f] || 'X'; return v !== 'X' ? expr + '_v' + v : expr; };
export const CARD = 1466;
const JUMP = 561, JUMPE = 593, REV = 886, BAYAR = 1140, JLN = 1182, PINTU = 1224, SORE = 1235;
const SH = [['buka', 0, 150], ['kopi', 151, 320], ['protes', 321, 419], ['ampas', 420, 560], ['lompat', 561, 592], ['panik', 593, 772], ['alamat', 773, 851], ['sebelah', 852, REV - 1], ['reveal', REV, 929],
  ['kaget', 930, 1024], ['hidup', 1025, JLN - 1], ['jalan', JLN, SORE - 1], ['sore', SORE, 1491]];
export const SHOTS = SH.map(([id, a, b]) => ({ id, a, b, light: id === 'sore' ? 'sore' : 'pagi' }));
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
export const LIGHTS = {
  pagi: { az: 125, el: 48, sky: '#eaf4ff', ground: '#5a5048', hemi: 1.45, sun: '#fff2dc', sunI: 2.2, fog: '#e4eef4', fogNear: 40, fogFar: 200, skyTop: '#5a9ae8', skyHor: '#d8ecff', sat: 1.08, vig: 0.22, gain: '#fffaf0', shadowExt: 9 },
  sore: { az: 240, el: 18, sky: '#ffd8b0', ground: '#5a4038', hemi: 1.25, sun: '#ffb070', sunI: 2.2, fog: '#e8b890', fogNear: 40, fogFar: 190, skyTop: '#5a6ab0', skyHor: '#ffb880', sat: 1.12, vig: 0.3, gain: '#fff0e0', shadowExt: 10 } };
export const lightFor = (S) => ({ ...LIGHTS[S.light] });
const WX = 1600, FL = 0.5, SINK = 0.27;
const AP = [WX - 0.95, FL, -0.2], OP = [WX + 0.3, FL, -0.85], DOOR = [WX + 3.35, FL, -1.05];
const AS = [WX - 3.45, FL - SINK, -0.32], OS = [WX - 2.6, FL - SINK, -0.32];   // duduk di bangku (sore)
const K = (pos, look, fov) => ({ pos, look, fov });
const CAMS = {
  buka: [{ f: 0, ...K([WX - 1.6, 1.65, 4.6], [WX - 1.5, 1.5, -0.6], 54) }, { f: 150, ...K([WX - 0.9, 1.65, 4.3], [WX - 0.8, 1.5, -0.6], 52) }],
  kopi: [{ f: 0, ...K([OP[0] - 0.55, 1.3, 2.3], [OP[0], 2.0, OP[2]], 48) }, { f: 169, ...K([OP[0] - 0.55, 1.3, 2.05], [OP[0], 2.0, OP[2]], 47) }],   // low: Ojol tenang berkuasa
  protes: [{ f: 0, ...K([WX - 0.35, 1.9, 3.4], [WX - 0.3, 1.55, -0.5], 50) }, { f: 98, ...K([WX - 0.35, 1.9, 3.2], [WX - 0.3, 1.55, -0.5], 50) }],
  ampas: [{ f: 0, ...K([OP[0] - 0.4, 2.0, OP[2] + 3.0], [OP[0], 2.0, OP[2]], 40) }, { f: 140, ...K([OP[0] - 0.4, 2.0, OP[2] + 2.6], [OP[0], 2.0, OP[2]], 40) }],
  lompat: [{ f: 0, ...K([WX - 0.4, 2.0, 4.0], [WX - 0.35, 1.5, -0.6], 52) }, { f: 31, ...K([WX - 0.4, 2.0, 3.9], [WX - 0.35, 1.5, -0.6], 52) }],
  panik: [{ f: 0, ...K([WX - 0.35, 1.9, 3.5], [WX - 0.3, 1.55, -0.5], 50) }, { f: 179, ...K([WX - 0.35, 1.9, 3.1], [WX - 0.3, 1.55, -0.5], 49) }],
  alamat: [{ f: 0, ...K([AP[0] + 0.5, 1.9, AP[2] + 2.3], [AP[0] + 0.2, 1.95, AP[2]], 42) }, { f: 78, ...K([AP[0] + 0.5, 1.9, AP[2] + 2.1], [AP[0] + 0.2, 1.95, AP[2]], 42) }],
  sebelah: [{ f: 0, ...K([OP[0] - 0.2, 2.0, OP[2] + 3.0], [OP[0] + 0.1, 1.95, OP[2]], 42) }, { f: 33, ...K([OP[0] - 0.2, 2.0, OP[2] + 2.85], [OP[0] + 0.1, 1.95, OP[2]], 42) }],
  reveal: [{ f: 0, ...K([OP[0] - 0.4, 1.95, OP[2] + 2.6], [OP[0] + 0.2, 1.9, OP[2]], 46) }, { f: 18, ...K([WX + 1.9, 2.0, 4.6], [WX + 2.6, 1.7, -1.2], 54) }, { f: 43, ...K([WX + 1.9, 2.0, 4.4], [WX + 2.6, 1.7, -1.2], 54) }],
  kaget: [{ f: 0, ...K([AP[0], 2.9, AP[2] + 2.0], [AP[0], 1.85, AP[2]], 42) }, { f: 94, ...K([AP[0], 2.9, AP[2] + 1.85], [AP[0], 1.85, AP[2]], 42) }],   // high: Asep kalah
  hidup: [{ f: 0, ...K([OP[0] - 0.55, 1.35, 2.4], [OP[0], 2.0, OP[2]], 48) }, { f: 156, ...K([OP[0] - 0.55, 1.35, 2.1], [OP[0], 2.0, OP[2]], 47) }],
  jalan: [{ f: 0, ...K([WX + 0.9, 1.85, 4.7], [WX + 0.9, 1.45, -1.0], 56) }, { f: 42, ...K([WX + 2.5, 1.85, 4.5], [WX + 2.5, 1.45, -1.0], 56) }, { f: 52, ...K([WX + 2.6, 1.85, 4.4], [WX + 2.6, 1.45, -1.0], 56) }],
  sore: [{ f: 0, ...K([WX - 3.0, 1.75, 3.5], [WX - 3.0, 1.35, -0.3], 48) }, { f: 256, ...K([WX - 3.0, 1.75, 3.0], [WX - 3.0, 1.35, -0.3], 47) }] };
const KICKS = [{ f: REV + 20, a: 0.045 }, { f: PINTU, a: 0.04 }];
export const camAt = (f) => { const S = shotAt(f);
  const keys = CAMS[S.id].map((k) => ({ ...k, f: S.a + k.f })); const c = camFromKeys(keys, f, { kicks: KICKS, creep: 0 });
  c.pos = [c.pos[0] + q(0.006 * Math.sin(f * 0.19) + 0.003 * Math.sin(f * 0.51), 4), c.pos[1] + q(0.005 * Math.sin(f * 0.33 + 1), 4), c.pos[2]];
  c.roll = 0; c.flash = 0; return c; };
const dist = (a, b_) => Math.hypot(a[0] - b_[0], a[1] - b_[1], a[2] - b_[2]);
export const dofAt = (f) => { const C = camAt(f), id = shotAt(f).id; return { focus: dist(C.pos, C.look), cinf: ['kopi', 'ampas', 'sebelah', 'kaget', 'hidup'].includes(id) ? 8 : 3 }; };
export const worldAt = (f) => ({ curtain: 1, night: false, noBig: true, laugh: 0, krlMove: 0, rideOn: 0 });

// ---------------- tokoh ----------------
const R = (T, who, o, pos, extra = {}) => ({ key: who + JSON.stringify(o) + (extra.roll || '') + (extra.s || ''), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], ...extra });
const nod = (f, seed, a = 3) => a * Math.sin(f * 0.07 + seed) + 0.5 * a * Math.sin(f * 0.023 + seed * 2);
const walkBob = (w, a = 0.022) => q(a * (0.5 - 0.5 * Math.cos(4 * Math.PI * w)), 3);
const wk = (f, f0, C, o) => { const w = ((f - f0) / C) % 1; return { L: 'swing', R: 'swing', walk: w, bob: walkBob(w), ...o }; };
const A = 'asepInterview', O = 'bangOjol';
const SIPS = [[128, 150], [540, 575], [826, 851], [890, 920], [1330, 1344], [1455, 1466]];
const sipping = (f) => SIPS.some(([a, b_]) => f >= a && f < b_);
const asepPos = (f) => {
  if (f >= SORE) return [...AS];
  if (f < 45) { const u = M.smooth(clamp(f / 45)); return [lerp(WX - 4.4, AP[0], u), FL, lerp(1.5, AP[2], u)]; }
  if (f >= JLN) { const u = clamp((f - JLN) / (PINTU - JLN)); return [lerp(AP[0], DOOR[0], u), FL, lerp(AP[2], DOOR[2], u)]; }
  return [...AP];
};
const asepPose = (f) => {
  if (f >= SORE) { const sip = f >= 1380 && f < 1420; return { L: 'hang', R: sip ? 'cheek' : 'lift', expr: f >= 1440 ? 'smile_closed' : 'sad', facing: 1, look: 1, headTilt: -4 }; }
  if (f < 45) return wk(f, 0, 16, { expr: 'pained', facing: 1, look: 1 });
  if (f >= JLN && f < PINTU) return wk(f, JLN, 8, { expr: 'nervous', facing: 1, look: 1 });
  if (f >= PINTU) return { L: 'cheek', R: 'cheek', expr: 'shock', facing: 1, look: 1 };
  if (f < 151) return { L: 'up', R: 'reach', expr: 'nervous', facing: 1, look: 1 };
  if (f < 321) return { L: 'hip', R: 'reach', expr: 'squint', facing: 1, look: 1 };
  if (f < 420) return { L: 'point', R: 'reach', expr: 'pained', facing: 1, look: 1 };
  if (f < JUMP) return { L: 'cheek', R: 'reach', expr: 'nervous', facing: 1, look: 1 };
  if (f < JUMPE) return { L: 'hang', R: 'reach', expr: 'dazed', facing: 1, look: 1, headTilt: -6 };
  if (f < 714) return { L: 'up', R: 'up', expr: 'shock', facing: 1, look: 1 };
  if (f < 773) return { L: 'hip', R: 'reach', expr: 'grin', facing: 1, look: 1 };
  if (f < 852) return { L: 'point', R: 'reach', expr: 'grin', facing: 1, look: 1 };
  if (f < 930) return { L: 'hang', R: 'reach', expr: 'dazed', facing: 1, look: 1, headTilt: f > 905 && f < 915 ? 10 : 0 };
  if (f < 1025) return { L: 'cheek', R: 'cheek', expr: 'shock', facing: 1, look: 1 };
  return { L: 'hang', R: f >= BAYAR ? 'point' : 'reach', expr: 'dazed', facing: 1, look: 1 };
};
const ojolPos = (f) => (f >= SORE ? [...OS] : [...OP]);
const ojolPose = (f) => {
  const sip = sipping(f);
  if (f >= SORE) return { L: 'hang', R: sip ? 'cheek' : 'lift', expr: 'smile_closed', facing: -1, look: -1 };
  if (f >= 852 && f < 930) return { L: 'hang', R: sip ? 'cheek' : 'point', expr: 'smile_closed', facing: sip ? -1 : 1, look: 0, blink: 1 };   // nunjuk tanpa noleh, mata merem
  if (f >= BAYAR && f < JLN) return { L: 'hip', R: 'reach', expr: 'smile_closed', facing: -1, look: -1 };
  if (sip) return { L: 'hip', R: 'cheek', expr: 'smile_closed', facing: -1, look: -1, blink: 1 };
  if (f >= 152 && f < 320) return { L: 'hip', R: 'up', expr: 'smile_closed', facing: -1, look: -1 };
  if (f >= 420 && f < 540) return { L: 'temple', R: 'hang', expr: 'squint', facing: -1, look: -1 };
  if (f >= 1025 && f < BAYAR) return { L: 'hip', R: 'up', expr: 'squint', facing: -1, look: -1 };
  return { L: 'hip', R: 'hang', expr: 'smile_closed', facing: -1, look: -1 };
};
export const actorsAt = (f, T) => {
  const out = [];
  const add = (who, o, seed, pos, spk, extra = {}) => { if (!pos) return; const i = idle(f, seed);
    out.push(R(T, who, { seed, blink: o.blink ?? blinkAt(f, seed), facing: 0, look: 0, ...o, expr: spk ? talk(f, spk, o.expr) : o.expr, bob: q((o.bob || 0) + (o.walk !== undefined ? 0 : i.bob), 3), tilt: q((o.tilt || 0) + i.tilt, 1), headTilt: q((o.headTilt || 0) + i.headTilt + (o.walk !== undefined ? 0 : nod(f, seed, 2.5)), 1) }, pos, { ground: FL, ...extra })); };
  add(A, asepPose(f), 5, asepPos(f), 'A');
  add(O, ojolPose(f), 13, ojolPos(f), 'O');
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
// gelas kopi kaca (tinggi gelas ≈ 70% kanvas); isi 0..1
const gelas = (p, isi) => { const g = p.g; g.save(); g.lineJoin = 'round'; g.strokeStyle = ink; g.lineWidth = 22;
  g.fillStyle = '#e8eef0'; g.beginPath(); g.ellipse(300, 975, 230, 34, 0, 0, 7); g.fill(); g.stroke();
  if (isi > 0) { const top = 960 - 600 * isi; g.fillStyle = '#4a2a18'; g.beginPath(); g.moveTo(140, top); g.lineTo(460, top); g.lineTo(430, 955); g.lineTo(170, 955); g.closePath(); g.fill(); g.fillStyle = '#8a5a3a'; g.fillRect(150, top, 300, 26); }
  g.fillStyle = 'rgba(230,245,250,0.35)'; g.beginPath(); g.moveTo(120, 330); g.lineTo(480, 330); g.lineTo(440, 960); g.lineTo(160, 960); g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = 16; g.beginPath(); g.moveTo(190, 380); g.lineTo(210, 900); g.stroke(); g.restore(); };
// map coklat lamaran (CV)
const map = (p) => { const g = p.g; g.save(); g.strokeStyle = ink; g.lineWidth = 16; g.lineJoin = 'round'; g.fillStyle = '#d8a860'; g.beginPath(); g.roundRect(90, 330, 420, 640, 20); g.fill(); g.stroke();
  g.fillStyle = '#fffbea'; g.beginPath(); g.roundRect(150, 300, 300, 120, 10); g.fill(); g.stroke(); g.fillStyle = '#2a2630'; g.font = '700 120px Fredoka, sans-serif'; g.textAlign = 'center'; g.fillText('CV', 300, 700); g.restore(); };
const FXC = (key, draw, pos, s, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: false, order: 9, ...extra });
const TOPY = 1.51;   // atas etalase
export const fxAt = (f, T) => { const out = [];
  out.push(FXC('motorOjol', (p) => motor(p, T, '#6a3fa0', 0, 0), [WX + 1.0, FL, 2.3], 1.05, { order: 8 }));
  const isi = f >= SORE ? 0.7 : 0.75 - 0.6 * ((f % 280) / 280);
  if (f < SORE) {
    const P = ojolPos(f);
    if (sipping(f)) out.push(FXC('gMulut', (p) => gelas(p, 0.6), [P[0] - 0.2, FL + 1.34, P[2] + 0.2], 0.1, { order: 14 }));
    else out.push(FXC('gMeja' + q(isi, 1), (p) => gelas(p, q(isi, 1)), [WX - 0.05, TOPY, -1.6], 0.1, { order: 7 }));
    const kosong = f >= JUMP + 10 ? 2 : 0; for (let k = 0; k < kosong; k++) out.push(FXC('gK' + k, (p) => gelas(p, 0.05), [WX - 0.35 - k * 0.22, TOPY, -1.62 + k * 0.04], 0.1, { order: 7 }));
    const A0 = asepPos(f), fc = 1; if (f < PINTU) out.push(FXC('map', map, [A0[0] + 0.3 * fc, FL + 0.82, A0[2] + 0.12], 0.17, { order: 14 }));
  } else {
    const a = asepPose(f).R === 'cheek', o = ojolPose(f).R === 'cheek';
    out.push(FXC('gA' + a, (p) => gelas(p, 0.6), a ? [AS[0] + 0.2, FL - SINK + 1.34, AS[2] + 0.2] : [AS[0] + 0.32, FL - SINK + 0.98, AS[2] + 0.2], 0.1, { order: 14 }));
    out.push(FXC('gO' + o, (p) => gelas(p, 0.6), o ? [OS[0] - 0.2, FL - SINK + 1.34, OS[2] + 0.2] : [OS[0] - 0.32, FL - SINK + 0.98, OS[2] + 0.2], 0.1, { order: 14 }));
    out.push(FXC('mapB', map, [WX - 4.0, FL + 0.49, -0.15], 0.15, { order: 7 }));
  }
  return out; };

// ---------------- overlay ----------------
const sub = (a, b_) => [a[0] - b_[0], a[1] - b_[1], a[2] - b_[2]], dot = (a, b_) => a[0] * b_[0] + a[1] * b_[1] + a[2] * b_[2];
const cross = (a, b_) => [a[1] * b_[2] - a[2] * b_[1], a[2] * b_[0] - a[0] * b_[2], a[0] * b_[1] - a[1] * b_[0]], norm = (a) => { const l = Math.hypot(...a); return [a[0] / l, a[1] / l, a[2] / l]; };
const proj = (f, P) => { const C = camAt(f), fw = norm(sub(C.look, C.pos)), rt = norm(cross(fw, [0, 1, 0])), up = cross(rt, fw), d = sub(P, C.pos), z = dot(d, fw);
  const th = Math.tan((C.fov || 40) * Math.PI / 360); return [540 + 540 * dot(d, rt) / (z * th * 0.5625), 960 - 960 * dot(d, up) / (z * th), z, 960 / (z * th)]; };
const pop = (f, a, n = 6) => (f < a ? 0 : q(M.back(clamp((f - a) / n)), 2));
const outk = (f, b_, n = 5) => q(1 - M.smooth(ramp(f, b_ - n, b_)), 2);
const popk = (f, a, b_) => (f < a || f >= b_ ? 0 : Math.min(pop(f, a), outk(f, b_)));
const SPK = { A: ['#5dff8a', 'ASEP'], O: ['#c79aff', 'BANG OJOL'] };
const put = (g, cx, cy, sc, k, fn) => { if (k <= 0.01) return; g.save(); g.translate(cx, cy); g.scale(sc * k, sc * k); g.translate(-300, -500); fn({ g }); g.restore(); };
const font = (g, px, w = 700) => { g.font = `${w} ${px}px Fredoka, sans-serif`; };
const label = (g, f, a, b_, txt_, bg, y = 480, x = 540, sz = 52) => { const k = popk(f, a, b_); if (k <= 0.01) return; g.save(); g.translate(x, y); g.scale(k, k); g.rotate(-0.03); font(g, sz); g.textAlign = 'center'; g.textBaseline = 'middle';
  const w = g.measureText(txt_).width + 70; g.fillStyle = bg; g.strokeStyle = '#14101a'; g.lineWidth = 7; g.beginPath(); g.roundRect(-w / 2, -sz * 0.95, w, sz * 1.9, 22); g.fill(); g.stroke(); g.fillStyle = '#ffffff'; g.fillText(txt_, 0, 3); g.restore(); };
const bigText = (g, f, a, b_, txt_, col, y = 820, sz = 96) => { const k = popk(f, a, b_); if (k <= 0.01) return; g.save(); g.translate(540, y); g.scale(k, k); g.rotate(-0.05); font(g, sz); g.textAlign = 'center'; g.textBaseline = 'middle';
  g.lineWidth = 16; g.strokeStyle = '#14101a'; g.strokeText(txt_, 0, 0); g.fillStyle = col; g.fillText(txt_, 0, 0); g.restore(); };
// kartu aplikasi ojek (kanan atas) + jam
const jam = (f) => { if (f < JUMP) return '08.40'; if (f < JUMPE) { const m = Math.round(lerp(40, 55, (f - JUMP) / (JUMPE - JUMP))); return '08.' + m; } if (f < 852) return '08.55';
  if (f < JLN) return '08.58'; if (f < PINTU) return '08.59'; return '09.01'; };
const app = (g, f) => { if (f >= SORE) return; const k = pop(f, 6); g.save(); g.translate(1040, 140); g.scale(k, k); g.rotate(0.02);
  const w = 430, h = 230; g.fillStyle = '#ffffff'; g.strokeStyle = '#14101a'; g.lineWidth = 6; g.beginPath(); g.roundRect(-w, 0, w, h, 22); g.fill(); g.stroke();
  g.fillStyle = '#6a3fa0'; g.beginPath(); g.roundRect(-w, 0, w, 58, [22, 22, 0, 0]); g.fill(); font(g, 30); g.fillStyle = '#fff'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('🛵 APLIKASI OJEK', -w + 20, 30);
  const late = f >= PINTU; font(g, 70); g.fillStyle = late ? '#d8322f' : '#2a2630'; g.textAlign = 'right'; g.fillText(jam(f), -20, 112);
  font(g, 28, 600); g.textAlign = 'left'; g.fillStyle = '#3aa86a'; g.fillText('📍 DRIVER SUDAH TIBA', -w + 20, 166); g.fillStyle = '#5a5662'; g.fillText('BANG OJOL ★4.9', -w + 20, 204);
  font(g, 22, 600); g.fillStyle = '#5a5662'; g.fillText('JADWAL', -w + 20, 92); g.fillText('09.00', -w + 20, 118); g.restore(); };
// nota ongkos (kiri atas)
const nota = (g, f) => { if (f < BAYAR || f >= SORE) return; const k = pop(f, BAYAR); g.save(); g.translate(40, 150); g.scale(k, k); g.rotate(-0.02);
  const rows = [[BAYAR, 'ONGKOS (12 LANGKAH)', '15.000'], [BAYAR + 14, 'KOPI ABANG x3', '12.000'], [BAYAR + 28, 'BIAYA FILOSOFI', 'GRATIS ✨']];
  const vis = rows.filter(([a]) => f >= a); g.fillStyle = '#fffbea'; g.strokeStyle = '#14101a'; g.lineWidth = 6; g.beginPath(); g.roundRect(0, 0, 480, 96 + vis.length * 46 + (f >= BAYAR + 28 ? 64 : 0), 16); g.fill(); g.stroke();
  font(g, 34); g.fillStyle = '#6a3fa0'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('TAGIHAN', 22, 38); g.fillStyle = '#c8c0a8'; g.fillRect(20, 64, 440, 3);
  font(g, 26, 600); vis.forEach(([a, t, v], i) => { const y = 94 + i * 46; g.fillStyle = f < a + 6 ? '#d8322f' : '#2a2630'; g.textAlign = 'left'; g.fillText(t, 22, y); g.textAlign = 'right'; g.fillText(v, 460, y); });
  if (f >= BAYAR + 28) { const y = 94 + vis.length * 46; g.fillStyle = '#14101a'; g.fillRect(20, y - 16, 440, 3); font(g, 38); g.fillStyle = '#d8322f'; g.textAlign = 'left'; g.fillText('TOTAL', 22, y + 22); g.textAlign = 'right'; g.fillText('Rp27.000', 460, y + 22); }
  g.restore(); };
const langkah = (g, f) => { if (f < JLN || f >= SORE) return; const n = Math.min(12, 1 + Math.floor((f - JLN) / ((PINTU - JLN) / 12))); label(g, f, JLN, SORE, '👣 LANGKAH ' + n + '/12', '#6a3fa0', 620); };
const tag = (g, f, P, txt_, col, a, b_) => { if (f < a || f >= b_) return; const [x, y, z] = proj(f, P); if (z < 0.2) return; const k = popk(f, a, b_); g.save(); g.translate(x, y); g.scale(k, k); font(g, 34);
  g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(txt_).width + 40; g.fillStyle = col; g.strokeStyle = '#14101a'; g.lineWidth = 5; g.beginPath(); g.roundRect(-w / 2, -30, w, 60, 16); g.fill(); g.stroke();
  g.fillStyle = '#fff'; g.fillText(txt_, 0, 2); g.beginPath(); g.moveTo(-12, 30); g.lineTo(12, 30); g.lineTo(0, 50); g.closePath(); g.fillStyle = col; g.fill(); g.restore(); };
export const overlayAt = (f, g, T) => {
  app(g, f); nota(g, f); langkah(g, f);
  label(g, f, JUMP, JUMPE + 40, '⏩ 15 MENIT KEMUDIAN', '#14101a', 620);
  tag(g, f, [OP[0], FL + 2.05, OP[2]], '☕ GELAS KE-3', '#7a3a1e', JUMPE, 714);
  tag(g, f, [WX + 3.7, FL + 2.5, -1.7], 'KANTOR MAJU TERUS 🏢', '#2f6ab8', REV + 16, 930);
  bigText(g, f, REV + 22, 930, 'JARAK: 12 LANGKAH', '#ffd23a', 760, 92);
  bigText(g, f, PINTU, SORE, 'INTERVIEW DITUTUP ❌', '#ff6a5a', 1180, 86);
  label(g, f, SORE, SORE + 50, '⏩ SORENYA...', '#14101a', 620);
  label(g, f, 1440, CARD, 'RATING DRIVER: ★★★★★ (TERPAKSA)', '#6a3fa0', 620, 540, 44);
  if (f >= CARD) { g.fillStyle = '#1d1d26'; g.fillRect(0, 0, 1080, 1920); put(g, 540, 820, 1.2, pop(f, CARD), (p) => T.fxRoundCard(p, 'OJOL FILOSOFIS', 'JARAK 12 LANGKAH • NUNGGU 20 MENIT', '#6a3fa0', 40)); }
  if (f < CARD) for (let n = LINES.length - 1; n >= 0; n--) { const [who, a, b] = LINES[n]; if (f < a - 1 || f > b + 10) continue;
    const W = TXT[n].split(' '), wt = W.map((w) => w.replace(/[^A-Z0-9]/g, '').length + 2), tot = wt.reduce((x, y) => x + y, 0); let acc = 0, idx = 0;
    W.forEach((w, k) => { if (f >= a + (b - a) * acc / tot) idx = k; acc += wt[k]; });
    const [hue, nm] = SPK[who];
    const s0 = Math.floor(idx / 3) * 3, chunk = W.slice(s0, s0 + 3), st0 = a + (b - a) * W.slice(0, s0).reduce((x, w) => x + w.replace(/[^A-Z0-9]/g, '').length + 2, 0) / tot;
    put(g, 540, 1430, 1.75, f < 1 ? 1 : pop(f, st0 - 1, 4), (p) => T.fxBigCap(p, chunk, idx - s0, hue, nm, 1)); break; }
};
