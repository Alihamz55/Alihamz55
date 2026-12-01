// "Gombal Pakai Earphone" -- Asep ngumpet di semak, nyetir Ucup lewat earphone buat gombalin Neng Rina. Ibu nelpon Asep, suaranya nyasar ke earphone Ucup;
// Ucup ngulang omelan Ibu persis, Neng Rina malah nganggap itu lamaran. Depan rumah No.17 (x=240) + dapur Ibu (x=480).
// Kostum baru: asepIntel (helm army + daun kamuflase `leaves` + earphone), ucupRapi (kemeja + dasi + klimis), rinaLilac, ibuHandukLimau. FX baru: fxSemak.
import { M, camFromKeys, idle, blinkAt, q, clamp, lerp, ramp } from './motion.js';
import { VIS } from './visemes.js';
export const TOTAL = 1444;
const LINES = [["A", 15, 126], ["U", 133, 273], ["R", 282, 370], ["A", 379, 426], ["I", 439, 540], ["U", 547, 641], ["R", 659, 779], ["A", 786, 836], ["I", 845, 925], ["U", 933, 1016], ["R", 1028, 1152], ["A", 1161, 1220], ["I", 1227, 1343], ["U", 1352, 1408]];
const TXT = ["CUP, KAMU TINGGAL ULANGIN OMONGAN AKU. DIJAMIN NENG KLEPEK-KLEPEK.", "NENG... KAMU CAPEK NGGAK? DARI TADI LARI-LARI DI PIKIRAN AKU.", "IH, KAK UCUP BISA AJA...", "ADUH! IBU NELPON!", "KAMU TUH YA! JAM SEGINI BELUM MANDI! PIRING NUMPUK, JEMURAN BELUM DIANGKAT!", "KAMU TUH YA! JAM SEGINI BELUM MANDI! PIRING NUMPUK!", "KAK... KOK KAKAK TAHU AKU BELUM MANDI?", "CUP! CUP! ITU BUKAN AKU!", "TERUS KALAU UDAH NIKAH NANTI, SIAPA YANG NGURUS KAMU?!", "TERUS KALAU UDAH NIKAH NANTI, SIAPA YANG NGURUS KAMU?!", "KAK UCUP... INI LAMARAN YA? AKU MAU!", "LOH?! ITU YANG NGOMONG IBU AKU!", "ASEP! KAMU NGOMONG SAMA SIAPA? PULANG! CUCI PIRING!", "ASEP! PULANG! CUCI PIRING!"];
const speaks = (f, who) => LINES.some(([w, a, b]) => w === who && f >= a - 2 && f <= b + 2);
const talk = (f, who, expr) => { if (!speaks(f, who)) return expr; const v = VIS[f] || 'X'; return v !== 'X' ? expr + '_v' + v : expr; };
export const CARD = 1414, RING = 379, NYASAR = 436, MAU = 1118, KELUAR = 1158;
const SH = [['asep1', 0, 130], ['ucup1', 131, 278], ['rina1', 279, 375], ['asep2', 376, 435], ['ibu1', 436, 544], ['ucup2', 545, 655], ['rina2', 656, 783], ['asep3', 784, 842], ['ibu2', 843, 929], ['ucup3', 930, 1025], ['rina3', 1026, 1157], ['wide', 1158, 1224], ['ibu3', 1225, 1348], ['ucup4', 1349, 1443]];
export const SHOTS = SH.map(([id, a, b]) => ({ id, a, b, light: id.startsWith('ibu') ? 'dalam' : 'sore' }));
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
export const LIGHTS = { sore: { az: 250, el: 30, sky: '#ffe0c0', ground: '#5a4a48', hemi: 1.3, sun: '#ffcf96', sunI: 2.6, fog: '#e8c8a8', fogNear: 40, fogFar: 240, skyTop: '#5a88d0', skyHor: '#ffd0a0', sat: 1.12, vig: 0.26, gain: '#fff0dc', shadowExt: 10 },
  dalam: { az: 60, el: 52, sky: '#fff2e0', ground: '#5a4a48', hemi: 1.45, sun: '#ffe8c8', sunI: 2.3, fog: '#e8dcc8', fogNear: 40, fogFar: 260, skyTop: '#6aa8f0', skyHor: '#ffe8d0', sat: 1.12, vig: 0.26, gain: '#fff2e0', shadowExt: 10 } };
