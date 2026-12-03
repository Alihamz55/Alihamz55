// "Tamu Mau Datang: Rumah Mode Darurat" -- Tante OTW 10 menit, Ibu aktifkan MODE DARURAT: semua barang masuk kamar Asep, kaleng biskuit isi rengginang,
// gelas Lebaran keluar. Bel bunyi -> Ibu berubah anggun (kebaya) -> ternyata Mang Ujang jual cabai. Tante batal (macet) -> "balikin semua barang" -> Asep tertimbun.
// Dua latar: depan rumah No.17 (x=240) & kamar Asep (x=-40). Gaya natural: pose ganti di tengah kalimat, nod, kamera goyang tangan halus.
// Kostum baru: asepBeberes, darmanPolo, ibuDasterRol -> ibuKebayaTosca. FX baru: fxKaleng, fxGelasLebaran.
import { M, camFromKeys, idle, blinkAt, q, clamp, lerp, ramp } from './motion.js';
import { VIS } from './visemes.js';
export const TOTAL = 1500;
const LINES = [["I", 15, 70], ["D", 79, 145], ["I", 154, 256], ["I", 268, 321], ["A", 330, 427], ["I", 438, 492], ["D", 501, 575], ["I", 584, 631], ["I", 644, 713], ["A", 722, 788], ["I", 830, 972], ["A", 982, 1049], ["U", 1064, 1138], ["I", 1177, 1265], ["I", 1275, 1322], ["A", 1343, 1434]];
const TXT = ["SEP! TANTE OTW! SEPULUH MENIT LAGI!", "YA UDAH, SANTAI AJA, BU.", "SANTAI?! RUMAH KAYAK KAPAL PECAH! MODE DARURAT!", "SEMUA BARANG... MASUKIN KAMAR ASEP!", "BU, ITU KAMAR, BUKAN GUDANG!",
  "KALENG BISKUIT ISI RENGGINANG, TARO DEPAN!", "KALAU TAMUNYA BUKA GIMANA?", "TAMU YANG SOPAN NGGAK BUKA KALENG!", "GELAS BAGUS YANG BUAT LEBARAN... KELUARIN!", "BU, GELAS ITU UMURNYA LEBIH TUA DARI AKU.",
  "EHH... SILAKAN MASUK... MAAF YA, RUMAHNYA BERANTAKAN...", "BERANTAKAN APANYA, SEMUANYA DI KAMAR AKU!", "CABAI, BU? SEKILO DELAPAN PULUH RIBU.", "HAH... NGGAK JADI? MACET?", "SEP! BALIKIN SEMUA BARANG!", "BU... AKU JUGA MASIH DI DALEM..."];
const speaks = (f, who) => LINES.some(([w, a, b]) => w === who && f >= a - 2 && f <= b + 2);
const talk = (f, who, expr) => { if (!speaks(f, who)) return expr; const v = VIS[f] || 'X'; return v !== 'X' ? expr + '_v' + v : expr; };
export const CARD = 1442;
const SH = [['ibuHP', 0, 75], ['darman', 76, 149], ['ibu2', 150, 262], ['rumah', 263, 325], ['asep', 326, 432], ['ibuKaleng', 433, 496], ['darman', 497, 579], ['ibu2', 580, 638], ['ibuGelas', 639, 716],
  ['asep2', 717, 790], ['rumahBel', 791, 829], ['ibuPintu', 830, 905], ['rumahPintu', 906, 976], ['bisik', 977, 1052], ['ujang', 1053, 1142], ['ibuHP2', 1143, 1268], ['ibu2', 1269, 1325], ['asepEnd', 1326, 1500]];
