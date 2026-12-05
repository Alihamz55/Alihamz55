// "Asep Pertama Kali Nge-Gym" (gaya sinematik baru, rotasi: tokoh baru Coach Bang Otot + set baru gym "Otot Jaya" x=1100).
// Eskalasi visual: ngos-ngosan padahal baru iket tali sepatu -> barbel kosong nggak gerak, Asep yang keangkat -> treadmill "pemula" melempar Asep ke samsak
// -> sepeda 1 jam = 3 kalori -> TWIST: Asep enteng angkat kantong 20 gorengan -> "Itu dua ribu kalori, Sep." -> callback: istirahat otot seminggu.
import { M, camFromKeys, idle, blinkAt, q, clamp, lerp, ramp } from './motion.js';
import { VIS } from './visemes.js';
export const TOTAL = 1559;
const LINES = [['A', 12, 103], ['C', 114, 212], ['C', 225, 345], ['A', 357, 483], ['C', 510, 591], ['A', 636, 775], ['C', 789, 886], ['A', 913, 1037], ['C', 1058, 1144], ['A', 1158, 1256], ['C', 1283, 1345], ['C', 1360, 1410], ['A', 1423, 1518]];
const TXT = ['HHH... HHH... COACH... URANG UDAH... NGGAK KUAT...', 'SEP! KITA BELUM MULAI! KAMU BARU IKET TALI SEPATU!', 'OKE! PEMANASAN! ANGKAT BARBEL KOSONG. CUMA DUA PULUH KILO!', 'DUA PULUH KILO?! ITU MAH BERAT BADAN URANG WAKTU SD, COACH!',
  'SEKARANG TREADMILL! LEVEL PEMULA! GAS!', 'COACH... LEVEL PEMULA ITU... BUAT SIAPA? BUAT CHEETAH?', 'OKE, OKE! SEPEDA! SATU JAM! BAKAR KALORI!', 'SATU JAM, COACH... TIGA KALORI. KERUPUK AJA LEBIH BERAT!',
  'SEP?! KAMU ANGKAT APA ITU?! BERAT BANGET!', 'GORENGAN DUA PULUH BIJI, COACH. BUAT ABIS LATIHAN.', 'ITU... DUA RIBU KALORI, SEP.', 'TERUS, BESOK LATIHAN LAGI, SEP?!', 'BESOK MAH... ISTIRAHAT OTOT, COACH. SEMINGGU.'];
const speaks = (f, who) => LINES.some(([w, a, b]) => w === who && f >= a - 2 && f <= b + 2);
const talk = (f, who, expr) => { if (!speaks(f, who)) return expr; const v = VIS[f] || 'X'; return v !== 'X' ? expr + '_v' + v : expr; };
export const CARD = 1530;
const LIFT = 395, FALL = 486, TM0 = 500, FLING = 612, LAND = 630, BIKE = 789, JUMP = 890, TWIST = 1050;
const SH = [['hook', 0, 113], ['pintu', 114, 224], ['barbel', 225, 356], ['angkat', 357, 499], ['tread', 500, 635], ['samsak', 636, 788], ['sepeda', 789, 889], ['kalori', 890, 1049],
  ['twist', 1050, 1157], ['bangga', 1158, 1282], ['datar', 1283, 1359], ['akhir', 1360, 1559]];
export const SHOTS = SH.map(([id, a, b]) => ({ id, a, b, light: 'gym' }));
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
export const LIGHTS = { gym: { el: 50, ground: '#4a4d55', hemi: 1.5, fogNear: 40, fogFar: 240, sat: 1.1, vig: 0.24, shadowExt: 10, az: 120,
  sky: '#f4f8ff', sun: '#fff4e4', sunI: 2.4, fog: '#dde2ea', skyTop: '#9ab8d8', skyHor: '#e8eef4', gain: '#fffaf2' } };
