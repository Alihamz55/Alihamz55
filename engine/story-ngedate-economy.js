// "Ngedate In This Economy" -- tren "in this economy": Asep nembak Neng Rina dengan budget Rp15 ribu, Ucup jadi "konsultan".
// Bunga -> daun singkong, candle light -> senter HP + gorengan dibelah tiga, cincin -> karet gelang. Twist: Rina MAU (cowok hemat), tapi nikah nunggu harga cabai turun (2045).
// Pos ronda malam (x=120). Kostum baru: asepDasiKupu (opsi baru `bowtie`), ucupRajut, rinaMint. FX baru: fxDaunSingkong, fxGorenganTiga, fxKotakCincin.
import { M, camFromKeys, idle, blinkAt, q, clamp, lerp, ramp } from './motion.js';
import { VIS } from './visemes.js';
export const TOTAL = 1360;
const LINES = [["A", 15, 159], ["U", 168, 263], ["A", 275, 333], ["R", 344, 410], ["U", 419, 448], ["A", 456, 542], ["A", 557, 628], ["R", 638, 683], ["U", 692, 729], ["A", 744, 816], ["R", 846, 968], ["A", 977, 1010], ["R", 1020, 1095], ["U", 1107, 1224], ["A", 1239, 1330]];
const TXT = ["CUP, MALAM INI AKU MAU NEMBAK NENG RINA. TAPI... BUDGET AKU CUMA 15 RIBU.", "TENANG. IN THIS ECONOMY, ROMANTIS ITU HARUS KREATIF.", "NENG, INI BUNGA BUAT NENG.", "KAK... INI DAUN SINGKONG?", "BILANG MULTIFUNGSI!",
  "MULTIFUNGSI, NENG! BISA DIPAJANG, BISA DISAYUR!", "KITA CANDLE LIGHT DINNER, NENG.", "KOK BERTIGA?", "AKU SPONSOR GORENGANNYA.", "NENG... MAU NGGAK JADI PACAR AKU?",
  "AKHIRNYA... ADA COWOK YANG NGERTI EKONOMI! MAU!", "HAH?! DITERIMA?!", "TAPI NIKAHNYA NUNGGU HARGA CABAI TURUN YA, KAK.", "SEP... PERKIRAAN HARGA CABAI TURUN: TAHUN 2045.", "IN THIS ECONOMY... PACARAN JUGA NYICIL..."];
const speaks = (f, who) => LINES.some(([w, a, b]) => w === who && f >= a - 2 && f <= b + 2);
const talk = (f, who, expr) => { if (!speaks(f, who)) return expr; const v = VIS[f] || 'X'; return v !== 'X' ? expr + '_v' + v : expr; };
export const CARD = 1335, BUNGA = 339, LILIN = 550, CINCIN = 740, MAU = 938, CICIL = 1239;
const SH = [['au', 0, 163], ['ucup1', 164, 268], ['asep1', 269, 338], ['rina1', 339, 414], ['ucup2', 415, 452], ['asep2', 453, 549], ['wide1', 550, 633], ['rina2', 634, 687], ['ucup3', 688, 738],
  ['ar', 739, 838], ['rina3', 839, 972], ['asep3', 973, 1015], ['rina4', 1016, 1100], ['ucup4', 1101, 1230], ['wide2', 1231, 1359]];
