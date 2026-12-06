// "Teh, Kerupuk Satu" (gaya sinematik baru, rotasi: tokoh baru Teteh Kasir + set baru minimarket x=1300; penutup singkat di teras rumah No.17 malam).
// Eskalasi: beli kerupuk Rp2.000 -> "sekalian pulsa/kantong/member/donasi?" -> Asep gengsi bilang "iya semua" -> promo sabun -> kipas angin -> barang numpuk, struk ngalir ke lantai & melilit Asep
// -> total Rp847.000 -> "urang cuma bawa dua rebu" -> "bisa, kerupuknya aja" (barang hilang) -> "sekalian pulsanya, Kak?" -> Asep kabur -> di rumah: kerupuknya ketinggalan, yang kebawa cuma struk 1,2 km.
import { M, camFromKeys, idle, blinkAt, q, clamp, lerp, ramp } from './motion.js';
import { VIS } from './visemes.js';
export const TOTAL = 1284;
const LINES = [['A', 12, 69], ['T', 84, 200], ['A', 215, 267], ['T', 288, 372], ['A', 384, 455], ['T', 494, 561], ['T', 632, 714], ['A', 750, 812], ['T', 836, 916], ['T', 949, 983], ['I', 1034, 1096], ['A', 1114, 1247]];
const TXT = ['TEH, KERUPUK SATU. DUA REBU, PAS YA!', 'SEKALIAN PULSANYA, KAK? KANTONG PLASTIKNYA? KARTU MEMBER? DONASI KEMBALIANNYA?', 'I-IYA, TEH... IYA, SEMUA!', 'LAGI PROMO, KAK! BELI DUA SABUN, GRATIS SATU SABUN!',
  'WIH, GRATIS?! AMBIL, TEH, AMBIL!', 'TAMBAH LIMA PULUH RIBU, DAPET KIPAS ANGIN, KAK!', 'TOTALNYA... DELAPAN RATUS EMPAT PULUH TUJUH RIBU, KAK.', 'TEH... URANG CUMA BAWA DUA REBU.',
  'BISA KOK, KAK. KERUPUKNYA AJA, DUA RIBU.', 'SEKALIAN PULSANYA, KAK?', 'SEP! KERUPUKNYA MANA?', 'KERUPUKNYA KETINGGALAN, BU... YANG KEBAWA CUMA STRUKNYA.'];
const speaks = (f, who) => LINES.some(([w, a, b]) => w === who && f >= a - 2 && f <= b + 2);
const talk = (f, who, expr) => { if (!speaks(f, who)) return expr; const v = VIS[f] || 'X'; return v !== 'X' ? expr + '_v' + v : expr; };
export const CARD = 1258;
const VANISH = 880, KABUR = 990, RUMAH = 1020;
const SH = [['buka', 0, 80], ['tawar', 81, 210], ['iya', 211, 283], ['promo', 284, 480], ['montase', 481, 625], ['total', 626, 742], ['kalah', 743, 830], ['bisa', 831, 940], ['pulsa', 941, 989], ['kabur', 990, 1019], ['rumah', 1020, 1284]];
export const SHOTS = SH.map(([id, a, b]) => ({ id, a, b, light: id === 'rumah' ? 'malam' : 'mm' }));
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
export const LIGHTS = {
  mm: { az: 30, el: 70, sky: '#f4f8ff', ground: '#d8dce0', hemi: 1.6, sun: '#ffffff', sunI: 1.15, fog: '#e8eef4', fogNear: 30, fogFar: 140, skyTop: '#1c2a48', skyHor: '#2a3a5a', sat: 1.1, vig: 0.2, gain: '#f6f9ff', shadowExt: 9 },
  malam: { az: 60, el: 40, sky: '#8a98c8', ground: '#1a2030', hemi: 0.95, sun: '#ffd8a0', sunI: 1.5, fog: '#141c34', fogNear: 25, fogFar: 120, skyTop: '#050a1e', skyHor: '#1c2a4a', sat: 1.05, vig: 0.45, gain: '#e8ecff', shadowExt: 10 } };
