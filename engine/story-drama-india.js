// "Ibu Demam Drama India: Kucek-Kucek Hota Hai" (gaya sinematik baru) -- Ibu habis nonton drama India: tiap kaget kamera zoom 3x (DHAN! DHAN! DHAN!), kipas angin
// diarahkan ke kerudung, Asep disuruh lari slow-motion di halaman jemuran (lagu pengguna potongan A). "Kuch kuch hota hai, Asep..." -> Pak Darman salah dengar "kucek-kucek"
// dan menyodorkan 2 ember cucian. "Romantis itu... nyuci berdua." -> Ibu & Bapak joget mengucek di jemuran (lagu potongan B). Callback: DHAN 3x ke muka Asep.
// Latar: dapur pagi (480), halaman jemuran rumah No.17 (240) siang normal <-> "mode Bollywood" (cahaya pink-oranye, kelopak bunga, lirik + terjemahan).
// Kostum baru: asepKurtaRompi, ibuSelendangBollywood, darmanHandukCucian. FX baru: fxKipasAngin, fxBajuCucian. LIRIK=false untuk versi tanpa lagu.
import { M, camFromKeys, idle, blinkAt, q, clamp, lerp, ramp } from './motion.js';
import { VIS } from './visemes.js';
const LIRIK = true;
export const TOTAL = 1474;
const LINES = [['I', 12, 79], ['A', 106, 199], ['I', 211, 381], ['A', 393, 449], ['I', 461, 568], ['A', 649, 756], ['I', 770, 826], ['D', 854, 987], ['I', 1017, 1082], ['D', 1094, 1187], ['A', 1344, 1429]];
const TXT = ['SAYURNYA... GOSONG?!', 'BU, KOK TIAP IBU KAGET... KAMERANYA ZOOM TIGA KALI?', 'IBU SEMALEM NONTON DRAMA INDIA, SEP. SEKARANG HIDUP IBU... PENUH PERASAAN.', 'ITU KIPAS ANGIN KAMAR SAYA, BU!', 'DIAM. SEKARANG KAMU LARI KE IBU... PELAN-PELAN.',
  'BU... INI... CAPEK... BANGET...', 'KUCH KUCH HOTA HAI, ASEP...', 'KUCEK-KUCEK APA? YA UDAH, SEKALIAN. INI CUCIAN DUA EMBER.', 'PAK! INI ADEGAN ROMANTIS!', 'ROMANTIS ITU... NYUCI BERDUA.', 'CUCIANNYA BERES... HATI SAYA YANG BELUM.'];
const speaks = (f, who) => LINES.some(([w, a, b]) => w === who && f >= a - 2 && f <= b + 2);
const talk = (f, who, expr) => { if (!speaks(f, who)) return expr; const v = VIS[f] || 'X'; return v !== 'X' ? expr + '_v' + v : expr; };
export const CARD = 1460;
const LARI = 572, SA = 578, SAE = 737, DAR = 851, SB = 1198, SBE = 1366, ASEPCU = 1341;
const bolly = (f) => (f >= LARI && f < DAR) || (f >= SB && f < CARD);
const SH = [['hook', 0, 105], ['dapur', 106, 460], ['diam', 461, LARI - 1], ['lari', LARI, 760], ['kuch', 761, DAR - 1], ['darman', DAR, SB - 1], ['joget', SB, ASEPCU - 1], ['asepcu', ASEPCU, 1474]];
export const SHOTS = SH.map(([id, a, b]) => ({ id, a, b, light: a < LARI ? 'pagi' : (['lari', 'kuch', 'joget', 'asepcu'].includes(id) ? 'bolly' : 'siang') }));
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
export const LIGHTS = {
  pagi: { az: 120, el: 40, sky: '#fff4e0', ground: '#5a4a48', hemi: 1.35, sun: '#fff2d8', sunI: 2.4, fog: '#e8e0c8', fogNear: 40, fogFar: 200, skyTop: '#5aa0f0', skyHor: '#fff0d0', sat: 1.1, vig: 0.26, gain: '#fff6e8', shadowExt: 9 },
  siang: { az: 110, el: 55, sky: '#f4f8ff', ground: '#6a5a48', hemi: 1.4, sun: '#fff6e0', sunI: 2.6, fog: '#dce8f4', fogNear: 40, fogFar: 240, skyTop: '#4a90e8', skyHor: '#dff0ff', sat: 1.12, vig: 0.22, gain: '#ffffff', shadowExt: 10 },
  bolly: { az: 200, el: 25, sky: '#ffc8e0', ground: '#7a3a5a', hemi: 1.4, sun: '#ffb070', sunI: 2.6, fog: '#ffb8d0', fogNear: 20, fogFar: 120, skyTop: '#ff7ab0', skyHor: '#ffd890', sat: 1.25, vig: 0.35, gain: '#fff0f4', shadowExt: 10 } };