export const lightFor = (S) => ({ ...LIGHTS[S.light] });
const HR = 240, SW = 0.53, KX = 480, FL = 0.5;
const UC = [HR + 0.15, SW, 1.25], RN = [HR + 1.1, SW, 1.15], ASB = [HR - 1.5, SW, 0.8], SEMAK = [HR - 1.5, SW, 1.25], ASO = [HR - 0.75, SW, 1.45], IBK = [KX + 0.45, FL, -0.2];
const asPos = (f) => (f < KELUAR ? ASB : f < KELUAR + 8 ? [lerp(ASB[0], ASO[0], (f - KELUAR) / 8), SW, lerp(ASB[2], ASO[2], (f - KELUAR) / 8)] : ASO);
const K = (pos, look, fov) => ({ pos, look, fov });
const cu = (P, h, d, side, fov = 40) => [{ f: 0, ...K([P[0] + side, h, P[2] + d], [P[0], h + 0.05, P[2]], fov) }, { f: 150, ...K([P[0] + side * 0.85, h, P[2] + d * 0.86], [P[0], h + 0.06, P[2]], fov) }];
const two = (A, B, h, d, fov = 44) => { const cx = (A[0] + B[0]) / 2, cz = (A[2] + B[2]) / 2; return [{ f: 0, ...K([cx, h, cz + d], [cx, h - 0.15, cz], fov) }, { f: 150, ...K([cx, h, cz + d * 0.9], [cx, h - 0.14, cz], fov) }]; };
const CAMS = { asep1: cu(ASB, 2.12, 3.4, 0.35), ucup1: two(UC, RN, 2.2, 4.0, 44), rina1: cu(RN, 2.1, 3.0, -0.3), asep2: cu(ASB, 2.12, 3.0, -0.3, 38), ibu1: cu(IBK, 2.1, 3.0, 0.3),
  ucup2: cu(UC, 2.12, 3.1, 0.3), rina2: cu(RN, 2.1, 2.9, -0.3, 38), asep3: cu(ASB, 2.12, 3.0, 0.3, 38), ibu2: cu(IBK, 2.1, 2.7, -0.3, 38), ucup3: cu(UC, 2.12, 3.0, -0.3),
  rina3: cu(RN, 2.1, 3.0, -0.3, 40), wide: two(ASO, RN, 2.25, 5.2, 50), ibu3: cu(IBK, 2.1, 2.9, 0.3), ucup4: two([HR - 0.75, SW, 1.45], UC, 2.2, 4.0, 46) };
const KICKS = [{ f: RING + 2, a: 0.05 }, { f: NYASAR + 2, a: 0.06 }, { f: 549, a: 0.08 }, { f: 680, a: 0.05 }, { f: 935, a: 0.06 }, { f: MAU, a: 0.09 }, { f: KELUAR + 3, a: 0.08 }, { f: 1300, a: 0.06 }, { f: 1365, a: 0.07 }];
export const camAt = (f) => { const S = shotAt(f), keys = CAMS[S.id].map((k) => ({ ...k, f: S.a + k.f }));
  const c = camFromKeys(keys, f, { kicks: KICKS, creep: 0 });
  c.flash = f < 6 ? 0.9 * (1 - f / 6) : f >= S.a && f < S.a + 2 && S.a > 0 ? 0.06 : 0; return c; };
const dist = (a, b_) => Math.hypot(a[0] - b_[0], a[1] - b_[1], a[2] - b_[2]);
export const dofAt = (f) => { const C = camAt(f); return { focus: dist(C.pos, C.look), cinf: 7 }; };
export const worldAt = () => ({ curtain: 1, night: false, noBig: true, laugh: 0 });

