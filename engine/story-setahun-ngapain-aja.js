// "Setahun Ngapain Aja? (Evaluasi Akhir Tahun)" (gaya sinematik baru + aturan rotasi: latar kantor, tokoh baru Bos).
// Set baru "kantor coworking" (OFX=920): open space (meja + laptop + galon), ruang meeting (papan Q4), pojok colokan + AC.
// Bos (bosMilenial, suara Orus) mengevaluasi Asep (asepMagang): KPI Asep = colokan, galon, wallpaper. Ditanya balik: Bos cuma meeting
// "bahas kenapa meeting kita kebanyakan". Tag: Bos diam-diam nanya colokan. Penutup: berdua nge-charge di pojok colokan.
import { M, camFromKeys, idle, blinkAt, q, clamp, lerp, ramp } from './motion.js';
import { VIS } from './visemes.js';
export const TOTAL = 1475;
const LINES = [['B', 12, 143], ['A', 158, 220], ['B', 234, 330], ['A', 343, 438], ['B', 453, 524], ['A', 537, 694], ['B', 709, 807], ['A', 825, 927], ['B', 951, 1002], ['A', 1017, 1050], ['B', 1074, 1149], ['B', 1185, 1272], ['A', 1290, 1398]];
const TXT = ['SEP. EVALUASI AKHIR TAHUN. SETAHUN INI... KAMU NGAPAIN AJA?', 'WADUH, KALIMAT VIRAL TEH NYAMPE KANTOR!', 'SANTAI. SHOW ME YOUR ACHIEVEMENT, LITERALLY.', 'SIAP, PAK! SATU: NEMU COLOKAN PALING DEKET AC, EUY.',
  '...OKE. DUA?', 'DUA: HAFAL JADWAL GALON DIGANTI. TIGA: GANTI WALLPAPER LAPTOP DUA BELAS KALI!', 'SEP. ITU BUKAN PENCAPAIAN. ITU KEGIATAN.', 'KALAU BAPAK SENDIRI... SETAHUN NGAPAIN AJA, PAK?',
  'SAYA? ...MEETING.', 'MEETING BAHAS APA, PAK?', 'BAHAS... KENAPA MEETING KITA KEBANYAKAN.', 'EH, COLOKAN DEKET AC ITU... DI MANA?', 'SETAHUN NGAPAIN AJA? YANG PENTING COLOKAN AMAN.'];
const speaks = (f, who) => LINES.some(([w, a, b]) => w === who && f >= a - 2 && f <= b + 2);
const talk = (f, who, expr) => { if (!speaks(f, who)) return expr; const v = VIS[f] || 'X'; return v !== 'X' ? expr + '_v' + v : expr; };
export const CARD = 1440;
const MEET = 234, COL = 1290;          // pindah ke ruang meeting; pindah ke pojok colokan
const SH = [['hook', 0, 157], ['panik', 158, MEET - 1], ['meet', MEET, 536], ['kpi', 537, 708], ['bos7', 709, 824], ['balik', 825, 950], ['ots', 951, 1073],
  ['punch', 1074, 1149], ['reaksi', 1150, 1184], ['tag', 1185, COL - 1], ['colokan', COL, 1475]];
export const SHOTS = SH.map(([id, a, b]) => ({ id, a, b, light: 'kantor' }));
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
export const LIGHTS = {
  kantor: { az: 130, el: 45, sky: '#fffaf0', ground: '#6a5a50', hemi: 1.5, sun: '#fff4e0', sunI: 2.4, fog: '#eef0f0', fogNear: 40, fogFar: 240, skyTop: '#6ab0f0', skyHor: '#fff4e0', sat: 1.1, vig: 0.22, gain: '#fff8ee', shadowExt: 10 } };
