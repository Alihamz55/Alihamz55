// "Tipisin Dikit, Kang" (gaya sinematik baru) -- Asep minta potong "kayak oppa Korea, tipisin dikit" ke Mang Ujang (tukang cabai yang nyambi cukur).
// Rambut Asep makin habis (jambul -> spiky -> mohawk -> cepak) tanpa Asep sadar (kursi membelakangi cermin), lalu kursi diputar: "Gaya oppa... ronda."
// Callback: di rumah Ibu bilang mirip Bapak waktu muda, Pak Darman datang dengan potongan sama persis: "potong satu kepala, gratis satu".
// Latar BARU: pangkas rambut (x=840) sore hujan deras (jendela hujan, tiang spiral berputar, neon); teras rumah No.17 (240) malam habis hujan (genangan, gerimis).
// Kostum baru: asepRaglanCukur (kaos raglan kuning + kain cukur biru bergaris), asepRaglanBasah, ujangTukangCukur (rompi + sisir), darmanPoloCepak, ibuDasterBatikMalam.
// FX baru: fxKursiCukurDepan, fxMesinCukur, fxRambutJatuh; opsi outfit baru barberCape (+opts.clippings / opts.noCape), barberVest.
import { M, camFromKeys, idle, blinkAt, q, clamp, lerp, ramp } from './motion.js';
import { VIS } from './visemes.js';
export const TOTAL = 1461;
const LINES = [['A', 12, 91], ['U', 103, 204], ['A', 216, 300], ['U', 333, 388], ['A', 402, 467], ['U', 479, 649], ['A', 662, 737], ['U', 766, 857], ['I', 897, 1009], ['A', 1021, 1146], ['D', 1170, 1246], ['D', 1261, 1413]];
const TXT = ['KANG, POTONG KAYAK OPPA KOREA. TIPISIN DIKIT AJA, YA.', 'SIAP, A. SAYA MAH TIAP HARI MOTONGIN CABAI. GAMPANG.', 'CABAI?! KANG, INI KEPALA, BUKAN SAMBEL!', 'WADUH. KEDORONG DIKIT.', 'DIKITNYA TEH BERAPA SENTI, KANG?',
  'TENANG. KANAN SAYA RATAIN... KIRI SAYA RATAIN... BIAR ADIL.', 'KANG... KOK KEPALA SAYA KERASA DINGIN, YA?', 'NAH. GAYA OPPA... RONDA.', 'YA AMPUN, SEP! KAMU MIRIP BAPAK WAKTU MUDA!', 'BU, SAYA MINTANYA KAYAK OPPA KOREA...',
  'LHO, SEP. KAMU KE UJANG JUGA?', 'KATANYA PROMO: POTONG SATU KEPALA... GRATIS SATU.'];
const speaks = (f, who) => LINES.some(([w, a, b]) => w === who && f >= a - 2 && f <= b + 2);
const talk = (f, who, expr) => { if (!speaks(f, who)) return expr; const v = VIS[f] || 'X'; return v !== 'X' ? expr + '_v' + v : expr; };
export const CARD = 1424;
const RUMAH = 870, BAPAK = 1150;
const SH = [['hook', 0, 100], ['wide', 101, 300], ['bzz', 301, 400], ['dua', 401, 649], ['dingin', 650, 765], ['cermin', 766, RUMAH - 1], ['teras', RUMAH, BAPAK - 1], ['bapak', BAPAK, 1461]];
export const SHOTS = SH.map(([id, a, b]) => ({ id, a, b, light: a >= RUMAH ? 'malam' : 'hujan' }));
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
export const LIGHTS = {
  hujan: { az: 100, el: 55, sky: '#dfe8ee', ground: '#4a4a50', hemi: 1.25, sun: '#e8f0ff', sunI: 1.3, fog: '#8a98a6', fogNear: 30, fogFar: 160, skyTop: '#4a5868', skyHor: '#8a98a6', sat: 1.0, vig: 0.32, gain: '#f2f8ff', shadowExt: 9 },
  malam: { az: 60, el: 40, sky: '#8a98c8', ground: '#1a2030', hemi: 0.95, sun: '#ffd8a0', sunI: 1.5, fog: '#141c34', fogNear: 25, fogFar: 120, skyTop: '#050a1e', skyHor: '#1c2a4a', sat: 1.05, vig: 0.45, gain: '#e8ecff', shadowExt: 10 } };
