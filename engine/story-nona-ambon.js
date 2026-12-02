// "Asep Kenalan Nona Ambon" -- Asep salah paham dialek Ambon 3x (beta = versi beta, ale = nama mantan, seng = atap seng),
// lalu twist: Nona kuliah di Bandung dan lancar bahasa Sunda halus -- Asep sendiri nggak ngerti. Callback: "yang versi beta... aku".
// Pantai sore (x=200). Kostum baru: asepPantai (kemeja pantai tosca bunga kuning), ucupGaris, nonaAmbon (opsi baru longHair, earrings, flowerClip).
import { M, camFromKeys, idle, blinkAt, q, clamp, lerp, ramp } from './motion.js';
import { VIS } from './visemes.js';
export const TOTAL = 1453;
const LINES = [["A", 15, 105], ["A", 114, 200], ["N", 210, 258], ["A", 267, 335], ["U", 342, 398], ["N", 408, 448], ["A", 456, 516], ["N", 525, 620], ["A", 632, 749], ["N", 767, 789], ["A", 804, 898], ["U", 907, 973], ["N", 987, 1091], ["A", 1106, 1159], ["U", 1166, 1226], ["N", 1238, 1293], ["A", 1323, 1423]];
const TXT = ["CUP, LIAT. ADA NONA CANTIK DARI AMBON. KENALAN AH, PAKE JURUS SUNDA.", "PUNTEN, NENG. KENALIN, ASEP. NENG UDAH LAMA DI SINI?", "BETA SU LAMA, KAKA.", "CUP! DIA MASIH VERSI BETA! BELUM RILIS!", "BUKAN GITU, SEP...",
  "ALE TINGGAL DI MANA?", "ALE SIAPA?! NENG UDAH PUNYA ALE?!", "ALE ITU KAMU, KAKA.", "OH... SIAP. MULAI SEKARANG PANGGIL AKU ALE. NENG MAU JALAN SAMA ALE?", "SENG.",
  "SENG?! ATAP?! NENG MAU BANGUN RUMAH SAMA AKU?!", "SEP... SENG ITU ARTINYA NGGAK.", "HAPUNTEN, KANG. ABDI TEU ACAN WAWUH PISAN.", "CUP... ITU BAHASA APA?", "BAHASA SUNDA, SEP! BAHASA KAMU!",
  "BETA KULIAH DI BANDUNG, KAKA.", "TERNYATA YANG VERSI BETA... AKU."];
const speaks = (f, who) => LINES.some(([w, a, b]) => w === who && f >= a - 2 && f <= b + 2);
const talk = (f, who, expr) => { if (!speaks(f, who)) return expr; const v = VIS[f] || 'X'; return v !== 'X' ? expr + '_v' + v : expr; };
export const CARD = 1428;
const SH = [['au', 0, 109], ['asep', 110, 205], ['nona', 206, 262], ['au', 263, 338], ['ucup', 339, 403], ['nona', 404, 452], ['asep', 453, 520], ['nona', 521, 626],
  ['asepLow', 627, 760], ['nona', 761, 798], ['asep', 799, 902], ['ucup', 903, 980], ['nona', 981, 1098], ['au', 1099, 1162], ['ucup', 1163, 1232], ['wide', 1233, 1300], ['asepEnd', 1301, 1452]];
export const SHOTS = SH.map(([id, a, b]) => ({ id, a, b, light: 'sore' }));
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
export const LIGHTS = { sore: { az: 250, el: 25, sky: '#ffd0a0', ground: '#c8a070', hemi: 1.15, sun: '#ffc890', sunI: 2.4, fog: '#f0c8a0', fogNear: 60, fogFar: 260, skyTop: '#5a8ad8', skyHor: '#ffc890', sat: 1.1, vig: 0.28, gain: '#fff0e0', shadowExt: 10 } };
export const lightFor = (S) => ({ ...LIGHTS[S.light] });
const BX = 200;
const NN = [BX - 1.85, 0.5, 0.4], AS = [BX - 0.75, 0.5, 0.4], UC = [BX + 0.3, 0.5, 0.15];
const K = (pos, look, fov) => ({ pos, look, fov });
const cu = (P, d, side, fov = 40, h = 1.85, lk = 1.98) => [{ f: 0, ...K([P[0] + side, h, P[2] + d], [P[0], lk, P[2]], fov) }, { f: 150, ...K([P[0] + side * 0.85, h + 0.01, P[2] + d * 0.87], [P[0], lk + 0.02, P[2]], fov) }];
const two = (A, B, d, fov = 44) => { const cx = (A[0] + B[0]) / 2, cz = (A[2] + B[2]) / 2; return [{ f: 0, ...K([cx, 2.0, cz + d], [cx, 1.85, cz], fov) }, { f: 150, ...K([cx, 2.0, cz + d * 0.9], [cx, 1.87, cz], fov) }]; };
const CAMS = { au: two(AS, UC, 4.4), asep: cu(AS, 2.5, 0.45), asepLow: [{ f: 0, ...K([AS[0] + 0.4, 1.6, AS[2] + 2.6], [AS[0], 2.0, AS[2]], 44) }, { f: 130, ...K([AS[0] + 0.35, 1.62, AS[2] + 2.3], [AS[0], 2.02, AS[2]], 44) }],
  nona: cu(NN, 2.5, -0.45), ucup: cu(UC, 2.5, 0.45), wide: two(NN, UC, 6.6, 46), asepEnd: cu(AS, 2.1, 0.3, 38, 1.85, 2.05) };
