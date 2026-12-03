// "Bapak Tidur, Tapi Lagi Nonton" (gaya sinematik baru) -- Asep mau rebut remote dari perut Bapak yang ngorok; Bapak ngaku "lagi nonton",
// dites isi berita... jawabannya BENAR. Callback: malam berikutnya Asep yang ketiduran pegang HP: "Asep lagi nonton."
// Latar: ruang tengah malam (-40, cahaya TV), dapur malam (480, Ibu pakai masker wajah), ruang tengah larut malam.
// Kostum baru: asepPiyamaHijau (piyama hijau garis, poni samping), darmanSingletMerah (singlet + sarung merah bata + handuk kecil), ibuDasterMasker.
// FX baru: fxTVMalam (berita/kartun/off), fxSofaDepan (tokoh "duduk" di sofa), fxHPTidur.
import { M, camFromKeys, idle, blinkAt, q, clamp, lerp, ramp } from './motion.js';
import { VIS } from './visemes.js';
export const TOTAL = 1503;
const LINES = [["A", 12, 113], ["A", 126, 194], ["D", 218, 299], ["A", 313, 385], ["D", 407, 522], ["A", 549, 651], ["I", 661, 769], ["A", 790, 858], ["D", 885, 1023], ["A", 1054, 1119], ["D", 1144, 1311], ["A", 1368, 1450]];
const TXT = ["MISI MALAM INI... AMBIL REMOTE... DARI PERUT BAPAK.", "DAPET! GANTI KE KARTUN, AH...", "BAPAK LAGI NONTON.", "PAK, BAPAK MEREM! NGOROK LAGI!", "BAPAK NONTON... PAKAI HATI.",
  "BU, BAPAK TIDUR, TAPI NGAKUNYA LAGI NONTON!", "UDAH BIASA. TES AJA... TANYA ISI BERITANYA.", "PAK, TADI BERITANYA SOAL APA, HAYO?", "HARGA CABAI NAIK. KUCING NYANGKUT DI POHON. BESOK HUJAN SORE.",
  "BAPAK TIDURNYA... PAKE BLUETOOTH?!", "ITU ILMU BAPAK-BAPAK. NANTI KAMU JUGA DAPET.", "ASEP LAGI NONTON."];
const speaks = (f, who) => LINES.some(([w, a, b]) => w === who && f >= a - 2 && f <= b + 2);
const talk = (f, who, expr) => { if (!speaks(f, who)) return expr; const v = VIS[f] || 'X'; return v !== 'X' ? expr + '_v' + v : expr; };
export const CARD = 1462;
const GRAB = 100, CLICK = 160, SNATCH = 226, NEXT = 1320, TAKE = 1372;
const SH = [['hook', 0, 125], ['wide', 126, 300], ['dua', 301, 400], ['darmanCU', 401, 548], ['dapur', 549, 779], ['tanya', 780, 884], ['jawab', 885, 1023], ['tvIns', 1024, 1050],
  ['punch', 1051, 1135], ['tag', 1136, NEXT - 1], ['callback', NEXT, 1503]];
export const SHOTS = SH.map(([id, a, b]) => ({ id, a, b, light: id === 'dapur' ? 'dapur' : id === 'callback' ? 'larut' : 'tv' }));
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
export const LIGHTS = {
  tv: { az: 20, el: 40, sky: '#b8c8f0', ground: '#4a3a48', hemi: 1.2, sun: '#d8e4ff', sunI: 2.2, fog: '#141c3a', fogNear: 40, fogFar: 260, skyTop: '#8ab8e8', skyHor: '#e8f2ff', sat: 1.1, vig: 0.36, gain: '#eef0ff', shadowExt: 9 },
  dapur: { az: 60, el: 45, sky: '#ffe0b8', ground: '#3a2e2a', hemi: 1.2, sun: '#ffe0b0', sunI: 2.1, fog: '#2a2030', fogNear: 30, fogFar: 160, skyTop: '#0a1030', skyHor: '#2a3a6a', sat: 1.08, vig: 0.38, gain: '#fff0dc', shadowExt: 9 },
  larut: { az: 25, el: 40, sky: '#8a9ad8', ground: '#2a2638', hemi: 0.95, sun: '#c8d4ff', sunI: 1.7, fog: '#0e1430', fogNear: 30, fogFar: 160, skyTop: '#060a24', skyHor: '#22305e', sat: 1.0, vig: 0.46, gain: '#e4e8ff', shadowExt: 9 } };