export const SHOTS = SH.map(([id, a, b]) => ({ id, a, b, light: 'night' }));
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
export const LIGHTS = { night: { az: 60, el: 46, sky: '#9aa0c8', ground: '#3a3438', hemi: 1.15, sun: '#ffe2b8', sunI: 2.2, fog: '#121a38', fogNear: 30, fogFar: 160, skyTop: '#050820', skyHor: '#1c2858', sat: 1.08, vig: 0.36, shadowExt: 9 } };
export const lightFor = (S) => ({ ...LIGHTS[S.light] });
const PX = 120;
const AS = [PX - 2.3, 0.5, 0.4], RN = [PX - 1.45, 0.5, 0.4], UC = [PX - 3.15, 0.5, 0.15];
const K = (pos, look, fov) => ({ pos, look, fov });
const cu = (P, d, side, fov = 40) => [{ f: 0, ...K([P[0] + side, 2.0, P[2] + d], [P[0], 2.08, P[2]], fov) }, { f: 150, ...K([P[0] + side * 0.85, 2.0, P[2] + d * 0.86], [P[0], 2.1, P[2]], fov) }];
const two = (A, B, d, fov = 44) => { const cx = (A[0] + B[0]) / 2, cz = (A[2] + B[2]) / 2; return [{ f: 0, ...K([cx, 1.98, cz + d], [cx, 1.85, cz], fov) }, { f: 150, ...K([cx, 1.98, cz + d * 0.9], [cx, 1.86, cz], fov) }]; };
const CAMS = { au: two(UC, AS, 3.6), ucup1: cu(UC, 2.8, -0.3), asep1: cu(AS, 2.8, -0.3), rina1: cu(RN, 2.7, 0.3), ucup2: cu(UC, 2.4, -0.25, 38), asep2: cu(AS, 2.7, -0.3),
  wide1: two(UC, RN, 4.4, 46), rina2: cu(RN, 2.6, 0.25, 38), ucup3: cu(UC, 2.7, -0.3), ar: two(AS, RN, 3.4), rina3: cu(RN, 2.7, 0.3, 38), asep3: cu(AS, 2.6, -0.25, 38),
  rina4: cu(RN, 2.7, 0.3), ucup4: cu(UC, 2.8, -0.3), wide2: two(UC, RN, 4.2, 46) };
const KICKS = [{ f: BUNGA + 2, a: 0.07 }, { f: 421, a: 0.05 }, { f: 640, a: 0.06 }, { f: CINCIN + 30, a: 0.05 }, { f: MAU, a: 0.1 }, { f: 979, a: 0.07 }, { f: 1180, a: 0.08 }, { f: 1290, a: 0.05 }];
export const camAt = (f) => { const S = shotAt(f), keys = CAMS[S.id].map((k) => ({ ...k, f: S.a + k.f }));
  const c = camFromKeys(keys, f, { kicks: KICKS, creep: 0 });
  c.flash = f < 6 ? 0.9 * (1 - f / 6) : f >= MAU && f < MAU + 4 ? 0.5 * (1 - (f - MAU) / 4) : f >= S.a && f < S.a + 2 && S.a > 0 ? 0.06 : 0; return c; };
const dist = (a, b_) => Math.hypot(a[0] - b_[0], a[1] - b_[1], a[2] - b_[2]);
export const dofAt = (f) => { const C = camAt(f), id = shotAt(f).id; return { focus: dist(C.pos, C.look), cinf: ['au', 'wide1', 'ar', 'wide2'].includes(id) ? 3 : 7 }; };
export const worldAt = () => ({ curtain: 1, night: true, noBig: true, laugh: 0 });