export const lightFor = (S) => ({ ...LIGHTS[S.light] });
const MMX = 1300, FL = 0.5, HR = 240, SW = 0.53;
const TEH = [MMX - 0.25, FL, -1.35], ASP = [MMX + 1.05, FL, 0.0];
const TEHX = (f) => f >= 600 && f < VANISH ? lerp(MMX - 0.25, MMX - 1.2, M.smooth(clamp((f - 600) / 18))) : MMX - 0.25;   // Teteh minggir, ngintip dari samping tumpukan
const PILE = [MMX - 0.05, FL + 1.06, -0.5];   // tumpukan belanjaan di atas meja kasir
const IR = [HR + 0.35, SW, 0.85];
const K = (pos, look, fov) => ({ pos, look, fov });
const CAMS = {
  buka: [{ f: 0, ...K([MMX + 0.75, FL + 1.4, 5.0], [MMX + 0.4, FL + 1.45, -0.5], 46) }, { f: 80, ...K([MMX + 0.7, FL + 1.4, 4.6], [MMX + 0.4, FL + 1.45, -0.5], 45) }],
  tawar: [{ f: 0, ...K([TEH[0] + 0.2, FL + 1.15, 2.4], [TEH[0], FL + 1.75, TEH[2]], 44) }, { f: 129, ...K([TEH[0] + 0.15, FL + 1.15, 2.05], [TEH[0], FL + 1.75, TEH[2]], 43) }],   // low: Teteh "berkuasa"
  iya: [{ f: 0, ...K([MMX + 0.5, FL + 1.5, 5.2], [MMX + 0.4, FL + 1.35, -0.5], 46) }, { f: 72, ...K([MMX + 0.5, FL + 1.5, 5.0], [MMX + 0.4, FL + 1.35, -0.5], 46) }],
  promo: [{ f: 0, ...K([MMX + 0.4, FL + 1.45, 5.4], [MMX + 0.35, FL + 1.35, -0.5], 47) }, { f: 196, ...K([MMX + 0.4, FL + 1.45, 4.7], [MMX + 0.35, FL + 1.4, -0.5], 46) }],
  montase: [{ f: 0, ...K([MMX + 0.2, FL + 2.1, 6.8], [MMX + 0.3, FL + 1.1, -0.2], 50) }, { f: 144, ...K([MMX + 0.2, FL + 2.1, 6.2], [MMX + 0.3, FL + 1.1, -0.2], 49) }],
  total: [{ f: 0, ...K([MMX - 0.9, FL + 1.55, 3.3], [MMX - 0.95, FL + 1.45, TEH[2]], 44) }, { f: 116, ...K([MMX - 0.95, FL + 1.55, 2.6], [MMX - 1.0, FL + 1.5, TEH[2]], 42) }],
  kalah: [{ f: 0, ...K([ASP[0] + 0.1, FL + 3.7, 2.6], [ASP[0] - 0.1, FL + 0.9, ASP[2]], 46) }, { f: 87, ...K([ASP[0] + 0.1, FL + 3.6, 2.4], [ASP[0] - 0.1, FL + 0.9, ASP[2]], 46) }],   // high angle: kalah
  bisa: [{ f: 0, ...K([MMX + 0.4, FL + 1.45, 5.2], [MMX + 0.35, FL + 1.35, -0.5], 47) }, { f: 109, ...K([MMX + 0.4, FL + 1.45, 5.0], [MMX + 0.35, FL + 1.35, -0.5], 47) }],
  pulsa: [{ f: 0, ...K([TEH[0] + 0.15, FL + 1.25, 2.2], [TEH[0], FL + 1.8, TEH[2]], 43) }, { f: 48, ...K([TEH[0] + 0.15, FL + 1.25, 1.95], [TEH[0], FL + 1.8, TEH[2]], 42) }],
  kabur: [{ f: 0, ...K([MMX + 1.6, FL + 1.6, 6.4], [MMX + 2.2, FL + 1.1, 0.2], 52) }, { f: 29, ...K([MMX + 2.2, FL + 1.6, 6.4], [MMX + 3.0, FL + 1.1, 0.2], 52) }],
  rumah: [{ f: 0, ...K([HR - 0.9, 1.7, 6.2], [HR - 0.7, 1.75, 0.6], 50) }, { f: 90, ...K([HR - 0.4, 1.7, 5.6], [HR - 0.2, 1.8, 0.7], 48) }, { f: 264, ...K([HR - 0.3, 1.7, 5.0], [HR - 0.2, 1.85, 0.7], 47) }] };