export const lightFor = (S) => ({ ...LIGHTS[S.light] });
const RX = -40, KX = 480, FL = 0.5, SINK = 0.2;
const SX = RX + 0.25, SZ = -1.05, SS = 1.3;                      // sofa
const DM = [RX + 0.6, FL - SINK, -0.9];                          // Pak Darman "duduk"
const AS = [RX - 0.7, FL, -0.25];                                // Asep berdiri
const AL = [RX - 0.15, FL - SINK, -0.9];                         // Asep ketiduran (callback)
const TVP = [RX + 2.35, FL, 0.2];
const IB = [KX + 0.55, FL, -0.7];
const AD0 = KX - 2.4, AD1 = KX - 0.55, ADZ = -0.35;
const adX = (f) => lerp(AD0, AD1, M.smooth(clamp((f - 549) / 40)));
const DW0 = RX + 3.2, DW1 = RX + 0.55, DWZ = -0.3;              // callback: Darman jalan masuk
const dwX = (f) => lerp(DW0, DW1, clamp((f - NEXT - 6) / 46));
const K = (pos, look, fov) => ({ pos, look, fov });
const CAMS = {
  hook: [{ f: 0, ...K([RX - 0.1, 1.5, 3.9], [RX - 0.05, 1.75, -0.6], 46) }, { f: 125, ...K([RX - 0.1, 1.5, 3.4], [RX - 0.05, 1.75, -0.6], 44) }],       // low, push-in pelan (tegang)
  wide: [{ f: 0, ...K([RX + 0.7, 2.1, 6.2], [RX + 0.75, 1.7, -0.5], 50) }, { f: 174, ...K([RX + 0.7, 2.1, 5.8], [RX + 0.75, 1.7, -0.5], 49) }],
  dua: [{ f: 0, ...K([RX + 0.0, 1.9, 4.4], [RX + 0.0, 1.8, -0.6], 46) }, { f: 99, ...K([RX + 0.0, 1.9, 4.1], [RX + 0.0, 1.8, -0.6], 45) }],
  darmanCU: [{ f: 0, ...K([DM[0] + 0.1, 1.45, 3.4], [DM[0], 1.85, DM[2]], 42) }, { f: 120, ...K([DM[0] + 0.1, 1.45, 2.9], [DM[0], 1.9, DM[2]], 40) }],   // low: Bapak "berkuasa" walau tidur
  dapur: [{ f: 0, ...K([KX - 0.1, 2.0, 5.2], [KX - 0.1, 1.95, -0.5], 48) }, { f: 230, ...K([KX - 0.05, 2.0, 4.6], [KX - 0.05, 1.95, -0.5], 46) }],
  tanya: [{ f: 0, ...K([RX + 0.1, 3.3, 4.2], [RX + 0.2, 1.2, -0.6], 46) }, { f: 104, ...K([RX + 0.1, 3.2, 3.9], [RX + 0.2, 1.25, -0.6], 45) }],        // high angle: Asep yakin menang
  jawab: [{ f: 0, ...K([DM[0] + 0.05, 1.35, 3.6], [DM[0], 1.9, DM[2]], 42) }, { f: 138, ...K([DM[0] + 0.05, 1.4, 2.8], [DM[0], 1.95, DM[2]], 39) }],   // push-in saat Bapak "membaca berita"
  tvIns: [{ f: 0, ...K([TVP[0], 1.55, TVP[2] + 2.6], [TVP[0], 1.55, TVP[2]], 40) }, { f: 26, ...K([TVP[0], 1.55, TVP[2] + 2.3], [TVP[0], 1.55, TVP[2]], 40) }],
  punch: [{ f: 0, ...K([AS[0] - 0.05, 1.35, 4.4], [AS[0], 2.05, AS[2]], 44) }, { f: 84, ...K([AS[0] - 0.05, 1.4, 3.9], [AS[0], 2.1, AS[2]], 42) }],
  tag: [{ f: 0, ...K([RX + 0.1, 2.0, 5.0], [RX + 0.1, 1.8, -0.6], 48) }, { f: 183, ...K([RX + 0.1, 2.0, 4.5], [RX + 0.1, 1.8, -0.6], 46) }],
  callback: [{ f: 0, ...K([RX + 0.6, 2.0, 5.4], [RX + 0.6, 1.75, -0.6], 48) }, { f: 60, ...K([RX + 0.4, 1.95, 4.6], [RX + 0.3, 1.8, -0.6], 46) }, { f: 183, ...K([RX + 0.35, 1.95, 4.2], [RX + 0.3, 1.8, -0.6], 45) }] };
