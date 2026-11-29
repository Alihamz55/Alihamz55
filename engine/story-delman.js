// "Ku Duduk di Muka" -- Asep ngotot duduk di depan delman kayak di lagu... kena kibasan ekor, bersin, dan kentut kuda. Jalan depan rumah No.17 (x=240), pagi hari Minggu.
// Kostum baru: asepMinggu (kemeja putih, celana pendek, topi pet, dasi), darmanKokoMinggu/Masker, kusir/kusirMasker. FX baru: fxKuda, fxDelmanBelakang, fxDelmanDepan.
import { M, camFromKeys, idle, blinkAt, q, clamp, lerp, ramp } from './motion.js';
import { VIS } from './visemes.js';
export const TOTAL = 1350;
const LINES = [["D", 15, 171], ["A", 180, 278], ["K", 285, 396], ["A", 404, 481], ["A", 550, 622], ["A", 652, 727], ["A", 784, 857], ["A", 869, 943], ["D", 952, 1023], ["K", 1032, 1158], ["A", 1176, 1290]];
const TXT = ["PADA HARI MINGGU... KUTURUT AYAH KE KOTA. HAYU, SEP, KITA NAIK DELMAN!", "ASEP MAU DUDUK DI MUKA, PAK! KAYAK DI LAGU! DELMAN ISTIMEWA!", "DEN, DEPAN MAH SEMPIT. MENDING DI BELAKANG AJA, SAMA BAPAK.", "NGGAK MAU! DI LAGU MAH, KU DUDUK DI MUKA!", "ADUH! BUNTUTNYA NYABET MUKA ASEP!", "IH! KUDANYA BERSIN! MUNCRAT SEMUA!", "PAK... KUDANYA KENTUT.", "PANTESAN DI LAGUNYA... AYAH NGGAK MAU DUDUK DI MUKA!", "BAPAK MAH UDAH PENGALAMAN, SEP.", "DUDUK DI MUKA MAH TARIFNYA BEDA, DEN. TARIF ISTIMEWA!", "MINGGU DEPAN... ASEP DUDUK DI BELAKANG AJA, PAK."];
const speaks = (f, who) => LINES.some(([w, a, b]) => w === who && f >= a - 2 && f <= b + 2);
const talk = (f, who, expr) => { if (!speaks(f, who)) return expr; const v = VIS[f] || 'X'; return v !== 'X' ? expr + '_v' + v : expr; };
export const RIDE = 486, TAIL = 533, SNEEZE = 628, FART = 735, FART2 = 1295, CARD = 1302;
const SH = [['pagi', 0, 179], ['asep1', 180, 284], ['kusir1', 285, 403], ['asep2', 404, 485], ['ride', 486, 530], ['asepT', 531, 627], ['kuda', 628, 651], ['asepS', 652, 729],
  ['pantat', 730, 783], ['asepK', 784, 868], ['dua', 869, 951], ['darman', 952, 1031], ['kusir2', 1032, 1175], ['akhir', 1176, 1349]];
