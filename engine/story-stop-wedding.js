// "STOP THE WEDDING!" -- penghulu tanya "ada yang keberatan?", Asep lari masuk teriak STOP... ternyata cuma minta prasmanan dibuka dulu. Gedung pernikahan (x=40, lantai y=0).
// Kostum baru: asepKondangan, darmanPenghulu, ucupPengantin, rinaPengantin, ibuKondangan. FX baru: fxMejaAkad. Musik: engine/music/santai-01, SFX: engine/sfx (tanpa tepuk tangan).
import { M, camFromKeys, idle, blinkAt, q, clamp, lerp, ramp } from './motion.js';
import { VIS } from './visemes.js';
export const TOTAL = 1395;
const LINES = [["D", 15, 163], ["A", 211, 286], ["I", 301, 401], ["U", 409, 505], ["A", 512, 581], ["A", 587, 677], ["I", 686, 786], ["R", 795, 901], ["D", 910, 990], ["U", 1035, 1213], ["A", 1222, 1347]];
const TXT = ["SEBELUM AKAD DIMULAI... APAKAH ADA YANG KEBERATAN?", "STOP THE WEDDING!", "ASTAGHFIRULLAH! ASEP... KAMU MANTANNYA RINA?!", "SEP?! KAMU TEGA BATALIN NIKAHAN AKU?!", "JANGAN IJAB DULU, CUP! PRASMANANNYA BELUM DIBUKA!", "KALAU IJAB DULUAN, RENDANGNYA KEBURU DISERBU ROMBONGAN RT SEBELAH!", "YA AMPUN, SEP... KIRAIN ADA APA.", "IYA, PAK PENGHULU... SAYA JUGA LAPER.", "YA SUDAH... PRASMANAN DIBUKA DULU!", "SAYA TERIMA NIKAHNYA RINA BINTI BAPAK SOBARI...", "STOP! ... MOTOR ASEP NGALANGIN JANUR. BENTAR, DIPINDAHIN DULU, YA."];
const speaks = (f, who) => LINES.some(([w, a, b]) => w === who && f >= a - 2 && f <= b + 2);
const talk = (f, who, expr) => { if (!speaks(f, who)) return expr; const v = VIS[f] || 'X'; return v !== 'X' ? expr + '_v' + v : expr; };
export const RUN0 = 168, SLAM = 196, STOP = 212, BUFF = 991, STOP2 = 1222, CARD = 1340;
const SH = [['open', 0, 92], ['darman1', 93, 163], ['hening', 164, 195], ['lari', 196, 210], ['stop', 211, 300], ['ibu', 301, 408], ['ucup', 409, 511], ['asep2', 512, 586], ['asep3', 587, 685],
  ['ibu2', 686, 794], ['rina', 795, 909], ['darman2', 910, 990], ['buffet', 991, 1034], ['ijab', 1035, 1213], ['akhir', 1214, 1394]];