const KICKS = [{ f: 1092, a: 0.045 }];
export const camAt = (f) => { const S = shotAt(f), keys = CAMS[S.id].map((k) => ({ ...k, f: S.a + k.f }));
  const c = camFromKeys(keys, f, { kicks: KICKS, creep: 0 });
  c.pos = [c.pos[0] + q(0.006 * Math.sin(f * 0.043) + 0.003 * Math.sin(f * 0.11), 4), c.pos[1] + q(0.004 * Math.sin(f * 0.057 + 1), 4), c.pos[2]];
  c.flash = 0; return c; };
const dist = (a, b_) => Math.hypot(a[0] - b_[0], a[1] - b_[1], a[2] - b_[2]);
export const dofAt = (f) => { const C = camAt(f), id = shotAt(f).id;
  if (id === 'hook') { const k = M.smooth(clamp((f - 40) / 40)); return { focus: lerp(dist(C.pos, [AS[0], 2.0, AS[2]]), dist(C.pos, [DM[0], 1.4, DM[2]]), k), cinf: 7 }; }   // fokus Asep -> remote di perut Bapak
  return { focus: dist(C.pos, C.look), cinf: ['wide', 'dapur', 'tag', 'callback', 'tanya'].includes(id) ? 3 : 7 }; };
export const worldAt = (f) => ({ curtain: 1, night: true, noBig: true, laugh: 0 });

const R = (T, who, o, pos, extra = {}) => ({ key: who + JSON.stringify(o), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], ...extra });
const nod = (f, seed, a = 3) => a * Math.sin(f * 0.07 + seed) + 0.5 * a * Math.sin(f * 0.023 + seed * 2);
const walkO = (f, a, C, facing, expr) => { const w = ((f - a) / C) % 1; return { L: 'swing', R: 'swing', walk: q(w, 3), facing, look: facing, expr, bob: q(0.022 * (0.5 - 0.5 * Math.cos(4 * Math.PI * w)), 3) }; };
const ASEP = 'asepPiyamaHijau', DAR = 'darmanSingletMerah', IBU = 'ibuDasterMasker';
const snore = (f) => q(0.012 * Math.sin(f * 0.12), 3);            // perut naik-turun
// Pak Darman tidur: mata merem terus, kepala mendongak
const dmPose = (f) => {
  const base = { L: 'belly', R: 'belly', expr: 'neutral', facing: 0, look: 0, blink: 1, headTilt: 10, bob: snore(f) };
  if (f >= SNATCH - 6 && f < SNATCH + 10) return { ...base, R: 'reach', facing: -1 };
  if (f >= 885 && f < 1023) return { ...base, headTilt: 2, expr: 'smug' };
  if (f >= 1144 && f < 1311) return { ...base, R: 'point', headTilt: 4, expr: 'smug' };
  return base; };
const asPose = (f) => {
  if (f < GRAB) return { L: 'hang', R: 'reach', expr: 'squint', facing: 1, look: 1, bob: -0.05, headTilt: 6 };
  if (f < SNATCH) return { L: 'hang', R: 'lift', expr: f < CLICK ? 'grin' : 'smile', facing: f < CLICK ? 0 : 1, look: 1 };
  if (f < 313) return { L: 'hang', R: 'hang', expr: 'shock', facing: 1, look: 1 };
  if (f < 400) return { L: 'hip', R: 'point', expr: 'squint', facing: 1, look: 1 };
  if (f < 549) return { L: 'hip', R: 'hip', expr: f < 470 ? 'neutral' : 'squint', facing: 1, look: 1, headTilt: -5 };
  if (f < 885) return { L: 'hip', R: 'point', expr: 'smug', facing: 1, look: 1, bob: -0.04 };
  if (f < 1054) return { L: 'hang', R: 'hang', expr: f < 960 ? 'nervous' : 'shock', facing: 1, look: 1 };
  if (f < 1136) return { L: 'temple', R: 'temple', expr: 'shock', facing: 0, look: 0, shake: 1 };
  return { L: 'hang', R: 'hang', expr: f < 1230 ? 'dazed' : 'nervous', facing: 1, look: 1, headTilt: -4 }; };
