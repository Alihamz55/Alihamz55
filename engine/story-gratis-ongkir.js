// "Demi Gratis Ongkir" -- 12.12 tengah malam: Ibu dapet panci Rp12 ribu tapi ongkir Rp200 ribu, nekat terbang ke gudang (tiket Rp2 juta) biar "gratis ongkir".
// Paketnya malah nyampe rumah, gratis ongkir; pancinya segede tutup botol. Kamar malam (x=-40) -> terminal bandara (x=560) -> rumah No.17 (x=240).
// Kostum baru: asepPiyamaNavy (piyama + kupluk tidur), ibuPromo (daster oranye + rol rambut), ucupKurir, darmanKaosKuning. FX baru: fxPanciMini.
import { M, camFromKeys, idle, blinkAt, q, clamp, lerp, ramp } from './motion.js';
import { VIS } from './visemes.js';
export const TOTAL = 1501;
const LINES = [["I", 15, 121], ["A", 127, 252], ["I", 259, 354], ["A", 363, 462], ["I", 468, 541], ["A", 547, 617], ["I", 627, 730], ["A", 739, 834], ["I", 840, 944], ["U", 953, 1044], ["D", 1052, 1162], ["D", 1174, 1277], ["A", 1284, 1362], ["I", 1376, 1474]];
const TXT = ["SEP! SIAPIN JEMPOL! SEPULUH DETIK LAGI PROMO 12.12!", "BU, INI JAM DUA BELAS MALEM. JEMPOL AKU UDAH TIDUR DULUAN.", "TIGA! DUA! SATU! SERBUUU!", "DAPET, BU! PANCI 12 RIBU! DISKON 90 PERSEN!", "TUH KAN! IBU TUH EMANG JENIUS BELANJA!",
  "TAPI... ONGKIRNYA 200 RIBU, BU.", "HAH?! OGAH! IBU NGGAK SUDI BAYAR ONGKIR! KITA AMBIL SENDIRI KE GUDANGNYA!", "BU... GUDANGNYA DI LUAR PULAU. TIKET PESAWATNYA DUA JUTA!", "NGGAK APA-APA. YANG PENTING... GRATIS ONGKIR!",
  "PAKET, PAK! PANCI 12 RIBU. GRATIS ONGKIR, LAGI PROMO!", "LHO? ISTRI SAYA LAGI NAIK PESAWAT... NGEJAR PANCI INI.", "YA AMPUN... PANCINYA SEGEDE TUTUP BOTOL.", "BU! PANCINYA UDAH NYAMPE RUMAH! GRATIS ONGKIR!", "YA UDAH. PULANGNYA... NUNGGU PROMO TAHUN DEPAN!"];
const speaks = (f, who) => LINES.some(([w, a, b]) => w === who && f >= a - 2 && f <= b + 2);
const talk = (f, who, expr) => { if (!speaks(f, who)) return expr; const v = VIS[f] || 'X'; return v !== 'X' ? expr + '_v' + v : expr; };
export const CARD = 1478, SERBU = 330, DAPET = 363, ONGKIR = 560, OGAH = 627, TIKET = 790, GRATIS = 905, PANCI = 1200;
const SH = [['ibu1', 0, 124], ['asep1', 125, 255], ['two1', 256, 358], ['asep2', 359, 464], ['ibu2', 465, 543], ['asep3', 544, 623], ['ibu3', 624, 735],
  ['bAsep1', 736, 836], ['bIbu1', 837, 948], ['ucupH', 949, 1047], ['darmanH', 1048, 1169], ['panci', 1170, 1280], ['bAsep2', 1281, 1371], ['bIbu2', 1372, 1500]];