export const lightFor = (S) => ({ ...LIGHTS[S.light] });
const KX = 480, HR = 240, FL = 0.5, SW = 0.53;
const IBD = [KX - 0.75, FL, -0.85], ASD = [KX + 0.45, FL, -0.45], KIP = [KX - 1.75, FL, -0.55];
const IBJ = [HR + 0.6, SW, 0.8], JM = [HR + 0.05, SW, -0.7];
const K = (pos, look, fov) => ({ pos, look, fov });
const CAMS = {
  hook: [{ f: 0, ...K([IBD[0] + 0.1, 1.5, 3.4], [IBD[0], 2.05, IBD[2]], 40) }, { f: 105, ...K([IBD[0] + 0.1, 1.5, 3.2], [IBD[0], 2.05, IBD[2]], 40) }],
  dapur: [{ f: 0, ...K([KX - 0.3, 2.0, 5.0], [KX - 0.35, 1.95, -0.6], 48) }, { f: 354, ...K([KX - 0.3, 2.0, 4.4], [KX - 0.35, 1.95, -0.6], 46) }],
  diam: [{ f: 0, ...K([IBD[0] + 0.15, 1.35, 3.5], [IBD[0], 2.1, IBD[2]], 40) }, { f: 110, ...K([IBD[0] + 0.15, 1.35, 3.1], [IBD[0], 2.1, IBD[2]], 39) }],      // low angle: Ibu berkuasa
  lari: [{ f: 0, ...K([HR - 1.4, 2.0, 7.0], [HR - 1.3, 1.95, 0.5], 52) }, { f: 188, ...K([HR + 0.2, 2.0, 6.4], [HR + 0.2, 1.95, 0.5], 50) }],
  kuch: [{ f: 0, ...K([IBJ[0] - 0.1, 1.4, 4.0], [IBJ[0], 2.15, IBJ[2]], 40) }, { f: 89, ...K([IBJ[0] - 0.1, 1.4, 3.5], [IBJ[0], 2.15, IBJ[2]], 39) }],
  darman: [{ f: 0, ...K([HR + 0.6, 2.0, 7.2], [HR + 0.6, 1.95, 0.6], 50) }, { f: 346, ...K([HR + 0.6, 2.0, 6.7], [HR + 0.6, 1.95, 0.6], 49) }],
  joget: [{ f: 0, ...K([HR + 0.0, 2.1, 7.4], [HR + 0.0, 1.95, 0.3], 52) }, { f: 142, ...K([HR + 0.0, 2.05, 6.9], [HR + 0.0, 1.95, 0.3], 51) }],
  asepcu: [{ f: 0, ...K([HR - 1.25, 1.85, 3.8], [HR - 1.3, 2.05, 0.9], 40) }, { f: 133, ...K([HR - 1.25, 1.85, 3.4], [HR - 1.3, 2.05, 0.9], 39) }] };
