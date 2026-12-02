// "Asep Belajar Prompt AI" -- Asep ngikutin tutorial "kasih AI peran": guru les -> Ibu (AI ngomel persis Ibu) -> pacar (ditolak AI).
// Ibu datang, nyuruh AI jadi Asep -> AI langsung males & minta pulsa; Ibu milih Asep versi AI. Kamar siang (x=-40).
// Kostum baru: asepGeek (kemeja kotak biru, kacamata, earphone), ibuDasterBata (daster merah bata, bando kuning). FX baru: fxLaptopAI (meja + laptop wajah AI berganti mode).
import { M, camFromKeys, idle, blinkAt, q, clamp, lerp, ramp } from './motion.js';
import { VIS } from './visemes.js';
export const TOTAL = 1529;
const LINES = [["A", 15, 154], ["B", 160, 260], ["A", 268, 368], ["B", 376, 497], ["A", 504, 605], ["B", 614, 723], ["A", 734, 788], ["I", 797, 890], ["B", 906, 1022], ["I", 1031, 1106], ["B", 1113, 1189], ["I", 1196, 1302], ["A", 1309, 1376], ["B", 1388, 1502]];
const TXT = ["KATA TUTORIAL, BIAR AI PINTER, KASIH DIA PERAN. OKE... AI, KAMU ADALAH GURU LES AKU!", "BAIK. SOAL PERTAMA: DUA TAMBAH DUA?", "EMPAT... EH, LIMA? AH, GANTI PERAN! KAMU ADALAH... IBU AKU!",
  "ASEP! JAM SEGINI BELUM MANDI! PIRING NUMPUK! MAU JADI APA KAMU?!", "KOK MIRIP BANGET?! GANTI, GANTI! KAMU ADALAH... PACAR AKU!", "MAAF. PERMINTAAN INI TIDAK DAPAT DIPROSES.", "AI AJA NOLAK AKU...",
  "SEP! NGOMONG SAMA SIAPA? SINI! AI, KAMU ADALAH ASEP.", "IYA, BU... NANTI. LIMA MENIT LAGI.", "YA AMPUN! AI-NYA AJA KETULARAN MALES!", "BU... MINTA PULSA.",
  "PERSIS! YA UDAH, IBU PAKAI YANG INI AJA. YANG ASLI NGGAK USAH.", "BU?! AKU DIGANTI AI?!", "BU... AKU DITOLAK LAGI SAMA NENG RINA."];
const speaks = (f, who) => LINES.some(([w, a, b]) => w === who && f >= a - 2 && f <= b + 2);
const talk = (f, who, expr) => { if (!speaks(f, who)) return expr; const v = VIS[f] || 'X'; return v !== 'X' ? expr + '_v' + v : expr; };
const OPEN = { A: 0, B: 0.35, C: 0.6, D: 1, E: 0.7, F: 0.4, G: 0.3, H: 0.5, X: 0 };
export const CARD = 1505, MIBU = 376, TOLAK = 614, MASUK = 794, MASEP = 884, MALES = 906, SEDIH = 1388;
const SH = [['asep1', 0, 157], ['lap1', 158, 264], ['asep2', 265, 372], ['lap2', 373, 500], ['asep3', 501, 610], ['lap3', 611, 729], ['asep4', 730, 793], ['wide', 794, 903],
  ['lap4', 904, 1027], ['ibu1', 1028, 1109], ['lap5', 1110, 1192], ['ibu2', 1193, 1305], ['asep5', 1306, 1384], ['lap6', 1385, 1528]];