const R = (T, who, o, pos, extra = {}) => ({ key: who + JSON.stringify(o), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], ...extra });
const sway = (f, a, w) => q(a * Math.sin(f * w), 1);
const asPose = (f) => {
  if (f < 131) return { L: 'cheek', R: 'point', expr: 'smug', facing: 1, look: 1, headTilt: 6 };
  if (f < RING) return { L: 'cheek', R: 'thumb', expr: 'grin', facing: 1, look: 1 };
  if (f < NYASAR) return { L: 'hang', R: 'phone', expr: 'shock', facing: 0, look: 0, blink: 0 };
  if (f < 784) return { L: 'cheek', R: 'phone', expr: 'nervous', facing: 1, look: 1, sweat: 1 };
  if (f < 843) return { L: 'reach', R: 'reach', expr: 'nervous', facing: 1, look: 1, sweat: 1, shake: 1 };
  if (f < KELUAR) return { L: 'cheek', R: 'phone', expr: 'cry', facing: 1, look: 1, sweat: 1 };
  if (f < 1225) return { L: 'reach', R: 'point', expr: 'shock', facing: 1, look: 1, shake: 1, blink: 0 };
  if (f < 1349) return { L: 'hang', R: 'phone', expr: 'nervous', facing: 0, look: 0, sweat: 1 };
  return { L: 'hang', R: 'hang', expr: 'cry', facing: 1, look: 1, headTilt: -10 };
};
const ucPose = (f) => {
  if (f < 279) return { L: 'hang', R: 'hang', expr: 'neutral', facing: 1, look: 1, headTilt: f % 40 < 20 ? 0 : 2 };
  if (f < 545) return { L: 'cheek', R: 'hang', expr: 'smile', facing: 1, look: 1 };
  if (f < 656) return { L: 'hip', R: 'point', expr: 'stern', facing: 1, look: 1, shake: 1 };
  if (f < 930) return { L: 'cheek', R: 'hang', expr: 'nervous', facing: 1, look: 1, sweat: 1 };
  if (f < 1026) return { L: 'hip', R: 'point', expr: 'stern', facing: 1, look: 1, shake: 1 };
  if (f < KELUAR) return { L: 'hang', R: 'hang', expr: f < MAU ? 'nervous' : 'shock', facing: 1, look: 1, blink: f < MAU ? undefined : 0 };
  if (f < 1349) return { L: 'cheek', R: 'hang', expr: 'grin', facing: -1, look: -1 };
  return { L: 'hip', R: 'point', expr: 'stern', facing: -1, look: -1 };
};
const rnPose = (f) => {
  if (f < 545) return { L: 'cheek', R: 'cheek', expr: 'smile', facing: -1, look: -1, headTilt: 8 };
  if (f < 700) return { L: 'hang', R: 'hang', expr: 'shock', facing: -1, look: -1, blink: 0 };
  if (f < 1026) return { L: 'cheek', R: 'hang', expr: 'sad', facing: -1, look: -1, headTilt: -6 };
  if (f < MAU) return { L: 'cheek', R: 'cheek', expr: 'smile', facing: -1, look: -1, headTilt: 8 };
  return { L: 'up', R: 'up', expr: 'laugh', facing: -1, look: -1 };
};
const ibPose = (f) => ({ L: 'hip', R: 'phone', expr: 'stern', facing: 0, look: 0, shake: f > 1290 });
export const actorsAt = (f, T) => {
  const out = [];
  const add = (who, o0, seed, pos, spk, gr) => { if (!o0) return; const { shake, ...o } = o0, i = idle(f, seed), tl = shake ? sway(f, 6, 0.6) : 0;
    out.push(R(T, who, { seed, blink: o.blink ?? blinkAt(f, seed), ...o, expr: talk(f, spk, o.expr), bob: q((o.bob || 0) + i.bob, 3), tilt: q((o.tilt || 0) + i.tilt + tl, 1), headTilt: q((o.headTilt || 0) + i.headTilt, 1) }, pos, { ground: gr })); };
  if (shotAt(f).id.startsWith('ibu')) { add('ibuHandukLimau', ibPose(f), 2, IBK, 'I', FL); return out; }
  add('asepIntel', asPose(f), 5, asPos(f), 'A', SW);
  add('ucupRapi', ucPose(f), 4, UC, 'U', SW);
  add('rinaLilac', rnPose(f), 7, RN, 'R', SW);
  return out;
};
const FXC = (key, draw, pos, s, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: true, order: 7, ...extra });
export const fxAt = (f, T) => {
  if (shotAt(f).id.startsWith('ibu')) return [FXC('centong', (p) => T.fxCentong(p), [IBK[0] - 0.5, FL + 0.75, IBK[2] + 0.45], 0.4)];
  const sk = (f >= 784 && f < 843) || (f >= KELUAR && f < KELUAR + 14);
  return [FXC('semak' + (sk ? f : 0), (p) => T.fxSemak(p, f, sk), SEMAK, 0.95)];
};

