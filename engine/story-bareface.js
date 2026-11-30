// "Ibu Ikut Tren Bareface" -- Ibu hapus makeup demi tren, alisnya ikut hilang; Pak Darman "baru kenalan"; disuruh ikut, Bapak lepas peci: "bare-head". Ruang tengah (x=-40, lantai y=0.5).
// Kostum baru: ibuBareface/ibuBarefaceNB (opsi baru `nobrow`), asepKreator, darmanKokoHijau/darmanBareHead. Musik/SFX: engine/music + engine/sfx.
import { M, camFromKeys, idle, blinkAt, q, clamp, lerp, ramp } from './motion.js';
import { VIS } from './visemes.js';
export const TOTAL = 1420;
const LINES = [["I", 15, 148], ["A", 157, 226], ["I", 238, 423], ["A", 438, 525], ["D", 534, 625], ["I", 634, 704], ["D", 713, 892], ["I", 913, 1021], ["D", 1039, 1168], ["A", 1195, 1372]];
const TXT = ["SEP! REKAMIN IBU! IBU MAU IKUT TREN BAREFACE. MUKA TANPA MAKEUP!", "SIAP, BU! KAMERA... JALAN!", "BEDAK... HAPUS. LIPSTIK... HAPUS. ALIS... HAPUS.", "BU! ALISNYA KE MANA?!", "LHO? INI SIAPA? IBU KE MANA, SEP?!", "INI IBU, PAK! ALISNYA LAGI DICUCI!", "OH... PANTES. TIGA PULUH TAHUN NIKAH, BAPAK BARU KENALAN.", "BAPAK JUGA DONG! BAREFACE! LEPAS PECINYA!", "BAPAK MAH... BUKAN BAREFACE. BARE-HEAD.", "BU! VIDEONYA FYP! TAPI KOMENNYA... IBU SAMA BAPAK KOK KEMBAR?"];
const speaks = (f, who) => LINES.some(([w, a, b]) => w === who && f >= a - 2 && f <= b + 2);
const talk = (f, who, expr) => { if (!speaks(f, who)) return expr; const v = VIS[f] || 'X'; return v !== 'X' ? expr + '_v' + v : expr; };
export const NOBROW = 405, PECI = 1030, PHONE = 1300, CARD = 1376;
const SH = [['ibu1', 0, 156], ['asep1', 157, 237], ['pov', 238, 437], ['asep2', 438, 533], ['darman1', 534, 633], ['ibu2', 634, 712], ['darman2', 713, 912], ['ibu3', 913, 1024], ['darman3', 1025, 1194], ['akhir', 1195, 1419]];
export const SHOTS = SH.map(([id, a, b]) => ({ id, a, b, light: 'room' }));
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
export const LIGHTS = { room: { az: 70, el: 48, sky: '#ffe8d0', ground: '#6a5a4a', hemi: 1.2, sun: '#fff0dc', sunI: 2.3, fog: '#3a3438', fogNear: 30, fogFar: 120, skyTop: '#3a4a60', skyHor: '#8a9ab0', sat: 1.1, vig: 0.28, gain: '#fff4e8', shadowExt: 8 } };
export const lightFor = (S) => ({ ...LIGHTS[S.light] });
const RX = -40, G = 0.5;
const IB = [RX + 0.1, G, -0.35], AS = [RX - 1.25, G, 0.35], DM = [RX + 1.15, G, -0.2];
const K = (pos, look, fov) => ({ pos, look, fov });
const cu = (P, h, d, side, fov = 40) => [{ f: 0, ...K([P[0] + side, h, P[2] + d], [P[0], h + 0.05, P[2]], fov) }, { f: 150, ...K([P[0] + side * 0.85, h, P[2] + d * 0.86], [P[0], h + 0.06, P[2]], fov) }];
const CAMS = {
  ibu1: cu(IB, 2.12, 2.4, 0.3), asep1: cu(AS, 2.12, 2.4, -0.3),
  pov: [{ f: 0, ...K([IB[0] - 0.6, 2.05, IB[2] + 3.0], [IB[0], 1.95, IB[2]], 40) }, { f: 199, ...K([IB[0] - 0.3, 2.1, IB[2] + 1.9], [IB[0], 2.05, IB[2]], 38) }],
  asep2: cu(AS, 2.12, 2.1, 0.25, 38), darman1: cu(DM, 2.12, 2.4, 0.3), ibu2: cu(IB, 2.12, 2.1, -0.25, 38), darman2: cu(DM, 2.12, 2.3, 0.25, 40),
  ibu3: cu(IB, 2.12, 2.3, 0.3), darman3: cu(DM, 2.12, 2.1, -0.25, 38), akhir: cu(AS, 2.1, 2.4, 0.3, 40),
};
const KICKS = [{ f: 438, a: 0.08 }, { f: 545, a: 0.05 }, { f: 820, a: 0.06 }, { f: PECI + 2, a: 0.07 }, { f: 1290, a: 0.06 }];
export const camAt = (f) => { const S = shotAt(f), keys = CAMS[S.id].map((k) => ({ ...k, f: S.a + k.f }));
  const c = camFromKeys(keys, f, { kicks: KICKS, creep: 0 });
  c.flash = f < 6 ? 0.9 * (1 - f / 6) : f >= S.a && f < S.a + 2 && S.a > 0 ? 0.06 : 0; return c; };