const where = (id) => (id.startsWith('asep') ? 'kamar' : 'rumah');
export const SHOTS = SH.map(([id, a, b]) => ({ id, a, b, light: where(id) === 'kamar' ? 'dalam' : 'pagi' }));
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
export const LIGHTS = {
  dalam: { az: 60, el: 52, sky: '#fff2e0', ground: '#5a4a48', hemi: 1.45, sun: '#ffe8c8', sunI: 2.3, fog: '#e8dcc8', fogNear: 40, fogFar: 260, skyTop: '#6aa8f0', skyHor: '#ffe8d0', sat: 1.12, vig: 0.26, gain: '#fff2e0', shadowExt: 10 },
  pagi: { az: 120, el: 40, sky: '#fff4e0', ground: '#5a4a48', hemi: 1.4, sun: '#fff2d8', sunI: 2.6, fog: '#e8e0c8', fogNear: 40, fogFar: 240, skyTop: '#5aa0f0', skyHor: '#fff0d0', sat: 1.12, vig: 0.22, gain: '#fff6e8', shadowExt: 10 } };
export const lightFor = (S) => ({ ...LIGHTS[S.light] });
const RX = -40, HR = 240, SW = 0.53;
const AS = [RX - 0.2, 0.5, -0.2], IB = [HR + 0.6, SW, 1.0], DM = [HR - 0.65, SW, 1.0], AR = [HR - 1.2, SW, 1.1], UJ = [HR + 2.3, SW, 1.35];
const KEB_A = 812, KEB_B = 1272; // Ibu "mode anggun" (kebaya)
const ibuOutfit = (f) => (f >= KEB_A && f < KEB_B ? 'ibuKebayaTosca' : 'ibuDasterRol');
const K = (pos, look, fov) => ({ pos, look, fov });
const cuH = (P, h, d, side, fov = 40) => [{ f: 0, ...K([P[0] + side, h, P[2] + d], [P[0], h + 0.05, P[2]], fov) }, { f: 150, ...K([P[0] + side * 0.85, h, P[2] + d * 0.86], [P[0], h + 0.06, P[2]], fov) }];
const cuK = (P, d, side, fov = 40, h = 2.0, lk = 2.1) => [{ f: 0, ...K([P[0] + side, h, P[2] + d], [P[0], lk, P[2]], fov) }, { f: 150, ...K([P[0] + side * 0.85, h, P[2] + d * 0.86], [P[0], lk + 0.01, P[2]], fov) }];
const two = (A, B, d, fov = 44, h = 2.15, lk = 1.95) => { const cx = (A[0] + B[0]) / 2, cz = (A[2] + B[2]) / 2; return [{ f: 0, ...K([cx, h, cz + d], [cx, lk, cz], fov) }, { f: 150, ...K([cx, h, cz + d * 0.92], [cx, lk + 0.01, cz], fov) }]; };
const WIDE = (d0, d1) => [{ f: 0, ...K([HR - 0.15, 2.25, d0], [HR - 0.15, 1.95, 0.9], 46) }, { f: 60, ...K([HR - 0.15, 2.25, d1], [HR - 0.15, 1.97, 0.9], 46) }];
const CAMS = { ibuHP: cuH(IB, 2.15, 3.0, 0.25, 38), ibu2: cuH(IB, 2.15, 3.3, -0.3), ibuKaleng: cuH(IB, 2.1, 3.4, 0.3), ibuGelas: cuH(IB, 2.25, 3.8, -0.25, 42), ibuPintu: cuH(IB, 2.15, 3.2, -0.35, 38), ibuHP2: cuH(IB, 2.15, 3.1, 0.3, 38),
  darman: cuH(DM, 2.15, 3.3, -0.3), rumah: WIDE(6.7, 6.4), rumahBel: WIDE(6.7, 6.5), rumahPintu: WIDE(6.6, 6.2), bisik: two(AR, DM, 3.9), ujang: two(IB, UJ, 5.2),
  asep: cuK(AS, 3.2, -0.35), asep2: cuK(AS, 3.0, 0.3), asepEnd: [{ f: 0, ...K([AS[0] - 0.2, 2.0, AS[2] + 3.6], [AS[0] - 0.2, 1.8, AS[2]], 42) }, { f: 170, ...K([AS[0] - 0.1, 2.0, AS[2] + 2.7], [AS[0] - 0.1, 1.85, AS[2]], 40) }] };