const KICKS = [{ f: 268, a: 0.06 }, { f: 457, a: 0.07 }, { f: 768, a: 0.05 }, { f: 805, a: 0.09 }, { f: 1107, a: 0.06 }, { f: 1167, a: 0.07 }, { f: 1330, a: 0.04 }];
export const camAt = (f) => { const S = shotAt(f), keys = CAMS[S.id].map((k) => ({ ...k, f: S.a + k.f }));
  const c = camFromKeys(keys, f, { kicks: KICKS, creep: 0 });
  c.flash = f < 6 ? 0.9 * (1 - f / 6) : f >= S.a && f < S.a + 2 && S.a > 0 ? 0.08 : 0; return c; };
const dist = (a, b_) => Math.hypot(a[0] - b_[0], a[1] - b_[1], a[2] - b_[2]);
export const dofAt = (f) => { const C = camAt(f), id = shotAt(f).id; return { focus: dist(C.pos, C.look), cinf: ['au', 'wide'].includes(id) ? 3 : 8 }; };
export const worldAt = () => ({ curtain: 1, night: false, noBig: true, laugh: 0 });

const R = (T, who, o, pos, extra = {}) => ({ key: who + JSON.stringify(o), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], ...extra });
const asPose = (f) => {
  if (f < 110) return { L: 'hip', R: 'point', expr: 'smug', facing: 1, look: 1 };
  if (f < 206) return { L: 'hip', R: 'cheek', expr: 'grin', facing: -1, look: -1, headTilt: 5 };
  if (f < 263) return { L: 'hip', R: 'hang', expr: 'smile', facing: -1, look: -1 };
  if (f < 339) return { L: 'up', R: 'cheek', expr: 'shock', facing: 1, look: 1, sweat: 1 };
  if (f < 453) return { L: 'hang', R: 'cheek', expr: 'nervous', facing: -1, look: -1 };
  if (f < 521) return { L: 'up', R: 'up', expr: 'shock', facing: -1, look: -1, blink: 0 };
  if (f < 627) return { L: 'hang', R: 'cheek', expr: 'nervous', facing: -1, look: -1, sweat: 1 };
  if (f < 761) return { L: 'hip', R: 'point', expr: f < 680 ? 'smug' : 'grin', facing: -1, look: -1, headTilt: 6 };
  if (f < 799) return { L: 'hip', R: 'point', expr: 'smile_closed', facing: -1, look: -1 };
  if (f < 903) return { L: 'up', R: 'up', expr: 'laugh', facing: -1, look: -1, bob: 0.02 * Math.abs(Math.sin(f * 0.5)) };
  if (f < 981) return { L: 'hang', R: 'hang', expr: 'shock', facing: 1, look: 1, blink: 0 };
  if (f < 1099) return { L: 'hang', R: 'hang', expr: 'neutral', facing: -1, look: -1, headTilt: -6 };
  if (f < 1233) return { L: 'shrug', R: 'shrug', expr: 'nervous', facing: 1, look: 1, sweat: 1 };
  if (f < 1301) return { L: 'hang', R: 'hang', expr: 'shock', facing: -1, look: -1, blink: 0 };
  return { L: 'hang', R: 'hang', expr: 'cry', facing: 0, look: 0, headTilt: -10 };
};
const ucPose = (f) => {
  if (f < 339) return { L: 'cross', R: 'cross', expr: f < 263 ? 'neutral' : 'squint', facing: -1, look: -1 };
  if (f < 403) return { L: 'cheek', R: 'hang', expr: 'sad', facing: -1, look: -1 };
  if (f < 903) return { L: 'cross', R: 'cross', expr: f >= 799 ? 'shock' : 'squint', facing: -1, look: -1 };
  if (f < 981) return { L: 'cheek', R: 'hang', expr: 'sad', facing: -1, look: -1 };
  if (f < 1163) return { L: 'cross', R: 'cross', expr: 'squint', facing: -1, look: -1 };
  if (f < 1233) return { L: 'up', R: 'point', expr: 'stern', facing: -1, look: -1 };
  return { L: 'cheek', R: 'hang', expr: 'sad', facing: -1, look: -1 };
};
const nnPose = (f) => {
  if (f < 521) return { L: 'hang', R: 'hang', expr: 'smile', facing: 1, look: 1 };
  if (f < 627) return { L: 'cheek', R: 'hang', expr: 'laugh', facing: 1, look: 1, headTilt: 6 };
  if (f < 761) return { L: 'hang', R: 'hang', expr: 'smile_closed', facing: 1, look: 1 };
  if (f < 981) return { L: 'hang', R: 'hang', expr: 'smile', facing: 1, look: 1 };
  if (f < 1233) return { L: 'cheek', R: 'hang', expr: 'smile_closed', facing: 1, look: 1, headTilt: 6 };
  return { L: 'hip', R: 'hang', expr: 'smile', facing: 1, look: 1 };
};
export const actorsAt = (f, T) => {
  const out = [];
  const add = (who, o0, seed, pos, spk) => { const o = o0, i = idle(f, seed);
    out.push(R(T, who, { seed, blink: o.blink ?? blinkAt(f, seed), ...o, expr: talk(f, spk, o.expr), bob: q((o.bob || 0) + i.bob, 3), tilt: q((o.tilt || 0) + i.tilt, 1), headTilt: q((o.headTilt || 0) + i.headTilt, 1) }, pos, { ground: 0.5 })); };
  add('asepPantai', asPose(f), 5, AS, 'A');
  add('ucupGaris', ucPose(f), 4, UC, 'U');
  if (f >= 110) add('nonaAmbon', nnPose(f), 9, NN, 'N');
  return out;
};
export const fxAt = () => [];