export const lightFor = (S) => ({ ...LIGHTS[S.light] });
const BBX = 840, HR = 240, FL = 0.5, SW = 0.53, SINK = 0.2;
const AS = [BBX, FL - SINK, -0.15], UJ = [BBX + 0.85, FL, -0.5];
const IR = [HR + 0.35, SW, 0.85];
const K = (pos, look, fov) => ({ pos, look, fov });
const CAMS = {
  hook: [{ f: 0, ...K([BBX + 0.15, 1.75, 3.0], [BBX + 0.15, 1.85, -0.15], 40) }, { f: 100, ...K([BBX + 0.15, 1.75, 2.6], [BBX + 0.15, 1.85, -0.15], 39) }],
  wide: [{ f: 0, ...K([BBX - 0.7, 2.2, 6.6], [BBX - 0.7, 2.05, -0.6], 54) }, { f: 199, ...K([BBX - 0.55, 2.15, 6.0], [BBX - 0.55, 2.05, -0.6], 52) }],
  bzz: [{ f: 0, ...K([BBX + 0.3, 2.7, 2.7], [BBX + 0.2, 1.8, -0.15], 40) }, { f: 99, ...K([BBX + 0.3, 2.65, 2.45], [BBX + 0.2, 1.8, -0.15], 39) }],            // high angle: Asep kasihan
  dua: [{ f: 0, ...K([BBX + 0.45, 1.85, 4.4], [BBX + 0.45, 1.9, -0.3], 44) }, { f: 248, ...K([BBX + 0.45, 1.85, 3.8], [BBX + 0.45, 1.9, -0.3], 42) }],
  dingin: [{ f: 0, ...K([BBX + 0.05, 2.7, 2.6], [BBX + 0.05, 1.75, -0.15], 40) }, { f: 115, ...K([BBX + 0.05, 2.65, 2.35], [BBX + 0.05, 1.75, -0.15], 39) }],
  cermin: [{ f: 0, ...K([BBX + 0.25, 1.85, 3.5], [BBX + 0.25, 1.9, -0.2], 42) }, { f: 60, ...K([BBX + 0.25, 1.85, 3.1], [BBX + 0.2, 1.88, -0.2], 41) }, { f: 103, ...K([BBX + 0.2, 1.85, 2.9], [BBX + 0.15, 1.88, -0.2], 40) }],
  teras: [{ f: 0, ...K([HR - 0.6, 1.6, 6.0], [HR - 0.6, 1.95, 0.6], 50) }, { f: 279, ...K([HR - 0.3, 1.6, 5.4], [HR - 0.25, 2.0, 0.7], 48) }],      // low, malam basah
  bapak: [{ f: 0, ...K([HR + 0.3, 1.9, 6.2], [HR + 0.3, 1.95, 0.6], 50) }, { f: 150, ...K([HR + 0.3, 1.9, 5.8], [HR + 0.3, 1.95, 0.7], 52) }, { f: 311, ...K([HR + 0.3, 1.9, 5.5], [HR + 0.3, 1.95, 0.7], 51) }] };
const KICKS = [{ f: 842, a: 0.045 }];
export const camAt = (f) => { const S = shotAt(f), keys = CAMS[S.id].map((k) => ({ ...k, f: S.a + k.f }));
  const c = camFromKeys(keys, f, { kicks: KICKS, creep: 0 });
  c.pos = [c.pos[0] + q(0.006 * Math.sin(f * 0.043) + 0.003 * Math.sin(f * 0.11), 4), c.pos[1] + q(0.004 * Math.sin(f * 0.057 + 1), 4), c.pos[2]];
  c.flash = 0; return c; };
const dist = (a, b_) => Math.hypot(a[0] - b_[0], a[1] - b_[1], a[2] - b_[2]);
export const dofAt = (f) => { const C = camAt(f), id = shotAt(f).id; return { focus: dist(C.pos, C.look), cinf: ['wide', 'dua', 'teras', 'bapak'].includes(id) ? 3 : 7 }; };
export const worldAt = (f) => ({ curtain: 1, night: f >= RUMAH, noBig: true, laugh: 0, wet: f >= RUMAH ? 1 : 0 });