const KICKS = [{ f: 40, a: 0.05 }, { f: 230, a: 0.06 }, { f: 395, a: 0.06 }, { f: 605, a: 0.05 }, { f: 760, a: 0.06 }, { f: 812, a: 0.05 }, { f: 1020, a: 0.06 }, { f: 1110, a: 0.07 }, { f: 1280, a: 0.06 }, { f: 1400, a: 0.06 }];
export const camAt = (f) => { const S = shotAt(f), keys = CAMS[S.id].map((k) => ({ ...k, f: S.a + k.f }));
  const c = camFromKeys(keys, f, { kicks: KICKS, creep: 0 });
  c.pos = [c.pos[0] + q(0.012 * Math.sin(f * 0.043) + 0.006 * Math.sin(f * 0.11), 4), c.pos[1] + q(0.008 * Math.sin(f * 0.057 + 1), 4), c.pos[2]];
  c.flash = f < 6 ? 0.9 * (1 - f / 6) : (f >= KEB_A && f < KEB_A + 4) || (f >= KEB_B && f < KEB_B + 4) ? 0.35 : f >= S.a && f < S.a + 2 && S.a > 0 ? 0.05 : 0; return c; };
const dist = (a, b_) => Math.hypot(a[0] - b_[0], a[1] - b_[1], a[2] - b_[2]);
export const dofAt = (f) => { const C = camAt(f), id = shotAt(f).id; return { focus: dist(C.pos, C.look), cinf: id.startsWith('rumah') || id === 'ujang' ? 3 : 7 }; };
export const worldAt = () => ({ curtain: 1, night: false, noBig: true, laugh: 0 });