const KICKS = [{ f: 700, a: 0.045 }];
export const camAt = (f) => { const S = shotAt(f), keys = CAMS[S.id].map((k) => ({ ...k, f: S.a + k.f }));
  const c = camFromKeys(keys, f, { kicks: KICKS, creep: 0 });
  c.pos = [c.pos[0] + q(0.006 * Math.sin(f * 0.19) + 0.003 * Math.sin(f * 0.51), 4), c.pos[1] + q(0.005 * Math.sin(f * 0.33 + 1), 4), c.pos[2]];
  c.roll = 0; c.flash = 0; return c; };
const dist = (a, b_) => Math.hypot(a[0] - b_[0], a[1] - b_[1], a[2] - b_[2]);
export const dofAt = (f) => { const C = camAt(f), id = shotAt(f).id; return { focus: dist(C.pos, C.look), cinf: ['tawar', 'total', 'pulsa', 'kalah'].includes(id) ? 8 : 3 }; };
export const worldAt = (f) => ({ curtain: 1, night: f >= RUMAH, noBig: true, laugh: 0, krlMove: 0, rideOn: 0 });

// ---------- belanjaan: [frame muncul, jenis, x(px kanvas), y dasar, harga] ----------
const ITEMS = [[96, 'pulsa', 130, 1000, 52000], [126, 'kantong', 470, 1000, 500], [156, 'member', 250, 1000, 25000], [186, 'donasi', 380, 1000, 200],
  [318, 'sabun', 180, 920, 9500], [334, 'sabun', 300, 920, 9500], [350, 'sabun', 420, 920, 0],
  [520, 'kipas', 300, 820, 50000], [570, 'payung', 110, 900, 35000], [580, 'gelas', 500, 880, 18000], [590, 'boneka', 190, 760, 89000], [600, 'ember', 420, 760, 25000],
  [608, 'mi', 300, 640, 115000], [614, 'galon', 120, 620, 22000], [619, 'ban', 470, 620, 160000], [623, 'mi', 300, 500, 115000], [627, 'kipas', 160, 470, 50000], [631, 'boneka', 450, 470, 89000]];
const TOTALRP = 847000;
const shown = (f) => f < VANISH ? ITEMS.filter((it) => f >= it[0]) : [];
const totalAt = (f) => { if (f < 12) return 0; if (f >= VANISH) return 2000; if (f >= 690) return TOTALRP;
  const s = 2000 + shown(f).reduce((a, it) => a + it[4], 0); return Math.min(s, TOTALRP); };
const struk = (f) => f < 215 ? 0 : f < VANISH + 60 ? clamp((f - 215) / 470) : 1;   // panjang struk 0..1 (tetap panjang sampai rumah)

