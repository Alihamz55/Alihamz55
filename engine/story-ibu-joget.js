// "Ibu Ikut Tren Joget" -- Ibu joget demi FYP sampai take 47, yang viral malah Pak Darman kepeleset di belakang. Dapur (x=480, lantai y=0.5).
// Kostum baru: ibuJoget, darmanOblong, asepTraining. Adegan joget dilihat dari "kamera HP" (overlay REC). Musik: engine/music, SFX: engine/sfx.
import { M, camFromKeys, idle, blinkAt, q, clamp, lerp, ramp } from './motion.js';
import { VIS } from './visemes.js';
export const TOTAL = 1479;
const LINES = [["I", 15, 128], ["D", 137, 248], ["I", 257, 426], ["I", 504, 554], ["I", 620, 696], ["A", 704, 774], ["I", 834, 987], ["D", 1002, 1116], ["I", 1125, 1187], ["D", 1196, 1317], ["I", 1344, 1431]];
const TXT = ["PAK! IBU MAU IKUT TREN JOGET YANG LAGI VIRAL! BIAR IBU FYP!", "EF-YE-PE? ITU ARISAN MODEL BARU, BU?", "JOGET, PAK! HP-NYA IBU TARUH SINI... SATU, DUA, TIGA!", "ADUH! ULANG! TAKE DUA!", "ASEP! KAMU MASUK FRAME!", "MAAF, BU! ASEP CUMA MAU AMBIL NASI!", "TAKE EMPAT PULUH TUJUH... NASINYA SAMPAI GOSONG...", "BU... TADI VIDEONYA UDAH BAPAK UPLOAD.", "YANG MANA, PAK?! YANG JOGET?!", "YANG BAPAK KEPELESET DI BELAKANG IBU. UDAH SEJUTA VIEWS.", "PAK... AJARIN IBU KEPELESET."];
const speaks = (f, who) => LINES.some(([w, a, b]) => w === who && f >= a - 2 && f <= b + 2);
const talk = (f, who, expr) => { if (!speaks(f, who)) return expr; const v = VIS[f] || 'X'; return v !== 'X' ? expr + '_v' + v : expr; };
export const D1 = 427, CLANG = 486, D2 = 555, D3 = 775, SLIP = 806, PHONE = 1196, CARD = 1436;
const SH = [['ibu1', 0, 136], ['darman1', 137, 256], ['ibu2', 257, 380], ['pov1', 381, 503], ['ibu3', 504, 554], ['pov2', 555, 619], ['dua', 620, 703], ['asep', 704, 774],
  ['pov3', 775, 833], ['ibu4', 834, 1001], ['darman2', 1002, 1124], ['ibu5', 1125, 1195], ['hp', 1196, 1317], ['ibu6', 1318, 1478]];