const dist = (a, b_) => Math.hypot(a[0] - b_[0], a[1] - b_[1], a[2] - b_[2]);
export const dofAt = (f) => { const C = camAt(f); return { focus: dist(C.pos, C.look), cinf: 7 }; };
export const worldAt = () => ({ curtain: 1, night: false, noBig: true, laugh: 0 });

const R = (T, who, o, pos, extra = {}) => ({ key: who + JSON.stringify(o), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], ...extra });
const sway = (f, a, w) => q(a * Math.sin(f * w), 1);
const ibPose = (f) => {
  if (f < 157) return { L: 'up', R: 'hip', expr: 'grin', facing: -1, look: -1 };
  if (f < 238) return { L: 'hip', R: 'hip', expr: 'smile_closed', facing: 0, look: 0 };
  if (f < NOBROW) { const k = Math.floor((f - 238) / 20) % 2; return { L: k ? 'cheek' : 'hang', R: k ? 'hang' : 'cheek', expr: 'smile_closed', facing: 0, look: 0, headTilt: k ? 5 : -5 }; }
  if (f < 438) return { L: 'cheek', R: 'cheek', expr: 'grin', facing: 0, look: 0 };
  if (f < 634) return { L: 'hip', R: 'hip', expr: 'squint', facing: -1, look: -1 };
  if (f < 713) return { L: 'hip', R: 'point', expr: 'squint', facing: 1, look: 1 };
  if (f < 913) return { L: 'hip', R: 'hip', expr: 'squint', facing: 1, look: 1, headTilt: -6 };
  if (f < 1039) return { L: 'hip', R: 'point', expr: 'grin', facing: 1, look: 1 };
  if (f < 1195) return { L: 'cheek', R: 'cheek', expr: 'shock', facing: 1, look: 1, blink: 0 };
  return { L: 'hip', R: 'hip', expr: 'shock', facing: -1, look: -1 };
};
const asPose = (f) => {
  if (f < 157) return { L: 'hang', R: 'phone', expr: 'smile_closed', facing: 1, look: 1 };
  if (f < 438) return { L: 'up', R: 'phone', expr: 'grin', facing: 1, look: 1 };
  if (f < 534) return { L: 'cheek', R: 'phone', expr: 'shock', facing: 1, look: 1, blink: 0, sweat: 1 };
  if (f < 1195) return { L: 'hang', R: 'phone', expr: 'nervous', facing: 1, look: 1, sweat: 1 };
  if (f < 1300) return { L: 'up', R: 'phone', expr: 'grin', facing: 0, look: 0 };
  return { L: 'cheek', R: 'phone', expr: 'squint', facing: 0, look: 0, headTilt: 6 };
};
const dmPose = (f) => {
  if (f < 520) return null;
  if (f < 713) return { L: 'hang', R: 'cheek', expr: f < 634 ? 'shock' : 'squint', facing: -1, look: -1 };
  if (f < 913) return { L: 'cross', R: 'cross', expr: 'smile_closed', facing: -1, look: -1, headTilt: 5 };
  if (f < PECI) return { L: 'hang', R: 'hang', expr: 'nervous', facing: -1, look: -1, sweat: 1 };
  return { L: 'up', R: 'belly', expr: 'smile_closed', facing: 0, look: 0, headTilt: -4 };
};
export const actorsAt = (f, T) => {
  const out = [];
  const add = (who, o0, seed, pos, spk) => { if (!o0) return; const { shake, ...o } = o0, i = idle(f, seed), tl = shake ? sway(f, 6, 0.6) : 0;
    out.push(R(T, who, { seed, blink: o.blink ?? blinkAt(f, seed), ...o, expr: talk(f, spk, o.expr), bob: q((o.bob || 0) + i.bob, 3), tilt: q((o.tilt || 0) + i.tilt + tl, 1), headTilt: q((o.headTilt || 0) + i.headTilt, 1) }, pos, { ground: G })); };
  add(f < NOBROW ? 'ibuBareface' : 'ibuBarefaceNB', ibPose(f), 2, IB, 'I');
  add('asepKreator', asPose(f), 5, AS, 'A');
  add(f < PECI ? 'darmanKokoHijau' : 'darmanBareHead', dmPose(f), 3, DM, 'D');
  return out;
};
export const fxAt = () => [];