// ---- overlay ----
const pop = (f, a, n = 6) => (f < a ? 0 : q(M.back(clamp((f - a) / n)), 2));
const out_ = (f, b_, n = 5) => q(1 - M.smooth(ramp(f, b_ - n, b_)), 2);
const popk = (f, a, b_) => (f < a || f >= b_ ? 0 : Math.min(pop(f, a), out_(f, b_)));
const BANNERS = [[0, 112, 'GOMBAL PAKE EARPHONE', '#3a8a3e']];
const JUDGE = [[NYASAR + 2, 500, 'SINYAL NYASAR!', '#ff9a3c'], [549, 620, 'MODE IBU: ON', '#ff5d8f'], [MAU + 2, 1156, 'DITERIMA!', '#ffe14a'], [KELUAR + 4, 1222, 'DITIKUNG!', '#ff5d8f'], [1362, 1410, 'CUCI PIRING!', '#ffe14a']];
const SPK = { A: ['#5dff8a', 'ASEP'], U: ['#ffd84a', 'UCUP'], R: ['#c8a0ff', 'NENG RINA'], I: ['#ff8ac0', 'IBU (TELEPON)'] };
const put = (g, cx, cy, sc, k, fn) => { if (k <= 0.01) return; g.save(); g.translate(cx, cy); g.scale(sc * k, sc * k); g.translate(-300, -500); fn({ g }); g.restore(); };
const font = (g, px) => { g.font = `700 ${px}px Fredoka, sans-serif`; };
const rr = (g, x, y, w, h, r, c) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
// kartu telepon masuk
const call = (g, f) => { const k = Math.min(pop(f, RING, 6), out_(f, NYASAR + 4, 4)); if (k <= 0.01) return; const sh = Math.sin(f * 1.6) * 6;
  g.save(); g.translate(540 + sh, 430); g.scale(k, k); rr(g, -230, -150, 460, 300, 40, '#14101a'); rr(g, -218, -138, 436, 276, 30, '#2b3a5a');
  g.fillStyle = '#ff8ac0'; g.beginPath(); g.arc(0, -55, 46, 0, 7); g.fill(); font(g, 50); g.fillStyle = '#fff'; g.textAlign = 'center'; g.fillText('👩', 0, -38);
  font(g, 44); g.fillText('IBU 📞', 0, 40); font(g, 30); g.fillStyle = '#bfe3ff'; g.fillText('memanggil...', 0, 92); g.restore(); };
// ikon sinyal earphone: Asep -> Ucup (hijau), lalu Ibu -> Ucup (merah, nyasar)
const signal = (g, f) => { const S = shotAt(f).id; if (!S.startsWith('ucup')) return; const ibu = f >= NYASAR && f < 1349;
  const k = pop(f, shotAt(f).a, 6); if (k <= 0.01) return; g.save(); g.translate(905, 450); g.scale(k, k);
  rr(g, -125, -60, 250, 120, 30, '#14101a'); rr(g, -115, -50, 230, 100, 24, ibu ? '#ff5d8f' : '#3a8a3e');
  font(g, 40); g.fillStyle = '#fff'; g.textAlign = 'center'; g.fillText(ibu ? '🎧 IBU' : '🎧 ASEP', 0, 2); font(g, 22); g.fillText(ibu ? 'SINYAL NYASAR' : 'TERHUBUNG', 0, 34);
  for (let i = 0; i < 3; i++) { const a = ((f * 0.06 + i / 3) % 1); g.strokeStyle = `rgba(255,255,255,${1 - a})`; g.lineWidth = 5; g.beginPath(); g.arc(-150, 0, 20 + a * 40, -0.8, 0.8); g.stroke(); }
  g.restore(); };
export const overlayAt = (f, g, T) => {
  call(g, f); signal(g, f);
  for (const [a, b_, t, fill] of JUDGE) put(g, 540, 640, 0.85, popk(f, a, b_), (p) => T.fxJudge(p, t, fill, '#ff5d8f', f));
  for (const [a, b_, t, hue] of BANNERS) put(g, 540, 165, 1.1, popk(f, a, b_), (p) => T.fxBanner(p, t, hue, '#ffffff', false, f));
  if (f >= CARD) put(g, 540, 300, 1.2, pop(f, CARD), (p) => T.fxRoundCard(p, 'GOMBAL PAKE EARPHONE', 'ASEP DITIKUNG LAGI', '#3a8a3e', Math.min(40, f - CARD)));
  if (f < CARD) for (let n = LINES.length - 1; n >= 0; n--) { const [who, a, b] = LINES[n]; if (f < a - 1 || f > b + 10) continue;
    const W = TXT[n].split(' '), wt = W.map((w) => w.replace(/[^A-Z0-9]/g, '').length + 2), tot = wt.reduce((x, y) => x + y, 0); let acc = 0, idx = 0;
    W.forEach((w, k) => { if (f >= a + (b - a) * acc / tot) idx = k; acc += wt[k]; });
    const s0 = Math.floor(idx / 3) * 3, chunk = W.slice(s0, s0 + 3), [hue, nm] = SPK[who], st0 = a + (b - a) * W.slice(0, s0).reduce((x, w) => x + w.replace(/[^A-Z0-9]/g, '').length + 2, 0) / tot;
    put(g, 540, 1430, 1.75, f < 1 ? 1 : pop(f, st0 - 1, 4), (p) => T.fxBigCap(p, chunk, idx - s0, hue, nm, 1)); break; }
};