export const SHOTS = SH.map(([id, a, b]) => ({ id, a, b, light: 'dapur' }));
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
export const LIGHTS = { dapur: { az: 70, el: 48, sky: '#ffe8d0', ground: '#6a5a4a', hemi: 1.2, sun: '#fff0dc', sunI: 2.3, fog: '#3a3438', fogNear: 30, fogFar: 120, skyTop: '#3a4a60', skyHor: '#8a9ab0', sat: 1.1, vig: 0.28, gain: '#fff4e8', shadowExt: 8 } };
export const lightFor = (S) => ({ ...LIGHTS[S.light] });
const KX = 480, G = 0.5;
const IB = [KX - 0.2, G, 0.3], DM = [KX + 1.25, G, 0.45], AS_STOP = [KX + 1.15, G, 1.0];
const K = (pos, look, fov) => ({ pos, look, fov });
const cu = (P, h, d, side, fov = 40) => [{ f: 0, ...K([P[0] + side, h, P[2] + d], [P[0], h + 0.05, P[2]], fov) }, { f: 150, ...K([P[0] + side * 0.85, h, P[2] + d * 0.86], [P[0], h + 0.06, P[2]], fov) }];
const POV = [{ f: 0, ...K([KX + 0.25, 1.75, 3.8], [KX + 0.25, 1.45, 0.0], 54) }, { f: 120, ...K([KX + 0.25, 1.75, 3.7], [KX + 0.25, 1.45, 0.0], 54) }];
const CAMS = {
  ibu1: cu(IB, 2.12, 2.4, 0.3), darman1: cu(DM, 2.12, 2.4, -0.3), ibu2: cu(IB, 2.1, 2.7, -0.35, 42), pov1: POV, ibu3: cu(IB, 2.12, 2.2, 0.25, 38), pov2: POV,
  dua: [{ f: 0, ...K([KX + 0.45, 2.0, 4.2], [KX + 0.45, 1.85, 0.6], 46) }, { f: 83, ...K([KX + 0.45, 2.0, 3.8], [KX + 0.45, 1.87, 0.6], 46) }],
  asep: cu(AS_STOP, 2.12, 2.3, 0.3), pov3: POV, ibu4: cu(IB, 2.08, 2.3, -0.3), darman2: cu(DM, 2.12, 2.3, 0.3), ibu5: cu(IB, 2.12, 2.1, 0.25, 38),
  hp: [{ f: 0, ...K([DM[0] - 0.2, 2.1, DM[2] + 2.9], [DM[0], 1.95, DM[2]], 44) }, { f: 121, ...K([DM[0] - 0.2, 2.1, DM[2] + 2.6], [DM[0], 1.97, DM[2]], 44) }],
  ibu6: cu(IB, 2.12, 2.1, -0.2, 38),
};
const KICKS = [{ f: CLANG, a: 0.06 }, { f: 620, a: 0.07 }, { f: SLIP + 2, a: 0.05 }, { f: 1300, a: 0.08 }, { f: 1344, a: 0.05 }];
export const camAt = (f) => { const S = shotAt(f), keys = CAMS[S.id].map((k) => ({ ...k, f: S.a + k.f }));
  const c = camFromKeys(keys, f, { kicks: KICKS, creep: 0 });
  c.flash = f < 6 ? 0.9 * (1 - f / 6) : f >= S.a && f < S.a + 2 && S.a > 0 ? 0.06 : 0; return c; };
const dist = (a, b_) => Math.hypot(a[0] - b_[0], a[1] - b_[1], a[2] - b_[2]);
export const dofAt = (f) => { const C = camAt(f), id = shotAt(f).id; return { focus: dist(C.pos, C.look), cinf: id.startsWith('pov') || id === 'dua' || id === 'hp' ? 3 : 7 }; };
export const worldAt = () => ({ curtain: 1, night: false, noBig: true, laugh: 0 });

const R = (T, who, o, pos, extra = {}) => ({ key: who + JSON.stringify(o), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], ...extra });
const sway = (f, a, w) => q(a * Math.sin(f * w), 1);
const MOVES = [['up', 'hip'], ['hip', 'up'], ['wave', 'wave'], ['point', 'hip'], ['hip', 'point'], ['up', 'up']];
const dance = (f, a0, tired) => { const sp = tired ? 12 : 8, k = Math.floor((f - a0) / sp), [L, R_] = MOVES[k % MOVES.length], ph = ((f - a0) % sp) / sp;
  return { L, R: R_, expr: tired ? 'squint' : 'grin', facing: k % 2 ? 1 : -1, look: 0, bob: q((tired ? 0.02 : 0.045) * Math.abs(Math.sin(Math.PI * ph)), 3), headTilt: (k % 2 ? 8 : -8) * (tired ? 0.5 : 1), sweat: tired ? 1 : 0 }; };