const where = (id) => (id.startsWith('b') ? 'bandara' : ['ucupH', 'darmanH', 'panci'].includes(id) ? 'rumah' : 'kamar');
export const SHOTS = SH.map(([id, a, b]) => ({ id, a, b, light: { kamar: 'lamp', bandara: 'terminal', rumah: 'sore' }[where(id)] }));
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const at = (f) => where(shotAt(f).id);
export const LIGHTS = {
  lamp: { az: 60, el: 50, sky: '#fff0d8', ground: '#4a3a48', hemi: 1.35, sun: '#ffe8cc', sunI: 2.5, fog: '#141c3a', fogNear: 40, fogFar: 260, skyTop: '#8ab8e8', skyHor: '#e8f2ff', sat: 1.1, vig: 0.3, gain: '#fff2e4', shadowExt: 9 },
  terminal: { az: 90, el: 60, sky: '#e8f2ff', ground: '#9aa4ae', hemi: 1.3, sun: '#ffffff', sunI: 2.2, fog: '#dfe8f2', fogNear: 40, fogFar: 200, skyTop: '#8ab8e8', skyHor: '#e8f2ff', sat: 1.06, vig: 0.22, shadowExt: 10 },
  sore: { az: 250, el: 34, sky: '#ffe8cc', ground: '#5a4a48', hemi: 1.35, sun: '#fff0d0', sunI: 2.6, fog: '#e8d0b0', fogNear: 40, fogFar: 240, skyTop: '#5a98e0', skyHor: '#ffe0b8', sat: 1.12, vig: 0.24, gain: '#fff4e4', shadowExt: 10 } };
export const lightFor = (S) => ({ ...LIGHTS[S.light] });
const RX = -40, AX = 560, HR = 240, SW = 0.53;
const AS = [RX - 0.45, 0.5, -0.4], IB = [RX + 0.45, 0.5, -0.4];
const BA = [AX - 0.55, 0.5, -0.2], BI = [AX - 1.55, 0.5, -0.1];
const UC = [HR + 0.35, SW, 1.3], DM = [HR - 0.55, SW, 1.15];
const K = (pos, look, fov) => ({ pos, look, fov });
const cuK = (P, d, side, fov = 40) => [{ f: 0, ...K([P[0] + side, 2.0, P[2] + d], [P[0], 2.1, P[2]], fov) }, { f: 150, ...K([P[0] + side * 0.85, 2.0, P[2] + d * 0.86], [P[0], 2.11, P[2]], fov) }];
const cuB = (P, side, fov = 40) => [{ f: 0, ...K([P[0] + side, 1.75, P[2] + 3.1], [P[0], 2.05, P[2]], fov) }, { f: 150, ...K([P[0] + side * 0.85, 1.77, P[2] + 2.8], [P[0], 2.06, P[2]], fov) }];
const cuH = (P, h, d, side, fov = 40) => [{ f: 0, ...K([P[0] + side, h, P[2] + d], [P[0], h + 0.05, P[2]], fov) }, { f: 150, ...K([P[0] + side * 0.85, h, P[2] + d * 0.86], [P[0], h + 0.06, P[2]], fov) }];
const CAMS = {
  ibu1: cuK(IB, 3.0, 0.3), asep1: cuK(AS, 3.0, -0.3, 38),
  two1: [{ f: 0, ...K([RX, 1.95, 3.4], [RX, 1.8, -0.4], 46) }, { f: 102, ...K([RX, 1.98, 2.6], [RX, 1.85, -0.4], 44) }],
  asep2: cuK(AS, 2.9, -0.25, 38), ibu2: cuK(IB, 2.9, 0.25, 38), asep3: cuK(AS, 2.8, -0.3, 38), ibu3: cuK(IB, 3.0, 0.3, 38),
  bAsep1: cuB(BA, 0.45), bIbu1: cuB(BI, -0.45), bAsep2: cuB(BA, 0.4, 38), bIbu2: cuB(BI, -0.4, 38),
  ucupH: cuH(UC, 2.2, 3.6, 0.3), darmanH: cuH(DM, 2.2, 3.5, -0.3), panci: cuH([DM[0] + 0.15, SW, DM[2]], 2.2, 3.1, -0.2, 38) };