export const SHOTS = SH.map(([id, a, b]) => ({ id, a, b, light: 'dalam' }));
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
export const LIGHTS = { dalam: { az: 60, el: 52, sky: '#fff2e0', ground: '#5a4a48', hemi: 1.45, sun: '#ffe8c8', sunI: 2.3, fog: '#e8dcc8', fogNear: 40, fogFar: 260, skyTop: '#6aa8f0', skyHor: '#ffe8d0', sat: 1.12, vig: 0.26, gain: '#fff2e0', shadowExt: 10 } };
export const lightFor = (S) => ({ ...LIGHTS[S.light] });
const RX = -40;
const AS = [RX - 0.45, 0.5, -0.3], LP = [RX + 0.35, 0.5, -0.75], IB = [RX + 1.15, 0.5, -0.3], IB0 = [RX + 2.6, 0.5, -0.1];
const ibPos = (f) => { const k = M.smooth(clamp((f - MASUK) / 36)); return [lerp(IB0[0], IB[0], k), 0.5, lerp(IB0[2], IB[2], k)]; };
const K = (pos, look, fov) => ({ pos, look, fov });
const cuK = (P, d, side, fov = 38) => [{ f: 0, ...K([P[0] + side, 2.0, P[2] + d], [P[0], 2.1, P[2]], fov) }, { f: 150, ...K([P[0] + side * 0.85, 2.0, P[2] + d * 0.86], [P[0], 2.11, P[2]], fov) }];
const lap = (side) => [{ f: 0, ...K([LP[0] + side, 1.72, LP[2] + 2.8], [LP[0], 1.6, LP[2]], 40) }, { f: 150, ...K([LP[0] + side * 0.8, 1.72, LP[2] + 2.45], [LP[0], 1.61, LP[2]], 40) }];
const CAMS = { asep1: cuK(AS, 3.0, -0.3), lap1: lap(-0.2), asep2: cuK(AS, 2.9, -0.25), lap2: lap(0.2), asep3: cuK(AS, 2.8, -0.3), lap3: lap(-0.15), asep4: cuK(AS, 2.7, -0.2, 36),
  wide: [{ f: 0, ...K([RX + 0.4, 1.95, 3.6], [RX + 0.4, 1.6, -0.5], 46) }, { f: 110, ...K([RX + 0.4, 1.95, 3.2], [RX + 0.4, 1.62, -0.5], 46) }],
  lap4: lap(0.2), ibu1: cuK(IB, 3.0, 0.3), lap5: lap(-0.2), ibu2: cuK(IB, 2.9, 0.25), asep5: cuK(AS, 2.8, -0.3), lap6: lap(0.15) };
const KICKS = [{ f: MIBU + 2, a: 0.1 }, { f: TOLAK + 2, a: 0.06 }, { f: 736, a: 0.05 }, { f: MALES + 4, a: 0.08 }, { f: 1031, a: 0.06 }, { f: 1115, a: 0.07 }, { f: 1200, a: 0.05 }, { f: 1311, a: 0.09 }, { f: 1440, a: 0.06 }];
const MODES = [[0, 'guru'], [MIBU, 'ibu'], [TOLAK, 'tolak'], [MASEP, 'asep'], [SEDIH, 'sedih']];
const modeAt = (f) => { let m = 'guru'; for (const [a, x] of MODES) if (f >= a) m = x; return m; };
const glitch = (f) => MODES.some(([a]) => a > 0 && f >= a && f < a + 5);
export const camAt = (f) => { const S = shotAt(f), keys = CAMS[S.id].map((k) => ({ ...k, f: S.a + k.f }));
  const c = camFromKeys(keys, f, { kicks: KICKS, creep: 0 });
  c.flash = f < 6 ? 0.9 * (1 - f / 6) : glitch(f) && S.id.startsWith('lap') ? 0.35 : f >= S.a && f < S.a + 2 && S.a > 0 ? 0.06 : 0; return c; };
const dist = (a, b_) => Math.hypot(a[0] - b_[0], a[1] - b_[1], a[2] - b_[2]);
export const dofAt = (f) => { const C = camAt(f); return { focus: dist(C.pos, C.look), cinf: shotAt(f).id === 'wide' ? 3 : 7 }; };
export const worldAt = () => ({ curtain: 1, night: false, noBig: true, laugh: 0 });

