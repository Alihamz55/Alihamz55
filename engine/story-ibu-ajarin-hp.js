// "Ibu Minta Diajarin HP: Sebentar Aja" (gaya sinematik baru) -- Ibu minta diajarin kirim foto ke grup arisan; "pencet klip" -> klip rambut, selfie kekirim,
// 3 jam kemudian ketahuan fotonya resep yang DARI grup arisan itu sendiri. Callback: pagi-pagi Ibu ngajarin Bapak dengan galak.
// Latar: kamar Asep (-40) jam 19.00 -> 20.30 -> 22.00 (makin redup), teras rumah No.17 (240) pagi.
// Kostum baru: asepKaosOblongAbu (kaos abu, kolor biru, rambut jambul), ibuDasterArisan (daster ungu + klip rambut kuning), darmanKemejaPagi.
// FX baru: fxHPArisan (layar grup arisan: klip/selfie/resep), fxKlipRambut, fxHPKecil.
import { M, camFromKeys, idle, blinkAt, q, clamp, lerp, ramp } from './motion.js';
import { VIS } from './visemes.js';
export const TOTAL = 1485;
const LINES = [["I", 12, 122], ["A", 135, 244], ["I", 259, 303], ["A", 321, 386], ["I", 416, 530], ["A", 543, 627], ["I", 642, 771], ["A", 801, 935], ["I", 950, 1047], ["A", 1075, 1167], ["I", 1198, 1277], ["I", 1317, 1436]];
const TXT = ["SEP, AJARIN IBU KIRIM FOTO KE GRUP. SEBENTAR AJA.", "GAMPANG, BU. PENCET KLIP, PILIH FOTO, KIRIM.", "KLIP YANG MANA? INI?", "BUKAN, BU! GAMBAR PENJEPIT KERTAS!", "SEP, FOTONYA KEKIRIM... TAPI KOK MUKA IBU?",
  "ITU KAMERA DEPAN, BU! IBU SELFIE!", "YA UDAH, BIARIN. IBU LAGI CANTIK.", "BU... UDAH TIGA JAM. FOTONYA FOTO APA, SIH?", "FOTO RESEP RENDANG. BUAT GRUP ARISAN.", "BU... RESEP ITU KAN DARI GRUP ARISAN?!",
  "YA BIAR MEREKA TAHU... IBU JUGA PUNYA.", "PAK, PENCET KLIP! BUKAN KLIP RAMBUT!"];
const speaks = (f, who) => LINES.some(([w, a, b]) => w === who && f >= a - 2 && f <= b + 2);
const talk = (f, who, expr) => { if (!speaks(f, who)) return expr; const v = VIS[f] || 'X'; return v !== 'X' ? expr + '_v' + v : expr; };
export const CARD = 1446;
const J2 = 400, J3 = 785, PAGI = 1290;
const SH = [['hook', 0, 134], ['dua', 135, 258], ['klip', 259, 320], ['asep4', 321, J2 - 1], ['jam2', J2, 641], ['ibuCantik', 642, J3 - 1], ['jam3', J3, 1049], ['punch', 1050, 1197], ['tag', 1198, PAGI - 1], ['pagi', PAGI, 1485]];
export const SHOTS = SH.map(([id, a, b]) => ({ id, a, b, light: id === 'pagi' ? 'pagi' : (b < J3 ? 'kamar' : 'larut') }));
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
export const LIGHTS = {
  kamar: { az: 60, el: 45, sky: '#ffe2c0', ground: '#3a2e38', hemi: 1.15, sun: '#ffd8a8', sunI: 2.0, fog: '#1a1c3a', fogNear: 30, fogFar: 160, skyTop: '#060a24', skyHor: '#22305e', sat: 1.08, vig: 0.38, gain: '#fff0e0', shadowExt: 9 },
  larut: { az: 60, el: 45, sky: '#b8a8d8', ground: '#2a2638', hemi: 0.85, sun: '#ffc890', sunI: 1.6, fog: '#0e1430', fogNear: 30, fogFar: 140, skyTop: '#04061a', skyHor: '#18224a', sat: 1.0, vig: 0.5, gain: '#f0e4ff', shadowExt: 9 },
  pagi: { az: 120, el: 40, sky: '#fff4e0', ground: '#5a4a48', hemi: 1.4, sun: '#fff2d8', sunI: 2.6, fog: '#e8e0c8', fogNear: 40, fogFar: 240, skyTop: '#5aa0f0', skyHor: '#fff0d0', sat: 1.12, vig: 0.24, gain: '#fff6e8', shadowExt: 10 } };