// rambut Asep: jambul -> spiky (kedorong) -> mohawk (kanan & kiri diratain) -> cepak ("biar adil")
const hairAt = (f) => (f < 318 ? 'jambul' : f < 596 ? 'spiky' : f < 640 ? 'mohawk' : 'cepak');
const sisa = (f) => (f < 318 ? 100 : f < 545 ? 70 : f < 596 ? 45 : f < 640 ? 25 : 5);
const R = (T, who, o, pos, extra = {}) => ({ key: who + JSON.stringify(o), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], ...extra });
const nod = (f, seed, a = 3) => a * Math.sin(f * 0.07 + seed) + 0.5 * a * Math.sin(f * 0.023 + seed * 2);
const ASEP = 'asepRaglanCukur', ASEP2 = 'asepRaglanBasah', UJANG = 'ujangTukangCukur', DAR = 'darmanPoloCepak', IBU = 'ibuDasterBatikMalam';
const walkBob = (w) => q(0.022 * (0.5 - 0.5 * Math.cos(4 * Math.PI * w)), 3);
const asPose = (f) => {
  if (f < 101) return { expr: f < 92 ? 'grin' : 'smile_closed', look: 1 };
  if (f < 216) return { expr: f < 160 ? 'smile' : 'nervous', look: 1 };
  if (f < 301) return { expr: 'shock', look: 1, shake: f < 300 ? 1 : 0 };
  if (f < 401) return { expr: f < 318 ? 'shock' : 'nervous', look: f < 318 ? 0 : 1, blink: f >= 304 && f < 318 ? 1 : undefined };
  if (f < 479) return { expr: 'nervous', look: 1 };
  if (f < 650) return { expr: f < 560 ? 'squint' : 'dazed', look: f < 560 ? 1 : 0, headTilt: f >= 560 ? -5 : 0 };
  if (f < 766) return { expr: 'nervous', look: 0, shake: f >= 662 && f < 737 ? 1 : 0 };
  if (f < 812) return { expr: 'neutral', look: 0 };
  return { expr: f < 860 ? 'shock' : 'cry', look: 0, shake: f >= 812 && f < 845 ? 1 : 0 }; };
const ujPose = (f) => {
  if (f < 300) return { L: 'hip', R: 'lift', expr: f < 216 ? 'smile' : 'neutral', facing: -1, look: -1 };
  if (f < 401) return { L: 'hip', R: 'lift', expr: f < 333 ? 'shock' : 'nervous', facing: -1, look: -1 };
  if (f < 650) return { L: f >= 520 && f < 600 ? 'point' : 'hip', R: 'lift', expr: f < 520 ? 'smile_closed' : 'smug', facing: -1, look: -1 };
  if (f < 766) return { L: 'hip', R: 'lift', expr: 'whistle', facing: -1, look: 0 };
  return { L: f >= 790 ? 'wave' : 'hip', R: f >= 790 ? 'up' : 'lift', expr: 'smug', facing: 0, look: 0 }; };