const R = (T, who, o, pos, extra = {}) => ({ key: who + JSON.stringify(o), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], ...extra });
const sway = (f, a, w) => q(a * Math.sin(f * w), 1);
const asPose = (f) => {
  if (f < 164) return { L: 'hip', R: f < 100 ? 'point' : 'shrug', expr: f < 100 ? 'grin' : 'nervous', facing: -1, look: -1 };
  if (f < 269) return { L: 'cheek', R: 'hang', expr: 'neutral', facing: -1, look: -1, headTilt: 6 };
  if (f < 453) return { L: 'reach', R: 'reach', expr: f < BUNGA ? 'smile' : 'nervous', facing: 1, look: 1, sweat: f >= BUNGA ? 1 : 0 };
  if (f < LILIN) return { L: 'hip', R: 'point', expr: 'grin', facing: 1, look: 1 };
  if (f < CINCIN) return { L: 'hang', R: 'phone', expr: f < 634 ? 'smug' : 'nervous', facing: 1, look: 1 };
  if (f < 839) return { L: 'reach', R: 'reach', expr: 'smile_closed', facing: 1, look: 1, headTilt: 6, shake: 1 };
  if (f < 973) return { L: 'reach', R: 'reach', expr: f < MAU ? 'nervous' : 'shock', facing: 1, look: 1, blink: f < MAU ? undefined : 0 };
  if (f < 1016) return { L: 'up', R: 'up', expr: 'laugh', facing: 1, look: 1 };
  if (f < 1101) return { L: 'cheek', R: 'cheek', expr: 'smile', facing: 1, look: 1, headTilt: 8 };
  if (f < CICIL) return { L: 'hang', R: 'hang', expr: 'shock', facing: -1, look: -1, blink: 0 };
  return { L: 'hang', R: 'hang', expr: 'cry', facing: 0, look: 0, headTilt: -10 };
};
const ucPose = (f) => {
  if (f < 164) return { L: 'cross', R: 'cross', expr: 'smug', facing: 1, look: 1 };
  if (f < 269) return { L: 'hip', R: 'point', expr: 'smug', facing: 1, look: 1, headTilt: 6 };
  if (f < LILIN) return { L: 'cheek', R: 'hang', expr: f >= 415 && f < 453 ? 'nervous' : 'neutral', facing: 1, look: 1, sweat: f >= 415 && f < 453 ? 1 : 0 };
  if (f < CINCIN) return { L: 'reach', R: 'reach', expr: f >= 688 ? 'grin' : 'smile', facing: 1, look: 1 };
  if (f < 1101) return { L: 'cheek', R: 'hang', expr: f < MAU ? 'nervous' : 'shock', facing: 1, look: 1, blink: f < MAU ? undefined : 0 };
  if (f < CICIL) return { L: 'hang', R: 'phone', expr: 'stern', facing: 1, look: 1 };
  return { L: 'hang', R: 'phone', expr: 'sad', facing: 1, look: 1 };
};
const rnPose = (f) => {
  if (f < BUNGA) return { L: 'hang', R: 'hang', expr: 'smile', facing: -1, look: -1 };
  if (f < LILIN) return { L: 'hang', R: 'reach', expr: 'squint', facing: -1, look: -1 };
  if (f < CINCIN) return { L: 'cheek', R: 'reach', expr: f < 634 ? 'neutral' : 'squint', facing: -1, look: -1 };
  if (f < 880) return { L: 'hang', R: 'reach', expr: 'neutral', facing: -1, look: -1 };
  if (f < MAU) return { L: 'cheek', R: 'cheek', expr: 'smile', facing: -1, look: -1, headTilt: 8 };
  if (f < 1016) return { L: 'up', R: 'up', expr: 'laugh', facing: -1, look: -1 };
  return { L: 'cheek', R: 'point', expr: 'smile_closed', facing: -1, look: -1, headTilt: 6 };
};
export const actorsAt = (f, T) => {
  const out = [];
  const add = (who, o0, seed, pos, spk) => { if (!o0) return; const { shake, ...o } = o0, i = idle(f, seed), tl = shake ? sway(f, 4, 0.9) : 0;
    out.push(R(T, who, { seed, blink: o.blink ?? blinkAt(f, seed), ...o, expr: talk(f, spk, o.expr), bob: q((o.bob || 0) + i.bob, 3), tilt: q((o.tilt || 0) + i.tilt + tl, 1), headTilt: q((o.headTilt || 0) + i.headTilt, 1) }, pos, { ground: 0.5 })); };
  const id = shotAt(f).id;
  if (id !== 'rina1' && id !== 'rina2' && id !== 'rina3' && id !== 'rina4' || true) add('asepDasiKupu', asPose(f), 5, AS, 'A');
  add('ucupRajut', ucPose(f), 4, UC, 'U');
  if (f >= 269) add('rinaMint', rnPose(f), 7, RN, 'R');
  return out;
};
const FXC = (key, draw, pos, s, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: false, order: 9, ...extra });
export const fxAt = (f, T) => { const out = [];
  if (f >= 275 && f < BUNGA) out.push(FXC('bunga', (p) => T.fxDaunSingkong(p), [AS[0] + 0.4, 1.45, AS[2] + 0.3], 0.3));
  else if (f >= BUNGA) out.push(FXC('bunga', (p) => T.fxDaunSingkong(p), [RN[0] - 0.33, 1.4, RN[2] + 0.3], 0.28));
  if (f >= LILIN && f < CINCIN) { out.push(FXC('senter', (p) => T.fxSenter(p, -1.35, 1), [AS[0] + 0.3, 1.45, AS[2] + 0.3], 0.42));
    out.push(FXC('goreng', (p) => T.fxGorenganTiga(p), [UC[0] + 0.38, 1.22, UC[2] + 0.35], 0.4)); }
  if (f >= CINCIN && f < 1016) out.push(FXC('cincin', (p) => T.fxKotakCincin(p, f >= CINCIN + 25 ? 1 : 0), [AS[0] + 0.4, 1.32, AS[2] + 0.32], 0.36));
  return out; };