export const SHOTS = SH.map(([id, a, b]) => ({ id, a, b, light: 'hall' }));
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
export const LIGHTS = { hall: { az: 70, el: 50, sky: '#ffe8d0', ground: '#6a4a3a', hemi: 1.15, sun: '#fff0dc', sunI: 2.4, fog: '#3a2a30', fogNear: 30, fogFar: 120, skyTop: '#1a1020', skyHor: '#3a2030', sat: 1.1, vig: 0.32, gain: '#fff2e4', shadowExt: 9 } };
export const lightFor = (S) => ({ ...LIGHTS[S.light] });
const HX = 40;
const UC = [HX - 0.4, 0, -0.15], RN = [HX + 0.45, 0, -0.2], DM = [HX + 1.35, 0, 0.35], IB = [HX - 2.2, 0, 1.3], MEJA = [HX + 0.05, 0, 0.45];
const AS_END = [HX + 2.3, 0, 1.45], AS_START = [HX + 7.2, 0, 1.7];
const AS_BUF = [HX - 3.0, 0, 0.1], IB_BUF = [HX - 4.4, 0, 0.0], RN_BUF = [HX - 3.7, 0, -0.25];
const asPos = (f) => { if (f >= BUFF) return AS_BUF; if (f < RUN0) return AS_START; const k = clamp((f - RUN0) / (STOP - 2 - RUN0)); return [lerp(AS_START[0], AS_END[0], k), 0, lerp(AS_START[2], AS_END[2], k)]; };
const K = (pos, look, fov) => ({ pos, look, fov });
const cu = (P, h, d, side, fov = 40) => [{ f: 0, ...K([P[0] + side, h, P[2] + d], [P[0], h + 0.05, P[2]], fov) }, { f: 150, ...K([P[0] + side * 0.85, h, P[2] + d * 0.86], [P[0], h + 0.06, P[2]], fov) }];
const CAMS = {
  open: [{ f: 0, ...K([HX + 0.3, 2.3, 7.8], [HX + 0.2, 1.4, -0.5], 46) }, { f: 92, ...K([HX + 0.4, 2.0, 6.2], [HX + 0.4, 1.4, -0.3], 46) }],
  darman1: cu(DM, 1.62, 2.65, 0.35, 40),
  hening: [{ f: 0, ...K([HX - 0.6, 1.6, 4.4], [HX - 0.2, 1.45, -0.1], 44) }, { f: 31, ...K([HX - 0.6, 1.6, 4.0], [HX - 0.2, 1.45, -0.1], 44) }],
  lari: [{ f: 0, ...K([HX + 3.6, 1.7, 6.6], [HX + 4.6, 1.3, 1.6], 48) }, { f: 14, ...K([HX + 3.0, 1.7, 6.2], [HX + 2.9, 1.35, 1.5], 48) }],
  stop: cu(AS_END, 1.62, 2.45, 0.3, 40),
  ibu: cu(IB, 1.58, 2.45, -0.3, 40), ucup: [{ f: 0, ...K([HX + 0.0, 1.5, 2.6], [HX + 0.0, 1.5, -0.15], 42) }, { f: 102, ...K([HX - 0.05, 1.5, 2.25], [HX + 0.0, 1.52, -0.15], 42) }],
  asep2: cu(AS_END, 1.62, 2.35, -0.35, 40), asep3: cu(AS_END, 1.62, 2.15, 0.25, 38),
  ibu2: cu(IB, 1.58, 2.35, 0.3, 40), rina: cu(RN, 1.58, 2.45, 0.25, 40), darman2: cu(DM, 1.62, 2.45, -0.3, 40),
  buffet: [{ f: 0, ...K([HX - 3.4, 1.9, 5.2], [HX - 3.6, 1.2, -0.4], 46) }, { f: 43, ...K([HX - 3.4, 1.85, 4.7], [HX - 3.6, 1.2, -0.4], 46) }],
  ijab: [{ f: 0, ...K([HX + 0.45, 1.6, 4.6], [HX + 0.45, 1.4, 0.0], 44) }, { f: 178, ...K([HX + 0.35, 1.6, 4.1], [HX + 0.35, 1.42, 0.0], 44) }],
  akhir: cu(AS_BUF, 1.62, 2.55, 0.3, 40),
};
const KICKS = [{ f: STOP + 1, a: 0.1 }, { f: 320, a: 0.05 }, { f: 600, a: 0.06 }, { f: 860, a: 0.05 }, { f: STOP2, a: 0.09 }];
export const camAt = (f) => { const S = shotAt(f), keys = CAMS[S.id].map((k) => ({ ...k, f: S.a + k.f }));
  const c = camFromKeys(keys, f, { kicks: KICKS, creep: 0 });
  c.flash = f < 6 ? 0.9 * (1 - f / 6) : (f >= STOP && f < STOP + 4) ? 0.3 * (1 - (f - STOP) / 4) : f >= S.a && f < S.a + 2 && S.a > 0 ? 0.06 : 0; return c; };
const dist = (a, b_) => Math.hypot(a[0] - b_[0], a[1] - b_[1], a[2] - b_[2]);
export const dofAt = (f) => { const C = camAt(f), id = shotAt(f).id; return { focus: dist(C.pos, C.look), cinf: ['open', 'hening', 'lari', 'buffet', 'ijab', 'ucup'].includes(id) ? 3 : 7 }; };
export const worldAt = () => ({ curtain: 1, night: false, noBig: true, laugh: 0 });

