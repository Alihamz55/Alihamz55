// "Asep Ketiduran di KRL, Muter Seharian" (gaya sinematik baru, rotasi: gerbong kereta + Ucup).
// Set baru "gerbong kereta komuter" (KX=1000, fiktif). Asep janji "punya alarm alami", langsung tidur. Waktu melompat:
// 17.00 tidur di tiang -> 18.30 Ujung Banget (sendirian) -> 21.00 menggantung di gantungan tangan -> 01.00 tidur di rak tas ("BARANG HILANG")
// -> 06.00 Ucup naik: "Rajin amat udah berangkat?" / "Urang belum pulang dari kemarin." Callback: "urang punya alarm alami" lalu tidur lagi.
import { M, camFromKeys, idle, blinkAt, q, clamp, lerp, ramp } from './motion.js';
import { VIS } from './visemes.js';
export const TOTAL = 1559;
const LINES = [['U', 12, 104], ['A', 117, 214], ['P', 253, 356], ['A', 371, 433], ['P', 466, 536], ['A', 551, 694], ['P', 727, 846], ['U', 885, 955], ['A', 979, 1090], ['U', 1120, 1134], ['A', 1149, 1252], ['U', 1267, 1353], ['A', 1368, 1503]];
const TXT = ['SEP, JANGAN TIDUR. NANTI KEBABLASAN!', 'TENANG, CUP. URANG MAH PUNYA ALARM ALAMI.', 'STASIUN TERAKHIR, UJUNG BANGET. UJUNG BANGET.', 'LIMA MENIT LAGI, BU...', 'KERETA KEMBALI KE ARAH PONDOK MENTOK.',
  'BU, ASEP UDAH MANDI... DALAM MIMPI.', 'PERHATIAN. BARANG TERTINGGAL, HARAP SEGERA DIAMBIL.', 'LHO, SEP? RAJIN AMAT JAM SEGINI UDAH BERANGKAT?', 'CUP... URANG TEH BELUM PULANG DARI KEMARIN.', 'HAH?!',
  'TAPI LUMAYAN, EUY. MUTER SEHARIAN, BAYARNYA SEKALI.', 'SEP! INI STASIUN KANTOR KAMU! BANGUN!', 'TENANG, CUP... URANG PUNYA ALARM ALAMI.'];
const speaks = (f, who) => LINES.some(([w, a, b]) => w === who && f >= a - 2 && f <= b + 2);
const talk = (f, who, expr) => { if (!speaks(f, who)) return expr; const v = VIS[f] || 'X'; return v !== 'X' ? expr + '_v' + v : expr; };
export const CARD = 1520;
const ST2 = 237, ST3 = 451, ST4 = 712, ST5 = 867, SLEEP1 = 205, WAKE = 962, SLEEP2 = 1440;   // tahap waktu
const stage = (f) => (f < ST2 ? 1 : f < ST3 ? 2 : f < ST4 ? 3 : f < ST5 ? 4 : 5);
const CLOCK = ['17.00', '18.30', '21.00', '01.00', '06.00'];
const SH = [['hook', 0, 116], ['tidur', 117, ST2 - 1], ['ujung', ST2, ST3 - 1], ['gantung', ST3, 545], ['gantung2', 546, ST4 - 1], ['rak', ST4, ST5 - 1],
  ['pagi', ST5, 978], ['punch', 979, 1105], ['hah', 1106, 1148], ['tag', 1149, 1266], ['akhir', 1267, 1559]];