const KICKS = [{ f: SERBU, a: 0.09 }, { f: DAPET + 2, a: 0.05 }, { f: ONGKIR, a: 0.08 }, { f: OGAH, a: 0.07 }, { f: TIKET, a: 0.06 }, { f: GRATIS, a: 0.08 }, { f: 1120, a: 0.06 }, { f: PANCI, a: 0.09 }, { f: 1300, a: 0.06 }, { f: 1440, a: 0.08 }];
export const camAt = (f) => { const S = shotAt(f), keys = CAMS[S.id].map((k) => ({ ...k, f: S.a + k.f }));
  const c = camFromKeys(keys, f, { kicks: KICKS, creep: 0 });
  c.flash = f < 6 ? 0.9 * (1 - f / 6) : f >= SERBU && f < SERBU + 5 ? 0.6 * (1 - (f - SERBU) / 5) : f >= S.a && f < S.a + 2 && S.a > 0 ? 0.06 : 0; return c; };
const dist = (a, b_) => Math.hypot(a[0] - b_[0], a[1] - b_[1], a[2] - b_[2]);
export const dofAt = (f) => { const C = camAt(f); return { focus: dist(C.pos, C.look), cinf: shotAt(f).id === 'two1' ? 3 : 7 }; };
export const worldAt = (f) => ({ curtain: 1, night: at(f) === 'kamar', noBig: true, laugh: 0 });

