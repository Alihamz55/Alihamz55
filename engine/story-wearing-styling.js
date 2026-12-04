// "Asep Wearing vs Styling: Satu Sarung Sekeluarga" (gaya sinematik baru). Format tren "Wearing vs Styling" (formatnya saja).
// Kamar Asep pagi (RX): Asep syuting konten di depan tripod + ring light, sarung jadi jubah -> turban -> ransel (ganti kostum + poof).
// Ibu masuk, ikut-ikutan. Halaman rumah No.17 siang (HR): Ibu catwalk "gaya Paris" (daster + handuk + sendal beda warna), Asep merekam.
// Pak Darman masuk cari sarung, ternyata pakai gorden bunga ruang tamu: "Wearing: gorden. Styling: gorden... diiket."
// Kostum baru: asepKaosOOTD (+ asepOOTDJubah/Turban/Ransel), ibuDasterParis(+Polos), darmanGordenBunga. Opsi baru roman.js: capePlaid, ransel, sarungFloral, shadesUp, sandalL/R.
import { M, camFromKeys, idle, blinkAt, q, clamp, lerp, ramp } from './motion.js';
import { VIS } from './visemes.js';
export const TOTAL = 1550;
const LINES = [['A', 12, 129], ['A', 144, 257], ['I', 269, 367], ['A', 379, 462], ['I', 474, 553], ['I', 574, 804], ['A', 819, 935], ['D', 962, 1051], ['A', 1063, 1137], ['D', 1164, 1294], ['I', 1327, 1387], ['A', 1405, 1509]];
const TXT = ['WEARING: SARUNG. STYLING... SUPERHERO!', 'STYLING DUA: TURBAN. TIGA: RANSEL. HEMAT, EUY!', 'SEP, ITU SARUNG BAPAK. BUAT JUMATAN.', 'BU, INI TREN! ANAK SUNDA LAGI GO INTERNASIONAL!', 'HALAH, IBU JUGA BISA. REKAM!',
  'WEARING: DASTER. STYLING: DASTER, PLUS HANDUK, PLUS SENDAL BEDA WARNA. GAYA PARIS.', 'BU, ITU MAH GAYA ABIS MANDI... BELUM NEMU SENDAL.', 'SEP! SARUNG BAPAK MANA? UDAH MAU JUMATAN!', 'PAK... ITU BAPAK PAKE APA?', 'WEARING: GORDEN. STYLING: GORDEN... DIIKET.', 'PAK! ITU GORDEN RUANG TAMU!', 'WEARING VERSUS STYLING... EDISI SARUNG CUMA SATU.'];
const speaks = (f, who) => LINES.some(([w, a, b]) => w === who && f >= a - 2 && f <= b + 2);
const talk = (f, who, expr) => { if (!speaks(f, who)) return expr; const v = VIS[f] || 'X'; return v !== 'X' ? expr + '_v' + v : expr; };
export const CARD = 1514;
const RUN = 568, DARIN = 925;            // pindah ke halaman; Pak Darman masuk
// pergantian kostum Asep (kamar) dan Ibu (halaman)
const SW1 = 66, SW2 = 168, SW3 = 210, SWI = 640;
const asepOut = (f) => f >= RUN ? 'asepOOTD' : f < SW1 ? 'asepKaosOOTD' : f < SW2 ? 'asepOOTDJubah' : f < SW3 ? 'asepOOTDTurban' : 'asepOOTDRansel';
const ibuOut = (f) => f < RUN ? 'ibuDasterParisPolos' : f < SWI ? 'ibuDasterParisPolos' : 'ibuDasterParis';
const SH = [['hook', 0, 143], ['outfit', 144, 268], ['ibu', 269, RUN - 1], ['runway', RUN, 818], ['asep', 819, 961], ['darman', 962, 1163], ['punch', 1164, 1326], ['marah', 1327, 1404], ['tag', 1405, 1550]];
export const SHOTS = SH.map(([id, a, b]) => ({ id, a, b, light: a < RUN ? 'pagi' : 'siang' }));
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
export const LIGHTS = {
  pagi: { az: 120, el: 40, sky: '#fff4e0', ground: '#5a4a48', hemi: 1.4, sun: '#fff2d8', sunI: 2.6, fog: '#e8e0c8', fogNear: 40, fogFar: 240, skyTop: '#5aa0f0', skyHor: '#fff0d0', sat: 1.12, vig: 0.24, gain: '#fff6e8', shadowExt: 10 },
  siang: { az: 110, el: 55, sky: '#f4f8ff', ground: '#6a5a48', hemi: 1.4, sun: '#fff6e0', sunI: 2.6, fog: '#dce8f4', fogNear: 40, fogFar: 240, skyTop: '#4a90e8', skyHor: '#dff0ff', sat: 1.12, vig: 0.22, gain: '#ffffff', shadowExt: 10 } };