const LT = { 1: 'sore', 2: 'senja', 3: 'malam', 4: 'dini', 5: 'pagi' };
export const SHOTS = SH.map(([id, a, b]) => ({ id, a, b, light: LT[stage(a)] }));
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const base = { el: 45, ground: '#5a5a60', hemi: 1.45, fogNear: 40, fogFar: 240, sat: 1.08, vig: 0.24, shadowExt: 10, az: 120 };
export const LIGHTS = {
  sore: { ...base, sky: '#fff0dc', sun: '#ffd8a8', sunI: 2.3, fog: '#f0e0c8', skyTop: '#f0a060', skyHor: '#ffd8a0', gain: '#fff2e0' },
  senja: { ...base, sky: '#f0e4f0', sun: '#ffc0a0', sunI: 2.0, fog: '#d8c8d8', skyTop: '#8a6aa8', skyHor: '#f0a080', gain: '#fff0ec' },
  malam: { ...base, hemi: 1.2, sky: '#d8e0f8', sun: '#c8d8ff', sunI: 1.7, fog: '#30344a', skyTop: '#101830', skyHor: '#2a3050', gain: '#e8eeff', vig: 0.34 },
  dini: { ...base, hemi: 1.05, sky: '#c8d4f0', sun: '#b0c4ff', sunI: 1.5, fog: '#20243a', skyTop: '#0a1020', skyHor: '#1a2038', gain: '#dde6ff', vig: 0.4, sat: 0.95 },
  pagi: { ...base, sky: '#fffaf0', sun: '#fff4e0', sunI: 2.6, fog: '#eef0f0', skyTop: '#6ab0f0', skyHor: '#fff4e0', gain: '#fffaf0', sat: 1.12 } };
export const lightFor = (S) => ({ ...LIGHTS[S.light] });
const KX = 1000, FL = 0.5;
const AP = [KX - 0.62, FL, 0.25], UP = [KX + 0.55, FL, 0.4];          // Asep di tiang, Ucup
const AH = [KX + 0.74, FL + 0.95, 0.22];                                 // Asep menggantung (kaki ngambang)
const AR = [KX - 2.0, 3.36, -1.5];                                      // Asep di rak tas
const ucupInX = (f) => lerp(KX + 3.4, UP[0], M.smooth(clamp((f - ST5) / 38)));
const K = (pos, look, fov) => ({ pos, look, fov });
const CAMS = {
  hook: [{ f: 0, ...K([KX - 0.05, 2.0, 4.9], [KX - 0.05, 1.95, 0.2], 48) }, { f: 116, ...K([KX - 0.05, 2.0, 4.5], [KX - 0.05, 1.95, 0.2], 47) }],
  tidur: [{ f: 0, ...K([AP[0] + 0.15, 1.9, 3.9], [AP[0] + 0.1, 2.15, AP[2]], 42) }, { f: 119, ...K([AP[0] + 0.15, 1.9, 3.4], [AP[0] + 0.1, 2.15, AP[2]], 41) }],
  ujung: [{ f: 0, ...K([KX + 0.4, 2.3, 6.4], [KX + 0.1, 2.1, -0.5], 50) }, { f: 213, ...K([KX + 0.2, 2.2, 5.4], [KX - 0.2, 2.1, -0.5], 48) }],     // gerbong kosong, Asep sendirian
  gantung: [{ f: 0, ...K([AH[0] - 0.1, 1.5, 6.6], [AH[0], 2.4, AH[2]], 50) }, { f: 94, ...K([AH[0] - 0.1, 1.5, 6.2], [AH[0], 2.4, AH[2]], 49) }],     // kaki ngambang kelihatan
  gantung2: [{ f: 0, ...K([AH[0] - 0.05, 2.7, 4.3], [AH[0], 2.85, AH[2]], 44) }, { f: 165, ...K([AH[0] - 0.05, 2.7, 3.9], [AH[0], 2.85, AH[2]], 43) }],
  rak: [{ f: 0, ...K([AR[0] + 1.0, 3.55, 2.4], [AR[0] + 1.0, 3.5, AR[2]], 50) }, { f: 154, ...K([AR[0] + 1.0, 3.55, 2.0], [AR[0] + 1.0, 3.5, AR[2]], 48) }],
  pagi: [{ f: 0, ...K([KX + 0.05, 2.0, 5.0], [KX + 0.05, 1.95, 0.2], 48) }, { f: 111, ...K([KX + 0.05, 2.0, 4.7], [KX + 0.05, 1.95, 0.2], 48) }],
  punch: [{ f: 0, ...K([AP[0] + 0.1, 1.9, 3.6], [AP[0], 2.15, AP[2]], 41) }, { f: 126, ...K([AP[0] + 0.1, 1.9, 3.2], [AP[0], 2.15, AP[2]], 40) }],
  hah: [{ f: 0, ...K([UP[0] - 0.1, 1.6, 2.9], [UP[0], 2.05, UP[2]], 40) }, { f: 42, ...K([UP[0] - 0.1, 1.6, 2.8], [UP[0], 2.05, UP[2]], 40) }],
  tag: [{ f: 0, ...K([KX - 0.05, 1.95, 4.3], [KX - 0.05, 2.0, 0.25], 45) }, { f: 117, ...K([KX - 0.05, 1.95, 4.0], [KX - 0.05, 2.0, 0.25], 44) }],
  akhir: [{ f: 0, ...K([KX - 0.05, 2.0, 4.6], [KX - 0.05, 1.98, 0.25], 47) }, { f: 236, ...K([KX - 0.15, 1.95, 3.4], [AP[0] + 0.2, 2.05, 0.25], 43) }] };