export const lightFor = (S) => ({ ...LIGHTS[S.light] });
const RX = -40, HR = 240, FL = 0.5, SW = 0.53;
const AS = [RX - 0.6, FL, 0.3], IB = [RX + 0.55, FL, 0.2];
const ALY = [RX - 3.05, 1.32, -0.35];                            // Asep rebahan di kasur (kaki di kiri)
const IB3 = [RX - 0.55, FL, 0.15];                               // Ibu di samping kasur (22.00)
const IR = [HR - 0.4, SW, 0.95], DR = [HR + 0.55, SW, 0.9], AP = [HR - 1.25, SW, 0.55];
const K = (pos, look, fov) => ({ pos, look, fov });
const CAMS = {
  hook: [{ f: 0, ...K([RX + 0.0, 1.55, 4.6], [RX + 0.0, 2.0, 0.2], 46) }, { f: 134, ...K([RX + 0.0, 1.6, 3.9], [RX + 0.0, 2.05, 0.2], 44) }],          // agak rendah, push-in: Ibu "menyerang"
  dua: [{ f: 0, ...K([RX + 0.0, 2.0, 5.6], [RX - 0.1, 1.9, 0.0], 48) }, { f: 123, ...K([RX + 0.0, 2.0, 5.2], [RX - 0.1, 1.9, 0.0], 47) }],
  klip: [{ f: 0, ...K([IB[0] - 0.25, 1.8, 3.4], [IB[0], 2.05, IB[2]], 40) }, { f: 61, ...K([IB[0] - 0.2, 1.8, 3.1], [IB[0], 2.05, IB[2]], 39) }],
  asep4: [{ f: 0, ...K([AS[0] + 0.2, 1.75, 3.6], [AS[0], 2.1, AS[2]], 40) }, { f: 78, ...K([AS[0] + 0.2, 1.75, 3.4], [AS[0], 2.1, AS[2]], 40) }],
  jam2: [{ f: 0, ...K([RX - 0.6, 2.2, 6.0], [RX - 0.4, 1.8, -0.2], 50) }, { f: 241, ...K([RX - 0.5, 2.15, 5.3], [RX - 0.3, 1.85, -0.2], 48) }],
  ibuCantik: [{ f: 0, ...K([IB[0] + 0.1, 1.5, 3.7], [IB[0], 2.1, IB[2]], 40) }, { f: 142, ...K([IB[0] + 0.1, 1.5, 3.3], [IB[0], 2.15, IB[2]], 39) }],  // low: Ibu pede
  jam3: [{ f: 0, ...K([RX - 1.6, 3.7, 4.4], [RX - 1.6, 1.2, -0.3], 48) }, { f: 264, ...K([RX - 1.6, 3.6, 4.0], [RX - 1.55, 1.25, -0.3], 46) }],     // high angle: Asep kalah
  punch: [{ f: 0, ...K([RX - 1.6, 3.6, 4.0], [RX - 1.55, 1.25, -0.3], 46) }, { f: 50, ...K([RX - 1.75, 2.6, 2.9], [RX - 1.9, 1.35, -0.3], 42) }, { f: 147, ...K([RX - 1.75, 2.6, 2.7], [RX - 1.9, 1.35, -0.3], 41) }],
  tag: [{ f: 0, ...K([IB3[0] + 0.25, 1.45, 3.4], [IB3[0], 2.1, IB3[2]], 40) }, { f: 91, ...K([IB3[0] + 0.2, 1.45, 3.1], [IB3[0], 2.15, IB3[2]], 39) }],
  pagi: [{ f: 0, ...K([HR - 0.2, 2.05, 6.6], [HR - 0.2, 1.9, 0.5], 50) }, { f: 120, ...K([HR - 0.4, 2.0, 5.9], [HR - 0.35, 1.95, 0.6], 49) }, { f: 195, ...K([HR - 0.4, 2.0, 5.7], [HR - 0.35, 1.95, 0.6], 49) }] };