const R = (T, who, o, pos, extra = {}) => ({ key: who + JSON.stringify(o), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], ...extra });
const sway = (f, a, w) => q(a * Math.sin(f * w), 1);
const asPose = (f) => {
  if (f < RUN0) return null;
  if (f < STOP - 2) { const w = q(((f - RUN0) / 14) % 1, 2); return { L: 'swing', R: 'swing', walk: w, facing: -1, look: -1, expr: 'shock', bob: q(0.03 * (0.5 - 0.5 * Math.cos(4 * Math.PI * w)), 3) }; }
  if (f < 301) return { L: 'up', R: 'point', expr: 'shock', facing: -1, look: -1, sweat: 1, headTilt: -4 };
  if (f < 512) return { L: 'hip', R: 'hang', expr: 'nervous', facing: -1, look: -1, sweat: 1 };
  if (f < 587) return { L: 'hip', R: 'point', expr: 'squint', facing: -1, look: -1, sweat: 1 };
  if (f < 686) return { L: 'belly', R: 'up', expr: 'shock', facing: 0, look: 0, sweat: 1 };
  if (f < BUFF) return { L: 'hang', R: 'hang', expr: 'grin', facing: -1, look: -1 };
  if (f < STOP2) return { L: 'belly', R: 'cheek', expr: 'smile_closed', facing: 0, look: 0 };
  if (f < STOP2 + 25) return { L: 'up', R: 'point', expr: 'shock', facing: 1, look: 1 };
  return { L: 'cheek', R: 'hang', expr: 'grin', facing: 1, look: 1, sweat: 1, headTilt: 6 };
};
const ibPose = (f) => {
  if (f >= BUFF) return { L: 'belly', R: 'cheek', expr: f < STOP2 ? 'smile_closed' : 'shock', facing: 1, look: 1 };
  if (f < STOP) return { L: 'belly', R: 'hang', expr: 'smile_closed', facing: 1, look: 1 };
  if (f < 686) return { L: 'cheek', R: 'cheek', expr: 'shock', facing: 1, look: 1, blink: 0 };
  return { L: 'belly', R: 'hip', expr: 'squint', facing: 1, look: 1, headTilt: -6 };
};
const ucPose = (f) => {
  if (f >= BUFF && f < 1035) return { L: 'belly', R: 'hang', expr: 'smile_closed', facing: 1, look: 1 };
  if (f >= 1035) return { L: 'belly', R: 'reach', expr: f < STOP2 ? 'nervous' : 'shock', facing: 1, look: 1, sweat: 1 };
  if (f < STOP) return { L: 'belly', R: 'hang', expr: 'nervous', facing: 0, look: 0, sweat: 1 };
  if (f < 512) return { L: 'reach', R: 'cheek', expr: 'cry', facing: 1, look: 1, sweat: 1 };
  return { L: 'hang', R: 'hang', expr: 'shock', facing: 1, look: 1 };
};
const rnPose = (f) => {
  if (f >= BUFF && f < 1035) return { L: 'belly', R: 'cheek', expr: 'smile_closed', facing: 1, look: 1 };
  if (f >= 1035) return { L: 'belly', R: 'hang', expr: f < STOP2 ? 'smile_closed' : 'shock', facing: -1, look: -1 };
  if (f < STOP) return { L: 'belly', R: 'hang', expr: 'smile_closed', facing: -1, look: -1 };
  if (f < 795) return { L: 'cheek', R: 'hang', expr: 'shock', facing: 1, look: 1 };
  return { L: 'belly', R: 'cheek', expr: 'grin', facing: 0, look: 0, headTilt: 8 };
};
const dmPose = (f) => {
  if (f < STOP) return { L: 'hip', R: 'belly', expr: 'smile_closed', facing: -1, look: f < 164 ? 0 : -1 };
  if (f < 910) return { L: 'hip', R: 'belly', expr: 'shock', facing: 1, look: 1 };
  if (f < 1035) return { L: 'up', R: 'belly', expr: 'grin', facing: 0, look: 0 };
  return { L: 'hip', R: 'reach', expr: f < STOP2 ? 'smile_closed' : 'shock', facing: -1, look: -1 };
};
export const actorsAt = (f, T) => {
  const out = [];
  const add = (who, pose, seed, pos, spk) => { const o0 = pose(f); if (!o0) return; const { shake, ...o } = o0, i = idle(f, seed), tl = shake ? sway(f, 6, 0.6) : 0;
    out.push(R(T, who, { seed, blink: o.blink ?? blinkAt(f, seed), ...o, expr: talk(f, spk, o.expr), bob: q((o.bob || 0) + i.bob, 3), tilt: q((o.tilt || 0) + i.tilt + tl, 1), headTilt: q((o.headTilt || 0) + i.headTilt, 1) }, pos, { ground: 0 })); };
  const buf = f >= BUFF && f < 1035;
  add('asepKondangan', asPose, 5, asPos(f), 'A');
  add('ibuKondangan', ibPose, 2, f >= BUFF ? IB_BUF : IB, 'I');
  add('ucupPengantin', ucPose, 4, buf ? [HX - 2.4, 0, -0.4] : UC, 'U');
  add('rinaPengantin', rnPose, 6, buf ? RN_BUF : RN, 'R');
  add('darmanPenghulu', dmPose, 3, buf ? [HX - 1.6, 0, -0.6] : DM, 'D');
  return out;
};
const FXC = (key, draw, pos, s, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: false, order: 7, ...extra });
export const fxAt = (f, T) => [FXC('meja', (p) => T.fxMejaAkad(p), [MEJA[0], 0.07, MEJA[2]], 1.2, { order: 8, shadow: true })];