export const lightFor = (S) => ({ ...LIGHTS[S.light] });
const RX = -40, HR = 240, FL = 0.5, SW = 0.53;
const AS = [RX - 0.25, FL, 0.25], TP = [RX - 0.85, FL, 1.9], IBK = [RX + 1.1, FL, -0.15];
const AH = [HR - 1.45, SW, 0.95], IBE = [HR + 0.25, SW, 0.6], DR = [HR + 1.3, SW, 0.85], JM = [HR + 0.05, SW, -0.8];
const ibuX = (f) => lerp(HR + 1.9, IBE[0], M.smooth(clamp((f - RUN) / 150)));            // catwalk pelan ke kiri
const ibuKX = (f) => lerp(RX + 3.0, IBK[0], M.smooth(clamp((f - 255) / 40)));            // Ibu masuk kamar
const darX = (f) => lerp(HR + 3.5, DR[0], M.smooth(clamp((f - DARIN) / 42)));
const K = (pos, look, fov) => ({ pos, look, fov });
const CAMS = {
  hook: [{ f: 0, ...K([AS[0] + 0.2, 1.9, 4.6], [AS[0], 1.95, AS[2]], 44) }, { f: 143, ...K([AS[0] + 0.2, 1.85, 4.1], [AS[0], 1.95, AS[2]], 43) }],
  outfit: [{ f: 0, ...K([AS[0] + 0.15, 1.6, 3.9], [AS[0], 2.0, AS[2]], 42) }, { f: 124, ...K([AS[0] + 0.15, 1.6, 3.6], [AS[0], 2.0, AS[2]], 41) }],       // agak rendah: Asep sok pede
  ibu: [{ f: 0, ...K([RX + 0.4, 2.0, 5.9], [RX + 0.4, 1.9, 0.1], 48) }, { f: 298, ...K([RX + 0.4, 2.0, 5.6], [RX + 0.4, 1.9, 0.1], 48) }],
  runway: [{ f: 0, ...K([HR + 1.2, 1.4, 5.0], [HR + 1.3, 2.0, 0.6], 46) }, { f: 150, ...K([HR + 0.2, 1.4, 4.6], [HR + 0.1, 2.0, 0.6], 44) }, { f: 250, ...K([HR + 0.2, 1.4, 4.3], [HR + 0.15, 2.05, 0.6], 43) }],   // low: Ibu "model"
  asep: [{ f: 0, ...K([HR - 0.6, 2.0, 6.6], [HR - 0.6, 1.95, 0.8], 50) }, { f: 142, ...K([HR - 0.5, 2.0, 6.9], [HR - 0.3, 1.95, 0.8], 50) }],
  darman: [{ f: 0, ...K([HR - 0.2, 2.05, 8.1], [HR - 0.2, 1.95, 0.8], 50) }, { f: 201, ...K([HR - 0.2, 2.0, 7.8], [HR - 0.2, 1.95, 0.8], 50) }],
  punch: [{ f: 0, ...K([DR[0] - 0.1, 1.3, 4.4], [DR[0], 2.05, DR[2]], 42) }, { f: 162, ...K([DR[0] - 0.1, 1.3, 3.9], [DR[0], 2.1, DR[2]], 41) }],        // low angle: Bapak bangga
  marah: [{ f: 0, ...K([IBE[0] + 0.15, 1.8, 3.8], [IBE[0], 2.05, IBE[2]], 41) }, { f: 77, ...K([IBE[0] + 0.15, 1.8, 3.5], [IBE[0], 2.05, IBE[2]], 40) }],
  tag: [{ f: 0, ...K([AH[0] + 0.15, 1.85, 4.0], [AH[0], 2.05, AH[2]], 40) }, { f: 145, ...K([AH[0] + 0.15, 1.85, 3.6], [AH[0], 2.05, AH[2]], 39) }] };
const KICKS = [{ f: 1268, a: 0.045 }];
export const camAt = (f) => { const S = shotAt(f), keys = CAMS[S.id].map((k) => ({ ...k, f: S.a + k.f }));
  const c = camFromKeys(keys, f, { kicks: KICKS, creep: 0 });
  c.pos = [c.pos[0] + q(0.006 * Math.sin(f * 0.043) + 0.003 * Math.sin(f * 0.11), 4), c.pos[1] + q(0.004 * Math.sin(f * 0.057 + 1), 4), c.pos[2]];
  c.flash = 0; return c; };