// ---- overlay ----
const pop = (f, a, n = 6) => (f < a ? 0 : q(M.back(clamp((f - a) / n)), 2));
const out_ = (f, b_, n = 5) => q(1 - M.smooth(ramp(f, b_ - n, b_)), 2);
const popk = (f, a, b_) => (f < a || f >= b_ ? 0 : Math.min(pop(f, a), out_(f, b_)));
const BANNERS = [[0, 120, 'IN THIS ECONOMY', '#3a8a3e']];
const JUDGE = [[460, 545, 'MULTIFUNGSI!', '#5dff8a'], [640, 686, 'KOK BERTIGA?', '#ffe14a'], [MAU, 1012, 'DITERIMA?!', '#ff5d8f'], [CICIL + 10, 1330, 'PACARAN NYICIL', '#ffe14a']];
const SWAP = [[BUNGA, 452, 'BUNGA', 'DAUN SINGKONG'], [LILIN + 6, 636, 'CANDLE LIGHT', 'SENTER HP'], [CINCIN + 25, 838, 'CINCIN', 'KARET GELANG']];
const BUDGET = [[0, 15000], [BUNGA, 13000], [LILIN + 6, 12000], [CINCIN + 25, 11500]];
const SPK = { A: ['#5dff8a', 'ASEP'], U: ['#ffd84a', 'UCUP'], R: ['#7af0c8', 'NENG RINA'] };
const put = (g, cx, cy, sc, k, fn) => { if (k <= 0.01) return; g.save(); g.translate(cx, cy); g.scale(sc * k, sc * k); g.translate(-300, -500); fn({ g }); g.restore(); };
const font = (g, px) => { g.font = `700 ${px}px Fredoka, sans-serif`; };
const rr = (g, x, y, w, h, r, c) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
const txt = (g, s, x, y, px, c) => { font(g, px); g.fillStyle = c; g.textAlign = 'center'; g.fillText(s, x, y); };
const rp = (n) => 'Rp' + n.toLocaleString('id-ID');
// saldo budget di pojok kanan atas
const budget = (g, f) => { if (f < 20 || f >= CARD) return; let v = 15000, ch = -1; for (const [a, x] of BUDGET) if (f >= a) { if (x !== v) ch = a; v = x; }
  const k = pop(f, 20); g.save(); g.translate(860, 300); g.scale(k, k); rr(g, -175, -62, 350, 124, 28, '#14101a'); rr(g, -165, -52, 330, 104, 22, '#2b3a5a');
  txt(g, '💸 BUDGET', 0, -12, 30, '#bfe3ff'); txt(g, rp(v), 0, 36, 46, v < 15000 ? '#ffd84a' : '#ffffff');
  if (ch > 0 && f < ch + 30) { const t = (f - ch) / 30; const prev = BUDGET[BUDGET.findIndex(([a]) => a === ch) - 1][1]; g.globalAlpha = 1 - t; txt(g, '-' + rp(prev - v), 40, 110 + t * 40, 40, '#ff5d8f'); }
  g.restore(); };