const R = (T, who, o, pos, extra = {}) => ({ key: who + JSON.stringify(o), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], ...extra });
const sway = (f, a, w) => q(a * Math.sin(f * w), 1);
const asK = (f) => {
  if (f < 256) return { L: 'cheek', R: 'hang', expr: 'squint', facing: 1, look: 1, headTilt: -10 };
  if (f < DAPET) return { L: 'hang', R: 'phone', expr: 'shock', facing: 0, look: 0, shake: 1, blink: 0 };
  if (f < 465) return { L: 'up', R: 'phone', expr: 'laugh', facing: 1, look: 1 };
  if (f < 544) return { L: 'thumb', R: 'phone', expr: 'grin', facing: 1, look: 1 };
  if (f < OGAH) return { L: 'hang', R: 'phone', expr: 'nervous', facing: 1, look: 1, sweat: 1 };
  return { L: 'cheek', R: 'phone', expr: 'shock', facing: 1, look: 1, sweat: 1, blink: 0 };
};
const ibK = (f) => {
  if (f < 125) return { L: 'point', R: 'phone', expr: 'grin', facing: -1, look: -1, headTilt: 4 };
  if (f < 256) return { L: 'hip', R: 'phone', expr: 'stern', facing: -1, look: -1 };
  if (f < DAPET) return { L: 'up', R: 'phone', expr: f < SERBU ? 'stern' : 'laugh', facing: 0, look: 0, shake: 1 };
  if (f < 465) return { L: 'cheek', R: 'phone', expr: 'smile', facing: -1, look: -1 };
  if (f < 544) return { L: 'hip', R: 'thumb', expr: 'smug', facing: -1, look: -1, headTilt: 8 };
  if (f < OGAH) return { L: 'cheek', R: 'phone', expr: 'shock', facing: -1, look: -1, blink: 0 };
  return { L: 'hip', R: 'point', expr: 'stubborn', facing: -1, look: -1, shake: 1 };
};
const asB = (f) => {
  if (f < 1281) return { L: 'reach', R: 'hang', expr: 'cry', facing: -1, look: -1, sweat: 1 };
  if (f < 1372) return { L: 'reach', R: 'phone', expr: 'shock', facing: -1, look: -1, shake: 1, blink: 0 };
  return { L: 'hang', R: 'phone', expr: 'cry', facing: -1, look: -1, headTilt: -10 };
};
const ibB = (f) => {
  if (f < 1281) return { L: 'hip', R: 'thumb', expr: 'smug', facing: 1, look: 1, headTilt: 6 };
  if (f < 1372) return { L: 'hip', R: 'hang', expr: 'neutral', facing: 1, look: 1 };
  if (f < 1420) return { L: 'hip', R: 'hang', expr: 'stubborn', facing: 1, look: 1 };
  return { L: 'hip', R: 'up', expr: 'smug', facing: 1, look: 1, headTilt: 8 };
};
const ucH = (f) => ({ L: 'reach', R: 'reach', expr: f < 1048 ? 'grin' : 'smile', facing: -1, look: -1 });
const dmH = (f) => {
  if (f < 1048) return { L: 'hang', R: 'hang', expr: 'neutral', facing: 1, look: 1 };
  if (f < 1170) return { L: 'reach', R: 'reach', expr: 'sad', facing: 1, look: 1, headTilt: 8 };
  return { L: 'cheek', R: 'reach', expr: f < 1215 ? 'shock' : 'sad', facing: 0, look: 0, blink: f < 1215 ? 0 : undefined };
};
export const actorsAt = (f, T) => {
  const out = [];
  const add = (who, o0, seed, pos, spk, gr) => { if (!o0) return; const { shake, ...o } = o0, i = idle(f, seed), tl = shake ? sway(f, 6, 0.7) : 0;
    out.push(R(T, who, { seed, blink: o.blink ?? blinkAt(f, seed), ...o, expr: talk(f, spk, o.expr), bob: q((o.bob || 0) + i.bob, 3), tilt: q((o.tilt || 0) + i.tilt + tl, 1), headTilt: q((o.headTilt || 0) + i.headTilt, 1) }, pos, { ground: gr })); };
  const w = at(f);
  if (w === 'kamar') { add('asepPiyamaNavy', asK(f), 5, AS, 'A', 0.5); add('ibuPromo', ibK(f), 2, IB, 'I', 0.5); }
  else if (w === 'bandara') { add('asepPiyamaNavy', asB(f), 5, BA, 'A', 0.5); add('ibuPromo', ibB(f), 2, BI, 'I', 0.5); }
  else { add('ucupKurir', ucH(f), 4, UC, 'U', SW); add('darmanKaosKuning', dmH(f), 3, DM, 'D', SW); }
  return out;
};
const FXC = (key, draw, pos, s, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: true, order: 7, ...extra });
export const fxAt = (f, T) => {
  const w = at(f), out = [];
  if (w === 'kamar') { out.push(FXC('sofa', (p) => T.fxSofa(p, '#6a5a8a'), [RX, 0.5, -1.25], 1.55, { order: 1 }));
    if (f < 256) out.push(FXC('zz' + Math.floor(f / 3) % 20, (p) => T.fxZzz(p, Math.floor(f / 3)), [AS[0] - 0.35, 2.35, AS[2]], 0.4, { order: 9, shadow: false }));
    if (f >= DAPET && f < 465) out.push(FXC('smk' + Math.floor(f / 2) % 30, (p) => T.fxSmoke(p, Math.floor(f / 2)), [AS[0] + 0.3, 1.55, AS[2] + 0.35], 0.3, { order: 9, shadow: false })); }
  else if (w === 'bandara') out.push(FXC('koper', (p) => T.fxKoper(p, '#ff7a3a'), [BA[0] + 0.5, 0.5, BA[2] + 0.15], 0.55));
  else { const id = shotAt(f).id;
    if (id === 'ucupH') out.push(FXC('kardus', (p) => T.fxKardus(p, 'PANCI'), [UC[0] - 0.42, SW + 0.62, UC[2] + 0.3], 0.38));
    else if (id === 'darmanH') out.push(FXC('kardus', (p) => T.fxKardus(p, 'PANCI'), [DM[0] + 0.42, SW + 0.62, DM[2] + 0.3], 0.38));
    else { out.push(FXC('kardus', (p) => T.fxKardus(p, 'PANCI'), [DM[0] + 0.75, SW, DM[2] - 0.1], 0.38)); out.push(FXC('panci', (p) => T.fxPanciMini(p), [DM[0] + 0.4, SW + 1.12, DM[2] + 0.4], 0.13, { shadow: false })); } }
  return out;
};