const dist = (a, b_) => Math.hypot(a[0] - b_[0], a[1] - b_[1], a[2] - b_[2]);
export const dofAt = (f) => { const C = camAt(f), id = shotAt(f).id; return { focus: dist(C.pos, C.look), cinf: ['ibu', 'asep', 'darman'].includes(id) ? 3 : 7 }; };
export const worldAt = (f) => ({ curtain: 1, night: false, dayWin: f < RUN ? 1 : 0, noBig: true, laugh: 0 });

const R = (T, who, o, pos, extra = {}) => ({ key: who + JSON.stringify(o), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], ...extra });
const nod = (f, seed, a = 3) => a * Math.sin(f * 0.07 + seed) + 0.5 * a * Math.sin(f * 0.023 + seed * 2);
const walkBob = (w, a = 0.022) => q(a * (0.5 - 0.5 * Math.cos(4 * Math.PI * w)), 3);
export const actorsAt = (f, T) => {
  const out = [];
  const add = (who, o0, seed, pos, spk, extra = {}) => { const { shake, ...o } = o0, i = idle(f, seed), tl = shake ? q(2.5 * Math.sin(f * 0.9), 1) : 0;
    out.push(R(T, who, { seed, blink: o.blink ?? blinkAt(f, seed), facing: 0, look: 0, ...o, expr: spk ? talk(f, spk, o.expr) : o.expr, bob: q((o.bob || 0) + (o.walk !== undefined ? 0 : i.bob), 3), tilt: q((o.tilt || 0) + i.tilt + tl, 1), headTilt: q((o.headTilt || 0) + i.headTilt + nod(f, seed), 1) }, pos, { ground: pos[1], ...extra })); };
  if (f < RUN) { // kamar: Asep bikin konten
    let L = 'hang', Rr = 'hang', ex = 'neutral';
    if (f < SW1) { L = 'hip'; Rr = 'hip'; ex = 'smug'; }
    else if (f < 144) { L = 'up'; Rr = 'up'; ex = 'laugh'; }
    else if (f < SW3) { L = 'temple'; Rr = 'hip'; ex = 'smug'; }
    else if (f < 269) { L = 'cross'; Rr = 'cross'; ex = 'grin'; }
    else if (f < 379) { L = 'hang'; Rr = 'hang'; ex = 'nervous'; }
    else if (f < 474) { L = 'point'; Rr = 'hip'; ex = 'grin'; }
    else { L = 'hang'; Rr = 'hang'; ex = 'squint'; }
    add(asepOut(f), { L, R: Rr, expr: ex, facing: f >= 269 ? 1 : 0, look: f >= 269 ? 1 : 0 }, 5, AS, 'A');
    if (f >= 255) { const walking = f < 295, w = ((f - 255) / 30) % 1;
      add(ibuOut(f), walking ? { L: 'swing', R: 'swing', walk: w, bob: walkBob(w), expr: 'squint', facing: -1, look: -1 } : { L: f >= 474 ? 'point' : 'hip', R: 'hip', expr: f < 474 ? 'squint' : 'smug', facing: -1, look: -1, headTilt: f >= 474 ? 6 : 0 }, 6, [ibuKX(f), FL, IBK[2]], 'I'); }
    return out; }
  // halaman siang
  const ibWalk = f < RUN + 150, iw = ((f - RUN) / 40) % 1;
  const ibPose = ibWalk ? { L: 'hip', R: 'swing', walk: iw, bob: walkBob(iw, 0.018), expr: 'smug', facing: -1, look: -1, tilt: q(3 * Math.sin(iw * 2 * Math.PI), 1) }
    : f < 819 ? { L: 'hip', R: 'temple', expr: f < 760 ? 'smug' : 'smile_closed', facing: 0, look: 0, headTilt: 8 }
    : f < 962 ? { L: 'hip', R: 'hip', expr: f < 870 ? 'shock' : 'stern', facing: -1, look: -1, shake: f >= 840 && f < 870 ? 1 : 0 }
    : f < 1164 ? { L: 'hip', R: 'hip', expr: 'neutral', facing: 1, look: 1 }
    : f < 1310 ? { L: 'hang', R: 'hang', expr: f < 1280 ? 'squint' : 'shock', facing: 1, look: 1 }
    : f < 1405 ? { L: 'point', R: 'temple', expr: 'shock', facing: 1, look: 1, shake: f < 1387 ? 1 : 0 }
    : { L: 'hip', R: 'hip', expr: 'stern', facing: 1, look: 1 };
  add(ibuOut(f), ibPose, 6, [ibuX(f), SW, IBE[2]], 'I');
  const asP = f < 819 ? { L: 'lift', R: 'hang', expr: f < 700 ? 'neutral' : 'squint', facing: 1, look: 1 }
    : f < 962 ? { L: 'hang', R: 'hang', expr: 'neutral', facing: 1, look: 1 }
    : f < 1063 ? { L: 'hang', R: 'hang', expr: 'nervous', facing: 1, look: 1 }
    : f < 1164 ? { L: 'hang', R: 'hang', expr: 'squint', facing: 1, look: 1, headTilt: -10 }
    : f < 1310 ? { L: 'hang', R: 'hang', expr: f < 1280 ? 'dazed' : 'shock', facing: 1, look: 1 }
    : f < 1405 ? { L: 'temple', R: 'hang', expr: 'dazed', facing: 1, look: 1 }
    : { L: 'hang', R: 'hang', expr: f < 1460 ? 'neutral' : 'sad', facing: 0, look: 0, headTilt: -4 };
  add(asepOut(f), asP, 5, AH, 'A');
  if (f >= DARIN - 2) { const walking = f < DARIN + 40, w = ((f - DARIN) / 26) % 1;
    const dP = walking ? { L: 'swing', R: 'swing', walk: w, bob: walkBob(w), expr: 'nervous', facing: -1, look: -1 }
      : f < 1063 ? { L: 'up', R: 'hang', expr: 'nervous', facing: -1, look: -1, shake: f < 1051 ? 1 : 0 }
      : f < 1164 ? { L: 'hang', R: 'hang', expr: 'neutral', facing: -1, look: -1 }
      : f < 1210 ? { L: 'hip', R: 'hip', expr: 'smug', facing: 0, look: 0 }
      : f < 1327 ? { L: 'hip', R: 'up', expr: f < 1294 ? 'smug' : 'smile_closed', facing: 0, look: 0, headTilt: 6 }
      : { L: 'hang', R: 'hang', expr: 'nervous', facing: -1, look: -1 };
    add('darmanGordenBunga', dP, 7, [darX(f), SW, DR[2]], 'D'); }
  return out;
};
const FXC = (key, draw, pos, s, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: false, order: 9, ...extra });
export const fxAt = (f, T) => { const out = [];
  if (f < RUN) {
    out.push(FXC('tp' + (f % 20), (p) => T.fxTripod(p, f), TP, 0.68, { order: 3 }));
    for (const t0 of [SW1, SW2, SW3]) if (f >= t0 - 3 && f < t0 + 13) { const t = f - t0 + 3; out.push(FXC('sm' + t0 + t, (p) => T.fxSmoke(p, t / 16), [AS[0], 1.4, AS[2] + 0.4], 1.2, { order: 10 })); }
    return out; }
  out.push(FXC('jemur' + (f % 24), (p) => T.fxJemuran(p, 0, f), JM, 1.9, { order: 1 }));
  if (f < 962) out.push(FXC('hpA', (p) => T.fxHPKecil(p, 1), [AH[0] + 0.32, 1.66, AH[2] + 0.2], 0.14));
  if (f >= SWI - 3 && f < SWI + 13) { const t = f - SWI + 3; out.push(FXC('smI' + t, (p) => T.fxSmoke(p, t / 16), [ibuX(f), 1.4, IBE[2] + 0.4], 1.2, { order: 10 })); }
  return out; };