export const lightFor = (S) => ({ ...LIGHTS[S.light] });
const GX = 1100, FL = 0.5;
const DOOR = [GX - 4.15, FL, 0.0], BAR = [GX - 2.4, FL, 0.1], TM = [GX + 1.0, FL, 0.25], SAM = [GX + 2.62, FL + 0.95, -0.3], BK = [GX + 4.35, FL, 0.25];
const CDOOR = [GX - 3.1, FL, 0.25], CBAR = [GX - 1.25, FL, 0.35], CTM = [GX - 0.25, FL, 0.4], CBK = [GX + 3.25, FL, 0.4], CTW = [GX - 2.55, FL, 1.5];
const K = (pos, look, fov) => ({ pos, look, fov });
const CAMS = {
  hook: [{ f: 0, ...K([DOOR[0] + 0.1, 2.05, 3.0], [DOOR[0], 2.2, DOOR[2]], 40) }, { f: 113, ...K([DOOR[0] + 0.35, 2.05, 3.5], [DOOR[0] + 0.25, 2.2, DOOR[2]], 42) }],
  pintu: [{ f: 0, ...K([GX - 3.6, 2.0, 5.2], [GX - 3.6, 1.95, 0.1], 48) }, { f: 110, ...K([GX - 3.6, 2.0, 4.9], [GX - 3.6, 1.95, 0.1], 47) }],
  barbel: [{ f: 0, ...K([GX - 1.85, 1.9, 5.3], [GX - 1.85, 1.75, 0.2], 48) }, { f: 131, ...K([GX - 1.9, 1.9, 4.9], [GX - 1.9, 1.75, 0.2], 47) }],
  angkat: [{ f: 0, ...K([BAR[0] + 0.05, 1.3, 4.3], [BAR[0], 1.9, BAR[2]], 46) }, { f: 142, ...K([BAR[0] + 0.05, 1.3, 3.9], [BAR[0], 1.95, BAR[2]], 45) }],   // low angle
  tread: [{ f: 0, ...K([GX + 1.3, 2.1, 6.4], [GX + 1.3, 1.85, 0.0], 50) }, { f: 135, ...K([GX + 1.45, 2.1, 6.1], [GX + 1.45, 1.85, 0.0], 50) }],
  samsak: [{ f: 0, ...K([SAM[0] - 0.2, 2.3, 3.6], [SAM[0], 1.85, SAM[2]], 46) }, { f: 152, ...K([SAM[0] - 0.2, 2.2, 3.3], [SAM[0], 1.6, SAM[2]], 45) }],
  sepeda: [{ f: 0, ...K([GX + 3.85, 2.0, 5.2], [GX + 3.85, 1.8, 0.1], 48) }, { f: 100, ...K([GX + 3.85, 2.0, 5.0], [GX + 3.85, 1.8, 0.1], 48) }],
  kalori: [{ f: 0, ...K([BK[0] - 0.1, 2.2, 3.6], [BK[0], 2.0, BK[2]], 44) }, { f: 159, ...K([BK[0] - 0.1, 2.2, 3.2], [BK[0], 2.05, BK[2]], 43) }],
  twist: [{ f: 0, ...K([GX - 1.9, 1.3, 5.0], [GX - 3.5, 2.3, 0.2], 50) }, { f: 107, ...K([GX - 2.0, 1.3, 4.6], [GX - 3.6, 2.35, 0.2], 49) }],         // Coach di depan, low angle ke Asep
  bangga: [{ f: 0, ...K([DOOR[0] + 0.15, 1.6, 4.6], [DOOR[0], 2.3, DOOR[2]], 46) }, { f: 124, ...K([DOOR[0] + 0.15, 1.6, 4.2], [DOOR[0], 2.3, DOOR[2]], 45) }],
  datar: [{ f: 0, ...K([CTW[0] - 0.05, 2.05, CTW[2] + 2.7], [CTW[0], 2.15, CTW[2]], 42) }, { f: 76, ...K([CTW[0] - 0.05, 2.05, CTW[2] + 2.7], [CTW[0], 2.15, CTW[2]], 42) }],  // diam: canggung
  akhir: [{ f: 0, ...K([GX - 3.2, 2.0, 5.6], [GX - 3.3, 1.95, 0.2], 48) }, { f: 199, ...K([GX - 3.5, 2.0, 5.2], [GX - 3.7, 1.95, 0.1], 47) }] };
const KICKS = [{ f: 1232, a: 0.045 }];
export const camAt = (f) => { const S = shotAt(f), keys = CAMS[S.id].map((k) => ({ ...k, f: S.a + k.f }));
  const c = camFromKeys(keys, f, { kicks: KICKS, creep: 0 });
  c.pos = [c.pos[0] + q(0.006 * Math.sin(f * 0.19) + 0.003 * Math.sin(f * 0.51), 4), c.pos[1] + q(0.005 * Math.sin(f * 0.33 + 1), 4), c.pos[2]];
  c.flash = 0; return c; };