export const actorsAt = (f, T) => {
  const out = [];
  const add = (who, o0, seed, pos, spk, extra = {}) => { const { shake, ...o } = o0, i = idle(f, seed), tl = shake ? q(2.5 * Math.sin(f * 0.9), 1) : 0;
    out.push(R(T, who, { seed, blink: o.blink ?? blinkAt(f, seed), facing: 0, look: 0, ...o, expr: spk ? talk(f, spk, o.expr) : o.expr, bob: q((o.bob || 0) + (o.walk !== undefined ? 0 : i.bob), 3), tilt: q((o.tilt || 0) + i.tilt + tl, 1), headTilt: q((o.headTilt || 0) + i.headTilt + nod(f, seed), 1) }, pos, { ground: pos[1], ...extra })); };
  if (f < RUMAH) {
    const cl = f < 318 ? 0 : f < 596 ? 0.4 : 0.9;
    add(ASEP, { L: 'hang', R: 'hang', hairStyle: hairAt(f), clippings: cl, noCape: f >= 858 ? true : undefined, ...asPose(f) }, 5, AS, 'A');
    add(UJANG, ujPose(f), 8, UJ, 'U');
    return out; }
  // teras malam: Asep pulang (jalan), Ibu di teras
  const aw = f < 930 ? (f - RUMAH) / 60 : 1, ax = lerp(HR - 3.0, HR - 0.55, M.smooth(clamp(aw)));
  if (f < 930) { const w = ((f - RUMAH) / 24) % 1; add(ASEP2, { L: 'swing', R: 'swing', walk: w, bob: walkBob(w), expr: 'sad', facing: 1, look: 1 }, 5, [ax, SW, 0.95], 'A'); }
  else { const o = f < 1021 ? { L: 'hang', R: 'hang', expr: 'sad', look: 1 } : f < 1150 ? { L: 'temple', R: 'hang', expr: 'cry', look: 1 } : f < 1261 ? { L: 'hang', R: 'hang', expr: 'shock', look: 1 } : f < 1400 ? { L: 'hang', R: 'hang', expr: 'dazed', look: 1 } : { L: 'hang', R: 'hang', expr: 'dazed', look: 0, headTilt: -6 };
    add(ASEP2, { ...o, facing: 0 }, 5, [ax, SW, 0.95], 'A'); }
  const ie = f < 897 ? 'neutral' : f < 1009 ? 'laugh' : f < 1150 ? 'smile' : f < 1250 ? 'shock' : 'laugh';
  add(IBU, { L: f >= 897 && f < 1009 ? 'cheek' : 'hip', R: f >= 897 && f < 1009 ? 'cheek' : 'hip', expr: ie, facing: -1, look: -1 }, 6, IR, 'I');
  if (f >= BAPAK) { // Pak Darman masuk dari kanan (siklus jalan lambat), cepak sama persis
    const dw = (f - BAPAK) / 70, dx = lerp(HR + 3.4, HR + 1.15, M.smooth(clamp(dw)));
    if (f < BAPAK + 70) { const w = ((f - BAPAK) / 34) % 1; add(DAR, { L: 'swing', R: 'swing', walk: w, bob: walkBob(w), expr: 'neutral', facing: -1, look: -1 }, 7, [dx, SW, 1.0], 'D'); }
    else add(DAR, { L: f >= 1261 ? 'lift' : 'hang', R: f >= 1330 ? 'point' : 'hip', expr: f < 1261 ? 'neutral' : 'smug', facing: -1, look: -1, headTilt: f >= 1330 ? 4 : 0 }, 7, [dx, SW, 1.0], 'D'); }
  return out;
};
const FXC = (key, draw, pos, s, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: false, order: 9, ...extra });
export const fxAt = (f, T) => { const out = [];
  if (f < RUMAH) {
    out.push(FXC('kursiD', (p) => T.fxKursiCukurDepan(p), [BBX, FL, AS[2] + 0.3], 1.3, { order: 8 }));
    const on = (f < 101) || (f >= 304 && f < 330) || (f >= 525 && f < 650);
    if (f < 760) out.push(FXC('mesin', (p) => T.fxMesinCukur(p, f, on ? 1 : 0), [BBX + 0.42, on ? 1.95 : 1.55, -0.05], 0.32));
    if ((f >= 304 && f < 360) || (f >= 525 && f < 660)) out.push(FXC('rambut', (p) => T.fxRambutJatuh(p, f - 300), [BBX + 0.05, 1.55, 0.05], 0.9));
    return out; }
  if (f >= BAPAK) { const dw = (f - BAPAK) / 70, dx = lerp(HR + 3.4, HR + 1.15, M.smooth(clamp(dw)));
    if (f < BAPAK + 110) out.push(FXC('payung', (p) => T.fxPayung(p), [dx + 0.15, SW + 0.9, 1.05], 1.6)); }
  return out; };

// ---- overlay ----
const pop = (f, a, n = 6) => (f < a ? 0 : q(M.back(clamp((f - a) / n)), 2));
const out_ = (f, b_, n = 5) => q(1 - M.smooth(ramp(f, b_ - n, b_)), 2);
const popk = (f, a, b_) => (f < a || f >= b_ ? 0 : Math.min(pop(f, a), out_(f, b_)));
const JUDGE = [[322, 398, 'KEDORONG DIKIT', '#ffe14a', 470], [600, 648, 'BIAR ADIL', '#9ad8ff', 470], [822, 868, 'GAYA OPPA RONDA', '#ffe14a', 380], [1330, 1410, 'PROMO: 1 KEPALA GRATIS 1', '#ffe14a', 420]];
const SPK = { A: ['#5dff8a', 'ASEP'], U: ['#ffb35a', 'MANG UJANG'], I: ['#ff8ac0', 'IBU'], D: ['#9ad8ff', 'PAK DARMAN'] };
const put = (g, cx, cy, sc, k, fn) => { if (k <= 0.01) return; g.save(); g.translate(cx, cy); g.scale(sc * k, sc * k); g.translate(-300, -500); fn({ g }); g.restore(); };
const font = (g, px, w = 700) => { g.font = `${w} ${px}px Fredoka, sans-serif`; };
// meter "SISA RAMBUT" kanan atas
const meter = (g, f) => { if (f >= 766 || f < 4) return; const v = sisa(f), k = pop(f, 4, 8);
  g.save(); g.translate(880, 300); g.scale(k, k);
  g.fillStyle = '#fff8e8'; g.strokeStyle = '#14101a'; g.lineWidth = 7; g.beginPath(); g.roundRect(-170, -66, 340, 132, 26); g.fill(); g.stroke();
  font(g, 30); g.fillStyle = '#14101a'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('SISA RAMBUT', 0, -34);
  g.fillStyle = '#e8e2d2'; g.beginPath(); g.roundRect(-140, -6, 280, 40, 14); g.fill(); g.stroke();
  g.fillStyle = v > 50 ? '#5dcc6a' : v > 20 ? '#ffb03a' : '#e0443a'; g.beginPath(); g.roundRect(-136, -2, 272 * v / 100, 32, 12); g.fill();
  font(g, 30); g.fillStyle = '#14101a'; g.fillText(v + '%', 0, 15);
  const ch = [318, 545, 596, 640].find((a) => f >= a && f < a + 24); if (ch) { font(g, 44); g.fillStyle = '#e0443a'; g.globalAlpha = 1 - (f - ch) / 24; g.fillText('-' + (sisa(ch - 1) - sisa(ch)) + '%', -60, 70 + (f - ch) * 1.5); }
  g.restore(); };