const KICKS = [{ f: 1112, a: 0.045 }];
export const camAt = (f) => { const S = shotAt(f), keys = CAMS[S.id].map((k) => ({ ...k, f: S.a + k.f }));
  const c = camFromKeys(keys, f, { kicks: KICKS, creep: 0 });
  c.pos = [c.pos[0] + q(0.006 * Math.sin(f * 0.043) + 0.003 * Math.sin(f * 0.11), 4), c.pos[1] + q(0.004 * Math.sin(f * 0.057 + 1), 4), c.pos[2]];
  c.flash = 0; return c; };
const dist = (a, b_) => Math.hypot(a[0] - b_[0], a[1] - b_[1], a[2] - b_[2]);
export const dofAt = (f) => { const C = camAt(f), id = shotAt(f).id; return { focus: dist(C.pos, C.look), cinf: ['dua', 'jam2', 'jam3', 'pagi'].includes(id) ? 3 : 7 }; };
export const worldAt = (f) => ({ curtain: 1, night: f < PAGI, noBig: true, laugh: 0 });

const R = (T, who, o, pos, extra = {}) => ({ key: who + JSON.stringify(o) + (extra.roll || ''), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], ...extra });
const nod = (f, seed, a = 3) => a * Math.sin(f * 0.07 + seed) + 0.5 * a * Math.sin(f * 0.023 + seed * 2);
const ASEP = 'asepKaosOblongAbu', IBU = 'ibuDasterArisan', DAR = 'darmanKemejaPagi';
const asPose = (f) => {
  if (f < 135) return { L: 'hang', R: 'hang', expr: f < 40 ? 'neutral' : 'nervous', facing: 1, look: 1 };
  if (f < 259) return { L: 'hip', R: 'point', expr: 'smug', facing: 1, look: 1 };
  if (f < 321) return { L: 'hang', R: 'hang', expr: 'shock', facing: 1, look: 1 };
  if (f < J2) return { L: 'temple', R: 'point', expr: 'nervous', facing: 1, look: 1, shake: f >= 321 && f < 386 ? 1 : 0 };
  if (f < 543) return { L: 'hip', R: 'hang', expr: f < 480 ? 'squint' : 'dazed', facing: 1, look: 1, headTilt: -4 };
  if (f < 642) return { L: 'up', R: 'up', expr: 'shock', facing: 1, look: 1 };
  return { L: 'temple', R: 'temple', expr: 'dazed', facing: 1, look: 1, headTilt: -6 }; };
const ibPose = (f) => {
  if (f < 135) return { L: 'hip', R: 'lift', expr: f < 122 ? 'smile' : 'smile_closed', facing: -1, look: -1 };
  if (f < 259) return { L: 'hip', R: 'lift', expr: 'squint', facing: -1, look: 0 };
  if (f < 321) return { L: 'lift', R: 'lift', expr: 'neutral', facing: 0, look: 0 };
  if (f < J2) return { L: 'hip', R: 'lift', expr: 'squint', facing: -1, look: -1 };
  if (f < 642) return { L: 'hip', R: 'lift', expr: f < 543 ? 'squint' : 'neutral', facing: -1, look: f < 543 ? 0 : -1 };
  return { L: f < 700 ? 'temple' : 'hip', R: 'lift', expr: f < 700 ? 'smile_closed' : 'smug', facing: 0, look: 0, headTilt: 6 }; };