const dist = (a, b_) => Math.hypot(a[0] - b_[0], a[1] - b_[1], a[2] - b_[2]);
export const dofAt = (f) => { const C = camAt(f), id = shotAt(f).id; return { focus: dist(C.pos, C.look), cinf: ['pintu', 'barbel', 'tread', 'sepeda', 'twist', 'akhir'].includes(id) ? 3 : 8 }; };
export const worldAt = (f) => ({ curtain: 1, night: false, noBig: true, laugh: 0, krlMove: 0 });

const R = (T, who, o, pos, extra = {}) => ({ key: who + JSON.stringify(o) + (extra.roll || '') + (extra.s || ''), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], ...extra });
const nod = (f, seed, a = 3) => a * Math.sin(f * 0.07 + seed) + 0.5 * a * Math.sin(f * 0.023 + seed * 2);
const walkBob = (w, a = 0.022) => q(a * (0.5 - 0.5 * Math.cos(4 * Math.PI * w)), 3);
const pant = (f, a = 0.03) => q(a * (0.5 - 0.5 * Math.cos(f * 0.5)), 3);          // ngos-ngosan
// kecepatan lari di treadmill naik terus sampai terlempar
const tmPhase = (f) => { let ph = 0; for (let t = TM0; t < f; t++) ph += 1 / lerp(26, 7, M.smooth(clamp((t - TM0) / (FLING - TM0)))); return ph % 1; };
const A = 'asepGymPemula', C = 'coachOtot';
export const actorsAt = (f, T) => {
  const out = [];
  const add = (who, o0, seed, pos, spk, extra = {}) => { const { shake, ...o } = o0, i = idle(f, seed), tl = shake ? q(2.5 * Math.sin(f * 0.9), 1) : 0;
    out.push(R(T, who, { seed, blink: o.blink ?? blinkAt(f, seed), facing: 0, look: 0, ...o, expr: spk ? talk(f, spk, o.expr) : o.expr, bob: q((o.bob || 0) + (o.walk !== undefined ? 0 : i.bob), 3), tilt: q((o.tilt || 0) + i.tilt + tl, 1), headTilt: q((o.headTilt || 0) + i.headTilt + nod(f, seed, 2.5), 1) }, pos, { ground: FL, ...extra })); };
  // ---------------- Asep ----------------
  if (f < 225) {             // pintu masuk: ngos-ngosan
    add(A, { L: 'hip', R: f < 114 ? 'temple' : 'hang', expr: f < 114 ? 'dazed' : 'nervous', bob: pant(f), headTilt: 6, facing: f >= 114 ? 1 : 0, look: f >= 114 ? 1 : 0 }, 5, DOOR, 'A');
  } else if (f < TM0) {      // barbel
    const up = M.smooth(clamp((f - LIFT) / 14)), fell = f >= FALL;
    if (!fell) add(A, { L: f < LIFT - 20 ? 'hip' : 'lift', R: f < LIFT - 20 ? 'point' : 'lift', expr: f < LIFT - 20 ? 'smug' : 'nervous', shake: f >= LIFT - 20 ? 1 : 0, tilt: f >= LIFT - 20 ? -4 : 0 }, 5, [BAR[0], FL + 0.32 * up + 0.03 * up * Math.sin(f * 0.8), BAR[2]], 'A');
    else add(A, { L: 'up', R: 'up', expr: 'dazed', blink: 0 }, 5, [BAR[0] - 0.9, FL + 0.05, BAR[2] + 0.6], 'A', { roll: q(-1.45 * M.smooth(clamp((f - FALL) / 8)), 2) });
  } else if (f < LAND) {     // treadmill -> terlempar
    if (f < FLING) { const w = tmPhase(f), sp = clamp((f - TM0) / (FLING - TM0));
      add(A, { L: 'swing', R: 'swing', walk: w, bob: walkBob(w, 0.03), expr: sp < 0.35 ? 'grin' : sp < 0.7 ? 'nervous' : 'shock', facing: -1, look: -1, tilt: q(-6 * sp, 1) }, 5, [TM[0], FL + 0.2, TM[2] - 0.05], 'A');
    } else { const u = M.smooth(clamp((f - FLING) / (LAND - FLING)));
      add(A, { L: 'up', R: 'up', expr: 'shock', facing: -1, look: -1 }, 5, [lerp(TM[0], SAM[0], u), lerp(FL + 0.2, SAM[1], u) + 0.9 * Math.sin(Math.PI * u), lerp(TM[2] - 0.05, SAM[2], u)], 'A', { roll: q(-6.28 * u, 2) }); }
  } else if (f < BIKE) {     // nempel di samsak, melorot pelan
    const sl = M.smooth(clamp((f - LAND - 30) / 120));
    add(A, { L: 'up', R: 'up', expr: f < 700 ? 'dazed' : 'squint', headTilt: -5, tilt: 4 }, 5, [SAM[0], SAM[1] - 0.55 * sl, SAM[2]], 'A');
  } else if (f < TWIST) {    // sepeda statis (kaki mengayuh = siklus jalan di belakang sepeda)
    const w = f < JUMP ? ((f - BIKE) / 20) % 1 : ((f - JUMP) / 30) % 1;
    add(A, { L: 'lift', R: 'lift', walk: w, bob: walkBob(w, 0.015), expr: f < JUMP ? 'grin' : f < 960 ? 'dazed' : 'sad', facing: -1, look: f >= 930 ? 0 : -1, headTilt: f >= JUMP ? 8 : 0 }, 5, [BK[0], FL + 0.12, BK[2] - 0.1], 'A');
  } else if (f < 1360) {     // twist: angkat kantong gorengan dengan enteng
    add(A, { L: 'up', R: 'up', expr: f < 1158 ? 'smile_closed' : f < 1283 ? 'smug' : 'grin', facing: f < 1283 ? 0 : 1, look: f < 1283 ? 0 : 1 }, 5, DOOR, 'A');
  } else {                   // pamit keluar lewat pintu
    const o = clamp((f - 1440) / 70), w = ((f - 1440) / 26) % 1;
    add(A, f < 1440 ? { L: 'up', R: 'up', expr: 'smile_closed', facing: 1, look: 1 } : { L: 'up', R: 'up', walk: w, bob: walkBob(w), expr: f < 1500 ? 'smug' : 'smile_closed', facing: -1, look: f < 1490 ? 1 : -1 },
      5, [lerp(DOOR[0], DOOR[0] - 0.9, o), FL, lerp(DOOR[2], -1.4, o)], 'A');
  }
  // ---------------- Coach ----------------
  const cs = { s: 1.1 };
  if (f >= 114 && f < 225) { const inW = clamp((f - 114) / 40), w = ((f - 114) / 28) % 1;
    add(C, f < 154 ? { L: 'swing', R: 'swing', walk: w, bob: walkBob(w), expr: 'stern', facing: -1, look: -1 } : { L: 'point', R: 'hip', expr: 'stern', facing: -1, look: -1 }, 9, [lerp(GX - 1.6, CDOOR[0], M.smooth(inW)), FL, CDOOR[2]], 'C', cs); }
  else if (f >= 225 && f < TM0) add(C, { L: f < 357 ? 'up' : 'cross', R: f < 357 ? 'hip' : 'cross', expr: f < 357 ? 'laugh' : f < LIFT ? 'stern' : 'shock', facing: -1, look: -1, shake: f >= FALL ? 1 : 0 }, 9, CBAR, 'C', cs);
  else if (f >= TM0 && f < BIKE) add(C, { L: f < 591 ? 'up' : 'point', R: 'hip', expr: f < 591 ? 'laugh' : f < LAND ? 'shock' : 'nervous', facing: 1, look: 1, shake: f >= FLING && f < LAND + 20 ? 1 : 0 }, 9, CTM, 'C', cs);
  else if (f >= BIKE && f < TWIST) add(C, { L: f < JUMP ? 'up' : 'hip', R: 'hip', expr: f < JUMP ? 'laugh' : f < 1000 ? 'squint' : 'nervous', facing: 1, look: 1 }, 9, CBK, 'C', cs);
  else if (f >= TWIST) {
    const p = f < 1360 ? CTW : [GX - 2.75, FL, 0.6];
    add(C, f < 1158 ? { L: 'up', R: 'up', expr: 'shock', facing: -1, look: -1, shake: f < 1100 ? 1 : 0 } : f < 1283 ? { L: 'point', R: 'hip', expr: 'grin', facing: -1, look: -1 }
      : f < 1360 ? { L: 'hang', R: 'hang', expr: 'dazed', facing: -1, look: -1, headTilt: -4 } : f < 1423 ? { L: 'up', R: 'hip', expr: 'grin', facing: -1, look: -1 } : { L: 'temple', R: 'hang', expr: f < 1470 ? 'shock' : 'sad', facing: -1, look: -1 }, 9, p, 'C', cs);
  }
  return out;
};
// ---------------- properti (digambar di kanvas 600x1000) ----------------
const ink = '#14101a';
const barbel = (p) => { const g = p.g; g.save(); g.lineCap = 'round'; g.strokeStyle = ink; g.lineWidth = 30; g.beginPath(); g.moveTo(40, 500); g.lineTo(560, 500); g.stroke(); g.strokeStyle = '#c8ccd4'; g.lineWidth = 18; g.stroke();
  for (const x of [70, 530]) { for (const [r, c] of [[150, '#d8322f'], [118, '#2b2b30']]) { g.fillStyle = c; g.strokeStyle = ink; g.lineWidth = 10; g.beginPath(); g.ellipse(x, 500, 34, r, 0, 0, 7); g.fill(); g.stroke(); } }
  g.fillStyle = '#ffffff'; g.font = '700 40px Fredoka, sans-serif'; g.textAlign = 'center'; g.fillText('20 KG', 300, 470); g.restore(); };