export const actorsAt = (f, T) => {
  const out = [];
  const add = (who, o0, seed, pos, spk, extra = {}) => { const { shake, ...o } = o0, i = idle(f, seed), tl = shake ? q(2.5 * Math.sin(f * 0.9), 1) : 0;
    out.push(R(T, who, { seed, blink: o.blink ?? blinkAt(f, seed), facing: 0, look: 0, ...o, expr: spk ? talk(f, spk, o.expr) : o.expr, bob: q((o.bob || 0) + i.bob, 3), tilt: q((o.tilt || 0) + i.tilt + tl, 1), headTilt: q((o.headTilt || 0) + i.headTilt + nod(f, seed), 1) }, pos, { ground: pos[1], ...extra })); };
  const id = shotAt(f).id;
  if (id === 'tvIns') return out;
  if (id === 'dapur') {
    add(IBU, { L: f >= 661 && f < 769 ? 'point' : 'hip', R: 'hang', expr: f < 661 ? 'neutral' : f < 769 ? 'smug' : 'squint', facing: f < 600 ? 1 : -1, look: f < 600 ? 1 : -1 }, 6, IB, 'I');
    add(ASEP, f < 589 ? walkO(f, 549, 24, 1, 'squint') : { L: 'hip', R: f < 651 ? 'point' : 'hang', expr: f < 661 ? 'squint' : f < 730 ? 'neutral' : 'smug', facing: 1, look: 1 }, 5, [adX(f), FL, ADZ], 'A');
    return out; }
  if (id === 'callback') {
    add(ASEP, { L: 'belly', R: 'belly', expr: 'neutral', blink: 1, headTilt: 10, bob: snore(f), facing: 0, look: 0 }, 5, AL, 'A');
    const walking = f < NEXT + 52; add(DAR, walking ? walkO(f, NEXT + 6, 34, -1, 'neutral') : { L: f < TAKE + 20 ? 'reach' : 'lift', R: 'hip', expr: f < 1440 ? 'squint' : 'smug', facing: f < 1440 ? -1 : 0, look: f < 1440 ? -1 : 0 }, 7, [dwX(f), FL, DWZ], 'D');
    return out; }
  add(DAR, dmPose(f), 7, DM, 'D', { order: 5 });
  add(ASEP, asPose(f), 5, AS, 'A');
  return out;
};
const FXC = (key, draw, pos, s, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: false, order: 7, ...extra });
const tvMode = (f) => (f < CLICK ? 'berita' : f < SNATCH ? 'kartun' : 'berita');
export const fxAt = (f, T) => { const out = [], id = shotAt(f).id;
  if (id === 'dapur') return out;
  out.push(FXC('sofa', (p) => T.fxSofa(p), [SX, FL, SZ], SS, { order: 1 }));
  out.push(FXC('sofaD', (p) => T.fxSofaDepan(p), [SX, FL, SZ + 0.32], SS, { order: 8 }));
  const tm = id === 'callback' ? 'off' : tvMode(f), tt = Math.floor(f / 2);
  out.push(FXC('tv' + tm + (tm === 'off' ? '' : tt % 180), (p) => T.fxTVMalam(p, tm, tt), TVP, 1.0, { order: 3 }));
  if (id === 'callback') {
    if (f < TAKE) out.push(FXC('hp' + (f % 300), (p) => T.fxHPTidur(p, f), [AL[0] + 0.05, AL[1] + 0.66 + snore(f), AL[2] + 0.55], 0.22, { order: 9 }));
    else out.push(FXC('hp2' + (f % 300), (p) => T.fxHPTidur(p, f), [dwX(f) + 0.32, 1.75, DWZ + 0.12], 0.22, { order: 9 }));
    return out; }
  // remote: di perut Bapak -> tangan Asep -> direbut balik
  const onBelly = f < GRAB || f >= SNATCH;
  if (onBelly) out.push(FXC('rm' + snore(f), (p) => T.fxRemote(p), [DM[0] + 0.05, DM[1] + 0.66 + snore(f), DM[2] + 0.55], 0.24, { order: 9 }));
  else out.push(FXC('rmA', (p) => T.fxRemote(p), [AS[0] + 0.45, 1.85, AS[2] + 0.12], 0.26, { order: 9 }));
  if (!speaks(f, 'D')) out.push(FXC('zz' + (f % 150), (p) => T.fxZzz(p, f), [DM[0] + 0.3, DM[1] + 1.75, DM[2] + 0.1], 0.42, { order: 9 }));
  return out; };