const R = (T, who, o, pos, extra = {}) => ({ key: who + JSON.stringify(o) + (extra.roll || '') + (extra.s || ''), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], ...extra });
const nod = (f, seed, a = 3) => a * Math.sin(f * 0.07 + seed) + 0.5 * a * Math.sin(f * 0.023 + seed * 2);
const walkBob = (w, a = 0.022) => q(a * (0.5 - 0.5 * Math.cos(4 * Math.PI * w)), 3);
const A = 'asepBeliKerupuk', TK = 'tehKasir', IB = 'ibuDasterKerupuk';
const asepPose = (f) => {
  if (f < 84) return { L: 'up', R: 'point', expr: 'grin', facing: -1, look: -1 };
  if (f < 211) return { L: 'hang', R: 'hang', expr: f < 150 ? 'nervous' : 'dazed', facing: -1, look: -1 };
  if (f < 284) return { L: 'up', R: 'hip', expr: 'grin', facing: f < 240 ? -1 : 0, look: f < 240 ? -1 : 0, headTilt: 5 * Math.sin(f * 0.5) };   // ngangguk-ngangguk gengsi
  if (f < 384) return { L: 'hip', R: 'hang', expr: 'squint', facing: -1, look: -1 };
  if (f < 494) return { L: 'up', R: 'up', expr: 'laugh', facing: -1, look: -1 };
  if (f < 632) return { L: 'up', R: 'hip', expr: 'grin', facing: -1, look: -1, headTilt: 7 * Math.sin(f * 0.45) };   // montase: ngangguk terus
  if (f < 743) return { L: 'hang', R: 'hang', expr: f < 690 ? 'smile_closed' : 'shock', facing: -1, look: -1 };
  if (f < 836) return { L: 'hang', R: 'hang', expr: 'sad', facing: -1, look: -1, headTilt: -6 };
  if (f < VANISH + 20) return { L: 'hang', R: 'hang', expr: 'sad', facing: -1, look: -1 };
  if (f < 949) return { L: 'cheek', R: 'cheek', expr: 'smile_closed', facing: -1, look: -1 };
  return { L: 'hang', R: 'hang', expr: 'shock', facing: -1, look: -1 };
};
const tehPose = (f) => {
  const sweet = { expr: 'grin', facing: 1, look: 1 };
  if (f < 84) return { L: 'hang', R: 'hang', ...sweet };
  if (f < 211) return { L: f % 60 < 30 ? 'point' : 'up', R: 'hip', ...sweet };
  if (f < 494) return { L: 'point', R: 'hip', ...sweet };
  if (f < 632) return { L: 'up', R: 'hip', ...sweet };
  if (f < 836) return { L: 'hip', R: 'hip', expr: 'smile_closed', facing: 1, look: 1 };
  return { L: f < 949 ? 'point' : 'up', R: 'hip', ...sweet };
};
export const actorsAt = (f, T) => {
  const out = [];
  const add = (who, o, seed, pos, spk, extra = {}) => { const i = idle(f, seed);
    out.push(R(T, who, { seed, blink: o.blink ?? blinkAt(f, seed), facing: 0, look: 0, ...o, expr: spk ? talk(f, spk, o.expr) : o.expr, bob: q((o.bob || 0) + (o.walk !== undefined ? 0 : i.bob), 3), tilt: q((o.tilt || 0) + i.tilt, 1), headTilt: q((o.headTilt || 0) + i.headTilt + (o.walk !== undefined ? 0 : nod(f, seed, 2.5)), 1) }, pos, { ground: pos[1], ...extra })); };
  if (f < RUMAH) {
    add(TK, tehPose(f), 7, [TEHX(f), FL, TEH[2]], 'T');
    if (f < KABUR + 4) add(A, asepPose(f), 5, ASP, 'A');
    else { const u = clamp((f - KABUR - 4) / 22), w = ((f - KABUR) / 9) % 1;   // sprint keluar pintu kanan
      add(A, { L: 'swing', R: 'swing', walk: w, bob: walkBob(w, 0.04), expr: 'shock', facing: 1, look: 1 }, 5, [lerp(ASP[0], MMX + 5.8, u * u), FL, lerp(ASP[2], 0.8, u)], 'A'); }
    return out; }
  // ---- teras rumah malam: Asep lari pulang, Ibu di teras ----
  const u = clamp((f - RUMAH) / 34), ax = lerp(HR - 3.4, HR - 0.75, M.smooth(u));
  if (u < 1) { const w = ((f - RUMAH) / 12) % 1; add(A, { L: 'swing', R: 'swing', walk: w, bob: walkBob(w, 0.035), expr: 'shock', facing: 1, look: 1 }, 5, [ax, SW, 0.95], 'A'); }
  else add(A, f < 1114 ? { L: 'temple', R: 'hang', expr: 'dazed', facing: 1, look: 1 } : f < 1190 ? { L: 'reach', R: 'hang', expr: 'nervous', facing: 1, look: 1 } : { L: 'reach', R: 'cheek', expr: 'smile_closed', facing: 0, look: 1 }, 5, [ax, SW, 0.95], 'A');
  add(IB, f < 1034 ? { L: 'hip', R: 'hip', expr: 'neutral', facing: -1, look: -1 } : f < 1110 ? { L: 'point', R: 'hip', expr: 'stern', facing: -1, look: -1 } : f < 1190 ? { L: 'hip', R: 'hip', expr: 'squint', facing: -1, look: -1 } : { L: 'cheek', R: 'hip', expr: 'shock', facing: -1, look: -1 }, 6, IR, 'I');
  return out;
};