const treadmill = (p, t, sp) => { const g = p.g; g.save(); g.lineJoin = 'round'; g.strokeStyle = ink; g.lineWidth = 12;
  g.fillStyle = '#2b2d34'; g.beginPath(); g.roundRect(40, 860, 520, 90, 30); g.fill(); g.stroke();                 // dek
  g.fillStyle = '#16171c'; g.beginPath(); g.roundRect(70, 846, 460, 34, 16); g.fill(); g.stroke();                 // sabuk
  g.strokeStyle = '#5a5d66'; g.lineWidth = 6; const off = (t * (6 + 40 * sp)) % 50; for (let x = 80 - off; x < 520; x += 50) { if (x < 76) continue; g.beginPath(); g.moveTo(x, 852); g.lineTo(x + 18, 874); g.stroke(); }
  g.strokeStyle = ink; g.lineWidth = 14; g.beginPath(); g.moveTo(70, 860); g.lineTo(90, 400); g.stroke();      // tiang depan (kiri, arah lari)
  g.lineWidth = 12; g.beginPath(); g.moveTo(80, 600); g.lineTo(250, 600); g.stroke();
  g.fillStyle = '#2b2d34'; g.beginPath(); g.roundRect(20, 330, 190, 110, 20); g.fill(); g.stroke();                  // konsol
  g.fillStyle = sp > 0.6 ? '#ff3a3a' : '#3affa0'; g.font = '700 46px Fredoka, sans-serif'; g.textAlign = 'center'; g.fillText(Math.round(4 + 46 * sp) + '', 115, 395);
  g.font = '700 22px Fredoka, sans-serif'; g.fillText('KM/JAM', 115, 425); g.restore(); };