// ---- overlay ----
const pop = (f, a, n = 6) => (f < a ? 0 : q(M.back(clamp((f - a) / n)), 2));
const out_ = (f, b_, n = 5) => q(1 - M.smooth(ramp(f, b_ - n, b_)), 2);
const popk = (f, a, b_) => (f < a || f >= b_ ? 0 : Math.min(pop(f, a), out_(f, b_)));
const SPK = { A: ['#5dff8a', 'ASEP'], I: ['#ff8ac0', 'IBU'], D: ['#ffd27a', 'PAK DARMAN'] };
const put = (g, cx, cy, sc, k, fn) => { if (k <= 0.01) return; g.save(); g.translate(cx, cy); g.scale(sc * k, sc * k); g.translate(-300, -500); fn({ g }); g.restore(); };
const font = (g, px, w = 700) => { g.font = `${w} ${px}px Fredoka, sans-serif`; };
// label tren "WEARING | STYLING" (kiri abu, kanan pink menyala)
const LABEL = [[12, SW1, 'W', 'SARUNG'], [SW1, 144, 'S', 'SUPERHERO'], [SW2, SW3, 'S', 'TURBAN'], [SW3, 268, 'S', 'RANSEL'],
  [574, SWI, 'W', 'DASTER'], [SWI, 818, 'S', 'GAYA PARIS'], [1164, 1236, 'W', 'GORDEN'], [1236, 1326, 'S', 'GORDEN DIIKET']];