// ---- overlay ----
const pop = (f, a, n = 6) => (f < a ? 0 : q(M.back(clamp((f - a) / n)), 2));
const out_ = (f, b_, n = 5) => q(1 - M.smooth(ramp(f, b_ - n, b_)), 2);
const popk = (f, a, b_) => (f < a || f >= b_ ? 0 : Math.min(pop(f, a), out_(f, b_)));
const BANNERS = [[0, 118, 'PROMO 12.12 • TENGAH MALAM', '#ff7a3a']];
const JUDGE = [[SERBU, 362, 'SERBUUU!', '#ffe14a'], [400, 462, 'DISKON 90%!', '#5dff8a'], [ONGKIR + 4, 622, 'ONGKIR > BARANG?!', '#ff5d8f'], [690, 734, 'AMBIL SENDIRI!', '#ff9a3c'],
  [GRATIS, 946, 'HEMAT... KATANYA', '#ffe14a'], [1000, 1046, 'GRATIS ONGKIR!', '#5dff8a'], [1118, 1168, 'NGEJAR PANCI ✈', '#7ad0ff'], [1300, 1368, 'PAKET UDAH SAMPE!', '#ff9a3c'], [1440, 1476, 'TAHUN DEPAN?!', '#ff5d8f']];
const SPK = { I: ['#ff8ac0', 'IBU'], A: ['#5dff8a', 'ASEP'], U: ['#ffd84a', 'UCUP (KURIR)'], D: ['#7ad0ff', 'PAK DARMAN'] };
const put = (g, cx, cy, sc, k, fn) => { if (k <= 0.01) return; g.save(); g.translate(cx, cy); g.scale(sc * k, sc * k); g.translate(-300, -500); fn({ g }); g.restore(); };
const font = (g, px) => { g.font = `700 ${px}px Fredoka, sans-serif`; };
const rr = (g, x, y, w, h, r, c) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
const txt = (g, s, x, y, px, c, al = 'center') => { font(g, px); g.fillStyle = c; g.textAlign = al; g.fillText(s, x, y); };
let T_ = {};
const panciKecil = (g, x, y, sc) => { g.save(); g.translate(x, y); g.scale(sc, sc); g.translate(-300, -560); if (T_.fxPanciMini) T_.fxPanciMini({ g }); g.restore(); };
// hitung mundur 10 -> 1
const timer = (g, f) => { if (f < 8 || f >= DAPET) return; const k = Math.min(pop(f, 8), out_(f, DAPET, 5));
  const n = f < 259 ? Math.ceil(10 - 7 * (f / 259)) : f < SERBU ? 3 - Math.floor((f - 259) / ((SERBU - 259) / 3)) : 0;
  const beat = f >= 259 && f < SERBU ? 1 + 0.12 * (1 - ((f - 259) % 24) / 24) : 1;
  g.save(); g.translate(540, 430); g.scale(k * beat, k * beat); rr(g, -250, -120, 500, 240, 40, '#14101a'); rr(g, -238, -108, 476, 216, 30, n ? '#2b1a3a' : '#d8322f');
  txt(g, 'FLASH SALE 12.12', 0, -52, 40, '#ffd84a'); txt(g, n ? `00:00:${String(n).padStart(2, '0')}` : 'MULAI!', 0, 62, 96, '#ffffff'); g.restore(); };
// kartu produk + ongkir
const produk = (g, f) => { if (f < DAPET || f >= 736) return; const k = Math.min(pop(f, DAPET), out_(f, 736, 5)); const sh = f >= ONGKIR && f < ONGKIR + 20 ? Math.sin(f * 2.2) * 10 : 0, on = f >= ONGKIR;
  g.save(); g.translate(540 + sh, 400); g.scale(k, k); rr(g, -300, -150, 600, on ? 360 : 300, 36, '#14101a'); rr(g, -288, -138, 576, on ? 336 : 276, 28, '#fff8ee');
  panciKecil(g, -190, 0, 0.32);
  txt(g, 'PANCI ANTI LENGKET', 75, -82, 36, '#14101a'); txt(g, 'Rp120.000', 70, -28, 34, '#8a8f98'); g.strokeStyle = '#d8322f'; g.lineWidth = 6; g.beginPath(); g.moveTo(-10, -40); g.lineTo(150, -40); g.stroke();
  txt(g, 'Rp12.000', 70, 40, 70, '#d8322f'); rr(g, -285, -135, 105, 56, 20, '#d8322f'); txt(g, '-90%', -232, -95, 34, '#ffffff');
  if (on) { const b = (f % 16) < 10; rr(g, -270, 92, 540, 100, 24, b ? '#d8322f' : '#a01e1c'); txt(g, 'ONGKIR: Rp200.000', 0, 160, 54, '#ffffff'); }
  g.restore(); };