const sepeda = (p, t) => { const g = p.g; g.save(); g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = ink;
  g.fillStyle = '#2b2d34'; g.lineWidth = 12; g.beginPath(); g.roundRect(60, 920, 480, 40, 18); g.fill(); g.stroke();       // kaki
  g.fillStyle = '#d8322f'; g.beginPath(); g.arc(150, 760, 120, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#2b2d34'; g.beginPath(); g.arc(150, 760, 50, 0, 7); g.fill(); g.stroke();   // roda gila (kiri/depan)
  g.strokeStyle = '#c8ccd4'; g.lineWidth = 26; g.beginPath(); g.moveTo(150, 760); g.lineTo(330, 780); g.lineTo(420, 560); g.moveTo(330, 780); g.lineTo(200, 470); g.stroke();
  g.strokeStyle = ink; g.lineWidth = 8; g.stroke();
  g.fillStyle = '#22242a'; g.lineWidth = 10; g.beginPath(); g.roundRect(350, 520, 150, 44, 20); g.fill(); g.stroke();         // sadel
  g.beginPath(); g.moveTo(140, 450); g.lineTo(240, 450); g.stroke(); g.fillStyle = '#22242a'; g.beginPath(); g.roundRect(150, 380, 110, 70, 14); g.fill(); g.stroke();   // stang + layar
  g.fillStyle = '#7ad8ff'; g.fillRect(165, 395, 80, 40);
  const a = t * 0.35; for (const s_ of [1, -1]) { const x = 330 + s_ * 70 * Math.cos(a), y = 780 + s_ * 70 * Math.sin(a); g.strokeStyle = ink; g.lineWidth = 12; g.beginPath(); g.moveTo(330, 780); g.lineTo(x, y); g.stroke(); g.fillStyle = '#2b2d34'; g.fillRect(x - 28, y - 10, 56, 20); }
  g.restore(); };
const kantong = (p) => { const g = p.g; g.save(); g.lineJoin = 'round'; g.strokeStyle = ink; g.lineWidth = 12;
  const bag = () => { g.beginPath(); g.moveTo(90, 330); g.quadraticCurveTo(70, 900, 300, 930); g.quadraticCurveTo(530, 900, 510, 330); g.closePath(); };
  g.fillStyle = 'rgba(250,250,245,0.92)'; bag(); g.fill(); g.stroke();
  for (const [x, y, r, c] of [[200, 520, 70, '#c98a3a'], [330, 480, 80, '#d89a3a'], [430, 560, 66, '#b87a2a'], [260, 650, 78, '#d0923a'], [400, 700, 70, '#c08030'], [190, 760, 60, '#d89a3a'], [320, 800, 72, '#b87a2a']]) {
    g.fillStyle = c; g.beginPath(); g.ellipse(x, y, r, r * 0.7, (x % 7) * 0.3, 0, 7); g.fill(); g.lineWidth = 6; g.stroke(); g.fillStyle = 'rgba(255,240,180,0.5)'; g.beginPath(); g.ellipse(x - r * 0.3, y - r * 0.25, r * 0.3, r * 0.15, 0, 0, 7); g.fill(); }
  g.fillStyle = 'rgba(250,250,245,0.45)'; bag(); g.fill();
  g.lineWidth = 12; for (const s_ of [-1, 1]) { g.beginPath(); g.moveTo(300 + s_ * 210, 340); g.quadraticCurveTo(300 + s_ * 230, 140, 300 + s_ * 60, 200); g.stroke(); }
  g.fillStyle = '#d8322f'; g.beginPath(); g.roundRect(200, 580, 200, 90, 18); g.fill(); g.stroke(); g.fillStyle = '#ffffff'; g.font = '700 56px Fredoka, sans-serif'; g.textAlign = 'center'; g.fillText('x20', 300, 645); g.restore(); };
const keringat = (p, t) => { const g = p.g; g.save(); for (let k = 0; k < 5; k++) { const ph = ((t * 0.05 + k * 0.23) % 1), x = 120 + k * 95 + 20 * Math.sin(k * 3), y = 300 + ph * 500;
  g.globalAlpha = 1 - ph; g.fillStyle = '#7ad8ff'; g.strokeStyle = ink; g.lineWidth = 6; g.beginPath(); g.moveTo(x, y - 40); g.quadraticCurveTo(x + 26, y, x, y + 16); g.quadraticCurveTo(x - 26, y, x, y - 40); g.fill(); g.stroke(); } g.restore(); };
const FXC = (key, draw, pos, s, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: false, order: 9, ...extra });
export const fxAt = (f, T) => { const out = [];
  if (f >= 225 && f < TM0) out.push(FXC('bar', barbel, [BAR[0], FL + 0.08, BAR[2] + 0.25], 0.9, { order: 10 }));
  if (f >= TM0 && f < BIKE) { const sp = clamp((f - TM0) / (FLING - TM0)); out.push(FXC('tm' + (f % 50) + Math.round(sp * 20), (p) => treadmill(p, f, f < FLING ? sp : 0.1), [TM[0], FL, TM[2] + 0.15], 0.95, { order: 10 })); }
  if (f >= BIKE && f < TWIST) out.push(FXC('bk' + (f % 18), (p) => sepeda(p, f), [BK[0] - 0.1, FL, BK[2] + 0.2], 1.25, { order: 10 }));
  if (f >= TWIST && f < CARD) { const o = clamp((f - 1440) / 70), pos = f < 1440 ? [DOOR[0], FL + 1.62, DOOR[2] + 0.1] : [lerp(DOOR[0], DOOR[0] - 0.9, o), FL + 1.62, lerp(DOOR[2], -1.4, o) + 0.1];
    out.push(FXC('kt', kantong, pos, 0.62, { order: 10 })); }
  const sweaty = f < 225 || (f >= 357 && f < FALL) || (f >= 900 && f < TWIST);
  if (sweaty) { const hp = f < 225 ? DOOR : f < TM0 ? BAR : BK; out.push(FXC('sw' + (f % 20), (p) => keringat(p, f), [hp[0], FL + 1.9, hp[2] + 0.2], 0.5, { order: 11 })); }
  return out; };