const R = (T, who, o, pos, extra = {}) => ({ key: who + JSON.stringify(o), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], ...extra });
const nod = (f, seed, a = 4) => a * Math.sin(f * 0.07 + seed) + 0.5 * a * Math.sin(f * 0.023 + seed * 2);
const ibPose = (f) => {
  if (f < 76) return { L: f < 40 ? 'hang' : 'cheek', R: 'text', expr: f < 30 ? 'neutral' : 'shock', blink: f > 30 ? 0 : undefined };
  if (f < 150) return { L: 'hip', R: 'text', expr: 'stern', facing: -1, look: -1 };
  if (f < 263) return f < 205 ? { L: 'hip', R: 'point', expr: 'stern', facing: -1, look: -1 } : { L: 'up', R: 'up', expr: 'shock', shake: 1, blink: 0 };
  if (f < 326) return { L: 'hip', R: 'point', expr: 'stern', facing: -1, look: -1, headTilt: f < 290 ? -6 : 4 };
  if (f < 497) return { L: 'hip', R: 'lift', expr: f < 470 ? 'stern' : 'smug', facing: -1, look: -1 };
  if (f < 580) return { L: 'hip', R: 'lift', expr: 'squint', facing: -1, look: -1 };
  if (f < 639) return { L: 'hip', R: 'point', expr: 'stern', facing: -1, look: -1, headTilt: -5 };
  if (f < 717) return { L: 'lift', R: 'lift', expr: f < 675 ? 'smile_closed' : 'smug', headTilt: 6 };
  if (f < 791) return { L: 'hip', R: 'hang', expr: 'neutral', facing: -1, look: -1 };
  if (f < KEB_A) return { L: 'up', R: 'up', expr: 'shock', blink: 0 };
  if (f < 1053) return { L: 'pray', R: 'pray', expr: f < 940 ? 'smile_closed' : 'smile', facing: 1, look: 1, headTilt: 8 };
  if (f < 1143) return { L: 'pray', R: 'pray', expr: f < 1080 ? 'smile' : 'shock', facing: 1, look: 1, blink: f > 1080 ? 0 : undefined };
  if (f < KEB_B) return { L: 'hang', R: 'text', expr: f < 1215 ? 'neutral' : 'sad', headTilt: -6 };
  return { L: 'up', R: 'point', expr: 'stern', shake: f < 1300 ? 1 : 0, facing: -1, look: -1 };
};
const dmPose = (f) => {
  if (f < 497) return { L: 'text', R: 'text', expr: f < 79 ? 'neutral' : f < 150 ? 'smug' : f < 263 ? 'nervous' : 'neutral', facing: 0, look: 0, koran: 1 };
  if (f < 580) return { L: 'text', R: 'text', expr: 'squint', facing: 1, look: 1, koran: 1, headTilt: 6 };
  if (f < 791) return { L: 'text', R: 'text', expr: 'neutral', koran: 1 };
  if (f < 977) return { L: 'hang', R: 'hang', expr: f < 830 ? 'shock' : 'nervous', blink: f < 830 ? 0 : undefined };
  return { L: 'hang', R: 'hang', expr: f < 1020 ? 'nervous' : 'squint', facing: -1, look: -1 };
};
const arPose = (f) => (f < 977 ? { L: 'hang', R: 'hang', expr: f < 830 ? 'shock' : 'nervous', blink: f < 830 ? 0 : undefined } : { L: 'cheek', R: 'hang', expr: 'stern', facing: 1, look: 1, headTilt: 8 });
const asPose = (f) => {
  if (f < 717) return { L: 'hang', R: 'hang', expr: f < 395 ? 'stern' : 'shock', headTilt: -5 };
  if (f < 1326) return { L: 'hang', R: 'hang', expr: 'squint', headTilt: 6 };
  return { L: 'hang', R: 'up', expr: f < 1390 ? 'sad' : 'cry', headTilt: -8 };
};
export const actorsAt = (f, T) => {
  const out = [];
  const add = (who, o0, seed, pos, spk) => { const { shake, koran, ...o } = o0, i = idle(f, seed), tl = shake ? q(4 * Math.sin(f * 0.9), 1) : 0;
    out.push(R(T, who, { seed, blink: o.blink ?? blinkAt(f, seed), facing: 0, look: 0, ...o, expr: talk(f, spk, o.expr), bob: q((o.bob || 0) + i.bob, 3), tilt: q((o.tilt || 0) + i.tilt + tl, 1), headTilt: q((o.headTilt || 0) + i.headTilt + nod(f, seed), 1) }, pos, { ground: pos[1] })); };
  if (where(shotAt(f).id) === 'kamar') add('asepBeberes', asPose(f), 5, AS, 'A');
  else { add(ibuOutfit(f), ibPose(f), 6, IB, 'I'); add('darmanPolo', dmPose(f), 3, DM, 'D'); if (f >= 791) add('asepBeberes', arPose(f), 5, AR, 'A');
    if (f >= 1053 && f < 1143) add('ujang', { L: 'hang', R: f < 1100 ? 'wave' : 'hang', expr: f < 1110 ? 'smile' : 'grin', facing: -1, look: -1 }, 9, UJ, 'U'); }
  return out;
};
const FXC = (key, draw, pos, s, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: true, order: 7, ...extra });
const LBL = ['BAJU', 'PIRING', 'SEPATU', '', 'KORAN', 'MAINAN', '', 'SETRIKAAN'];
const KP = [[-0.95, 0, -0.75], [-1.45, 0, -0.55], [-0.95, 0.42, -0.75], [0.75, 0, -0.8], [-1.45, 0.42, -0.55], [0.75, 0.42, -0.8], [-1.2, 0.84, -0.65], [-1.95, 0, -0.4]];
export const fxAt = (f, T) => { const out = [], w = where(shotAt(f).id);
  if (w === 'kamar') {
    const n = f < 717 ? Math.min(6, 2 + Math.floor((f - 326) / 25)) : 8;
    for (let i = 0; i < n; i++) { const [dx, dy, dz] = KP[i]; out.push(FXC('k' + i, (p) => T.fxKardus(p, LBL[i]), [AS[0] + dx, AS[1] + dy, AS[2] + dz], 0.5, { order: 5 })); }
    if (f < 1326) out.push(FXC('kh' + (f < 717 ? 1 : 2), (p) => T.fxKardus(p, f < 717 ? 'SAPU' : 'GALON'), [AS[0], 0.95, AS[2] + 0.45], 0.38, { order: 9 }));
    else for (const [dx, dy, l] of [[-0.35, 0, 'BAJU'], [0.3, 0, 'PIRING'], [0, 0.4, 'SEPATU'], [-0.45, 0.4, ''], [0.4, 0.38, 'MAINAN']]) out.push(FXC('kf' + dx + dy, (p) => T.fxKardus(p, l), [AS[0] + dx, AS[1] + dy, AS[2] + 0.55], 0.5, { order: 9 }));
    return out; }
  if (f < 791) out.push(FXC('koran', (p) => T.fxKoran(p), [DM[0] + 0.02, 1.05, DM[2] + 0.3], 0.62, { order: 9 }));
  if (f >= 433 && f < 639) out.push(FXC('kal' + (f >= 497 && f < 580 ? 1 : 0), (p) => T.fxKaleng(p, 0), [IB[0] + 0.32, 1.55, IB[2] + 0.3], 0.38, { order: 9 }));
  if (f >= 639 && f < 791) { const t = f % 40; out.push(FXC('gl' + t, (p) => T.fxGelasLebaran(p, t), [IB[0], 2.35, IB[2] + 0.25], 0.55, { order: 9 })); }
  if (f >= 1053 && f < 1143) out.push(FXC('grb', (p) => T.fxGerobak(p, 'CABAI'), [UJ[0] + 0.75, SW, UJ[2] - 0.2], 0.85, { order: 3 }));
  for (const t0 of [KEB_A, KEB_B]) if (f >= t0 - 2 && f < t0 + 14) { const t = f - t0 + 2; out.push(FXC('sm' + t0 + t, (p) => T.fxSmoke(p, t / 16), [IB[0], 1.4, IB[2] + 0.4], 1.2, { order: 10, shadow: false })); }
  return out; };