const ibPose = (f) => {
  if (f < 137) return { L: 'up', R: 'hip', expr: 'grin', facing: 1, look: 1 };
  if (f < 257) return { L: 'hip', R: 'hip', expr: 'squint', facing: 1, look: 1, headTilt: -6 };
  if (f < D1) return { L: 'point', R: 'hip', expr: 'grin', facing: 0, look: 0 };
  if (f < CLANG) return dance(f, D1, false);
  if (f < 504) return { L: 'cheek', R: 'cheek', expr: 'shock', facing: 0, look: 0, blink: 0 };
  if (f < D2) return { L: 'hip', R: 'up', expr: 'squint', facing: 0, look: 0 };
  if (f < 588) return dance(f, D2, false);
  if (f < 704) return { L: 'hip', R: 'point', expr: 'shock', facing: 1, look: 1 };
  if (f < D3) return { L: 'hip', R: 'hip', expr: 'squint', facing: 1, look: 1 };
  if (f < 834) return dance(f, D3, true);
  if (f < 1002) return { L: 'hang', R: 'belly', expr: 'squint', facing: 0, look: 0, sweat: 1, headTilt: -10 };
  if (f < 1125) return { L: 'hang', R: 'hang', expr: 'shock', facing: 1, look: 1, sweat: 1 };
  if (f < PHONE) return { L: 'up', R: 'cheek', expr: 'grin', facing: 1, look: 1 };
  if (f < 1318) return { L: 'cheek', R: 'hang', expr: f < 1290 ? 'grin' : 'shock', facing: 1, look: 1 };
  if (f < 1344) return { L: 'hang', R: 'hang', expr: 'shock', facing: 0, look: 0, blink: 0 };
  return { L: 'hip', R: 'point', expr: 'squint', facing: 1, look: 1, headTilt: 4 };
};
// Pak Darman: di samping, saat take 47 lewat di belakang Ibu lalu kepeleset
const DM_WALK0 = 780, DMB = [KX + 1.9, G, -0.6], DMS = [KX + 0.5, G, -0.6];
const dmState = (f) => {
  if (f >= DM_WALK0 && f < 1002) { const k = clamp((f - DM_WALK0) / (SLIP - DM_WALK0)); const x = lerp(DMB[0], DMS[0], k);
    if (f < SLIP) { const w = q(((f - DM_WALK0) / 30) % 1, 2); return { pos: [x, G, DMB[2]], o: { L: 'swing', R: 'swing', walk: w, facing: -1, look: -1, expr: 'smile_closed', bob: q(0.022 * (0.5 - 0.5 * Math.cos(4 * Math.PI * w)), 3) } }; }
    const s = clamp((f - SLIP) / 8); return { pos: [DMS[0] - 0.15 * s, G - 0.05 * s, DMS[2]], roll: -1.3 * M.smooth(s), o: { L: 'up', R: 'up', expr: 'shock', facing: 0, look: 0, blink: 0 } }; }
  if (f < 137) return { pos: DM, o: { L: 'cross', R: 'cross', expr: 'smile_closed', facing: -1, look: -1 } };
  if (f < 257) return { pos: DM, o: { L: 'hip', R: 'cheek', expr: 'squint', facing: -1, look: -1 } };
  if (f < DM_WALK0) return { pos: DM, o: { L: 'cross', R: 'cross', expr: f < CLANG ? 'smile_closed' : 'squint', facing: -1, look: -1 } };
  if (f < PHONE) return { pos: DM, o: { L: 'hip', R: 'phone', expr: 'smile_closed', facing: -1, look: -1 } };
  return { pos: DM, o: { L: 'hip', R: 'phone', expr: f < 1318 ? 'grin' : 'squint', facing: -1, look: -1 } };
};
// Asep: lewat di depan kamera saat take dua, lalu berhenti
const AS0 = [KX - 2.2, G, 1.15];
const asState = (f) => {
  if (f < 568 || f >= 775) return null;
  if (f < 612) { const w = q(((f - 568) / 22) % 1, 2), k = (f - 568) / 44; return { pos: [lerp(AS0[0], AS_STOP[0], k), G, lerp(AS0[2], AS_STOP[2], k)], o: { L: 'swing', R: 'swing', walk: w, facing: 1, look: 1, expr: 'smile_closed', bob: q(0.022 * (0.5 - 0.5 * Math.cos(4 * Math.PI * w)), 3) } }; }
  if (f < 704) return { pos: AS_STOP, o: { L: 'belly', R: 'hang', expr: 'shock', facing: -1, look: -1, sweat: 1 } };
  return { pos: AS_STOP, o: { L: 'belly', R: 'cheek', expr: 'nervous', facing: -1, look: -1, sweat: 1 } };
};
export const actorsAt = (f, T) => {
  const out = [];
  const add = (who, o0, seed, pos, spk, extra = {}) => { const { shake, ...o } = o0, i = idle(f, seed), tl = shake ? sway(f, 6, 0.6) : 0;
    out.push(R(T, who, { seed, blink: o.blink ?? blinkAt(f, seed), ...o, expr: talk(f, spk, o.expr), bob: q((o.bob || 0) + i.bob, 3), tilt: q((o.tilt || 0) + i.tilt + tl, 1), headTilt: q((o.headTilt || 0) + i.headTilt, 1) }, pos, { ground: G, ...extra })); };
  add('ibuJoget', ibPose(f), 2, IB, 'I');
  const d = dmState(f); add('darmanOblong', d.o, 3, d.pos, 'D', d.roll ? { roll: q(d.roll, 2) } : {});
  const a = asState(f); if (a) add('asepTraining', a.o, 5, a.pos, 'A');
  return out;
};
export const fxAt = () => [];