// bingkai cermin saat kursi diputar
const cermin = (g, f) => { if (f < 766 || f >= RUMAH) return; const k = clamp((f - 766) / 8);
  g.save(); g.globalAlpha = k; g.lineWidth = 70; g.strokeStyle = '#c8ccd4'; g.strokeRect(35, 35, 1010, 1850); g.lineWidth = 8; g.strokeStyle = '#14101a'; g.strokeRect(0, 0, 1080, 1920); g.strokeRect(70, 70, 940, 1780);
  g.fillStyle = 'rgba(255,255,255,0.10)'; g.beginPath(); g.moveTo(70, 400); g.lineTo(380, 70); g.lineTo(520, 70); g.lineTo(70, 560); g.fill(); g.beginPath(); g.moveTo(1010, 1300); g.lineTo(700, 1850); g.lineTo(780, 1850); g.lineTo(1010, 1440); g.fill(); g.restore(); };
// gerimis di teras
const gerimis = (g, f) => { if (f < RUMAH || f >= CARD) return; g.save(); g.strokeStyle = 'rgba(200,220,255,0.35)'; g.lineWidth = 3; g.lineCap = 'round';
  for (let i = 0; i < 70; i++) { const x = (i * 157 + f * 3) % 1120 - 20, y = (i * 263 + f * 38) % 1960 - 40; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 6, y + 34); g.stroke(); } g.restore(); };
export const overlayAt = (f, g, T) => {
  gerimis(g, f); cermin(g, f); meter(g, f);
  if (f < 100) put(g, 400, 165, 1.25, popk(f, 0, 100), (p) => T.fxBanner(p, 'TIPISIN DIKIT AJA', '#2f5ab8', '#ffffff', false, f));
  if (f >= RUMAH + 4 && f < 960) put(g, 380, 165, 1.1, popk(f, RUMAH + 4, 960), (p) => T.fxBanner(p, 'SAMPAI RUMAH...', '#2a4a8a', '#ffffff', false, f));
  for (const [a, b_, t, fill, y] of JUDGE) put(g, 540, y, 0.66, popk(f, a, b_), (p) => T.fxJudge(p, t, fill, '#ff5d8f', f));
  if (f >= CARD) { g.fillStyle = '#102030'; g.fillRect(0, 0, 1080, 1920); put(g, 540, 820, 1.2, pop(f, CARD), (p) => T.fxRoundCard(p, 'TIPISIN DIKIT', 'HASIL: KEMBAR SAMA BAPAK', '#9ad8ff', Math.min(40, f - CARD))); }
  if (f < CARD) for (let n = LINES.length - 1; n >= 0; n--) { const [who, a, b] = LINES[n]; if (f < a - 1 || f > b + 10) continue;
    const W = TXT[n].split(' '), wt = W.map((w) => w.replace(/[^A-Z0-9]/g, '').length + 2), tot = wt.reduce((x, y) => x + y, 0); let acc = 0, idx = 0;
    W.forEach((w, k) => { if (f >= a + (b - a) * acc / tot) idx = k; acc += wt[k]; });
    const [hue, nm] = SPK[who];
    const s0 = Math.floor(idx / 3) * 3, chunk = W.slice(s0, s0 + 3), st0 = a + (b - a) * W.slice(0, s0).reduce((x, w) => x + w.replace(/[^A-Z0-9]/g, '').length + 2, 0) / tot;
    put(g, 540, 1430, 1.75, f < 1 ? 1 : pop(f, st0 - 1, 4), (p) => T.fxBigCap(p, chunk, idx - s0, hue, nm, 1)); break; }
};