// ---------------- properti (kanvas 600x1000, jangkar bawah-tengah) ----------------
const ink = '#14101a';
const box = (g, x, y, w, h, col, r = 10) => { g.fillStyle = col; g.beginPath(); g.roundRect(x - w / 2, y - h, w, h, r); g.fill(); g.stroke(); };
const txt = (g, s, x, y, px, col = '#fff') => { g.fillStyle = col; g.font = `700 ${px}px Fredoka, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, x, y); };
const ITEM = {
  pulsa: (g, x, y) => { box(g, x, y, 90, 130, '#2f6ac8'); txt(g, 'PULSA', x, y - 85, 22); txt(g, '50RB', x, y - 45, 26, '#ffd23a'); },
  kantong: (g, x, y) => { g.fillStyle = 'rgba(250,250,250,0.92)'; g.beginPath(); g.moveTo(x - 70, y); g.lineTo(x - 60, y - 120); g.lineTo(x + 60, y - 120); g.lineTo(x + 70, y); g.closePath(); g.fill(); g.stroke();
    g.beginPath(); g.ellipse(x, y - 135, 34, 26, 0, Math.PI, 0); g.stroke(); },
  member: (g, x, y) => { box(g, x, y, 130, 82, '#f2c232', 12); txt(g, 'MEMBER', x, y - 52, 22, ink); g.fillStyle = '#d8322f'; g.fillRect(x - 55, y - 28, 110, 10); },
  donasi: (g, x, y) => { box(g, x, y, 100, 110, '#3aa86a', 30); g.fillStyle = ink; g.fillRect(x - 25, y - 108, 50, 8); txt(g, '♥', x, y - 52, 44); },
  sabun: (g, x, y) => { box(g, x, y, 110, 80, '#e86aa6', 8); txt(g, 'SABUN', x, y - 40, 24); },
  kipas: (g, x, y) => { g.fillStyle = '#f4f1ea'; g.fillRect(x - 10, y - 140, 20, 140); g.beginPath(); g.ellipse(x, y - 6, 70, 18, 0, 0, 7); g.fill(); g.stroke();
    g.fillStyle = '#7ad8ff'; g.beginPath(); g.arc(x, y - 200, 90, 0, 7); g.fill(); g.stroke(); g.strokeStyle = 'rgba(20,16,26,0.5)'; g.lineWidth = 5;
    for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2; g.beginPath(); g.moveTo(x, y - 200); g.lineTo(x + Math.cos(a) * 88, y - 200 + Math.sin(a) * 88); g.stroke(); } g.strokeStyle = ink; g.lineWidth = 8;
    g.fillStyle = '#d8322f'; g.beginPath(); g.arc(x, y - 200, 18, 0, 7); g.fill(); g.stroke(); },
  payung: (g, x, y) => { g.fillStyle = '#7a4aa8'; g.save(); g.translate(x, y); g.rotate(0.5); g.fillRect(-8, -260, 16, 250); g.beginPath(); g.moveTo(0, -260); g.lineTo(-40, -120); g.lineTo(40, -120); g.closePath(); g.fill(); g.stroke(); g.restore(); },
  gelas: (g, x, y) => { g.fillStyle = 'rgba(200,236,255,0.85)'; g.beginPath(); g.moveTo(x - 40, y - 120); g.lineTo(x + 40, y - 120); g.lineTo(x + 32, y); g.lineTo(x - 32, y); g.closePath(); g.fill(); g.stroke(); },
  boneka: (g, x, y) => { g.fillStyle = '#b8784a'; g.beginPath(); g.arc(x, y - 55, 60, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.arc(x, y - 150, 48, 0, 7); g.fill(); g.stroke();
    for (const s_ of [-1, 1]) { g.beginPath(); g.arc(x + s_ * 38, y - 190, 18, 0, 7); g.fill(); g.stroke(); } g.fillStyle = ink; g.beginPath(); g.arc(x - 16, y - 155, 6, 0, 7); g.arc(x + 16, y - 155, 6, 0, 7); g.fill();
    g.fillStyle = '#d8322f'; g.fillRect(x - 30, y - 108, 60, 12); },
  ember: (g, x, y) => { g.fillStyle = '#2f9ad8'; g.beginPath(); g.moveTo(x - 75, y - 130); g.lineTo(x + 75, y - 130); g.lineTo(x + 58, y); g.lineTo(x - 58, y); g.closePath(); g.fill(); g.stroke(); g.beginPath(); g.ellipse(x, y - 150, 70, 40, 0, Math.PI, 0); g.stroke(); },
  mi: (g, x, y) => { box(g, x, y, 260, 120, '#d8a45a', 6); txt(g, 'MI INSTAN 1 DUS', x, y - 60, 30, ink); },
  galon: (g, x, y) => { g.fillStyle = 'rgba(160,210,255,0.85)'; g.beginPath(); g.roundRect(x - 60, y - 180, 120, 180, 30); g.fill(); g.stroke(); g.fillStyle = '#2f6ac8'; g.fillRect(x - 18, y - 210, 36, 32); g.strokeRect(x - 18, y - 210, 36, 32); },
  ban: (g, x, y) => { g.fillStyle = '#2a2c32'; g.beginPath(); g.arc(x, y - 80, 80, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#9aa2ac'; g.beginPath(); g.arc(x, y - 80, 34, 0, 7); g.fill(); g.stroke(); },
};
const pile = (p, f) => { const g = p.g; g.save(); g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = ink; g.lineWidth = 8;
  for (const [a, k, x, y] of shown(f)) { const s = M.back(clamp((f - a) / 6)); g.save(); g.translate(x, y); g.scale(s, s); g.translate(-x, -y); ITEM[k](g, x, y); g.restore(); }
  g.restore(); };
const kerupuk = (p) => { const g = p.g; g.save(); g.lineJoin = 'round'; g.strokeStyle = ink; g.lineWidth = 8;
  g.fillStyle = 'rgba(255,255,255,0.75)'; g.beginPath(); g.roundRect(180, 640, 240, 360, 26); g.fill(); g.stroke();
  g.fillStyle = '#f6e2b0'; for (const [x, y] of [[250, 720], [350, 740], [260, 840], [350, 860], [300, 930]]) { g.beginPath(); g.arc(x, y, 52, 0, 7); g.fill(); g.lineWidth = 5; g.stroke(); }
  g.lineWidth = 8; g.fillStyle = '#d8322f'; g.fillRect(180, 640, 240, 40); g.strokeRect(180, 640, 240, 40); txt(g, 'KERUPUK', 300, 662, 30); g.restore(); };
// struk: menjuntai dari printer ke lantai, lalu bertumpuk melingkar di lantai (makin besar)
const strukHang = (p, L) => { const g = p.g; g.save(); g.lineJoin = 'round'; g.lineCap = 'round';
  const bot = Math.min(1000, 40 + L * 2600);
  g.strokeStyle = ink; g.lineWidth = 50; g.beginPath(); g.moveTo(300, 20); for (let y = 20; y <= bot; y += 20) g.lineTo(300 + 14 * Math.sin(y * 0.03), y); g.stroke();
  g.strokeStyle = '#fbfaf4'; g.lineWidth = 36; g.stroke();
  g.strokeStyle = 'rgba(20,16,26,0.35)'; g.lineWidth = 3; for (let y = 50; y < bot; y += 34) { g.beginPath(); g.moveTo(286, y); g.lineTo(314, y); g.stroke(); }
  g.restore(); };
const strukHeap = (p, L, seed = 1) => { const g = p.g; g.save(); g.lineJoin = 'round';
  const n = Math.floor(L * 14); for (let k = 0; k < n; k++) { const r = 70 + ((k * 37 + seed * 11) % 90), x = 300 + ((k * 53) % 260) - 130, y = 1000 - 40 - (k % 5) * 30 - Math.floor(k / 5) * 40;
    g.strokeStyle = ink; g.lineWidth = 30; g.beginPath(); g.ellipse(x, y, r, r * 0.32, (k % 3 - 1) * 0.2, 0, 7); g.stroke(); g.strokeStyle = '#fbfaf4'; g.lineWidth = 20; g.stroke(); }
  g.restore(); };
// lilitan struk di badan Asep (di depan tokoh)
const strukWrap = (p, w) => { const g = p.g; g.save(); const n = Math.floor(w * 5.99);
  for (let k = 0; k < n; k++) { const y = 960 - k * 95; g.strokeStyle = ink; g.lineWidth = 34; g.beginPath(); g.ellipse(300, y, 150, 34, (k % 2 ? 0.12 : -0.12), 0.1, Math.PI - 0.1); g.stroke(); g.strokeStyle = '#fbfaf4'; g.lineWidth = 22; g.stroke(); }
  g.restore(); };
// pita struk tergeletak di tanah (rumah), gelombang horizontal
const strukLay = (p) => { const g = p.g; g.save(); g.lineCap = 'round';
  g.strokeStyle = ink; g.lineWidth = 46; g.beginPath(); for (let x = 0; x <= 600; x += 15) g.lineTo(x, 960 + 18 * Math.sin(x * 0.02)); g.stroke(); g.strokeStyle = '#fbfaf4'; g.lineWidth = 32; g.stroke(); g.restore(); };
const FXC = (key, draw, pos, s, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: false, order: 9, ...extra });
export const fxAt = (f, T) => { const out = [];
  if (f < RUMAH) {
    // kerupuk di meja (ketinggalan saat Asep kabur)
    out.push(FXC('krp', kerupuk, [MMX + 0.6, FL + 1.06, -0.45], 0.42, { order: 10 }));
    const sh = shown(f); if (sh.length) out.push(FXC('pile' + sh.length + '_' + Math.min(9, ...sh.map((it) => f - it[0])), (p) => pile(p, f), PILE, 1.0, { order: 11 }));
    const L = struk(f);
    if (L > 0) { out.push(FXC('sh' + Math.round(L * 60), (p) => strukHang(p, L), [MMX + 0.15, FL, -0.5], 0.64, { order: 12 }));
      if (L > 0.45) out.push(FXC('hp' + Math.round(L * 14), (p) => strukHeap(p, (L - 0.45) / 0.55), [MMX + 0.45, FL, -0.15], 1.1, { order: 13 }));
      const w = clamp((f - 540) / 110); if (w > 0 && f < KABUR + 4) out.push(FXC('wr' + Math.floor(w * 6), (p) => strukWrap(p, w), [ASP[0], FL, ASP[2] + 0.25], 0.9, { order: 14 })); }
  } else {
    // pita struk dari kiri layar (jalan) sampai tangan Asep
    const u = clamp((f - RUMAH) / 34), ax = lerp(HR - 3.4, HR - 0.75, M.smooth(u));
    for (let k = 0; k < 8; k++) { const x = ax - 0.55 - k * 0.95; out.push(FXC('lay' + k, strukLay, [x, SW - 0.02, 1.25 + 0.05 * (k % 2)], 1.0, { order: 8 })); }
    if (u >= 1) out.push(FXC('hand' + (f >= 1114 ? 1 : 0), (p) => strukHang(p, 1), [ax + 0.3, SW, 1.15], 0.4, { order: 15 }));
    out.push(FXC('heapR', (p) => strukHeap(p, 0.6, 3), [ax - 0.2, SW, 1.3], 0.9, { order: 14 }));
  }
  return out; };

// ---------------- overlay ----------------
const pop = (f, a, n = 6) => (f < a ? 0 : q(M.back(clamp((f - a) / n)), 2));
const outk = (f, b_, n = 5) => q(1 - M.smooth(ramp(f, b_ - n, b_)), 2);
const popk = (f, a, b_) => (f < a || f >= b_ ? 0 : Math.min(pop(f, a), outk(f, b_)));
const SPK = { A: ['#5dff8a', 'ASEP'], T: ['#ff8a5a', 'TETEH KASIR'], I: ['#ff8ac0', 'IBU'] };
const put = (g, cx, cy, sc, k, fn) => { if (k <= 0.01) return; g.save(); g.translate(cx, cy); g.scale(sc * k, sc * k); g.translate(-300, -500); fn({ g }); g.restore(); };
const font = (g, px, w = 700) => { g.font = `${w} ${px}px Fredoka, sans-serif`; };
const rp = (n) => 'Rp' + n.toLocaleString('id-ID');
// layar total kasir (kanan atas): angka naik, "+ item" melayang
const totalHud = (g, f) => { if (f < 12 || f >= RUMAH) return; const t = totalAt(f), big = t >= 300000; g.save(); g.textBaseline = 'middle';
  const k = pop(f, 12); g.translate(800, 230); g.scale(k, k);
  g.fillStyle = big ? '#d8322f' : '#14101a'; g.strokeStyle = '#14101a'; g.lineWidth = 6; g.beginPath(); g.roundRect(-230, -60, 460, 120, 22); g.fill(); g.stroke();
  font(g, 30); g.fillStyle = '#7ad8ff'; g.textAlign = 'center'; g.fillText('TOTAL BELANJA', 0, -30);
  font(g, 58); g.fillStyle = big && f % 20 < 10 && f < 830 ? '#ffd23a' : '#ffffff'; g.fillText(rp(t), 0, 18);
  g.restore();
  for (const it of ITEMS) { const a = it[0], d = f - a; if (d < 0 || d > 26 || f >= VANISH || !it[4]) continue; const al = 1 - d / 26;
    g.save(); g.globalAlpha = al; font(g, 40); g.textAlign = 'center'; g.lineWidth = 8; g.strokeStyle = '#14101a'; const s = '+' + rp(it[4]); g.strokeText(s, 800, 330 + d * 3); g.fillStyle = '#ffd23a'; g.fillText(s, 800, 330 + d * 3); g.restore(); } };
const label = (g, f, a, b_, txt_, bg, y = 420, x = 540) => { const k = popk(f, a, b_); if (k <= 0.01) return; g.save(); g.translate(x, y); g.scale(k, k); g.rotate(-0.03); font(g, 52); g.textAlign = 'center'; g.textBaseline = 'middle';
  const w = g.measureText(txt_).width + 70; g.fillStyle = bg; g.strokeStyle = '#14101a'; g.lineWidth = 7; g.beginPath(); g.roundRect(-w / 2, -50, w, 100, 22); g.fill(); g.stroke(); g.fillStyle = '#ffffff'; g.fillText(txt_, 0, 3); g.restore(); };
const bigText = (g, f, a, b_, txt_, col, y = 820, sz = 96) => { const k = popk(f, a, b_); if (k <= 0.01) return; g.save(); g.translate(540, y); g.scale(k, k); g.rotate(-0.05); font(g, sz); g.textAlign = 'center'; g.textBaseline = 'middle';
  g.lineWidth = 16; g.strokeStyle = '#14101a'; g.strokeText(txt_, 0, 0); g.fillStyle = col; g.fillText(txt_, 0, 0); g.restore(); };
// hitungan "IYA" (berapa kali Asep bilang iya)
const iyaCount = (f) => (f < 230 ? 0 : f < 400 ? 4 : f < 540 ? 6 : Math.min(17, 6 + Math.floor((f - 540) / 8)));
const iyaBadge = (g, f) => { const n = iyaCount(f); if (!n || f >= 743) return; g.save(); g.translate(230, 230); const k = pop(f, 230); g.scale(k, k);
  g.fillStyle = '#3aa86a'; g.strokeStyle = '#14101a'; g.lineWidth = 6; g.beginPath(); g.roundRect(-170, -50, 340, 100, 22); g.fill(); g.stroke();
  font(g, 46); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('"IYA" x' + n, 0, 3); g.restore(); };
const speed = (g, f) => { if (f < KABUR + 4 || f >= RUMAH) return; g.save(); g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = 10; g.lineCap = 'round';
  for (let k = 0; k < 14; k++) { const y = 500 + ((k * 97 + f * 13) % 900), x = ((k * 211 + f * 60) % 1300) - 200; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 220, y); g.stroke(); } g.restore(); };
export const overlayAt = (f, g, T) => {
  totalHud(g, f); iyaBadge(g, f);
  label(g, f, 240, 283, 'MODE GENGSI: ON', '#7a4aa8', 420);
  label(g, f, 400, 470, 'GRATIS 1 (BAYAR 2) 🧼', '#e86aa6', 420);
  label(g, f, 561, 630, '⏩ 5 MENIT KEMUDIAN', '#14101a', 420);
  bigText(g, f, 700, 742, 'Rp847.000!!', '#ff4a4a', 560, 112);
  label(g, f, 760, 830, 'UANG DI SAKU: Rp2.000', '#14101a', 1080);
  bigText(g, f, VANISH, VANISH + 40, 'POOF!', '#ffd23a', 600, 120);
  speed(g, f); bigText(g, f, KABUR + 2, RUMAH, 'WUUUSH!', '#ffffff', 700, 120);
  label(g, f, 1190, 1250, 'PANJANG STRUK: 1,2 KM 🧾', '#d8322f', 420);
  if (f >= CARD) { g.fillStyle = '#1d1d26'; g.fillRect(0, 0, 1080, 1920); put(g, 540, 820, 1.2, pop(f, CARD), (p) => T.fxRoundCard(p, 'TEH, KERUPUK SATU', 'STRUK: 1,2 KM', '#d8322f', 40)); }
  if (f < CARD) for (let n = LINES.length - 1; n >= 0; n--) { const [who, a, b] = LINES[n]; if (f < a - 1 || f > b + 10) continue;
    const W = TXT[n].split(' '), wt = W.map((w) => w.replace(/[^A-Z0-9]/g, '').length + 2), tot = wt.reduce((x, y) => x + y, 0); let acc = 0, idx = 0;
    W.forEach((w, k) => { if (f >= a + (b - a) * acc / tot) idx = k; acc += wt[k]; });
    const [hue, nm] = SPK[who];
    const s0 = Math.floor(idx / 3) * 3, chunk = W.slice(s0, s0 + 3), st0 = a + (b - a) * W.slice(0, s0).reduce((x, w) => x + w.replace(/[^A-Z0-9]/g, '').length + 2, 0) / tot;
    put(g, 540, 1430, 1.75, f < 1 ? 1 : pop(f, st0 - 1, 4), (p) => T.fxBigCap(p, chunk, idx - s0, hue, nm, 1)); break; }
};