// ---- overlay ----
const pop = (f, a, n = 6) => (f < a ? 0 : q(M.back(clamp((f - a) / n)), 2));
const out_ = (f, b_, n = 5) => q(1 - M.smooth(ramp(f, b_ - n, b_)), 2);
const popk = (f, a, b_) => (f < a || f >= b_ ? 0 : Math.min(pop(f, a), out_(f, b_)));
const JUDGE = [[NOBROW + 2, 437, 'POOF!', '#ffe14a'], [440, 525, 'ALISNYA HILANG!', '#ff9a3c'], [830, 905, 'BARU KENALAN', '#9ad8ff'], [PECI + 2, 1100, 'KINCLONG!', '#ffe14a'], [1120, 1190, 'BARE-HEAD', '#5dff8a']];
const BANNERS = [[0, 110, 'TREN BAREFACE', '#ff4fa0']];
const SPK = { A: ['#5dff8a', 'ASEP'], D: ['#ffb07a', 'PAK DARMAN'], I: ['#ff8ac0', 'IBU'] };
const put = (g, cx, cy, sc, k, fn) => { if (k <= 0.01) return; g.save(); g.translate(cx, cy); g.scale(sc * k, sc * k); g.translate(-300, -500); fn({ g }); g.restore(); };
const font = (g, px) => { g.font = `700 ${px}px Fredoka, sans-serif`; };
const recUI = (g, f, a0) => { g.save(); g.strokeStyle = 'rgba(255,255,255,0.9)'; g.lineWidth = 8; const L = 90, m = 60;
  for (const [x, y, sx, sy] of [[m, 220, 1, 1], [1080 - m, 220, -1, 1], [m, 1820, 1, -1], [1080 - m, 1820, -1, -1]]) { g.beginPath(); g.moveTo(x, y + sy * L); g.lineTo(x, y); g.lineTo(x + sx * L, y); g.stroke(); }
  if (Math.floor(f / 12) % 2 === 0) { g.fillStyle = '#ff2a2a'; g.beginPath(); g.arc(110, 290, 20, 0, 7); g.fill(); }
  font(g, 46); g.fillStyle = '#fff'; g.textAlign = 'left'; const s = Math.max(0, Math.floor((f - a0) / 30)); g.fillText(`REC 00:${String(s).padStart(2, '0')}`, 145, 306);
  g.textAlign = 'right'; g.fillText('#bareface', 1020, 306); g.restore(); };
const sparkle = (g, f, a0, cx, cy) => { const t = f - a0; if (t < 0 || t > 26) return; g.save(); g.globalAlpha = 1 - t / 26; g.fillStyle = '#fff6b0';
  for (let i = 0; i < 10; i++) { const a = i * 0.63, r = 40 + t * 9; const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r * 0.7; g.beginPath(); g.moveTo(x, y - 22); g.lineTo(x + 7, y); g.lineTo(x, y + 22); g.lineTo(x - 7, y); g.closePath(); g.fill(); } g.restore(); };