const label = (g, f) => { for (const [a, b_, ws, txt] of LABEL) { const k = popk(f, a, b_); if (k <= 0.01) continue;
  g.save(); g.translate(540, 250); g.scale(k, k); font(g, 50); g.textAlign = 'center'; g.textBaseline = 'middle';
  for (const [x, t, on] of [[-170, 'WEARING', ws === 'W'], [170, 'STYLING', ws === 'S']]) {
    g.fillStyle = on ? (ws === 'W' ? '#ffffff' : '#ff4f9a') : 'rgba(20,16,26,0.55)'; g.strokeStyle = '#14101a'; g.lineWidth = 6;
    g.beginPath(); g.roundRect(x - 160, -44, 320, 88, 44); g.fill(); g.stroke();
    g.fillStyle = on ? (ws === 'W' ? '#14101a' : '#ffffff') : 'rgba(255,255,255,0.55)'; g.fillText(t, x, 2); }
  font(g, 46); g.lineWidth = 10; g.strokeStyle = '#14101a'; g.strokeText('✦ ' + txt + ' ✦', 0, 92); g.fillStyle = '#ffe14a'; g.fillText('✦ ' + txt + ' ✦', 0, 92); g.restore(); } };
// penghitung outfit Asep (pojok kanan atas)
const counter = (g, f) => { if (f < 12 || f >= 268) return; const n = f < SW1 ? 1 : f < SW2 ? 2 : f < SW3 ? 3 : 4, seg = [12, SW1, SW2, SW3][n - 1], k = pop(f, seg, 8);
  g.save(); g.translate(920, 420); g.scale(k, k); g.fillStyle = '#fff8e8'; g.strokeStyle = '#14101a'; g.lineWidth = 6; g.beginPath(); g.roundRect(-120, -60, 240, 120, 24); g.fill(); g.stroke();
  font(g, 30); g.textAlign = 'center'; g.fillStyle = '#7a6a5a'; g.fillText('OUTFIT KE-', 0, -14); font(g, 58); g.fillStyle = '#ff4f9a'; g.fillText(String(n), 0, 42); g.restore(); };
// REC di HP Asep (halaman)
const rec = (g, f) => { if (f < 600 || f >= 962) return; g.save(); g.globalAlpha = 0.5 + 0.5 * (Math.floor(f / 15) % 2); g.fillStyle = '#ff3040'; g.beginPath(); g.arc(80, 420, 16, 0, 7); g.fill();
  g.globalAlpha = 1; font(g, 40); g.fillStyle = '#ffffff'; g.strokeStyle = '#14101a'; g.lineWidth = 7; g.strokeText('REC', 108, 434); g.fillText('REC', 108, 434); g.restore(); };
const JUDGE = [[1330, 1402, 'GORDEN RUANG TAMU!', '#ffe14a', 330]];
export const overlayAt = (f, g, T) => {
  label(g, f); counter(g, f); rec(g, f);
  for (const [a, b_, t, fill, y] of JUDGE) put(g, 540, y, 0.7, popk(f, a, b_), (p) => T.fxJudge(p, t, fill, '#ff5d8f', f));
  if (f >= CARD) { g.fillStyle = '#1d1d26'; g.fillRect(0, 0, 1080, 1920); put(g, 540, 820, 1.2, pop(f, CARD), (p) => T.fxRoundCard(p, '1 SARUNG, 3 ORANG', 'GORDEN: 0', '#ff4f9a', 40)); }
  if (f < CARD) for (let n = LINES.length - 1; n >= 0; n--) { const [who, a, b] = LINES[n]; if (f < a - 1 || f > b + 10) continue;
    const W = TXT[n].split(' '), wt = W.map((w) => w.replace(/[^A-Z0-9]/g, '').length + 2), tot = wt.reduce((x, y) => x + y, 0); let acc = 0, idx = 0;
    W.forEach((w, k) => { if (f >= a + (b - a) * acc / tot) idx = k; acc += wt[k]; });
    const [hue, nm] = SPK[who];
    const s0 = Math.floor(idx / 3) * 3, chunk = W.slice(s0, s0 + 3), st0 = a + (b - a) * W.slice(0, s0).reduce((x, w) => x + w.replace(/[^A-Z0-9]/g, '').length + 2, 0) / tot;
    put(g, 540, 1430, 1.75, f < 1 ? 1 : pop(f, st0 - 1, 4), (p) => T.fxBigCap(p, chunk, idx - s0, hue, nm, 1)); break; }
};