export const lightFor = (S) => ({ ...LIGHTS[S.light] });
const OX = 920, FL = 0.5;
const D = [OX - 3.2, FL, -0.7];                       // Asep di meja open space
const BD = [OX - 2.0, FL, -0.35];                     // Bos berhenti di samping meja
const B = [OX + 0.3, FL, -0.3], A = [OX + 1.6, FL, -0.2];          // ruang meeting
const CA = [OX + 4.0, FL, -1.55], CB = [OX + 4.75, FL, -1.6];       // pojok colokan
const bosInX = (f) => lerp(OX - 0.2, BD[0], M.smooth(clamp((f - 4) / 46)));
const K = (pos, look, fov) => ({ pos, look, fov });
const CAMS = {
  hook: [{ f: 0, ...K([OX - 2.6, 1.95, 4.6], [OX - 2.6, 1.95, -0.6], 46) }, { f: 157, ...K([OX - 2.65, 1.95, 3.8], [OX - 2.7, 2.0, -0.6], 44) }],     // push-in pelan: tegang
  panik: [{ f: 0, ...K([D[0] + 0.1, 1.8, 2.5], [D[0], 2.05, D[2]], 40) }, { f: 75, ...K([D[0] + 0.1, 1.8, 2.3], [D[0], 2.05, D[2]], 39) }],
  meet: [{ f: 0, ...K([OX + 0.95, 2.0, 5.6], [OX + 0.95, 1.95, -0.3], 48) }, { f: 302, ...K([OX + 0.95, 2.0, 5.2], [OX + 0.95, 1.95, -0.3], 48) }],
  kpi: [{ f: 0, ...K([A[0] - 0.15, 1.3, 3.5], [A[0], 2.1, A[2]], 42) }, { f: 171, ...K([A[0] - 0.15, 1.3, 3.2], [A[0], 2.1, A[2]], 41) }],            // low: Asep bangga
  bos7: [{ f: 0, ...K([B[0] + 0.15, 1.45, 3.6], [B[0], 2.1, B[2]], 42) }, { f: 115, ...K([B[0] + 0.15, 1.45, 3.4], [B[0], 2.1, B[2]], 41) }],
  balik: [{ f: 0, ...K([OX + 0.95, 2.0, 5.0], [OX + 0.95, 1.95, -0.25], 48) }, { f: 125, ...K([OX + 0.95, 2.0, 4.8], [OX + 0.95, 1.95, -0.25], 48) }],
  ots: [{ f: 0, ...K([A[0] + 0.25, 2.05, 3.3], [B[0], 2.0, B[2]], 42) }, { f: 122, ...K([A[0] + 0.15, 2.05, 2.8], [B[0], 2.02, B[2]], 40) }],        // push-in: Bos terpojok
  punch: [{ f: 0, ...K([B[0] + 0.1, 1.35, 3.1], [B[0], 2.15, B[2]], 40) }, { f: 75, ...K([B[0] + 0.1, 1.35, 2.9], [B[0], 2.15, B[2]], 39) }],
  reaksi: [{ f: 0, ...K([A[0] - 0.1, 1.85, 2.6], [A[0], 2.05, A[2]], 40) }, { f: 34, ...K([A[0] - 0.1, 1.85, 2.55], [A[0], 2.05, A[2]], 40) }],
  tag: [{ f: 0, ...K([OX + 0.95, 1.95, 4.0], [OX + 0.95, 2.0, -0.25], 44) }, { f: 104, ...K([OX + 0.95, 1.95, 3.7], [OX + 0.95, 2.0, -0.25], 43) }],
  colokan: [{ f: 0, ...K([OX + 4.38, 2.25, 4.0], [OX + 4.38, 2.65, -1.6], 46) }, { f: 185, ...K([OX + 4.38, 2.25, 3.6], [OX + 4.38, 2.65, -1.6], 45) }] };
const KICKS = [{ f: 1136, a: 0.045 }];
export const camAt = (f) => { const S = shotAt(f), keys = CAMS[S.id].map((k) => ({ ...k, f: S.a + k.f }));
  const c = camFromKeys(keys, f, { kicks: KICKS, creep: 0 });
  c.pos = [c.pos[0] + q(0.006 * Math.sin(f * 0.043) + 0.003 * Math.sin(f * 0.11), 4), c.pos[1] + q(0.004 * Math.sin(f * 0.057 + 1), 4), c.pos[2]];
  c.flash = 0; return c; };