// ---------------- overlay ----------------
const pop = (f, a, n = 6) => (f < a ? 0 : q(M.back(clamp((f - a) / n)), 2));
const outk = (f, b_, n = 5) => q(1 - M.smooth(ramp(f, b_ - n, b_)), 2);
const popk = (f, a, b_) => (f < a || f >= b_ ? 0 : Math.min(pop(f, a), outk(f, b_)));
const SPK = { A: ['#5dff8a', 'ASEP'], C: ['#ff7a5a', 'COACH'] };
const put = (g, cx, cy, sc, k, fn) => { if (k <= 0.01) return; g.save(); g.translate(cx, cy); g.scale(sc * k, sc * k); g.translate(-300, -500); fn({ g }); g.restore(); };
const font = (g, px, w = 700) => { g.font = `${w} ${px}px Fredoka, sans-serif`; };
const pad = (n) => String(n).padStart(2, '0');
// jam olahraga (kanan atas): durasi, kalori, detak jantung
const watch = (g, f) => { if (f >= CARD) return;
  const sec = f < JUMP ? 12 + Math.floor(f / 30) * 3 : 3600 + Math.floor((f - JUMP) / 30) * 3;
  const kal = f < JUMP ? 0 : f < 1290 ? 3 : 2003, hr = f < 225 ? 182 : f < TM0 ? 199 : f < LAND ? Math.round(lerp(199, 240, clamp((f - TM0) / (FLING - TM0)))) : f < TWIST ? 205 : f < 1360 ? 120 : 72;
  g.save(); g.translate(880, 250); g.fillStyle = '#1d1f26'; g.strokeStyle = '#14101a'; g.lineWidth = 6; g.beginPath(); g.roundRect(-160, -95, 320, 190, 34); g.fill(); g.stroke();
  g.textAlign = 'left'; g.textBaseline = 'middle'; font(g, 40); g.fillStyle = '#ffffff'; g.fillText('⏱ ' + pad(Math.floor(sec / 3600)) + ':' + pad(Math.floor(sec / 60) % 60) + ':' + pad(sec % 60), -135, -52);
  g.fillStyle = kal > 1000 ? '#ff4a4a' : '#ffd23a'; g.fillText('🔥 ' + (kal > 1000 ? '+2.000' : kal) + ' kkal', -135, 2);
  const warn = hr >= 230; g.fillStyle = warn && f % 10 < 5 ? '#ff4a4a' : '#ff8ab0'; g.fillText('❤ ' + hr + (warn ? ' ⚠' : ''), -135, 54); g.restore(); };