const R = (T, who, o, pos, extra = {}) => ({ key: who + JSON.stringify(o), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], ...extra });
const sway = (f, a, w) => q(a * Math.sin(f * w), 1);
const asPose = (f) => {
  if (f < 160) return { L: 'cheek', R: 'point', expr: 'smug', facing: 1, look: 1, headTilt: 4 };
  if (f < 268) return { L: 'hang', R: 'cheek', expr: 'neutral', facing: 1, look: 1, headTilt: 8 };
  if (f < MIBU) return { L: 'cheek', R: 'point', expr: f < 320 ? 'nervous' : 'grin', facing: 1, look: 1 };
  if (f < 504) return { L: 'up', R: 'up', expr: 'shock', facing: 0, look: 0, shake: 1, blink: 0, sweat: 1 };
  if (f < TOLAK) return { L: 'cheek', R: 'cheek', expr: f < 560 ? 'nervous' : 'smile', facing: 1, look: 1, headTilt: 8 };
  if (f < 734) return { L: 'hang', R: 'hang', expr: 'shock', facing: 1, look: 1, blink: 0 };
  if (f < MASUK) return { L: 'hang', R: 'hang', expr: 'cry', facing: 0, look: 0, headTilt: -10 };
  if (f < 1031) return { L: 'hang', R: 'cheek', expr: 'sad', facing: 1, look: 1 };
  if (f < 1309) return { L: 'hip', R: 'hang', expr: 'stubborn', facing: 1, look: 1 };
  if (f < SEDIH) return { L: 'up', R: 'up', expr: 'shock', facing: 1, look: 1, shake: 1, blink: 0 };
  return { L: 'hang', R: 'hang', expr: 'cry', facing: 0, look: 0, headTilt: -10 };
};
const ibPose = (f) => {
  if (f < MASUK + 36) { const w = ((f - MASUK) / 26) % 1; return { L: 'swing', R: 'swing', walk: w, bob: q(0.022 * (0.5 - 0.5 * Math.cos(4 * Math.PI * w)), 3), expr: 'stern', facing: -1, look: -1 }; }
  if (f < 906) return { L: 'hip', R: 'point', expr: 'stern', facing: -1, look: -1 };
  if (f < 1031) return { L: 'hip', R: 'hang', expr: f < 960 ? 'squint' : 'shock', facing: -1, look: -1, blink: f < 960 ? undefined : 0 };
  if (f < 1113) return { L: 'cheek', R: 'point', expr: 'shock', facing: -1, look: -1, shake: 1 };
  if (f < 1196) return { L: 'hip', R: 'hang', expr: 'squint', facing: -1, look: -1 };
  if (f < 1309) return { L: 'hip', R: 'thumb', expr: 'smug', facing: 1, look: 1, headTilt: 8 };
  return { L: 'hip', R: 'thumb', expr: 'smile_closed', facing: -1, look: -1, headTilt: 6 };
};
export const actorsAt = (f, T) => {
  const out = [];
  const add = (who, o0, seed, pos, spk) => { if (!o0) return; const { shake, ...o } = o0, i = idle(f, seed), tl = shake ? sway(f, 6, 0.7) : 0;
    out.push(R(T, who, { seed, blink: o.blink ?? blinkAt(f, seed), ...o, expr: talk(f, spk, o.expr), bob: q((o.bob || 0) + i.bob, 3), tilt: q((o.tilt || 0) + i.tilt + tl, 1), headTilt: q((o.headTilt || 0) + i.headTilt, 1) }, pos, { ground: 0.5 })); };
  add('asepGeek', asPose(f), 5, AS, 'A');
  if (f >= MASUK) add('ibuDasterBata', ibPose(f), 2, ibPos(f), 'I');
  return out;
};
const FXC = (key, draw, pos, s, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: true, order: 7, ...extra });
export const fxAt = (f, T) => { const m = glitch(f) ? (f % 2 ? 'tolak' : modeAt(f)) : modeAt(f), o = speaks(f, 'B') ? OPEN[VIS[f] || 'X'] || 0 : 0;
  return [FXC('lap' + m + o + (f % 4), (p) => T.fxLaptopAI(p, m, o, f), LP, 1.1, { order: 5 })]; };

// ---- overlay ----
const pop = (f, a, n = 6) => (f < a ? 0 : q(M.back(clamp((f - a) / n)), 2));
const out_ = (f, b_, n = 5) => q(1 - M.smooth(ramp(f, b_ - n, b_)), 2);
const popk = (f, a, b_) => (f < a || f >= b_ ? 0 : Math.min(pop(f, a), out_(f, b_)));
const BANNERS = [[0, 120, 'TUTORIAL PROMPT AI', '#3a7ad8']];
const JUDGE = [[MIBU + 4, 460, 'MODE IBU: ON', '#ff5d8f'], [TOLAK + 4, 700, 'DITOLAK AI!', '#c9cfd6'], [MALES + 6, 1000, 'MODE ASEP: MALES', '#b48aff'], [1031, 1100, 'KETULARAN!', '#ffe14a'],
  [1120, 1186, 'MINTA PULSA?!', '#5dff8a'], [1311, 1376, 'DIGANTI AI?!', '#ff9a3c'], [1440, 1500, 'DITOLAK LAGI', '#7ad0ff']];