// ---- overlay ----
const pop = (f, a, n = 6) => (f < a ? 0 : q(M.back(clamp((f - a) / n)), 2));
const out_ = (f, b_, n = 5) => q(1 - M.smooth(ramp(f, b_ - n, b_)), 2);
const popk = (f, a, b_) => (f < a || f >= b_ ? 0 : Math.min(pop(f, a), out_(f, b_)));
const JUDGE = [[CLANG, 503, 'KLONTANG!', '#ffe14a'], [620, 690, 'MASUK FRAME!', '#ff9a3c'], [SLIP + 3, 833, 'GUBRAK!', '#ffe14a'], [1275, 1317, '1 JUTA VIEWS', '#5dff8a']];
const BANNERS = [[0, 100, 'IBU MAU FYP', '#ff4fa0'], [D1 - 5, 470, 'TAKE 1', '#c0302c'], [D2, 600, 'TAKE 2', '#c0302c'], [D3, SLIP, 'TAKE 47', '#c0302c']];
const SPK = { A: ['#5dff8a', 'ASEP'], D: ['#ffb07a', 'PAK DARMAN'], I: ['#ff8ac0', 'IBU'] };
const put = (g, cx, cy, sc, k, fn) => { if (k <= 0.01) return; g.save(); g.translate(cx, cy); g.scale(sc * k, sc * k); g.translate(-300, -500); fn({ g }); g.restore(); };
const font = (g, px) => { g.font = `700 ${px}px Fredoka, sans-serif`; };
const recUI = (g, f, a0) => { g.save(); g.strokeStyle = 'rgba(255,255,255,0.9)'; g.lineWidth = 8; const L = 90, m = 60;
  for (const [x, y, sx, sy] of [[m, 220, 1, 1], [1080 - m, 220, -1, 1], [m, 1820, 1, -1], [1080 - m, 1820, -1, -1]]) { g.beginPath(); g.moveTo(x, y + sy * L); g.lineTo(x, y); g.lineTo(x + sx * L, y); g.stroke(); }
  if (Math.floor(f / 12) % 2 === 0) { g.fillStyle = '#ff2a2a'; g.beginPath(); g.arc(110, 290, 20, 0, 7); g.fill(); }
  font(g, 46); g.fillStyle = '#fff'; g.textAlign = 'left'; const s = Math.max(0, Math.floor((f - a0) / 30)); g.fillText(`REC 00:${String(s).padStart(2, '0')}`, 145, 306); g.restore(); };