export const SHOTS = SH.map(([id, a, b]) => ({ id, a, b, light: 'day' }));
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
export const LIGHTS = { day: { az: 60, el: 52, sky: '#eef2ff', ground: '#5a4a48', hemi: 1.4, sun: '#fff4e0', sunI: 2.5, fog: '#d8e0ec', fogNear: 40, fogFar: 260, skyTop: '#6aa8f0', skyHor: '#e8f2ff', sat: 1.12, vig: 0.24, gain: '#fff8ee', shadowExt: 10 } };
export const lightFor = (S) => ({ ...LIGHTS[S.light] });
const HR = 240, RY = 0.48, SEAT = 0.72;
// posisi delman (x0) -- diam sebelum RIDE, lalu jalan pelan ke kanan
export const X = (f) => (f < RIDE ? HR + 1.0 : HR - 6 + 0.035 * (f - RIDE));
const bump = (f) => (f < RIDE ? 0 : q(0.012 * Math.abs(Math.sin(f * 0.42)), 3));
const K = (pos, look, fov) => ({ pos, look, fov });
// semua kamera relatif terhadap x0 (ditambah X(f) saat dipakai)
const cu = (P, h, d, side, fov = 40) => [{ f: 0, ...K([P[0] + side, h, P[2] + d], [P[0], h - 0.05, P[2]], fov) }, { f: 150, ...K([P[0] + side * 0.85, h, P[2] + d * 0.86], [P[0], h - 0.04, P[2]], fov) }];
const DA0 = [-2.6, RY, 4.7], AS0 = [-1.7, RY, 4.75];            // sebelum naik (relatif x0)
const KU = [0.05, SEAT, 3.48], AS = [0.6, SEAT, 3.6], DA = [-0.75, SEAT, 3.55];
const CAMS = {
  pagi: [{ f: 0, ...K([-1.9, 1.9, 9.8], [-1.8, 1.85, 4.0], 46) }, { f: 179, ...K([-2.0, 1.9, 9.2], [-1.9, 1.85, 4.0], 46) }],
  asep1: cu(AS0, 2.2, 2.5, 0.3, 40), kusir1: cu(KU, 2.45, 2.6, 0.2, 40), asep2: cu(AS0, 2.2, 2.3, -0.3, 40),
  ride: [{ f: 0, ...K([0.6, 2.4, 13.0], [0.9, 1.8, 3.5], 48) }, { f: 44, ...K([1.0, 2.4, 12.4], [0.9, 1.8, 3.5], 48) }],
  asepT: [{ f: 0, ...K([0.3, 2.45, 6.2], [0.75, 2.35, 3.6], 42) }, { f: 96, ...K([0.35, 2.45, 5.9], [0.75, 2.35, 3.6], 42) }],
  kuda: [{ f: 0, ...K([2.7, 2.2, 9.2], [2.6, 2.05, 3.55], 44) }, { f: 23, ...K([2.7, 2.2, 8.8], [2.6, 2.05, 3.55], 44) }],
  asepS: cu(AS, 2.45, 2.5, -0.2, 40),
  pantat: [{ f: 0, ...K([1.0, 1.95, 6.6], [1.0, 1.9, 3.6], 42) }, { f: 53, ...K([1.0, 1.95, 6.3], [1.0, 1.9, 3.6], 42) }],
  asepK: cu(AS, 2.45, 2.3, 0.2, 38),
  dua: [{ f: 0, ...K([0.0, 2.4, 8.8], [0.02, 2.2, 3.58], 46) }, { f: 82, ...K([0.0, 2.4, 8.3], [0.02, 2.2, 3.58], 46) }],
  darman: cu(DA, 2.45, 2.5, -0.2, 40), kusir2: cu(KU, 2.45, 2.6, -0.2, 40),
  akhir: [{ f: 0, ...K([0.7, 2.4, 6.9], [0.85, 2.25, 3.6], 42) }, { f: 173, ...K([0.75, 2.4, 6.4], [0.85, 2.25, 3.6], 42) }],
};
const KICKS = [{ f: TAIL, a: 0.06 }, { f: 784, a: 0.08 }, { f: 1110, a: 0.06 }, { f: FART2, a: 0.08 }];
export const camAt = (f) => { const S = shotAt(f), keys = CAMS[S.id].map((k) => ({ ...k, f: S.a + k.f }));
  const c = camFromKeys(keys, f, { kicks: KICKS, creep: 0 }), x = X(f);
  c.pos = [c.pos[0] + x, c.pos[1], c.pos[2]]; c.look = [c.look[0] + x, c.look[1], c.look[2]];
  c.flash = f < 6 ? 0.9 * (1 - f / 6) : f >= S.a && f < S.a + 2 && S.a > 0 ? 0.06 : 0; return c; };