const DHAN = [[66, 76, 86], [1430, 1440, 1450]];
const dhanK = (f) => { for (const hs of DHAN) if (f >= hs[0] && f < hs[2] + 16) return hs.filter((h) => f >= h).length; return 0; };
const KICKS = [{ f: 880, a: 0.045 }];
export const camAt = (f) => { const S = shotAt(f), keys = CAMS[S.id].map((k) => ({ ...k, f: S.a + k.f }));
  const c = camFromKeys(keys, f, { kicks: KICKS, creep: 0 });
  c.pos = [c.pos[0] + q(0.006 * Math.sin(f * 0.043) + 0.003 * Math.sin(f * 0.11), 4), c.pos[1] + q(0.004 * Math.sin(f * 0.057 + 1), 4), c.pos[2]];
  const k = dhanK(f); if (k) c.fov = q(c.fov * Math.pow(0.78, k), 2);            // zoom 3x gaya drama India
  c.flash = 0; return c; };
const dist = (a, b_) => Math.hypot(a[0] - b_[0], a[1] - b_[1], a[2] - b_[2]);
export const dofAt = (f) => { const C = camAt(f), id = shotAt(f).id; return { focus: dist(C.pos, C.look), cinf: ['dapur', 'lari', 'darman', 'joget'].includes(id) ? 3 : 7 }; };
export const worldAt = (f) => ({ curtain: 1, night: false, noBig: true, laugh: 0 });