const dist = (a, b_) => Math.hypot(a[0] - b_[0], a[1] - b_[1], a[2] - b_[2]);
export const dofAt = (f) => { const C = camAt(f), id = shotAt(f).id; return { focus: dist(C.pos, C.look), cinf: ['meet', 'balik', 'tag', 'hook', 'colokan'].includes(id) ? 3 : 8 }; };
export const worldAt = (f) => ({ curtain: 1, night: false, noBig: true, laugh: 0 });

const R = (T, who, o, pos, extra = {}) => ({ key: who + JSON.stringify(o), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], ...extra });
const nod = (f, seed, a = 3) => a * Math.sin(f * 0.07 + seed) + 0.5 * a * Math.sin(f * 0.023 + seed * 2);
const walkBob = (w, a = 0.022) => q(a * (0.5 - 0.5 * Math.cos(4 * Math.PI * w)), 3);
export const actorsAt = (f, T) => {
  const out = [];
  const add = (who, o0, seed, pos, spk, extra = {}) => { const { shake, ...o } = o0, i = idle(f, seed), tl = shake ? q(2.5 * Math.sin(f * 0.9), 1) : 0;
    out.push(R(T, who, { seed, blink: o.blink ?? blinkAt(f, seed), facing: 0, look: 0, ...o, expr: spk ? talk(f, spk, o.expr) : o.expr, bob: q((o.bob || 0) + (o.walk !== undefined ? 0 : i.bob), 3), tilt: q((o.tilt || 0) + i.tilt + tl, 1), headTilt: q((o.headTilt || 0) + i.headTilt + nod(f, seed), 1) }, pos, { ground: pos[1], ...extra })); };
  if (f < MEET) { // open space
    const aP = f < 60 ? { L: 'hang', R: 'lift', expr: 'smile_closed', facing: 0, look: 0 }      // asyik main laptop
      : f < 158 ? { L: 'hang', R: 'hang', expr: f < 100 ? 'neutral' : 'nervous', facing: 1, look: 1, shake: f > 120 ? 1 : 0 }
      : { L: 'temple', R: 'hang', expr: 'shock', facing: 0, look: 0, shake: 1 };
    add('asepMagang', aP, 5, D, 'A');
    const walking = f < 50, w = ((f - 4) / 34) % 1;
    const bP = walking ? { L: 'swing', R: 'swing', walk: w, bob: walkBob(w), expr: 'neutral', facing: -1, look: -1 }
      : { L: 'cross', R: 'cross', expr: f < 143 ? 'stern' : 'smug', facing: -1, look: -1 };
    add('bosMilenial', bP, 8, [bosInX(f), FL, BD[2]], 'B');
    return out; }
  if (f < COL) { // ruang meeting
    const aP = f < 343 ? { L: 'hang', R: 'hang', expr: 'nervous', facing: -1, look: -1 }
      : f < 453 ? { L: 'up', R: 'hang', expr: 'grin', facing: -1, look: -1 }
      : f < 537 ? { L: 'hip', R: 'hip', expr: 'smug', facing: -1, look: -1 }
      : f < 600 ? { L: 'point', R: 'hip', expr: 'grin', facing: 0, look: 0 }
      : f < 709 ? { L: 'up', R: 'up', expr: 'laugh', facing: 0, look: 0 }
      : f < 825 ? { L: 'hang', R: 'hang', expr: f < 780 ? 'neutral' : 'dazed', facing: -1, look: -1 }
      : f < 951 ? { L: 'hang', R: 'point', expr: 'neutral', facing: -1, look: -1, headTilt: 6 }
      : f < 1074 ? { L: 'hang', R: 'hang', expr: 'squint', facing: -1, look: -1 }
      : f < 1185 ? { L: 'hang', R: 'hang', expr: f < 1150 ? 'neutral' : 'dazed', facing: f < 1150 ? -1 : 0, look: f < 1150 ? -1 : 0, blink: f >= 1160 && f < 1166 ? 1 : undefined }
      : { L: 'hang', R: 'hang', expr: f < 1240 ? 'squint' : 'smug', facing: -1, look: -1 };
    add('asepMagang', aP, 5, A, 'A');
    const bP = f < 343 ? { L: 'hip', R: 'up', expr: 'smug', facing: 1, look: 1 }
      : f < 453 ? { L: 'cross', R: 'cross', expr: 'neutral', facing: 1, look: 1 }
      : f < 537 ? { L: 'cross', R: 'cross', expr: 'squint', facing: 1, look: 1 }
      : f < 709 ? { L: 'temple', R: 'hang', expr: 'dazed', facing: 1, look: 1 }
      : f < 825 ? { L: 'hip', R: 'point', expr: 'stern', facing: 1, look: 1 }
      : f < 951 ? { L: 'cross', R: 'cross', expr: f < 880 ? 'stern' : 'shock', facing: 1, look: 1 }
      : f < 980 ? { L: 'hang', R: 'hang', expr: 'nervous', facing: 0, look: 0 }
      : f < 1074 ? { L: 'hip', R: 'up', expr: 'smug', facing: 1, look: 1 }
      : f < 1185 ? { L: 'up', R: 'hip', expr: 'smug', facing: 0, look: 0, headTilt: 5 }
      : { L: 'hang', R: 'temple', expr: 'nervous', facing: 1, look: Math.floor((f - 1185) / 22) % 2 ? 1 : -1, headTilt: -6 };   // berbisik, melirik kiri-kanan
    add('bosMilenial', bP, 8, [f >= 1185 ? lerp(B[0], B[0] + 0.45, M.smooth(clamp((f - 1185) / 24))) : B[0], FL, B[2]], 'B');
    return out; }
  // pojok colokan: berdua nge-charge HP
  add('asepMagang', { L: 'lift', R: 'hang', expr: f < 1300 ? 'smile_closed' : 'smug', facing: 0, look: 0 }, 5, CA, 'A');
  add('bosMilenial', { L: 'lift', R: 'hang', expr: 'smile_closed', facing: -1, look: -1, headTilt: -5 }, 8, CB, 'B');
  return out;
};
const FXC = (key, draw, pos, s, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: false, order: 9, ...extra });
export const fxAt = (f, T) => { const out = [];
  if (f >= COL) { out.push(FXC('hpA', (p) => T.fxHPKecil(p, 1), [CA[0] + 0.32, 1.66, CA[2] + 0.2], 0.14)); out.push(FXC('hpB', (p) => T.fxHPKecil(p, 1), [CB[0] - 0.3, 1.66, CB[2] + 0.2], 0.14)); }
  return out; };