const KICKS = [{ f: 1080, a: 0.045 }];
export const camAt = (f) => { const S = shotAt(f), keys = CAMS[S.id].map((k) => ({ ...k, f: S.a + k.f }));
  const c = camFromKeys(keys, f, { kicks: KICKS, creep: 0 });
  const rock = stage(f) === 2 || stage(f) === 4 ? 0.5 : 1;                 // goyang kereta halus
  c.pos = [c.pos[0] + q(rock * (0.008 * Math.sin(f * 0.21) + 0.004 * Math.sin(f * 0.53)), 4), c.pos[1] + q(rock * 0.006 * Math.sin(f * 0.37 + 1), 4), c.pos[2]];
  c.flash = 0; return c; };
const dist = (a, b_) => Math.hypot(a[0] - b_[0], a[1] - b_[1], a[2] - b_[2]);
export const dofAt = (f) => { const C = camAt(f), id = shotAt(f).id; return { focus: dist(C.pos, C.look), cinf: ['hook', 'pagi', 'tag', 'ujung', 'akhir', 'gantung'].includes(id) ? 3 : 8 }; };
const SKY = { 1: '#ffc890', 2: '#c890a0', 3: '#3a4268', 4: '#2a3050', 5: '#ffffff' };
export const worldAt = (f) => ({ curtain: 1, night: false, noBig: true, laugh: 0, krlSky: SKY[stage(f)], krlMove: (f > 340 && f < 470) ? 0 : 1 });