export const actorsAt = (f, T) => {
  const out = [];
  const add = (who, o0, seed, pos, spk, extra = {}) => { const { shake, ...o } = o0, i = idle(f, seed), tl = shake ? q(2.5 * Math.sin(f * 0.9), 1) : 0;
    out.push(R(T, who, { seed, blink: o.blink ?? blinkAt(f, seed), facing: 0, look: 0, ...o, expr: spk ? talk(f, spk, o.expr) : o.expr, bob: q((o.bob || 0) + i.bob, 3), tilt: q((o.tilt || 0) + i.tilt + tl, 1), headTilt: q((o.headTilt || 0) + i.headTilt + nod(f, seed), 1) }, pos, { ground: pos[1], ...extra })); };
  if (f < J3) { add(ASEP, asPose(f), 5, AS, 'A'); add(IBU, ibPose(f), 6, IB, 'I'); return out; }
  if (f < PAGI) {
    const up = f >= 1075 && f < 1200;                               // punchline: Asep bangun setengah duduk
    add(ASEP, { L: up ? 'up' : 'hang', R: up ? 'up' : 'hang', expr: f < 950 ? 'cry' : f < 1050 ? 'dazed' : f < 1200 ? 'shock' : 'dazed', facing: 0, look: 0, blink: f < 950 ? 0.6 : undefined, shake: up ? 1 : 0 }, 5, ALY, 'A', { roll: up ? -1.05 : -1.45 });
    add(IBU, { L: f >= 950 && f < 1047 ? 'lift' : 'hip', R: 'lift', expr: f < 950 ? 'neutral' : f < 1198 ? 'smile' : 'smug', facing: -1, look: -1 }, 6, IB3, 'I');
    return out; }
  // pagi di teras: Ibu ngajarin Bapak (galak), Asep di pintu melirik kamera
  add(IBU, { L: 'hip', R: f >= 1317 && f < 1436 ? 'point' : 'hip', expr: f < 1317 ? 'squint' : f < 1380 ? 'squint' : 'shock', facing: 1, look: 1, shake: f >= 1380 && f < 1436 ? 1 : 0 }, 6, IR, 'I');
  add(DAR, { L: 'lift', R: 'lift', expr: f < 1380 ? 'nervous' : 'shock', facing: -1, look: 0 }, 7, DR, 'D');
  add(ASEP, { L: 'hang', R: 'hang', expr: f < 1400 ? 'neutral' : 'smug', facing: f < 1400 ? 1 : 0, look: f < 1400 ? 1 : 0, headTilt: f >= 1400 ? 6 : 0 }, 5, AP, 'A');
  return out;
};
const FXC = (key, draw, pos, s, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: false, order: 9, ...extra });
export const fxAt = (f, T) => { const out = [];
  if (f < J3) {
    out.push(FXC('hpI', (p) => T.fxHPKecil(p, 1), [IB[0] - 0.32, 1.62, IB[2] + 0.18], 0.14));
    if (f >= 259 && f < 330) out.push(FXC('klipI', (p) => T.fxKlipRambut(p), [IB[0] - 0.3, 1.78, IB[2] + 0.22], 0.1));
    return out; }
  if (f < PAGI) { out.push(FXC('hpI3', (p) => T.fxHPKecil(p, 1), [IB3[0] - 0.32, 1.62, IB3[2] + 0.18], 0.14)); return out; }
  out.push(FXC('hpD', (p) => T.fxHPKecil(p, 1), [DR[0] - 0.02, 1.6, DR[2] + 0.2], 0.14));
  if (f >= 1330) out.push(FXC('klipD', (p) => T.fxKlipRambut(p), [DR[0] - 0.02, 1.74, DR[2] + 0.24], 0.1));        // Bapak menjepit klip rambut ke HP
  return out; };