// tiket pesawat vs ongkir
const tiket = (g, f) => { if (f < TIKET - 30 || f >= 949) return; const k = Math.min(pop(f, TIKET - 30), out_(f, 949, 5));
  g.save(); g.translate(540, 400); g.scale(k, k); rr(g, -300, -140, 600, 300, 36, '#14101a'); rr(g, -288, -128, 576, 276, 28, '#e8f2ff'); rr(g, -288, -128, 576, 70, 28, '#3a6fd0');
  txt(g, '✈ TIKET PESAWAT', 0, -78, 40, '#ffffff'); txt(g, 'Rp2.000.000', 0, 10, 72, '#d8322f');
  if (f >= GRATIS - 20) { const kk = pop(f, GRATIS - 20); g.save(); g.translate(0, 98); g.scale(kk, kk); rr(g, -260, -40, 520, 80, 24, '#2f9a5a'); txt(g, 'ONGKIR: Rp0 ✔', 0, 18, 50, '#ffffff'); g.restore(); }
  g.restore(); };
// panci ukuran asli vs tutup botol
const ukuran = (g, f) => { if (f < PANCI || f >= 1281) return; const k = Math.min(pop(f, PANCI), out_(f, 1281, 5));
  g.save(); g.translate(540, 420); g.scale(k, k); rr(g, -280, -160, 560, 320, 36, '#14101a'); rr(g, -268, -148, 536, 296, 28, '#fff8ee'); txt(g, 'UKURAN ASLI', 0, -100, 40, '#14101a');
  panciKecil(g, -120, 30, 0.22);
  g.fillStyle = '#d8322f'; g.strokeStyle = '#14101a'; g.lineWidth = 7; g.beginPath(); g.arc(120, 30, 50, 0, 7); g.fill(); g.stroke();
  for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283; g.beginPath(); g.moveTo(120 + Math.cos(a) * 50, 30 + Math.sin(a) * 50); g.lineTo(120 + Math.cos(a) * 58, 30 + Math.sin(a) * 58); g.stroke(); }
  txt(g, 'PANCI', -120, 125, 32, '#14101a'); txt(g, 'TUTUP BOTOL', 120, 125, 32, '#14101a'); txt(g, '=', 0, 45, 70, '#14101a'); g.restore(); };
export const overlayAt = (f, g, T) => { T_ = T;
  timer(g, f); produk(g, f); tiket(g, f); ukuran(g, f);
  for (const [a, b_, t, fill] of JUDGE) put(g, 540, 640, 0.75, popk(f, a, b_), (p) => T.fxJudge(p, t, fill, '#ff5d8f', f));
  for (const [a, b_, t, hue] of BANNERS) put(g, 540, 165, 1.1, popk(f, a, b_), (p) => T.fxBanner(p, t, hue, '#ffffff', false, f));
  if (f >= CARD) put(g, 540, 300, 1.2, pop(f, CARD), (p) => T.fxRoundCard(p, 'DEMI GRATIS ONGKIR', 'HEMAT ONGKIR, BOROS TIKET', '#ff7a3a', Math.min(40, f - CARD)));
  if (f < CARD) for (let n = LINES.length - 1; n >= 0; n--) { const [who, a, b] = LINES[n]; if (f < a - 1 || f > b + 10) continue;
    const W = TXT[n].split(' '), wt = W.map((w) => w.replace(/[^A-Z0-9]/g, '').length + 2), tot = wt.reduce((x, y) => x + y, 0); let acc = 0, idx = 0;
    W.forEach((w, k) => { if (f >= a + (b - a) * acc / tot) idx = k; acc += wt[k]; });
    const s0 = Math.floor(idx / 3) * 3, chunk = W.slice(s0, s0 + 3), [hue, nm] = SPK[who], st0 = a + (b - a) * W.slice(0, s0).reduce((x, w) => x + w.replace(/[^A-Z0-9]/g, '').length + 2, 0) / tot;
    put(g, 540, 1430, 1.75, f < 1 ? 1 : pop(f, st0 - 1, 4), (p) => T.fxBigCap(p, chunk, idx - s0, hue, nm, 1)); break; }
};