const R = (T, who, o, pos, extra = {}) => ({ key: who + JSON.stringify(o), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], ...extra });
const nod = (f, seed, a = 3) => a * Math.sin(f * 0.07 + seed) + 0.5 * a * Math.sin(f * 0.023 + seed * 2);
const ASEP = 'asepKurtaRompi', IBU = 'ibuSelendangBollywood', DM = 'darmanHandukCucian';
const walkBob = (w, a = 0.022) => q(a * (0.5 - 0.5 * Math.cos(4 * Math.PI * w)), 3);
// Asep lari slow-motion (SA..760) dari kiri ke arah Ibu
const asepLari = (f) => { const u = clamp((f - SA) / (760 - SA)); return lerp(HR - 3.4, HR - 0.45, u); };
const darX = (f) => lerp(HR + 3.4, HR + 1.65, M.smooth(clamp((f - DAR + 25) / 45)));
export const actorsAt = (f, T) => {
  const out = [];
  const add = (who, o0, seed, pos, spk, extra = {}) => { const { shake, ...o } = o0, i = idle(f, seed), tl = shake ? q(2.5 * Math.sin(f * 0.9), 1) : 0;
    out.push(R(T, who, { seed, blink: o.blink ?? blinkAt(f, seed), facing: 0, look: 0, ...o, expr: spk ? talk(f, spk, o.expr) : o.expr, bob: q((o.bob || 0) + (o.walk !== undefined ? 0 : i.bob), 3), tilt: q((o.tilt || 0) + i.tilt + tl, 1), headTilt: q((o.headTilt || 0) + i.headTilt + nod(f, seed), 1) }, pos, { ground: pos[1], ...extra })); };
  if (f < LARI) { // dapur pagi
    const ie = f < 40 ? 'neutral' : f < 100 ? 'shock' : f < 211 ? 'sad' : f < 393 ? 'smile_closed' : f < 461 ? 'smug' : 'stern';
    const iL = f >= 40 && f < 100 ? 'temple' : f >= 211 && f < 393 ? 'cheek' : f >= 461 ? 'point' : 'hip';
    add(IBU, { L: iL, R: f >= 40 && f < 100 ? 'temple' : f >= 211 && f < 393 ? 'up' : 'hip', expr: ie, facing: f < 40 ? -1 : 1, look: f < 40 ? -1 : 1, headTilt: f >= 211 && f < 393 ? 8 * Math.sin(f * 0.05) : 0 }, 6, IBD, 'I');
    const ae = f < 100 ? 'neutral' : f < 211 ? 'squint' : f < 393 ? 'dazed' : f < 461 ? 'shock' : 'nervous';
    add(ASEP, { L: f >= 393 && f < 461 ? 'point' : 'hang', R: 'hang', expr: ae, facing: -1, look: -1, shake: f >= 393 && f < 449 ? 1 : 0 }, 5, ASD, 'A');
    return out; }
  if (f < DAR) { // lari slow-mo + "kuch kuch hota hai"
    const run = f >= SA && f < 760;
    if (run) { const w = ((f - SA) / 56) % 1; add(ASEP, { L: 'swing', R: 'swing', walk: w, bob: walkBob(w, 0.03), expr: f < 649 ? 'grin' : 'pained', facing: 1, look: 1, stride: 22 }, 5, [asepLari(f), SW, 0.95], 'A'); }
    else add(ASEP, { L: f < SA ? 'hang' : 'belly', R: f < SA ? 'hang' : 'hang', expr: f < SA ? 'nervous' : 'pained', facing: 1, look: 1, headTilt: f >= 760 ? -8 : 0 }, 5, [f < SA ? HR - 3.4 : HR - 0.45, SW, 0.95], 'A');
    add(IBU, { L: 'up', R: 'up', expr: f < 770 ? 'smile_closed' : 'smile', facing: -1, look: -1, headTilt: 6 }, 6, IBJ, 'I');
    return out; }
  if (f < SB) { // Pak Darman masuk bawa 2 ember (cahaya normal)
    const walking = f < DAR + 20;
    add(ASEP, { L: 'belly', R: 'hang', expr: f < 880 ? 'dazed' : 'shock', facing: 1, look: 1 }, 5, [HR - 0.45, SW, 0.95], 'A');
    const ie = f < 880 ? 'smile' : f < 1017 ? 'shock' : f < 1094 ? 'stern' : f < 1150 ? 'neutral' : 'cry';
    add(IBU, { L: f < 870 ? 'up' : f >= 1017 && f < 1082 ? 'point' : 'hip', R: f < 870 ? 'up' : 'hip', expr: ie, facing: 1, look: 1, shake: f >= 1017 && f < 1082 ? 1 : 0 }, 6, IBJ, 'I');
    if (walking) { const w = ((f - DAR + 25) / 34) % 1; add(DM, { L: 'swing', R: 'swing', walk: w, bob: walkBob(w), expr: 'neutral', facing: -1, look: -1 }, 7, [darX(f), SW, 0.85], 'D'); }
    else add(DM, { L: f >= 1094 ? 'cheek' : 'hang', R: f >= 940 && f < 990 ? 'point' : 'hang', expr: f < 1094 ? 'neutral' : 'smile_closed', facing: -1, look: -1, headTilt: f >= 1094 ? 6 : 0 }, 7, [darX(f), SW, 0.85], 'D');
    return out; }
  // joget mengucek di jemuran (lagu B) + Asep close-up penutup
  const ph = (f - SB) * 0.09, sw = Math.sin(ph);
  add(IBU, { L: 'lift', R: sw > 0 ? 'up' : 'lift', expr: 'smile_closed', facing: sw > 0 ? 1 : -1, look: 1, tilt: q(6 * sw, 1), bob: q(0.02 * Math.abs(Math.sin(ph * 2)), 3) }, 6, [HR - 0.1 + 0.3 * sw, SW, 0.7], 'I');
  add(DM, { L: sw < 0 ? 'up' : 'lift', R: 'lift', expr: 'smile_closed', facing: sw > 0 ? -1 : 1, look: -1, tilt: q(-6 * sw, 1), bob: q(0.02 * Math.abs(Math.cos(ph * 2)), 3) }, 7, [HR + 1.0 - 0.3 * sw, SW, 0.75], 'D');
  add(ASEP, { L: 'hang', R: 'hang', expr: f < ASEPCU ? 'dazed' : 'sad', facing: 0, look: f < ASEPCU ? 1 : 0, headTilt: f >= ASEPCU ? -5 : 0 }, 5, [HR - 1.3, SW, 0.9], 'A');
  return out;
};
const FXC = (key, draw, pos, s, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: false, order: 9, ...extra });
export const fxAt = (f, T) => { const out = [];
  if (f < LARI) {
    out.push(FXC('panci', (p) => T.fxPanciMini(p), [KX - 1.3, 1.55, -1.6], 0.42, { order: 5 }));
    if (f < 230) out.push(FXC('sm' + Math.floor(f / 2) % 30, (p) => T.fxSmoke(p, Math.floor(f / 2)), [KX - 1.3, 1.85, -1.55], 0.6, { order: 5 }));
    if (f >= 200) out.push(FXC('kipas', (p) => T.fxKipasAngin(p, f, 1), KIP, 1.35, { order: 6 }));
    return out; }
  out.push(FXC('jemur' + (f % 24), (p) => T.fxJemuran(p, 0, f), JM, 1.9, { order: 1 }));
  if (f >= DAR - 25 && f < SB) { const dx = darX(f), held = f < DAR + 20;
    for (const sd of [-1, 1]) out.push(FXC('ember' + sd, (p) => T.fxEmber(p), [dx + sd * 0.42, held ? SW + 0.35 : SW, 0.95], 0.55)); }
  if (f >= SB && f < ASEPCU + 20) { const ph = (f - SB) * 0.09, sw = Math.sin(ph);
    out.push(FXC('bajuI', (p) => T.fxBajuCucian(p, '#4aa0d8', f * 0.3), [HR - 0.1 + 0.3 * sw + 0.32, 1.55, 0.85], 0.4));
    out.push(FXC('bajuD', (p) => T.fxBajuCucian(p, '#f2b632', f * 0.3 + 2), [HR + 1.0 - 0.3 * sw - 0.32, 1.55, 0.9], 0.4));
    out.push(FXC('ember', (p) => T.fxEmber(p), [HR + 0.45, SW, 1.15], 0.5)); }
  return out; };