const R = (T, who, o, pos, extra = {}) => ({ key: who + JSON.stringify(o) + (extra.roll || ''), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], ...extra });
const nod = (f, seed, a = 3) => a * Math.sin(f * 0.07 + seed) + 0.5 * a * Math.sin(f * 0.023 + seed * 2);
const walkBob = (w, a = 0.022) => q(a * (0.5 - 0.5 * Math.cos(4 * Math.PI * w)), 3);
const asleep = (f) => (f >= SLEEP1 && f < WAKE) || f >= SLEEP2;
export const actorsAt = (f, T) => {
  const out = [];
  const add = (who, o0, seed, pos, spk, extra = {}) => { const { shake, ...o } = o0, i = idle(f, seed), tl = shake ? q(2.5 * Math.sin(f * 0.9), 1) : 0;
    out.push(R(T, who, { seed, blink: o.blink ?? blinkAt(f, seed), facing: 0, look: 0, ...o, expr: spk ? talk(f, spk, o.expr) : o.expr, bob: q((o.bob || 0) + (o.walk !== undefined ? 0 : i.bob), 3), tilt: q((o.tilt || 0) + i.tilt + tl, 1), headTilt: q((o.headTilt || 0) + i.headTilt + nod(f, seed, o.blink === 1 ? 1.2 : 3), 1) }, pos, { ground: pos[1], ...extra })); };
  const sg = stage(f), breathe = q(0.012 * Math.sin(f * 0.09), 3);
  // ---- Asep ----
  if (sg === 1) {
    const aP = f < 117 ? { L: 'hang', R: 'lift', expr: 'neutral', facing: 1, look: 1 }
      : f < SLEEP1 ? { L: 'hip', R: 'lift', expr: 'smug', facing: 1, look: 1 }
      : { L: 'hang', R: 'lift', expr: 'smile_closed', blink: 1, headTilt: q(lerp(0, 16, M.smooth(clamp((f - SLEEP1) / 10))), 1), tilt: 5, bob: breathe };
    add('asepCommuter', aP, 5, AP, 'A');
  } else if (sg === 2) add('asepCommuter', { L: 'hang', R: 'lift', expr: 'smile_closed', blink: 1, headTilt: 17, tilt: 7, bob: breathe }, 5, AP, 'A');
  else if (sg === 3) add('asepCommuter', { L: 'up', R: 'up', expr: 'smile_closed', blink: 1, headTilt: 22, tilt: q(3 * Math.sin(f * 0.05), 1), bob: breathe }, 5, AH, 'A');
  else if (sg === 4) add('asepCommuter', { L: 'hang', R: 'hang', expr: 'smile_closed', blink: 1, facing: 0, look: 0, bob: breathe }, 5, AR, 'A', { roll: -1.45 });
  else {
    const aP = f < WAKE ? { L: 'hang', R: 'lift', expr: 'smile_closed', blink: 1, headTilt: 15, tilt: 6, bob: breathe }
      : f < 979 ? { L: 'hang', R: 'lift', expr: 'dazed', facing: 1, look: 1 }
      : f < 1106 ? { L: 'hang', R: 'hang', expr: f < 1040 ? 'dazed' : 'sad', facing: 1, look: 1, headTilt: -4 }
      : f < 1149 ? { L: 'hang', R: 'hang', expr: 'neutral', facing: 1, look: 1 }
      : f < 1267 ? { L: 'up', R: 'hip', expr: f < 1200 ? 'grin' : 'laugh', facing: 0, look: 0 }
      : f < 1368 ? { L: 'hang', R: 'lift', expr: 'dazed', facing: 1, look: 1, shake: 1 }
      : f < SLEEP2 ? { L: 'hang', R: 'lift', expr: 'smug', facing: 0, look: 0 }
      : { L: 'hang', R: 'lift', expr: 'smile_closed', blink: 1, headTilt: q(lerp(0, 16, M.smooth(clamp((f - SLEEP2) / 12))), 1), tilt: 6, bob: breathe };
    add('asepCommuter', aP, 5, AP, 'A');
  }
  // ---- Ucup ----
  if (sg === 1) add('ucupBatikPagi', { L: f < 117 ? 'point' : 'hang', R: 'hip', expr: f < 205 ? 'nervous' : 'squint', facing: -1, look: -1, headTilt: f >= 205 ? -8 : 0 }, 9, UP, 'U');
  if (sg === 5) { const walking = f < ST5 + 38, w = ((f - ST5) / 26) % 1;
    const uP = walking ? { L: 'swing', R: 'swing', walk: w, bob: walkBob(w), expr: 'smile_closed', facing: -1, look: -1 }
      : f < 979 ? { L: 'hip', R: 'up', expr: 'grin', facing: -1, look: -1 }
      : f < 1106 ? { L: 'hang', R: 'hang', expr: f < 1060 ? 'neutral' : 'squint', facing: -1, look: -1 }
      : f < 1149 ? { L: 'up', R: 'up', expr: 'shock', facing: -1, look: -1, shake: 1 }
      : f < 1267 ? { L: 'hip', R: 'hip', expr: 'squint', facing: -1, look: -1 }
      : f < 1368 ? { L: 'point', R: 'up', expr: 'shock', facing: -1, look: -1, shake: 1 }
      : { L: 'temple', R: 'hang', expr: f < SLEEP2 + 20 ? 'nervous' : 'dazed', facing: -1, look: -1 };
    add('ucupBatikPagi', uP, 9, [ucupInX(f), FL, UP[2]], 'U'); }
  return out;
};
const FXC = (key, draw, pos, s, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: false, order: 9, ...extra });
// stiker "BARANG HILANG" di jidat (shot rak)
const sticker = (p) => { const g = p.g; g.save(); g.translate(300, 500); g.rotate(-0.25); g.fillStyle = '#ffe14a'; g.strokeStyle = '#14101a'; g.lineWidth = 8;
  g.beginPath(); g.roundRect(-230, -70, 460, 140, 18); g.fill(); g.stroke(); g.font = '700 62px Fredoka, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillStyle = '#d8322f'; g.fillText('BARANG HILANG', 0, -12); g.font = '700 34px Fredoka, sans-serif'; g.fillStyle = '#14101a'; g.fillText('No. 0001 • tas ransel + isinya', 0, 40); g.restore(); };
export const fxAt = (f, T) => { const out = [];
  const sg = stage(f);
  const head = sg === 3 ? [AH[0] + 0.25, AH[1] + 2.0, AH[2] + 0.1] : sg === 4 ? [AR[0] + 1.7, AR[1] + 0.5, AR[2] + 0.3] : [AP[0] + 0.3, AP[1] + 2.1, AP[2] + 0.1];
  if (asleep(f) && !speaks(f, 'A')) out.push(FXC('zz' + (f % 150), (p) => T.fxZzz(p, f), head, 0.42));
  if (sg === 4 && f >= ST4 + 40) out.push(FXC('stk', sticker, [AR[0] + 0.8, AR[1] + 0.12, AR[2] + 0.5], 0.36, { order: 10 }));
  return out; };

// ---- overlay ----
const pop = (f, a, n = 6) => (f < a ? 0 : q(M.back(clamp((f - a) / n)), 2));
const out_ = (f, b_, n = 5) => q(1 - M.smooth(ramp(f, b_ - n, b_)), 2);
const popk = (f, a, b_) => (f < a || f >= b_ ? 0 : Math.min(pop(f, a), out_(f, b_)));
const SPK = { A: ['#5dff8a', 'ASEP'], U: ['#ffb03a', 'UCUP'], P: ['#ffe14a', 'PENGUMUMAN'] };
const put = (g, cx, cy, sc, k, fn) => { if (k <= 0.01) return; g.save(); g.translate(cx, cy); g.scale(sc * k, sc * k); g.translate(-300, -500); fn({ g }); g.restore(); };
const font = (g, px, w = 700) => { g.font = `${w} ${px}px Fredoka, sans-serif`; };
const STARTS = [0, ST2, ST3, ST4, ST5];
// lencana jam + putaran (kanan atas)
const clock = (g, f) => { if (f >= CARD) return; const sg = stage(f), k = sg === 1 ? 1 : pop(f, STARTS[sg - 1], 8);
  g.save(); g.translate(880, 250); g.scale(k, k); g.fillStyle = sg >= 3 && sg <= 4 ? '#1d2440' : '#fff8e8'; g.strokeStyle = '#14101a'; g.lineWidth = 6;
  g.beginPath(); g.roundRect(-150, -70, 300, 140, 26); g.fill(); g.stroke(); g.textAlign = 'center'; g.textBaseline = 'middle';
  font(g, 64); g.fillStyle = sg >= 3 && sg <= 4 ? '#ffe14a' : '#14101a'; g.fillText('🕐 ' + CLOCK[sg - 1], 0, -14);
  font(g, 30); g.fillStyle = sg >= 3 && sg <= 4 ? '#c8d0f0' : '#7a6a5a'; g.fillText(sg === 1 ? 'BERANGKAT' : sg === 5 ? 'BESOKNYA' : 'PUTARAN KE-' + (sg - 1), 0, 40); g.restore(); };
// transisi lompat waktu: teks besar di tengah
const jump = (g, f) => { for (const [s, lbl] of [[ST2, '⏩ 1,5 JAM KEMUDIAN'], [ST3, '⏩ 4 JAM KEMUDIAN'], [ST4, '⏩ TENGAH MALAM'], [ST5, '⏩ BESOK PAGINYA']]) {
  const k = popk(f, s - 2, s + 30); if (k <= 0.01) continue; g.save(); g.fillStyle = `rgba(10,10,20,${0.35 * k})`; g.fillRect(0, 0, 1080, 1920);
  g.translate(540, 820); g.scale(k, k); g.rotate(-0.04); font(g, 84); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 14; g.strokeStyle = '#14101a';
  g.strokeText(lbl, 0, 0); g.fillStyle = '#ffe14a'; g.fillText(lbl, 0, 0); g.restore(); } };
// papan stasiun / pengumuman (atas)
const sign = (g, f, a, b_, txt, bg) => { const k = popk(f, a, b_); if (k <= 0.01) return; g.save(); g.translate(400, 250); g.scale(k, k); font(g, 50); g.textAlign = 'center'; g.textBaseline = 'middle';
  const w = g.measureText(txt).width + 70; g.fillStyle = bg; g.strokeStyle = '#14101a'; g.lineWidth = 7; g.beginPath(); g.roundRect(-w / 2, -48, w, 96, 20); g.fill(); g.stroke();
  g.fillStyle = '#ffffff'; g.fillText(txt, 0, 3); g.restore(); };
// kartu tap (tag)
const tapCard = (g, f) => { const k = popk(f, 1160, 1266); if (k <= 0.01) return; g.save(); g.translate(540, 470); g.scale(k, k); g.rotate(-0.03);
  g.fillStyle = '#fffdf6'; g.strokeStyle = '#14101a'; g.lineWidth = 7; g.beginPath(); g.roundRect(-300, -110, 600, 220, 26); g.fill(); g.stroke();
  g.fillStyle = '#e0303a'; g.beginPath(); g.roundRect(-300, -110, 600, 60, [26, 26, 0, 0]); g.fill(); g.stroke();
  font(g, 36); g.textAlign = 'center'; g.fillStyle = '#ffffff'; g.fillText('RIWAYAT PERJALANAN', 0, -68);
  g.textAlign = 'left'; font(g, 36); g.fillStyle = '#2b2b30'; g.fillText('TAP MASUK: kemarin 16.58', -260, 0);
  if (f >= 1200) { g.fillText('TAP KELUAR: ', -260, 60); g.fillStyle = '#e0303a'; g.fillText('belum 🫠', 0, 60); } g.restore(); };
export const overlayAt = (f, g, T) => {
  clock(g, f);
  sign(g, f, 250, 440, '🚉 UJUNG BANGET', '#e0303a');
  sign(g, f, 462, 700, '➡ PONDOK MENTOK', '#2f5ab8');
  sign(g, f, 724, 860, '📢 BARANG TERTINGGAL', '#e08a1a');
  tapCard(g, f);
  jump(g, f);
  if (f >= CARD) { g.fillStyle = '#1d1d26'; g.fillRect(0, 0, 1080, 1920); put(g, 540, 820, 1.2, pop(f, CARD), (p) => T.fxRoundCard(p, 'ALARM ALAMI', 'STATUS: MASIH TIDUR', '#2f9ae0', 40)); }
  if (f < CARD) for (let n = LINES.length - 1; n >= 0; n--) { const [who, a, b] = LINES[n]; if (f < a - 1 || f > b + 10) continue;
    const W = TXT[n].split(' '), wt = W.map((w) => w.replace(/[^A-Z0-9]/g, '').length + 2), tot = wt.reduce((x, y) => x + y, 0); let acc = 0, idx = 0;
    W.forEach((w, k) => { if (f >= a + (b - a) * acc / tot) idx = k; acc += wt[k]; });
    const [hue, nm] = SPK[who];
    const s0 = Math.floor(idx / 3) * 3, chunk = W.slice(s0, s0 + 3), st0 = a + (b - a) * W.slice(0, s0).reduce((x, w) => x + w.replace(/[^A-Z0-9]/g, '').length + 2, 0) / tot;
    put(g, 540, 1430, 1.75, f < 1 ? 1 : pop(f, st0 - 1, 4), (p) => T.fxBigCap(p, chunk, idx - s0, hue, nm, 1)); break; }
};
