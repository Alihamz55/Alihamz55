// "Bahasa Gaul #2: Pak Darman vs Istilah 2026" -- delulu (dulu-dulu), aura farming (bertani aura -> bawa cangkul), mogging (motor mogok); akhirnya Ibu menyuruh "farming" beneran. Depan rumah No.17 (x=240), sore.
// Kostum baru: asepVarsity, ucupGaris, darmanKaosBiru -> darmanTani (caping + handuk), ibuDasterMerah. FX baru: fxCangkul. Kartu "KAMUS GAUL" di overlay. Musik/SFX: engine/music + engine/sfx.
import { M, camFromKeys, idle, blinkAt, q, clamp, lerp, ramp } from './motion.js';
import { VIS } from './visemes.js';
export const TOTAL = 1475;
const LINES = [["U", 15, 182], ["D", 191, 327], ["A", 336, 434], ["U", 443, 576], ["D", 585, 685], ["A", 696, 855], ["D", 864, 952], ["U", 961, 1057], ["D", 1066, 1168], ["I", 1181, 1308], ["A", 1320, 1433]];
const TXT = ["SEP, KAMU YAKIN NENG SUKA SAMA KAMU? KAMU MAH DELULU, SEP!", "DELULU? DULU-DULU? IYA... DULU BAPAK JUGA GANTENG.", "BUKAN, PAK! DELULU ITU HALU. KEBANYAKAN MIMPI!", "LIAT TUH, ASEP POSE SOK KEREN. LAGI AURA FARMING!", "BERTANI AURA? AYO! BAPAK UDAH BAWA CANGKUL!", "ADUH, PAK! AURA FARMING ITU TEBAR PESONA. KAYAK ASEP. UCUP MAH KALAH, DIA KENA MOGGING.", "MOGOK?! MOTORNYA MOGOK? AYO DORONG, DORONG!", "PAK... MOGGING ITU KALAH GANTENG.", "BU! LIAT! BAPAK LAGI AURA FARMING!", "FARMING? BAGUS! SEKALIAN CANGKUL KEBUN BELAKANG. SAMPAI MAGRIB!", "NAH, PAK. ITU BARU NAMANYA... DELULU."];
const speaks = (f, who) => LINES.some(([w, a, b]) => w === who && f >= a - 2 && f <= b + 2);
const talk = (f, who, expr) => { if (!speaks(f, who)) return expr; const v = VIS[f] || 'X'; return v !== 'X' ? expr + '_v' + v : expr; };
export const TANI = 585, CARD = 1438;
// kartu kamus: [mulai, selesai, istilah, salah (mulai), benar (mulai), teks salah, teks benar]
const KAMUS = [[195, 440, 'DELULU', 200, 340, 'dulu-dulu', 'halu, kebanyakan mimpi'], [448, 860, 'AURA FARMING', 590, 720, 'bertani aura', 'tebar pesona'], [866, 1062, 'MOGGING', 870, 966, 'motor mogok', 'kalah ganteng']];
const SH = [['ucup1', 0, 190], ['darman1', 191, 335], ['asep1', 336, 442], ['ucup2', 443, 584], ['darman2', 585, 695], ['asep2', 696, 863], ['darman3', 864, 960], ['ucup3', 961, 1065], ['darman4', 1066, 1180], ['ibu', 1181, 1319], ['akhir', 1320, 1474]];
export const SHOTS = SH.map(([id, a, b]) => ({ id, a, b, light: 'sore' }));
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
export const LIGHTS = { sore: { az: 250, el: 30, sky: '#ffe0c0', ground: '#5a4a48', hemi: 1.3, sun: '#ffcf96', sunI: 2.6, fog: '#e8c8a8', fogNear: 40, fogFar: 240, skyTop: '#5a88d0', skyHor: '#ffd0a0', sat: 1.12, vig: 0.26, gain: '#fff0dc', shadowExt: 10 } };
export const lightFor = (S) => ({ ...LIGHTS[S.light] });
const HR = 240, SW = 0.53;
const AS = [HR - 0.6, SW, 1.3], UC = [HR + 0.3, SW, 1.25], DM = [HR + 1.2, SW, 1.1], IB = [HR - 1.5, SW, 0.95];
const K = (pos, look, fov) => ({ pos, look, fov });
const cu = (P, h, d, side, fov = 40) => [{ f: 0, ...K([P[0] + side, h, P[2] + d], [P[0], h + 0.05, P[2]], fov) }, { f: 150, ...K([P[0] + side * 0.85, h, P[2] + d * 0.86], [P[0], h + 0.06, P[2]], fov) }];
const CAMS = { ucup1: cu(UC, 2.15, 2.5, 0.3), darman1: cu(DM, 2.15, 2.4, 0.3), asep1: cu(AS, 2.15, 2.4, -0.3), ucup2: cu(UC, 2.15, 2.4, -0.3), darman2: cu(DM, 2.15, 2.8, 0.35, 42),
  asep2: cu(AS, 2.15, 2.3, 0.25, 38), darman3: cu(DM, 2.15, 2.6, -0.3), ucup3: cu(UC, 2.15, 2.3, 0.25, 38), darman4: cu(DM, 2.15, 2.8, 0.3, 42), ibu: cu(IB, 2.15, 2.4, 0.35), akhir: cu(AS, 2.15, 2.3, 0.3) };