const face = (g, x, y, bald) => { g.fillStyle = bald ? '#dca27a' : '#f0c49c'; g.strokeStyle = '#14101a'; g.lineWidth = 6; g.beginPath(); g.arc(x, y, 62, 0, 7); g.fill(); g.stroke();
  if (!bald) { g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(x, y - 58, 66, 30, 0, Math.PI, 2 * Math.PI); g.fill(); g.stroke(); g.lineWidth = 5; for (const s of [-1, 1]) { g.beginPath(); g.arc(x + s * 22, y, 17, 0, 7); g.stroke(); } }
  else { g.fillStyle = '#ffffffaa'; g.beginPath(); g.ellipse(x - 18, y - 38, 16, 8, -0.4, 0, 7); g.fill(); g.fillStyle = '#3a2a20'; g.fillRect(x - 24, y + 18, 48, 8); }
  g.fillStyle = '#14101a'; for (const s of [-1, 1]) { g.beginPath(); g.arc(x + s * 22, y, 6, 0, 7); g.fill(); } g.beginPath(); g.arc(x, y + 30, 10, 0, Math.PI); g.fill(); };
const phoneUI = (g, f) => { const k = pop(f, PHONE, 8); if (k <= 0.01) return; g.save(); g.translate(540, 780); g.scale(k, k); g.rotate(0.03);
  g.fillStyle = '#14101a'; g.beginPath(); g.roundRect(-250, -420, 500, 840, 56); g.fill(); g.fillStyle = '#f4f1ea'; g.beginPath(); g.roundRect(-226, -380, 452, 760, 30); g.fill();
  g.fillStyle = '#a8d8ea'; g.fillRect(-226, -330, 452, 300); face(g, -90, -180, false); face(g, 90, -180, true);
  font(g, 34); g.textAlign = 'left'; const cm = ['Ibu sama Bapak kok kembar? 😭', 'alisnya dicuci pake apa bu', 'bapak kinclong bgt 🤩'];
  cm.forEach((t, i) => { if (f < PHONE + 12 + i * 14) return; g.fillStyle = '#ffffff'; g.beginPath(); g.roundRect(-206, -10 + i * 110, 412, 90, 20); g.fill(); g.fillStyle = '#14101a'; g.fillText(t, -186, 46 + i * 110); });
  g.restore(); };
export const overlayAt = (f, g, T) => {
  const id = shotAt(f).id;
  if (id === 'pov') recUI(g, f, 238);
  sparkle(g, f, NOBROW, 540, 760); sparkle(g, f, PECI, 540, 700);
  if (id === 'akhir') phoneUI(g, f);
  for (const [a, b_, t, fill] of JUDGE) put(g, 540, 360, 0.92, popk(f, a, b_), (p) => T.fxJudge(p, t, fill, '#ff5d8f', f));
  for (const [a, b_, t, hue] of BANNERS) put(g, 540, 300, 1.15, popk(f, a, b_), (p) => T.fxBanner(p, t, hue, '#ffffff', false, f));
  if (f >= CARD) put(g, 540, 300, 1.2, pop(f, CARD), (p) => T.fxRoundCard(p, 'TREN BAREFACE', 'ALISNYA LAGI DICUCI', '#ff4fa0', Math.min(40, f - CARD)));
  if (f < CARD) for (let n = LINES.length - 1; n >= 0; n--) { const [who, a, b] = LINES[n]; if (f < a - 1 || f > b + 10) continue;
    const W = TXT[n].split(' '), wt = W.map((w) => w.replace(/[^A-Z0-9]/g, '').length + 2), tot = wt.reduce((x, y) => x + y, 0); let acc = 0, idx = 0;
    W.forEach((w, k) => { if (f >= a + (b - a) * acc / tot) idx = k; acc += wt[k]; });
    const s0 = Math.floor(idx / 3) * 3, chunk = W.slice(s0, s0 + 3), [hue, nm] = SPK[who], st0 = a + (b - a) * W.slice(0, s0).reduce((x, w) => x + w.replace(/[^A-Z0-9]/g, '').length + 2, 0) / tot;
    put(g, 540, 1430, 1.75, f < 1 ? 1 : pop(f, st0 - 1, 4), (p) => T.fxBigCap(p, chunk, idx - s0, hue, nm, 1)); break; }
};