// ---- overlay ----
const pop = (f, a, n = 6) => (f < a ? 0 : q(M.back(clamp((f - a) / n)), 2));
const out_ = (f, b_, n = 5) => q(1 - M.smooth(ramp(f, b_ - n, b_)), 2);
const popk = (f, a, b_) => (f < a || f >= b_ ? 0 : Math.min(pop(f, a), out_(f, b_)));
const BANNERS = [[0, 75, 'TAMU MAU DATANG', '#c0302c']];
const JUDGE = [[340, 426, 'KAMAR = GUDANG', '#ffe14a'], [590, 636, 'TAMU SOPAN', '#5dff8a'], [730, 788, 'GELAS PUSAKA', '#ffe14a'], [840, 904, 'MODE ANGGUN', '#ff8ac0'], [1075, 1140, 'BUKAN TANTE', '#ff5d8f'], [1280, 1324, 'MODE DARURAT LAGI', '#ffe14a']];
const SPK = { A: ['#5dff8a', 'ASEP'], D: ['#ffb86b', 'PAK DARMAN'], I: ['#ff8ac0', 'IBU'], U: ['#ffd84a', 'MANG UJANG'] };
const put = (g, cx, cy, sc, k, fn) => { if (k <= 0.01) return; g.save(); g.translate(cx, cy); g.scale(sc * k, sc * k); g.translate(-300, -500); fn({ g }); g.restore(); };
const font = (g, px, w = 700) => { g.font = `${w} ${px}px Fredoka, sans-serif`; };
const rr = (g, x, y, w, h, r, c) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
const txt = (g, s, x, y, px, c, al = 'center') => { font(g, px); g.fillStyle = c; g.textAlign = al; g.fillText(s, x, y); };
// hitung mundur 10:00 -> 0:30 (dipercepat) sampai bel bunyi
const secLeft = (f) => Math.max(30, Math.round(600 - (f - 15) * (570 / 785)));
const timer = (g, f) => { if (f < 15 || f >= 795) return; const k = pop(f, 15), s = secLeft(f), urgent = f > 230, blink = urgent && f % 20 < 10;
  g.save(); g.translate(540, f < 76 ? 300 : 245); g.scale(k, k); rr(g, -210, -62, 420, 124, 30, urgent ? (blink ? '#d8322f' : '#8a1a1a') : '#14101a');
  g.strokeStyle = '#ffffff'; g.lineWidth = 6; g.beginPath(); g.roundRect(-210, -62, 420, 124, 30); g.stroke();
  txt(g, '⏰ ' + Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'), 0, 30, 82, '#ffffff'); g.restore();
  if (urgent) { const k2 = pop(f, 230); g.save(); g.translate(540, 345); g.scale(k2, k2); rr(g, -220, -34, 440, 68, 34, blink ? '#ffe14a' : '#ffffff'); txt(g, '🚨 MODE DARURAT 🚨', 0, 16, 44, '#c0302c'); g.restore(); } };
const tingTong = (g, f) => { if (f < 795 || f >= 830) return; const k = pop(f, 795, 4); g.save(); g.translate(540, 360); g.rotate(-0.06); g.scale(k, k);
  font(g, 130, 900); g.textAlign = 'center'; g.lineJoin = 'round'; g.lineWidth = 18; g.strokeStyle = '#14101a'; g.strokeText('TING TONG!', 0, 40); g.fillStyle = '#ffe14a'; g.fillText('TING TONG!', 0, 40); g.restore(); };
const chat = (g, f) => { if (f < 1143 || f >= 1272) return; const k = pop(f, 1146); g.save(); g.translate(540, 340); g.scale(k, k);
  rr(g, -380, -110, 760, 220, 40, '#ffffff'); g.strokeStyle = '#14101a'; g.lineWidth = 6; g.beginPath(); g.roundRect(-380, -110, 760, 220, 40); g.stroke();
  g.beginPath(); g.arc(-300, -40, 44, 0, 7); g.fillStyle = '#b83a7a'; g.fill(); txt(g, 'T', -300, -24, 50, '#ffffff');
  txt(g, 'TANTE', -235, -50, 40, '#b83a7a', 'left'); txt(g, 'Maaf ya, nggak jadi.', -235, 10, 46, '#14101a', 'left'); txt(g, 'Macet 🙏', -235, 70, 46, '#14101a', 'left'); g.restore(); };
export const overlayAt = (f, g, T) => {
  timer(g, f); tingTong(g, f); chat(g, f);
  for (const [a, b_, t, fill] of JUDGE) put(g, 540, f > 230 && f < 795 ? 560 : 530, 0.66, popk(f, a, b_), (p) => T.fxJudge(p, t, fill, '#ff5d8f', f));
  for (const [a, b_, t, hue] of BANNERS) put(g, 540, 165, 1.3, popk(f, a, b_), (p) => T.fxBanner(p, t, hue, '#ffffff', false, f));
  if (f >= CARD) put(g, 540, 300, 1.2, pop(f, CARD), (p) => T.fxRoundCard(p, 'RUMAH MODE DARURAT', 'AKTIF TIAP ADA TAMU', '#c0302c', Math.min(40, f - CARD)));
  if (f < CARD) for (let n = LINES.length - 1; n >= 0; n--) { const [who, a, b] = LINES[n]; if (f < a - 1 || f > b + 10) continue;
    const W = TXT[n].split(' '), wt = W.map((w) => w.replace(/[^A-Z0-9]/g, '').length + 2), tot = wt.reduce((x, y) => x + y, 0); let acc = 0, idx = 0;
    W.forEach((w, k) => { if (f >= a + (b - a) * acc / tot) idx = k; acc += wt[k]; });
    let [hue, nm] = SPK[who]; if (n === 11) nm = 'ASEP (BISIK)';
    const s0 = Math.floor(idx / 3) * 3, chunk = W.slice(s0, s0 + 3), st0 = a + (b - a) * W.slice(0, s0).reduce((x, w) => x + w.replace(/[^A-Z0-9]/g, '').length + 2, 0) / tot;
    put(g, 540, 1430, 1.75, f < 1 ? 1 : pop(f, st0 - 1, 4), (p) => T.fxBigCap(p, chunk, idx - s0, hue, nm, 1)); break; }
};