// kartu "versi in this economy"
const swap = (g, f) => { for (const [a, b_, from, to] of SWAP) { const k = popk(f, a, b_); if (k <= 0.01) continue;
  g.save(); g.translate(540, 530); g.scale(k, k); g.scale(1.15, 1.15); rr(g, -330, -125, 660, 250, 34, '#14101a'); rr(g, -318, -113, 636, 226, 26, '#fff8ee'); rr(g, -318, -113, 636, 56, 26, '#3a8a3e');
  txt(g, 'VERSI IN THIS ECONOMY', 0, -73, 34, '#ffffff'); txt(g, from, 0, -8, 44, '#8a8f98'); g.strokeStyle = '#d8322f'; g.lineWidth = 7; g.beginPath(); g.moveTo(-from.length * 14, -22); g.lineTo(from.length * 14, -22); g.stroke();
  txt(g, '⬇ ' + to, 0, 80, 56, '#2f8a3e'); g.restore(); } };
// prakiraan harga cabai
const cabai = (g, f) => { const k = popk(f, 1140, 1236); if (k <= 0.01) return; g.save(); g.translate(540, 470); g.scale(k, k);
  rr(g, -330, -150, 660, 300, 36, '#14101a'); rr(g, -318, -138, 636, 276, 28, '#fff8ee'); rr(g, -318, -138, 636, 64, 28, '#d8322f');
  txt(g, '🌶 PRAKIRAAN HARGA CABAI', 0, -92, 34, '#ffffff'); txt(g, 'TURUN TAHUN:', 0, -10, 40, '#14101a'); txt(g, '2045', 0, 100, 110, '#d8322f'); g.restore(); };
export const overlayAt = (f, g, T) => {
  budget(g, f); swap(g, f); cabai(g, f);
  for (const [a, b_, t, fill] of JUDGE) put(g, 540, 470, 0.78, popk(f, a, b_), (p) => T.fxJudge(p, t, fill, '#ff5d8f', f));
  for (const [a, b_, t, hue] of BANNERS) put(g, 540, 165, 1.1, popk(f, a, b_), (p) => T.fxBanner(p, t, hue, '#ffffff', false, f));
  if (f >= CARD) put(g, 540, 300, 1.2, pop(f, CARD), (p) => T.fxRoundCard(p, 'IN THIS ECONOMY', 'ASEP DITERIMA (CICILAN 20 TAHUN)', '#3a8a3e', Math.min(40, f - CARD)));
  if (f < CARD) for (let n = LINES.length - 1; n >= 0; n--) { const [who, a, b] = LINES[n]; if (f < a - 1 || f > b + 10) continue;
    const W = TXT[n].split(' '), wt = W.map((w) => w.replace(/[^A-Z0-9]/g, '').length + 2), tot = wt.reduce((x, y) => x + y, 0); let acc = 0, idx = 0;
    W.forEach((w, k) => { if (f >= a + (b - a) * acc / tot) idx = k; acc += wt[k]; });
    const s0 = Math.floor(idx / 3) * 3, chunk = W.slice(s0, s0 + 3), [hue, nm] = SPK[who], st0 = a + (b - a) * W.slice(0, s0).reduce((x, w) => x + w.replace(/[^A-Z0-9]/g, '').length + 2, 0) / tot;
    put(g, 540, 1430, 1.75, f < 1 ? 1 : pop(f, st0 - 1, 4), (p) => T.fxBigCap(p, chunk, idx - s0, hue, nm, 1)); break; }
};