// ---- overlay ----
const pop = (f, a, n = 6) => (f < a ? 0 : q(M.back(clamp((f - a) / n)), 2));
const out_ = (f, b_, n = 5) => q(1 - M.smooth(ramp(f, b_ - n, b_)), 2);
const popk = (f, a, b_) => (f < a || f >= b_ ? 0 : Math.min(pop(f, a), out_(f, b_)));
const JUDGE = [[SNATCH, 296, 'REMOTE DIREBUT!', '#ffe14a', 420], [1000, 1050, '100% BENAR?!', '#ffe14a', 420], [1088, 1135, 'MODE: BLUETOOTH', '#9ad8ff', 420]];
const SPK = { A: ['#5dff8a', 'ASEP'], D: ['#ffd27a', 'PAK DARMAN'], I: ['#ff8ac0', 'IBU'] };
const put = (g, cx, cy, sc, k, fn) => { if (k <= 0.01) return; g.save(); g.translate(cx, cy); g.scale(sc * k, sc * k); g.translate(-300, -500); fn({ g }); g.restore(); };
export const overlayAt = (f, g, T) => {
  const id = shotAt(f).id;
  if (id !== 'dapur' && id !== 'tvIns') { const k = id === 'callback' ? 0.05 : 0.035; g.fillStyle = `rgba(90,120,255,${q(k + 0.025 * Math.sin(f * 0.9) * Math.sin(f * 0.23), 3)})`; g.fillRect(0, 0, 1080, 1920); }
  if (f < 120) put(g, 540, 165, 1.3, popk(f, 0, 120), (p) => T.fxBanner(p, 'MISI: AMBIL REMOTE', '#2a3a8a', '#ffffff', false, f));
  if (f >= NEXT && f < 1440) put(g, 540, 165, 1.15, popk(f, NEXT, 1440), (p) => T.fxBanner(p, 'MALAM BERIKUTNYA', '#2a3a8a', '#ffffff', false, f));
  for (const [a, b_, t, fill, y] of JUDGE) put(g, 540, y, 0.66, popk(f, a, b_), (p) => T.fxJudge(p, t, fill, '#ff5d8f', f));
  if (f >= CARD) { g.fillStyle = '#0c1024'; g.fillRect(0, 0, 1080, 1920); put(g, 540, 820, 1.2, pop(f, CARD), (p) => T.fxRoundCard(p, 'ILMU BAPAK-BAPAK', 'SUDAH DIWARISKAN', '#ffd27a', Math.min(40, f - CARD))); }
  if (f < CARD) for (let n = LINES.length - 1; n >= 0; n--) { const [who, a, b] = LINES[n]; if (f < a - 1 || f > b + 10) continue;
    const W = TXT[n].split(' '), wt = W.map((w) => w.replace(/[^A-Z0-9]/g, '').length + 2), tot = wt.reduce((x, y) => x + y, 0); let acc = 0, idx = 0;
    W.forEach((w, k) => { if (f >= a + (b - a) * acc / tot) idx = k; acc += wt[k]; });
    const [hue, nm] = SPK[who];
    const s0 = Math.floor(idx / 3) * 3, chunk = W.slice(s0, s0 + 3), st0 = a + (b - a) * W.slice(0, s0).reduce((x, w) => x + w.replace(/[^A-Z0-9]/g, '').length + 2, 0) / tot;
    put(g, 540, 1430, 1.75, f < 1 ? 1 : pop(f, st0 - 1, 4), (p) => T.fxBigCap(p, chunk, idx - s0, hue, nm, 1)); break; }
};