// ---- overlay ----
const pop = (f, a, n = 6) => (f < a ? 0 : q(M.back(clamp((f - a) / n)), 2));
const out_ = (f, b_, n = 5) => q(1 - M.smooth(ramp(f, b_ - n, b_)), 2);
const popk = (f, a, b_) => (f < a || f >= b_ ? 0 : Math.min(pop(f, a), out_(f, b_)));
const JUDGE = [[262, 318, 'KLIP RAMBUT?!', '#ffe14a', 420], [560, 625, 'SELFIE TERKIRIM ✓✓', '#9ad8ff', 420], [1112, 1170, 'DITERUSKAN BALIK', '#ffe14a', 1080]];
const PHONE = [[150, 238, 'klip'], [440, 535, 'selfie'], [1040, 1100, 'resep']];
const SPK = { A: ['#5dff8a', 'ASEP'], I: ['#ff8ac0', 'IBU'], D: ['#ffd27a', 'PAK DARMAN'] };
const put = (g, cx, cy, sc, k, fn) => { if (k <= 0.01) return; g.save(); g.translate(cx, cy); g.scale(sc * k, sc * k); g.translate(-300, -500); fn({ g }); g.restore(); };
const font = (g, px, w = 700) => { g.font = `${w} ${px}px Fredoka, sans-serif`; };
// jam + hitungan tutorial di pojok kanan atas
const clock = (g, f) => { if (f >= CARD) return;
  const [jam, sub] = f < J2 ? ['19.00', 'TUTORIAL KE-1'] : f < J3 ? ['20.30', 'TUTORIAL KE-12'] : f < PAGI ? ['22.00', 'TUTORIAL KE-47'] : ['06.00', 'MURID BARU: BAPAK'];
  const seg = f < J2 ? 0 : f < J3 ? J2 : f < PAGI ? J3 : PAGI, k = f < 4 ? 1 : pop(f, seg, 8);
  g.save(); g.translate(905, 330); g.scale(k, k);
  g.fillStyle = '#fff8e8'; g.strokeStyle = '#14101a'; g.lineWidth = 7; g.beginPath(); g.roundRect(-150, -62, 300, 124, 26); g.fill(); g.stroke();
  font(g, 64); g.fillStyle = f >= J3 && f < PAGI ? '#d83a3a' : '#14101a'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('🕖 ' + jam, 0, -14);
  font(g, 26); g.fillStyle = '#7a4aa8'; g.fillText(sub, 0, 40); g.restore(); };
export const overlayAt = (f, g, T) => {
  if (f < PAGI) { const d = f < J2 ? 0.0 : f < J3 ? 0.06 : 0.14; if (d) { g.fillStyle = `rgba(10,10,40,${d})`; g.fillRect(0, 0, 1080, 1920); } }
  for (const [a, b_, mode] of PHONE) if (f >= a && f < b_) { const k = popk(f, a, b_); g.fillStyle = `rgba(10,8,24,${q(0.45 * k, 2)})`; g.fillRect(0, 0, 1080, 1920); put(g, 540, 800, 1.25, k, (p) => T.fxHPArisan(p, mode, f)); }
  clock(g, f);
  if (f < 128) put(g, 400, 165, 1.25, popk(f, 0, 128), (p) => T.fxBanner(p, 'SEBENTAR AJA', '#7a4aa8', '#ffffff', false, f));
  if (f >= J3 + 4 && f < 940) put(g, 400, 165, 1.05, popk(f, J3 + 4, 940), (p) => T.fxBanner(p, 'SEBENTAR AJA (3 JAM)', '#7a4aa8', '#ffffff', false, f));
  for (const [a, b_, t, fill, y] of JUDGE) put(g, 540, y, 0.66, popk(f, a, b_), (p) => T.fxJudge(p, t, fill, '#ff5d8f', f));
  if (f >= CARD) { g.fillStyle = '#1a1030'; g.fillRect(0, 0, 1080, 1920); put(g, 540, 820, 1.2, pop(f, CARD), (p) => T.fxRoundCard(p, 'SEBENTAR AJA', 'DURASI ASLI: 3 JAM', '#c8a0ff', Math.min(40, f - CARD))); }
  if (f < CARD) for (let n = LINES.length - 1; n >= 0; n--) { const [who, a, b] = LINES[n]; if (f < a - 1 || f > b + 10) continue;
    const W = TXT[n].split(' '), wt = W.map((w) => w.replace(/[^A-Z0-9]/g, '').length + 2), tot = wt.reduce((x, y) => x + y, 0); let acc = 0, idx = 0;
    W.forEach((w, k) => { if (f >= a + (b - a) * acc / tot) idx = k; acc += wt[k]; });
    const [hue, nm] = SPK[who];
    const s0 = Math.floor(idx / 3) * 3, chunk = W.slice(s0, s0 + 3), st0 = a + (b - a) * W.slice(0, s0).reduce((x, w) => x + w.replace(/[^A-Z0-9]/g, '').length + 2, 0) / tot;
    put(g, 540, 1430, 1.75, f < 1 ? 1 : pop(f, st0 - 1, 4), (p) => T.fxBigCap(p, chunk, idx - s0, hue, nm, 1)); break; }
};