// ---- overlay ----
const pop = (f, a, n = 6) => (f < a ? 0 : q(M.back(clamp((f - a) / n)), 2));
const out_ = (f, b_, n = 5) => q(1 - M.smooth(ramp(f, b_ - n, b_)), 2);
const popk = (f, a, b_) => (f < a || f >= b_ ? 0 : Math.min(pop(f, a), out_(f, b_)));
const SPK = { A: ['#5dff8a', 'ASEP'], B: ['#8ad0ff', 'BOS'] };
const put = (g, cx, cy, sc, k, fn) => { if (k <= 0.01) return; g.save(); g.translate(cx, cy); g.scale(sc * k, sc * k); g.translate(-300, -500); fn({ g }); g.restore(); };
const font = (g, px, w = 700) => { g.font = `${w} ${px}px Fredoka, sans-serif`; };
const pill = (g, f, a, b_, txt, bg, fg, y) => { const k = popk(f, a, b_); if (k <= 0.01) return; g.save(); g.translate(540, y); g.scale(k, k); font(g, 52); g.textAlign = 'center'; g.textBaseline = 'middle';
  const w = g.measureText(txt).width + 80; g.fillStyle = bg; g.strokeStyle = '#14101a'; g.lineWidth = 7; g.beginPath(); g.roundRect(-w / 2, -46, w, 92, 46); g.fill(); g.stroke();
  g.fillStyle = fg; g.fillText(txt, 0, 3); g.restore(); };