const phoneUI = (g, f) => { const k = pop(f, PHONE, 8); if (k <= 0.01) return; g.save(); g.translate(540, 820); g.scale(k, k); g.rotate(-0.04);
  g.fillStyle = '#14101a'; g.beginPath(); g.roundRect(-250, -440, 500, 880, 56); g.fill();
  g.fillStyle = '#2a2f3a'; g.beginPath(); g.roundRect(-226, -400, 452, 800, 30); g.fill();
  g.fillStyle = '#e8e0d0'; g.fillRect(-226, -60, 452, 220); g.fillStyle = '#f4f1ea'; g.fillRect(-226, -300, 452, 240);
  g.save(); g.translate(30, 120); g.rotate(-1.3 + 0.08 * Math.sin(f * 0.5)); g.fillStyle = '#f4f1ea'; g.strokeStyle = '#14101a'; g.lineWidth = 6; g.beginPath(); g.roundRect(-40, -150, 80, 150, 30); g.fill(); g.stroke();
  g.fillStyle = '#dca27a'; g.beginPath(); g.arc(0, -185, 42, 0, 7); g.fill(); g.stroke(); g.restore();
  g.save(); g.translate(-120, -40); g.fillStyle = '#ff4fa0'; g.strokeStyle = '#14101a'; g.lineWidth = 6; g.beginPath(); g.roundRect(-36, -40, 72, 150, 26); g.fill(); g.stroke(); g.fillStyle = '#f0c49c'; g.beginPath(); g.arc(0, -78, 38, 0, 7); g.fill(); g.stroke(); g.restore();
  font(g, 40); g.textAlign = 'center'; g.fillStyle = '#fff'; g.strokeStyle = '#14101a'; g.lineWidth = 8; g.strokeText('BAPAK KEPELESET 🤣', 0, -330); g.fillText('BAPAK KEPELESET 🤣', 0, -330);
  const views = Math.min(1000000, Math.floor(Math.pow(clamp((f - PHONE - 10) / 60), 2) * 1000000));
  font(g, 54); g.fillStyle = '#ff4f6a'; g.fillText('❤ ' + views.toLocaleString('id-ID'), 0, 300); font(g, 34); g.fillStyle = '#fff'; g.fillText('views', 0, 350); g.restore(); };
export const overlayAt = (f, g, T) => {
  const id = shotAt(f).id;
  if (id.startsWith('pov')) recUI(g, f, shotAt(f).a);
  if (id === 'ibu4') { g.save(); for (let i = 0; i < 7; i++) { const t = (f - 834 + i * 20) % 140, al = 0.35 * Math.sin(Math.PI * t / 140); g.fillStyle = `rgba(80,76,84,${al})`; g.beginPath(); g.arc(120 + i * 30 + t * 0.6, 520 - t * 2.4, 70 + t * 0.8, 0, 7); g.fill(); } g.restore();
    put(g, 260, 330, 0.7, popk(f, 850, 1001), (p) => T.fxJudge(p, 'GOSONG!', '#3a3438', '#ff5d8f', f)); }
  if (id === 'hp') phoneUI(g, f);
  for (const [a, b_, t, fill] of JUDGE) put(g, 540, 360, 0.92, popk(f, a, b_), (p) => T.fxJudge(p, t, fill, '#ff5d8f', f));
  for (const [a, b_, t, hue] of BANNERS) put(g, 540, 300, 1.15, popk(f, a, b_), (p) => T.fxBanner(p, t, hue, '#ffffff', false, f));
  if (f >= CARD) put(g, 540, 300, 1.2, pop(f, CARD), (p) => T.fxRoundCard(p, 'IBU MAU FYP', 'BAPAK YANG VIRAL', '#ff4fa0', Math.min(40, f - CARD)));
  if (f < CARD) for (let n = LINES.length - 1; n >= 0; n--) { const [who, a, b] = LINES[n]; if (f < a - 1 || f > b + 10) continue;
    const W = TXT[n].split(' '), wt = W.map((w) => w.replace(/[^A-Z0-9]/g, '').length + 2), tot = wt.reduce((x, y) => x + y, 0); let acc = 0, idx = 0;
    W.forEach((w, k) => { if (f >= a + (b - a) * acc / tot) idx = k; acc += wt[k]; });
    const s0 = Math.floor(idx / 3) * 3, chunk = W.slice(s0, s0 + 3), [hue, nm] = SPK[who], st0 = a + (b - a) * W.slice(0, s0).reduce((x, w) => x + w.replace(/[^A-Z0-9]/g, '').length + 2, 0) / tot;
    put(g, 540, 1430, 1.75, f < 1 ? 1 : pop(f, st0 - 1, 4), (p) => T.fxBigCap(p, chunk, idx - s0, hue, nm, 1)); break; }
};