const dist = (a, b_) => Math.hypot(a[0] - b_[0], a[1] - b_[1], a[2] - b_[2]);
export const dofAt = (f) => { const C = camAt(f), id = shotAt(f).id; return { focus: dist(C.pos, C.look), cinf: ['pagi', 'ride', 'dua', 'kuda'].includes(id) ? 3 : 7 }; };
export const worldAt = () => ({ curtain: 1, night: false, noBig: true, laugh: 0 });

const R = (T, who, o, pos, extra = {}) => ({ key: who + JSON.stringify(o), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], ...extra });
const sway = (f, a, w) => q(a * Math.sin(f * w), 1);
const asPose = (f) => {
  if (f < 180) return { L: 'up', R: 'up', expr: 'grin', facing: -1, look: -1 };
  if (f < 285) return { L: 'hip', R: 'point', expr: 'grin', facing: 1, look: 1 };
  if (f < 404) return { L: 'cross', R: 'cross', expr: 'squint', facing: 1, look: 1 };
  if (f < RIDE) return { L: 'hip', R: 'point', expr: 'grin', facing: 1, look: 1, headTilt: 6 };
  if (f < TAIL) return { L: 'up', R: 'up', expr: 'grin', facing: 0, look: 0 };
  if (f < SNEEZE) return { L: 'cheek', R: 'hang', expr: 'shock', facing: 1, look: 1, shake: f < TAIL + 20 };
  if (f < 652) return { L: 'hang', R: 'hang', expr: 'shock', facing: 1, look: 1, blink: 0 };
  if (f < 730) return { L: 'hang', R: 'hang', expr: 'cry', facing: 0, look: 0, sweat: 1, wet: 1 };
  if (f < 784) return { L: 'hang', R: 'hang', expr: 'shock', facing: 0, look: 1, blink: 0 };
  if (f < 869) return { L: 'hang', R: 'hang', expr: 'squint', facing: 0, look: 0, sweat: 1, tint: '#dff0c8' };
  if (f < 1176) return { L: 'point', R: 'hang', expr: 'cry', facing: -1, look: -1, sweat: 1 };
  if (f < FART2) return { L: 'cheek', R: 'hang', expr: 'cry', facing: 0, look: 0, sweat: 1, headTilt: -5 };
  return { L: 'up', R: 'up', expr: 'shock', facing: 0, look: 0, blink: 0, shake: 1, tint: '#dff0c8' };
};
const daPose = (f) => {
  if (f < RIDE) return { o: 'darmanKokoMinggu', L: 'hip', R: 'point', expr: 'grin', facing: 1, look: 1 };
  if (f < 952) return { o: 'darmanKokoMinggu', L: 'cross', R: 'cross', expr: 'smile_closed', facing: 1, look: 1 };
  return { o: 'darmanKokoMasker', L: 'cross', R: 'thumb', expr: 'smug', facing: 1, look: 1, headTilt: 5 };
};
const kuPose = (f) => {
  if (f < 1032) return { o: 'kusir', L: 'reach', R: 'reach', expr: 'smile_closed', facing: 1, look: f >= 285 && f < 404 ? -1 : 1 };
  return { o: 'kusirMasker', L: 'reach', R: 'thumb', expr: 'smug', facing: 1, look: 1 };
};
export const actorsAt = (f, T) => {
  const out = [], x = X(f), b = bump(f);
  const add = (who, o0, seed, pos, spk, ground) => { const { shake, tint, ...o } = o0, i = idle(f, seed), tl = shake ? sway(f, 6, 0.6) : 0;
    out.push(R(T, who, { seed, blink: o.blink ?? blinkAt(f, seed), ...o, expr: talk(f, spk, o.expr), bob: q((o.bob || 0) + i.bob, 3), tilt: q((o.tilt || 0) + i.tilt + tl, 1), headTilt: q((o.headTilt || 0) + i.headTilt, 1) },
      [pos[0] + x, pos[1] + (ground === SEAT ? b : 0), pos[2]], { ground, tint, blob: ground === RY })); };
  const pre = f < RIDE;
  const d = daPose(f), { o: dw, ...dp } = d; add(dw, dp, 3, pre ? DA0 : DA, 'D', pre ? RY : SEAT);
  add('asepMinggu', asPose(f), 5, pre ? AS0 : AS, 'A', pre ? RY : SEAT);
  const k_ = kuPose(f), { o: kw, ...kp } = k_; add(kw, kp, 7, KU, 'K', SEAT);
  return out;
};
const FXC = (key, draw, pos, s, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: false, order: 7, ...extra });
export const fxAt = (f, T) => {
  const out = [], x = X(f), b = bump(f), moved = f < RIDE ? 0 : 0.035 * (f - RIDE);
  const ph = q((moved / 0.9) * Math.PI * 2 % (Math.PI * 2), 2), rot = q(-(moved / 0.63) % (Math.PI * 2), 2);
  let mode = f < RIDE ? 'diri' : 'jalan', k = 0;
  if (f >= TAIL && f < TAIL + 18) { mode = 'kibas'; k = q((f - TAIL) / 18, 2); }
  if (f >= SNEEZE - 6 && f < SNEEZE + 22) { mode = 'bersin'; k = q((f - SNEEZE + 6) / 28, 2); }
  for (const a0 of [FART, FART2]) if (f >= a0 - 4 && f < a0 + 44) { mode = 'kentut'; k = q(clamp((f - a0 + 4) / 48), 2); }
  const C = camAt(f), yw = (px, pz) => -Math.atan2(C.pos[0] - px, C.pos[2] - pz); // kartu delman/kuda tetap menghadap depan (tidak ikut berputar ke kamera)
  out.push(FXC('db', (p) => T.fxDelmanBelakang(p), [x, RY + 0.135 + b, 3.33], 2.4, { order: 3, shadow: true, yaw: yw(x, 3.33) }));
  out.push(FXC('dd' + rot, (p) => T.fxDelmanDepan(p, rot), [x, RY + 0.135 + b, 3.8], 2.4, { order: 8, shadow: true, yaw: yw(x, 3.8) }));
  out.push(FXC('kd' + mode + ph + k, (p) => T.fxKuda(p, ph, mode, k), [x + 2.0, RY + 0.09, 3.55], 1.6, { order: 6, shadow: true, yaw: yw(x + 2.0, 3.55) }));
  return out;
};