// ---- overlay ----
const pop = (f, a, n = 6) => (f < a ? 0 : q(M.back(clamp((f - a) / n)), 2));
const out_ = (f, b_, n = 5) => q(1 - M.smooth(ramp(f, b_ - n, b_)), 2);
const popk = (f, a, b_) => (f < a || f >= b_ ? 0 : Math.min(pop(f, a), out_(f, b_)));
const JUDGE = [[880, 960, 'KUCEK-KUCEK?!', '#ffe14a', 470], [1150, 1196, 'NYUCI BERDUA', '#ff8ac0', 470]];
const SPK = { A: ['#5dff8a', 'ASEP'], I: ['#ff8ac0', 'IBU'], D: ['#9ad8ff', 'PAK DARMAN'] };
const LIRIKS = [[SA, 660, 'Tum paas aaye~', 'Kau datang mendekat'], [660, SAE + 6, 'yun muskuraye~', 'sembari tersenyum'], [SB, 1282, 'Kya karun haaye~', 'Apa yang harus kulakukan?'], [1282, SBE + 6, 'kuch kuch hota hai~', 'Ada sesuatu yang sudah terjadi']];
const put = (g, cx, cy, sc, k, fn) => { if (k <= 0.01) return; g.save(); g.translate(cx, cy); g.scale(sc * k, sc * k); g.translate(-300, -500); fn({ g }); g.restore(); };
const font = (g, px, w = 700) => { g.font = `${w} ${px}px Fredoka, sans-serif`; };
// kelopak bunga berjatuhan (mode Bollywood)
const kelopak = (g, f) => { if (!bolly(f)) return; g.save();
  for (let i = 0; i < 46; i++) { const sp = 2.2 + (i % 5) * 0.6, x = (i * 173 + 60 * Math.sin(f * 0.03 + i)) % 1080, y = ((i * 311 + f * sp * 3) % 2100) - 90, a = f * 0.05 + i;
    g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = ['#ff6fa8', '#ffd84a', '#ff9a3a', '#ffffff'][i % 4]; g.globalAlpha = 0.9; g.beginPath(); g.ellipse(0, 0, 14, 8, 0, 0, 7); g.fill(); g.restore(); }
  g.restore(); };