const KICKS = [{ f: 250, a: 0.06 }, { f: TANI + 2, a: 0.08 }, { f: 880, a: 0.06 }, { f: 1250, a: 0.07 }, { f: 1405, a: 0.06 }];
export const camAt = (f) => { const S = shotAt(f), keys = CAMS[S.id].map((k) => ({ ...k, f: S.a + k.f }));
  const c = camFromKeys(keys, f, { kicks: KICKS, creep: 0 });
  c.flash = f < 6 ? 0.9 * (1 - f / 6) : f >= S.a && f < S.a + 2 && S.a > 0 ? 0.06 : 0; return c; };
const dist = (a, b_) => Math.hypot(a[0] - b_[0], a[1] - b_[1], a[2] - b_[2]);
export const dofAt = (f) => { const C = camAt(f); return { focus: dist(C.pos, C.look), cinf: 7 }; };
export const worldAt = () => ({ curtain: 1, night: false, noBig: true, laugh: 0 });

const R = (T, who, o, pos, extra = {}) => ({ key: who + JSON.stringify(o), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], ...extra });
const sway = (f, a, w) => q(a * Math.sin(f * w), 1);
const asPose = (f) => {
  if (f < 191) return { L: 'hip', R: 'cheek', expr: 'squint', facing: 1, look: 1 };
  if (f < 336) return { L: 'cheek', R: 'hang', expr: 'nervous', facing: 1, look: 1, sweat: 1 };
  if (f < 443) return { L: 'hip', R: 'point', expr: 'squint', facing: 1, look: 1 };
  if (f < 585) return { L: 'hip', R: 'thumb', expr: 'smug', facing: 0, look: 0, headTilt: 8 };
  if (f < 760) return { L: 'cheek', R: 'hang', expr: 'squint', facing: 1, look: 1 };
  if (f < 864) return { L: 'hip', R: 'thumb', expr: 'smug', facing: 0, look: 0, headTilt: 8 };
  if (f < 1320) return { L: 'cross', R: 'cross', expr: 'grin', facing: 1, look: 1 };
  return { L: 'hip', R: 'point', expr: 'smug', facing: 0, look: 0, headTilt: 6 };
};
const ucPose = (f) => {
  if (f < 191) return { L: 'hip', R: 'point', expr: 'grin', facing: -1, look: -1 };
  if (f < 443) return { L: 'cross', R: 'cross', expr: 'squint', facing: 1, look: 1 };
  if (f < 585) return { L: 'cheek', R: 'point', expr: 'grin', facing: -1, look: -1 };
  if (f < 961) return { L: 'hang', R: 'cheek', expr: 'nervous', facing: -1, look: -1 };
  if (f < 1066) return { L: 'hang', R: 'hang', expr: 'cry', facing: 1, look: 1, sweat: 1, headTilt: -8 };
  return { L: 'cross', R: 'cross', expr: 'grin', facing: -1, look: -1 };
};
const dmPose = (f) => {
  if (f < 191) return { L: 'hip', R: 'hang', expr: 'smile_closed', facing: -1, look: -1 };
  if (f < 336) return { L: 'cheek', R: 'hip', expr: 'smug', facing: 0, look: 0, headTilt: 6 };
  if (f < TANI) return { L: 'hip', R: 'hang', expr: 'squint', facing: -1, look: -1 };
  if (f < 864) return { L: 'up', R: 'reach', expr: 'grin', facing: -1, look: -1 };
  if (f < 961) return { L: 'reach', R: 'reach', expr: 'shock', facing: -1, look: -1, shake: 1 };
  if (f < 1066) return { L: 'hang', R: 'reach', expr: 'squint', facing: -1, look: -1 };
  if (f < 1181) return { L: 'hip', R: 'reach', expr: 'smug', facing: 0, look: 0, headTilt: 10 };
  if (f < 1320) return { L: 'hang', R: 'reach', expr: 'shock', facing: -1, look: -1, blink: 0 };
  return { L: 'hang', R: 'reach', expr: 'cry', facing: -1, look: -1, sweat: 1 };
};
const ibPose = (f) => (f < 1181 ? null : { L: 'hip', R: 'point', expr: f < 1250 ? 'grin' : 'squint', facing: 1, look: 1 });
export const actorsAt = (f, T) => {
  const out = [];
  const add = (who, o0, seed, pos, spk) => { if (!o0) return; const { shake, ...o } = o0, i = idle(f, seed), tl = shake ? sway(f, 6, 0.6) : 0;
    out.push(R(T, who, { seed, blink: o.blink ?? blinkAt(f, seed), ...o, expr: talk(f, spk, o.expr), bob: q((o.bob || 0) + i.bob, 3), tilt: q((o.tilt || 0) + i.tilt + tl, 1), headTilt: q((o.headTilt || 0) + i.headTilt, 1) }, pos, { ground: SW })); };
  add('asepVarsity', asPose(f), 5, AS, 'A');
  add('ucupGaris', ucPose(f), 4, UC, 'U');
  add(f < TANI ? 'darmanKaosBiru' : 'darmanTani', dmPose(f), 3, DM, 'D');
  add('ibuDasterMerah', ibPose(f), 2, IB, 'I');
  return out;
};
const FXC = (key, draw, pos, s, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: true, order: 7, ...extra });
export const fxAt = (f, T) => (f >= TANI ? [FXC('cangkul', (p) => T.fxCangkul(p), [DM[0] + 0.42, SW + 0.02, DM[2] + 0.12], 0.85)] : []);