const PROMPTS = [[110, 300, 'KAMU ADALAH GURU LES AKU'], [330, 520, 'KAMU ADALAH IBU AKU'], [565, 740, 'KAMU ADALAH PACAR AKU'], [850, 1000, 'KAMU ADALAH ASEP']];
const SPK = { A: ['#5dff8a', 'ASEP'], B: ['#7ad0ff', 'AI'], I: ['#ff8ac0', 'IBU'] };
const put = (g, cx, cy, sc, k, fn) => { if (k <= 0.01) return; g.save(); g.translate(cx, cy); g.scale(sc * k, sc * k); g.translate(-300, -500); fn({ g }); g.restore(); };
const font = (g, px) => { g.font = `700 ${px}px Fredoka, sans-serif`; };
const rr = (g, x, y, w, h, r, c) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
// kotak prompt: diketik huruf per huruf
const prompt = (g, f) => { for (const [a, b_, s] of PROMPTS) { if (f < a || f >= b_) continue; const k = Math.min(pop(f, a), out_(f, b_)); const n = Math.min(s.length, Math.floor((f - a) * 1.2));
  g.save(); g.translate(540, shotAt(f).id.startsWith('lap') ? 1215 : 420); g.scale(k, k); rr(g, -440, -95, 880, 190, 34, '#14101a'); rr(g, -428, -83, 856, 166, 26, '#f4f6fa');
  font(g, 30); g.fillStyle = '#3a7ad8'; g.textAlign = 'left'; g.fillText(a === 850 ? '✍ PROMPT (DIKETIK IBU):' : '✍ PROMPT:', -400, -35);
  font(g, 48); g.fillStyle = '#14101a'; g.fillText('> ' + s.slice(0, n) + ((f % 16) < 8 ? '|' : ''), -400, 40);
  rr(g, 290, -66, 118, 52, 18, '#3a7ad8'); font(g, 28); g.fillStyle = '#fff'; g.textAlign = 'center'; g.fillText('KIRIM', 349, -30); g.restore(); } };
export const overlayAt = (f, g, T) => {
  prompt(g, f);
  const jy = shotAt(f).id.startsWith('lap') ? 1030 : 600;
  for (const [a, b_, t, fill] of JUDGE) put(g, 540, jy, 0.75, popk(f, a, b_), (p) => T.fxJudge(p, t, fill, '#ff5d8f', f));
  for (const [a, b_, t, hue] of BANNERS) put(g, 540, 165, 1.1, popk(f, a, b_), (p) => T.fxBanner(p, t, hue, '#ffffff', false, f));
  if (f >= CARD) put(g, 540, 300, 1.2, pop(f, CARD), (p) => T.fxRoundCard(p, 'ASEP BELAJAR PROMPT AI', 'AI-NYA LEBIH DISAYANG IBU', '#3a7ad8', Math.min(40, f - CARD)));
  if (f < CARD) for (let n = LINES.length - 1; n >= 0; n--) { const [who, a, b] = LINES[n]; if (f < a - 1 || f > b + 10) continue;
    const W = TXT[n].split(' '), wt = W.map((w) => w.replace(/[^A-Z0-9]/g, '').length + 2), tot = wt.reduce((x, y) => x + y, 0); let acc = 0, idx = 0;
    W.forEach((w, k) => { if (f >= a + (b - a) * acc / tot) idx = k; acc += wt[k]; });
    const s0 = Math.floor(idx / 3) * 3, chunk = W.slice(s0, s0 + 3), [hue, nm] = SPK[who], st0 = a + (b - a) * W.slice(0, s0).reduce((x, w) => x + w.replace(/[^A-Z0-9]/g, '').length + 2, 0) / tot;
    put(g, 540, 1430, 1.75, f < 1 ? 1 : pop(f, st0 - 1, 4), (p) => T.fxBigCap(p, chunk, idx - s0, hue, nm, 1)); break; }
};