const label = (g, f, a, b_, txt, bg, y = 420, x = 540) => { const k = popk(f, a, b_); if (k <= 0.01) return; g.save(); g.translate(x, y); g.scale(k, k); g.rotate(-0.03); font(g, 52); g.textAlign = 'center'; g.textBaseline = 'middle';
  const w = g.measureText(txt).width + 70; g.fillStyle = bg; g.strokeStyle = '#14101a'; g.lineWidth = 7; g.beginPath(); g.roundRect(-w / 2, -50, w, 100, 22); g.fill(); g.stroke(); g.fillStyle = '#ffffff'; g.fillText(txt, 0, 3); g.restore(); };
const bigText = (g, f, a, b_, txt, col, y = 820, sz = 96) => { const k = popk(f, a, b_); if (k <= 0.01) return; g.save(); g.translate(540, y); g.scale(k, k); g.rotate(-0.05); font(g, sz); g.textAlign = 'center'; g.textBaseline = 'middle';
  g.lineWidth = 16; g.strokeStyle = '#14101a'; g.strokeText(txt, 0, 0); g.fillStyle = col; g.fillText(txt, 0, 0); g.restore(); };
const speedLines = (g, f) => { if (f < FLING - 4 || f >= LAND + 4) return; g.save(); g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = 8; for (let k = 0; k < 14; k++) { const y = 300 + ((k * 137 + f * 7) % 1100), x = (k * 211) % 1080;
  g.beginPath(); g.moveTo(x, y); g.lineTo(x - 260, y); g.stroke(); } g.restore(); };