// ---- overlay ----
const pop = (f, a, n = 6) => (f < a ? 0 : q(M.back(clamp((f - a) / n)), 2));
const out_ = (f, b_, n = 5) => q(1 - M.smooth(ramp(f, b_ - n, b_)), 2);
const popk = (f, a, b_) => (f < a || f >= b_ ? 0 : Math.min(pop(f, a), out_(f, b_)));
const JUDGE = [[TAIL + 2, 575, 'PLAK!', '#ffe14a'], [SNEEZE + 2, 651, 'HACIIH!', '#9ad8ff'], [FART + 2, 783, 'PREEEET!', '#9ad84a'], [1110, 1175, 'TARIF ISTIMEWA', '#ffe14a'], [FART2 + 1, CARD, 'PREEET!', '#9ad84a']];
const BANNERS = [[0, 120, 'HARI MINGGU', '#ff8a3c'], [RIDE, 531, 'TUK TIK TAK TIK TUK', '#2f8a4a']];
const SPK = { A: ['#5dff8a', 'ASEP'], D: ['#ffb07a', 'PAK DARMAN'], K: ['#ffd84a', 'PAK KUSIR'] };
const put = (g, cx, cy, sc, k, fn) => { if (k <= 0.01) return; g.save(); g.translate(cx, cy); g.scale(sc * k, sc * k); g.translate(-300, -500); fn({ g }); g.restore(); };
const gas = (g, f, a0, cx, cy, dx, dy, sc = 1) => { const t = f - a0; if (t < 0 || t > 140) return; const al = 0.55 * (1 - t / 140);
  for (let i = 0; i < 9; i++) { const tt = Math.max(0, t - i * 3), r = sc * (60 + tt * 3.2 + (i % 3) * 25); const x = cx + dx * tt * (0.6 + 0.1 * i) + 40 * Math.sin(i * 2.1), y = cy + dy * tt * (0.6 + 0.08 * i) + 30 * Math.cos(i * 1.7);
    g.fillStyle = `rgba(150,200,70,${al * (i % 2 ? 0.8 : 1)})`; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } };
export const overlayAt = (f, g, T) => {
  const id = shotAt(f).id;
  if (f >= TAIL && f < TAIL + 16) { const k = (f - TAIL) / 16; g.save(); g.lineCap = 'round';
    for (let i = 0; i < 16; i++) { const x0 = 1250 - k * 1700 + i * 16; g.strokeStyle = i % 3 ? '#3a2418' : '#5a3a22'; g.lineWidth = 16; g.beginPath(); g.moveTo(x0, 380 + i * 22); g.quadraticCurveTo(x0 + 220, 700 + i * 18, x0 + 120, 1200 + i * 20); g.stroke(); }
    g.restore(); }
  if (id === 'asepS' && f < 715) { const al = 0.85 * (1 - clamp((f - 690) / 25)); g.fillStyle = `rgba(185,225,255,${al})`;
    for (let i = 0; i < 34; i++) { const x = 270 + (i * 151) % 560, y = 420 + (i * 97) % 700, r = 9 + (i % 4) * 6; g.beginPath(); g.arc(x, y + Math.min(30, (f - 652) * 0.6) * (i % 3), r, 0, 7); g.fill(); } }
  if (id === 'pantat') gas(g, f, FART, 640, 1150, -2.2, -3.2, 1);
  if (id === 'asepK') { gas(g, f, 760, 900, 1500, -2.6, -3.0, 1.2); }
  if (f >= FART2) gas(g, f, FART2, 980, 1600, -2.8, -3.6, 1.3);
  for (const [a, b_, t, fill] of JUDGE) put(g, 540, 360, 0.92, popk(f, a, b_), (p) => T.fxJudge(p, t, fill, '#ff5d8f', f));
  for (const [a, b_, t, hue] of BANNERS) put(g, 540, 300, 1.15, popk(f, a, b_), (p) => T.fxBanner(p, t, hue, '#ffffff', false, f));
  if (f >= CARD) put(g, 540, 300, 1.2, pop(f, CARD), (p) => T.fxRoundCard(p, 'DUDUK DI MUKA', 'KENA ANGINNYA', '#2f8a4a', Math.min(40, f - CARD)));
  if (f < CARD) for (let n = LINES.length - 1; n >= 0; n--) { const [who, a, b] = LINES[n]; if (f < a - 1 || f > b + 10) continue;
    const W = TXT[n].split(' '), wt = W.map((w) => w.replace(/[^A-Z0-9]/g, '').length + 2), tot = wt.reduce((x, y) => x + y, 0); let acc = 0, idx = 0;
    W.forEach((w, k) => { if (f >= a + (b - a) * acc / tot) idx = k; acc += wt[k]; });
    const s0 = Math.floor(idx / 3) * 3, chunk = W.slice(s0, s0 + 3), [hue, nm] = SPK[who], st0 = a + (b - a) * W.slice(0, s0).reduce((x, w) => x + w.replace(/[^A-Z0-9]/g, '').length + 2, 0) / tot;
    put(g, 540, 1430, 1.75, f < 1 ? 1 : pop(f, st0 - 1, 4), (p) => T.fxBigCap(p, chunk, idx - s0, hue, nm, 1)); break; }
};