// ---- overlay ----
const pop = (f, a, n = 6) => (f < a ? 0 : q(M.back(clamp((f - a) / n)), 2));
const out_ = (f, b_, n = 5) => q(1 - M.smooth(ramp(f, b_ - n, b_)), 2);
const popk = (f, a, b_) => (f < a || f >= b_ ? 0 : Math.min(pop(f, a), out_(f, b_)));
const JUDGE = [[STOP + 1, 296, 'STOP THE WEDDING!', '#ffe14a'], [600, 685, 'RENDANG!', '#ff9a3c'], [STOP2 + 1, 1262, 'STOP!', '#ffe14a']];
const BANNERS = [[0, 100, 'AKAD NIKAH', '#c0302c'], [BUFF + 2, 1060, 'SETENGAH JAM KEMUDIAN', '#6a3fb5']];
const SPK = { A: ['#5dff8a', 'ASEP'], D: ['#ffb07a', 'PAK PENGHULU'], I: ['#c8a0ff', 'IBU'], U: ['#ffd84a', 'UCUP'], R: ['#ff8ac0', 'RINA'] };
const put = (g, cx, cy, sc, k, fn) => { if (k <= 0.01) return; g.save(); g.translate(cx, cy); g.scale(sc * k, sc * k); g.translate(-300, -500); fn({ g }); g.restore(); };
export const overlayAt = (f, g, T) => {
  // hening: "..." muncul satu-satu
  if (f >= 164 && f < SLAM) { g.save(); g.fillStyle = '#ffffff'; g.font = '700 120px Fredoka, sans-serif'; g.textAlign = 'center'; g.strokeStyle = '#14101a'; g.lineWidth = 14;
    const t = '. . .'.slice(0, 1 + 2 * Math.min(2, Math.floor((f - 164) / 9))); g.strokeText(t, 540, 520); g.fillText(t, 540, 520); g.restore(); }
  for (const [a, b_, t, fill] of JUDGE) put(g, 540, 360, 0.92, popk(f, a, b_), (p) => T.fxJudge(p, t, fill, '#ff5d8f', f));
  for (const [a, b_, t, hue] of BANNERS) put(g, 540, 300, 1.15, popk(f, a, b_), (p) => T.fxBanner(p, t, hue, '#ffffff', false, f));
  if (f >= CARD) put(g, 540, 300, 1.2, pop(f, CARD), (p) => T.fxRoundCard(p, 'STOP THE WEDDING', 'PRASMANAN DULU', '#c0302c', Math.min(40, f - CARD)));
  if (f < CARD) for (let n = LINES.length - 1; n >= 0; n--) { const [who, a, b] = LINES[n]; if (f < a - 1 || f > b + 10) continue;
    const W = TXT[n].split(' '), wt = W.map((w) => w.replace(/[^A-Z0-9]/g, '').length + 2), tot = wt.reduce((x, y) => x + y, 0); let acc = 0, idx = 0;
    W.forEach((w, k) => { if (f >= a + (b - a) * acc / tot) idx = k; acc += wt[k]; });
    const s0 = Math.floor(idx / 3) * 3, chunk = W.slice(s0, s0 + 3), [hue, nm] = SPK[who], st0 = a + (b - a) * W.slice(0, s0).reduce((x, w) => x + w.replace(/[^A-Z0-9]/g, '').length + 2, 0) / tot;
    put(g, 540, 1430, 1.75, f < 1 ? 1 : pop(f, st0 - 1, 4), (p) => T.fxBigCap(p, chunk, idx - s0, hue, nm, 1)); break; }
};