// ---- overlay ----
const pop = (f, a, n = 6) => (f < a ? 0 : q(M.back(clamp((f - a) / n)), 2));
const out_ = (f, b_, n = 5) => q(1 - M.smooth(ramp(f, b_ - n, b_)), 2);
const popk = (f, a, b_) => (f < a || f >= b_ ? 0 : Math.min(pop(f, a), out_(f, b_)));
const BANNERS = [[0, 110, 'BAHASA GAUL #2', '#2f8a4a']];
const JUDGE = [[TANI + 2, 660, 'CANGKUL!', '#ffe14a'], [868, 940, 'DORONG!', '#ff9a3c'], [1250, 1315, 'SAMPAI MAGRIB!', '#ffe14a']];
const SPK = { A: ['#5dff8a', 'ASEP'], D: ['#ffb07a', 'PAK DARMAN'], I: ['#ff8ac0', 'IBU'], U: ['#ffd84a', 'UCUP'] };
const put = (g, cx, cy, sc, k, fn) => { if (k <= 0.01) return; g.save(); g.translate(cx, cy); g.scale(sc * k, sc * k); g.translate(-300, -500); fn({ g }); g.restore(); };
const font = (g, px) => { g.font = `700 ${px}px Fredoka, sans-serif`; };
const kamus = (g, f, [a, b, term, sa, sb, wrong, right]) => { const k = Math.min(pop(f, a, 8), out_(f, b, 6)); if (k <= 0.01) return;
  g.save(); g.translate(540, 330); g.scale(k, k); g.rotate(-0.025);
  g.fillStyle = '#14101a'; g.beginPath(); g.roundRect(-400, -150, 800, 300, 34); g.fill(); g.fillStyle = '#fff8e6'; g.beginPath(); g.roundRect(-388, -138, 776, 276, 26); g.fill();
  g.fillStyle = '#2f8a4a'; g.beginPath(); g.roundRect(-388, -138, 776, 62, [26, 26, 0, 0]); g.fill();
  font(g, 36); g.fillStyle = '#fff'; g.textAlign = 'left'; g.fillText('📖 KAMUS GAUL', -360, -94);
  font(g, 70); g.fillStyle = '#14101a'; g.textAlign = 'center'; g.fillText(term, 0, -6);
  if (f >= sa) { const t = f - sa; font(g, 54); g.fillStyle = '#c0302c'; g.textAlign = 'left'; g.fillText('❌ ' + wrong, -350, 64); const w = g.measureText('❌ ' + wrong).width;
    if (f >= sb) { g.strokeStyle = '#c0302c'; g.lineWidth = 7; g.beginPath(); g.moveTo(-350, 48); g.lineTo(-350 + w * clamp((f - sb) / 8), 52); g.stroke(); } }
  if (f >= sb) { font(g, 54); g.fillStyle = '#2f8a4a'; g.textAlign = 'left'; g.fillText('✅ ' + right, -350, 124); }
  g.restore(); };