// teks DHAN! tiap zoom
const dhan = (g, f) => { for (const hs of DHAN) hs.forEach((h, k) => { if (f >= h && f < h + 9) { const s = 1 + (f - h) * 0.06, al = 1 - (f - h) / 9;
  g.save(); g.globalAlpha = al; g.translate(540, 560 + k * 40); g.scale(s, s); g.rotate(-0.08 + k * 0.08); font(g, 150); g.textAlign = 'center'; g.textBaseline = 'middle';
  g.lineWidth = 16; g.strokeStyle = '#14101a'; g.strokeText('DHAN!', 0, 0); g.fillStyle = ['#ffe14a', '#ff9a3a', '#ff4a5a'][k]; g.fillText('DHAN!', 0, 0); g.restore();
  g.save(); g.globalAlpha = 0.35 * al; g.fillStyle = '#ff3050'; g.fillRect(0, 0, 1080, 1920); g.restore(); } }); };
// kartu lirik (lagu pengguna) di atas
const lirik = (g, f) => { if (!LIRIK) return; for (const [a, b_, hi, id] of LIRIKS) { const k = popk(f, a, b_); if (k <= 0.01) continue;
  g.save(); g.translate(540, 330); g.scale(k, k);
  g.fillStyle = 'rgba(40,8,30,0.72)'; g.strokeStyle = '#ffd84a'; g.lineWidth = 6; g.beginPath(); g.roundRect(-430, -95, 860, 190, 40); g.fill(); g.stroke();
  font(g, 68); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 10; g.strokeStyle = '#14101a'; g.strokeText('♪ ' + hi + ' ♪', 0, -28); g.fillStyle = '#ffd84a'; g.fillText('♪ ' + hi + ' ♪', 0, -28);
  font(g, 40, 500); g.fillStyle = '#ffffff'; g.fillText(id, 0, 48); g.restore(); } };
export const overlayAt = (f, g, T) => {
  kelopak(g, f);
  if (f >= SA && f < 760) { font(g, 40); g.save(); g.textAlign = 'left'; g.fillStyle = '#ffffff'; g.strokeStyle = '#14101a'; g.lineWidth = 8; g.strokeText('▶ SLOW MOTION 0.25x', 50, 520); g.fillText('▶ SLOW MOTION 0.25x', 50, 520); g.restore(); }
  lirik(g, f); dhan(g, f);
  if (f < 106) put(g, 420, 165, 1.15, popk(f, 0, 106), (p) => T.fxBanner(p, 'IBU HABIS NONTON DRAMA INDIA', '#c8203a', '#ffffff', false, f));
  for (const [a, b_, t, fill, y] of JUDGE) put(g, 540, y, 0.66, popk(f, a, b_), (p) => T.fxJudge(p, t, fill, '#ff5d8f', f));
  if (f >= CARD) { g.fillStyle = '#3a0a24'; g.fillRect(0, 0, 1080, 1920); put(g, 540, 820, 1.2, pop(f, CARD), (p) => T.fxRoundCard(p, 'KUCEK-KUCEK HOTA HAI', 'ROMANTIS = NYUCI BERDUA', '#ffb03a', Math.min(40, f - CARD))); }
  if (f < CARD) for (let n = LINES.length - 1; n >= 0; n--) { const [who, a, b] = LINES[n]; if (f < a - 1 || f > b + 10) continue;
    const W = TXT[n].split(' '), wt = W.map((w) => w.replace(/[^A-Z0-9]/g, '').length + 2), tot = wt.reduce((x, y) => x + y, 0); let acc = 0, idx = 0;
    W.forEach((w, k) => { if (f >= a + (b - a) * acc / tot) idx = k; acc += wt[k]; });
    const [hue, nm] = SPK[who];
    const s0 = Math.floor(idx / 3) * 3, chunk = W.slice(s0, s0 + 3), st0 = a + (b - a) * W.slice(0, s0).reduce((x, w) => x + w.replace(/[^A-Z0-9]/g, '').length + 2, 0) / tot;
    put(g, 540, 1430, 1.75, f < 1 ? 1 : pop(f, st0 - 1, 4), (p) => T.fxBigCap(p, chunk, idx - s0, hue, nm, 1)); break; }
};