// layar kalori besar (shot kalori)
const kalCard = (g, f) => { const k = popk(f, 930, 1046); if (k <= 0.01) return; g.save(); g.translate(540, 500); g.scale(k, k);
  g.fillStyle = '#16181e'; g.strokeStyle = '#14101a'; g.lineWidth = 10; g.beginPath(); g.roundRect(-330, -150, 660, 300, 40); g.fill(); g.stroke();
  g.strokeStyle = '#3affa0'; g.lineWidth = 4; g.beginPath(); g.roundRect(-305, -125, 610, 250, 28); g.stroke();
  g.textAlign = 'center'; g.textBaseline = 'middle'; font(g, 40); g.fillStyle = '#3affa0'; g.fillText('KALORI TERBAKAR', 0, -78);
  font(g, 150); g.fillStyle = f % 16 < 10 ? '#3affa0' : '#1d8a5a'; g.fillText('3', 0, 30); font(g, 34); g.fillStyle = '#9ab0a8'; g.fillText('waktu: 01:00:00', 0, 105); g.restore(); };
export const overlayAt = (f, g, T) => {
  watch(g, f);
  label(g, f, 150, 224, '👟 TALI SEPATU: 1 DARI 2', '#2f6ac8');
  label(g, f, 400, 485, 'BARBEL: 0 cm | ASEP: +30 cm', '#d8322f', 420);
  label(g, f, 540, 612, 'LEVEL: PEMULA 🐢', '#3aa86a', 420);
  label(g, f, 580, 612, 'EH, LEVEL: CHEETAH 🐆', '#e08a1a', 540);
  bigText(g, f, FLING, LAND + 12, 'WUUUSH!', '#ffd23a', 760, 120);
  speedLines(g, f);
  bigText(g, f, JUMP - 2, JUMP + 30, '⏩ 1 JAM KEMUDIAN', '#ffd23a', 820, 84);
  kalCard(g, f);
  label(g, f, 1170, 1282, 'BERAT: 20 GORENGAN', '#e08a1a', 330);
  bigText(g, f, 1290, 1360, '+2.000 KKAL', '#ff4a4a', 400, 100);
  if (f >= CARD) { g.fillStyle = '#1d1d26'; g.fillRect(0, 0, 1080, 1920); put(g, 540, 820, 1.2, pop(f, CARD), (p) => T.fxRoundCard(p, 'ISTIRAHAT OTOT', 'DURASI: SEMINGGU', '#e0303a', 40)); }
  if (f < CARD) for (let n = LINES.length - 1; n >= 0; n--) { const [who, a, b] = LINES[n]; if (f < a - 1 || f > b + 10) continue;
    const W = TXT[n].split(' '), wt = W.map((w) => w.replace(/[^A-Z0-9]/g, '').length + 2), tot = wt.reduce((x, y) => x + y, 0); let acc = 0, idx = 0;
    W.forEach((w, k) => { if (f >= a + (b - a) * acc / tot) idx = k; acc += wt[k]; });
    const [hue, nm] = SPK[who];
    const s0 = Math.floor(idx / 3) * 3, chunk = W.slice(s0, s0 + 3), st0 = a + (b - a) * W.slice(0, s0).reduce((x, w) => x + w.replace(/[^A-Z0-9]/g, '').length + 2, 0) / tot;
    put(g, 540, 1430, 1.75, f < 1 ? 1 : pop(f, st0 - 1, 4), (p) => T.fxBigCap(p, chunk, idx - s0, hue, nm, 1)); break; }
};