// ---- overlay ----
const pop = (f, a, n = 6) => (f < a ? 0 : q(M.back(clamp((f - a) / n)), 2));
const out_ = (f, b_, n = 5) => q(1 - M.smooth(ramp(f, b_ - n, b_)), 2);
const popk = (f, a, b_) => (f < a || f >= b_ ? 0 : Math.min(pop(f, a), out_(f, b_)));
const BANNERS = [[0, 110, 'KENALAN SAMA NONA AMBON', '#2bb5a8']];
const JUDGE = [[268, 338, 'VERSI BETA?!', '#ffe14a'], [457, 520, 'ALE SIAPA?!', '#ff5d8f'], [805, 902, 'SENG = ATAP?!', '#ffe14a'], [995, 1098, 'SUNDA HALUS!', '#5dff8a']];
// kamus Ambon: kata, tebakan Asep (salah), arti asli (benar)
const KAMUS = [[342, 452, 'BETA', 'VERSI BETA', 'SAYA'], [527, 626, 'ALE', 'NAMA MANTAN', 'KAMU'], [907, 980, 'SENG', 'ATAP SENG', 'TIDAK']];
const SALAH = [[268, 1], [457, 2], [805, 3], [1107, 4]];
const SPK = { A: ['#5dff8a', 'ASEP'], U: ['#ffd84a', 'UCUP'], N: ['#7ac8ff', 'NONA'] };
const put = (g, cx, cy, sc, k, fn) => { if (k <= 0.01) return; g.save(); g.translate(cx, cy); g.scale(sc * k, sc * k); g.translate(-300, -500); fn({ g }); g.restore(); };
const font = (g, px) => { g.font = `700 ${px}px Fredoka, sans-serif`; };
const rr = (g, x, y, w, h, r, c) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
const txt = (g, s, x, y, px, c, al = 'center') => { font(g, px); g.fillStyle = c; g.textAlign = al; g.fillText(s, x, y); };
// hitungan salah paham (pojok kanan atas)
const salah = (g, f) => { if (f < 268 || f >= CARD) return; let n = 0, a0 = 0; for (const [a, x] of SALAH) if (f >= a) { n = x; a0 = a; }
  const bump = f < a0 + 10 ? 1 + 0.25 * Math.sin((f - a0) / 10 * Math.PI) : 1, k = pop(f, 268);
  g.save(); g.translate(865, 300); g.scale(k * bump, k * bump); rr(g, -170, -60, 340, 120, 28, '#14101a'); rr(g, -160, -50, 320, 100, 22, n >= 4 ? '#b8322f' : '#2b3a5a');
  txt(g, 'SALAH PAHAM', 0, -10, 30, '#bfe3ff'); txt(g, 'x' + n, 0, 38, 50, '#ffd84a'); g.restore(); };