// kartu KPI (di atas): baris muncul satu per satu, stempel di akhir
const kpiCard = (g, f, a, b_, title, rows, stamp) => { const k = popk(f, a, b_); if (k <= 0.01) return;
  g.save(); g.translate(540, 330); g.scale(k, k); g.fillStyle = '#fffdf6'; g.strokeStyle = '#14101a'; g.lineWidth = 7; g.beginPath(); g.roundRect(-330, -150, 660, 300, 30); g.fill(); g.stroke();
  g.fillStyle = '#2f5ab8'; g.beginPath(); g.roundRect(-330, -150, 660, 70, [30, 30, 0, 0]); g.fill(); g.stroke();
  font(g, 42); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffffff'; g.fillText(title, 0, -114);
  g.textAlign = 'left'; rows.forEach(([t0, txt], i) => { const kr = pop(f, t0, 6); if (kr <= 0.01) return; g.save(); g.translate(-290, -40 + i * 66); g.scale(kr, kr);
    font(g, 40); g.fillStyle = '#2b2b30'; g.fillText(txt, 0, 0); g.restore(); });
  if (stamp && f >= stamp[0]) { const ks = q(1 + 1.5 * (1 - M.smooth(clamp((f - stamp[0]) / 6))), 2); g.save(); g.translate(110, 40); g.rotate(-0.18); g.scale(ks, ks);
    g.strokeStyle = '#e0303a'; g.lineWidth = 9; g.beginPath(); g.roundRect(-210, -52, 420, 104, 16); g.stroke(); font(g, 62); g.textAlign = 'center'; g.fillStyle = '#e0303a'; g.fillText(stamp[1], 0, 4); g.restore(); }
  g.restore(); };
export const overlayAt = (f, g, T) => {
  pill(g, f, 20, 232, 'EVALUASI AKHIR TAHUN', '#ffe14a', '#14101a', 250);
  kpiCard(g, f, 343, 950, 'KPI ASEP 2026', [[390, '🔌 Colokan dekat AC   ✅'], [560, '💧 Jadwal galon         ✅'], [620, '🖼 Wallpaper x12          ✅']], [770, 'INI KEGIATAN']);
  kpiCard(g, f, 990, 1184, 'KPI BOS 2026', [[992, '📅 Meeting          x247'], [1095, '📝 Bahas: kebanyakan'], [1118, '      meeting  🤡']], null);
  if (f >= CARD) { g.fillStyle = '#1d1d26'; g.fillRect(0, 0, 1080, 1920); put(g, 540, 820, 1.2, pop(f, CARD), (p) => T.fxRoundCard(p, 'SETAHUN NGAPAIN AJA?', 'COLOKAN: AMAN', '#4ac8a0', 40)); }
  if (f < CARD) for (let n = LINES.length - 1; n >= 0; n--) { const [who, a, b] = LINES[n]; if (f < a - 1 || f > b + 10) continue;
    const W = TXT[n].split(' '), wt = W.map((w) => w.replace(/[^A-Z0-9]/g, '').length + 2), tot = wt.reduce((x, y) => x + y, 0); let acc = 0, idx = 0;
    W.forEach((w, k) => { if (f >= a + (b - a) * acc / tot) idx = k; acc += wt[k]; });
    const [hue, nm] = SPK[who];
    const s0 = Math.floor(idx / 3) * 3, chunk = W.slice(s0, s0 + 3), st0 = a + (b - a) * W.slice(0, s0).reduce((x, w) => x + w.replace(/[^A-Z0-9]/g, '').length + 2, 0) / tot;
    put(g, 540, 1430, 1.75, f < 1 ? 1 : pop(f, st0 - 1, 4), (p) => T.fxBigCap(p, chunk, idx - s0, hue, nm, 1)); break; }
};