export const overlayAt = (f, g, T) => {
  for (const kk of KAMUS) kamus(g, f, kk);
  for (const [a, b_, t, fill] of JUDGE) put(g, 540, 640, 0.85, popk(f, a, b_), (p) => T.fxJudge(p, t, fill, '#ff5d8f', f));
  for (const [a, b_, t, hue] of BANNERS) put(g, 540, 300, 1.15, popk(f, a, b_), (p) => T.fxBanner(p, t, hue, '#ffffff', false, f));
  if (f >= CARD) put(g, 540, 300, 1.2, pop(f, CARD), (p) => T.fxRoundCard(p, 'BAHASA GAUL #2', 'BAPAK AURA FARMING', '#2f8a4a', Math.min(40, f - CARD)));
  if (f < CARD) for (let n = LINES.length - 1; n >= 0; n--) { const [who, a, b] = LINES[n]; if (f < a - 1 || f > b + 10) continue;
    const W = TXT[n].split(' '), wt = W.map((w) => w.replace(/[^A-Z0-9]/g, '').length + 2), tot = wt.reduce((x, y) => x + y, 0); let acc = 0, idx = 0;
    W.forEach((w, k) => { if (f >= a + (b - a) * acc / tot) idx = k; acc += wt[k]; });
    const s0 = Math.floor(idx / 3) * 3, chunk = W.slice(s0, s0 + 3), [hue, nm] = SPK[who], st0 = a + (b - a) * W.slice(0, s0).reduce((x, w) => x + w.replace(/[^A-Z0-9]/g, '').length + 2, 0) / tot;
    put(g, 540, 1430, 1.75, f < 1 ? 1 : pop(f, st0 - 1, 4), (p) => T.fxBigCap(p, chunk, idx - s0, hue, nm, 1)); break; }
};