// kartu kamus Ambon
const kamus = (g, f) => { for (const [a, b_, w, salahArti, benar] of KAMUS) { const k = popk(f, a, b_); if (k <= 0.01) continue;
  g.save(); g.translate(540, 540); g.scale(k * 1.15, k * 1.15); rr(g, -330, -150, 660, 300, 34, '#14101a'); rr(g, -318, -138, 636, 276, 26, '#fff8ee'); rr(g, -318, -138, 636, 60, 26, '#2a6ab0');
  txt(g, 'KAMUS AMBON: "' + w + '"', 0, -95, 34, '#ffffff');
  txt(g, '❌ ' + salahArti, -290, -10, 40, '#b8322f', 'left'); g.strokeStyle = '#b8322f'; g.lineWidth = 6; font(g, 40); const wd = g.measureText(salahArti).width; g.beginPath(); g.moveTo(-232, -24); g.lineTo(-232 + wd, -24); g.stroke();
  if (f >= a + 18) { const k2 = pop(f, a + 18); g.save(); g.translate(-290, 85); g.scale(k2, k2); txt(g, '✅ ' + benar, 0, 0, 58, '#2f8a3e', 'left'); g.restore(); }
  g.restore(); } };
// "ASEP v0.1 BETA" loading bar di akhir
const beta = (g, f) => { const k = popk(f, 1335, CARD); if (k <= 0.01) return; const pct = Math.min(12, Math.floor((f - 1335) / 4));
  g.save(); g.translate(540, 560); g.scale(k * 1.15, k * 1.15); rr(g, -320, -110, 640, 220, 30, '#14101a'); rr(g, -308, -98, 616, 196, 24, '#22304a');
  txt(g, 'ASEP v0.1 (BETA)', 0, -40, 46, '#ffffff'); rr(g, -260, 0, 520, 44, 22, '#0c1220'); rr(g, -256, 4, 512 * pct / 100 + 20, 36, 18, '#5dff8a');
  txt(g, 'loading... ' + pct + '%', 0, 82, 32, '#bfe3ff'); g.restore(); };
export const overlayAt = (f, g, T) => {
  salah(g, f); kamus(g, f); beta(g, f);
  for (const [a, b_, t, fill] of JUDGE) put(g, 540, 470, 0.78, popk(f, a, b_), (p) => T.fxJudge(p, t, fill, '#ff5d8f', f));
  for (const [a, b_, t, hue] of BANNERS) put(g, 540, 165, 1.35, popk(f, a, b_), (p) => T.fxBanner(p, t, hue, '#ffffff', false, f));
  if (f >= CARD) put(g, 540, 300, 1.2, pop(f, CARD), (p) => T.fxRoundCard(p, 'KENALAN NONA AMBON', 'ASEP: MASIH VERSI BETA', '#2a6ab0', Math.min(40, f - CARD)));
  if (f < CARD) for (let n = LINES.length - 1; n >= 0; n--) { const [who, a, b] = LINES[n]; if (f < a - 1 || f > b + 10) continue;
    const W = TXT[n].split(' '), wt = W.map((w) => w.replace(/[^A-Z0-9]/g, '').length + 2), tot = wt.reduce((x, y) => x + y, 0); let acc = 0, idx = 0;
    W.forEach((w, k) => { if (f >= a + (b - a) * acc / tot) idx = k; acc += wt[k]; });
    const s0 = Math.floor(idx / 3) * 3, chunk = W.slice(s0, s0 + 3), [hue, nm] = SPK[who], st0 = a + (b - a) * W.slice(0, s0).reduce((x, w) => x + w.replace(/[^A-Z0-9]/g, '').length + 2, 0) / tot;
    put(g, 540, 1430, 1.75, f < 1 ? 1 : pop(f, st0 - 1, 4), (p) => T.fxBigCap(p, chunk, idx - s0, hue, nm, 1)); break; }
};
