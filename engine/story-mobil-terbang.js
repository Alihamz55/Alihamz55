// "Asep Naik Mobil Terbang" (gaya sinematik baru, rotasi: tokoh baru Mang Wahana + set baru pasar malam x=1200).
// Eskalasi: live "mobil terbang 5,5 M" di atas awan -> turbulensi -> "burung" nyalip -> REVEAL: wahana koin Rp5.000 di pasar malam, burungnya ayam, awannya asap sate
// -> penontonnya bocah yang ngantre -> hitungan 1,1 juta kali = 4 tahun -> "di udara... 30 senti" -> waktu habis, Asep ngantre lagi di belakang 20 bocah.
import { M, camFromKeys, idle, blinkAt, q, clamp, lerp, ramp } from './motion.js';
import { VIS } from './visemes.js';
export const TOTAL = 1536;
const LINES = [['A', 12, 153], ['A', 161, 268], ['A', 275, 413], ['A', 422, 508], ['M', 530, 593], ['A', 620, 720], ['M', 731, 872], ['A', 890, 1012], ['M', 1024, 1132], ['A', 1149, 1220], ['M', 1238, 1319], ['A', 1349, 1499]];
const TXT = ['HALO GUYS! HARI INI ASEP NAIK MOBIL TERBANG, HARGANYA LIMA KOMA LIMA MILIAR!', 'LIAT, GUYS... AWAN AJA ADA DI BAWAH URANG!', 'WADUH, TURBULENSI! PEGANGAN, GUYS! PEGANGAN!', 'EH, ADA BURUNG NYALIP! SOMBONG PISAN!',
  'SEP. ITU AYAM.', 'MANG, JANGAN GANGGU! URANG LAGI LIVE, PENONTONNYA BANYAK!', 'PENONTON KAMU ITU... ANAK-ANAK YANG NGANTRE, SEP.', 'MANG, KALAU LIMA KOMA LIMA MILIAR, URANG BISA NAIK INI BERAPA KALI?',
  'SEJUTA KALI LEBIH. EMPAT TAHUN, NONSTOP.', 'WIH! EMPAT TAHUN DI UDARA!', 'DI UDARA... TIGA PULUH SENTI, SEP.', 'OKE GUYS... URANG NGANTRE LAGI. TINGGAL DUA PULUH BOCAH LAGI.'];
const speaks = (f, who) => LINES.some(([w, a, b]) => w === who && f >= a - 2 && f <= b + 2);
const talk = (f, who, expr) => { if (!speaks(f, who)) return expr; const v = VIS[f] || 'X'; return v !== 'X' ? expr + '_v' + v : expr; };
export const CARD = 1510;
const REVEAL = 515, STOP = 1312, OUT = 1352;
const SH = [['fantasi', 0, 274], ['turbulen', 275, 514], ['reveal', 515, 612], ['dua', 613, 730], ['antre', 731, 885], ['hitung', 886, 1140], ['wih', 1141, 1232], ['datar', 1233, 1300], ['reaksi', 1301, 1345], ['akhir', 1346, 1536]];
export const SHOTS = SH.map(([id, a, b]) => ({ id, a, b, light: 'pm' }));
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
export const LIGHTS = { pm: { el: 32, az: 60, ground: '#5a4030', hemi: 1.45, sky: '#ffe0c0', sun: '#ffb27a', sunI: 1.7, fog: '#4a3558', fogNear: 30, fogFar: 140, skyTop: '#2a1c52', skyHor: '#ff9a6a',
  sat: 1.12, vig: 0.28, shadowExt: 12, gain: '#fff4ea' } };
export const lightFor = (S) => ({ ...LIGHTS[S.light] });
const PMX = 1200, FL = 0.5;
const CAR = [PMX, FL, 0.0], MANG = [PMX - 1.6, FL, 1.55];
const KIDS = [[PMX + 1.85, 1.15], [PMX + 2.27, 1.25], [PMX + 2.69, 1.2], [PMX + 3.11, 1.3], [PMX + 3.53, 1.25], [PMX + 3.95, 1.35]];
const KO = ['bocahAntre1', 'bocahAntre2', 'bocahAntre3', 'bocahAntre2', 'bocahAntre1', 'bocahAntre3'];
const END = [PMX + 4.4, FL, 1.5];
const K = (pos, look, fov) => ({ pos, look, fov });
const CAMS = {
  fantasi: [{ f: 0, ...K([PMX + 0.15, FL + 0.95, 3.4], [PMX, FL + 2.0, 0], 46) }, { f: 274, ...K([PMX + 0.1, FL + 0.95, 3.0], [PMX, FL + 2.0, 0], 45) }],
  turbulen: [{ f: 0, ...K([PMX + 0.7, FL + 1.1, 3.4], [PMX + 0.1, FL + 1.95, 0], 47) }, { f: 239, ...K([PMX + 0.6, FL + 1.1, 3.0], [PMX + 0.05, FL + 1.95, 0], 46) }],
  reveal: [{ f: 0, ...K([PMX - 0.6, FL + 1.8, 6.9], [PMX - 0.6, FL + 1.0, 0.4], 46) }, { f: 97, ...K([PMX - 0.6, FL + 1.8, 6.6], [PMX - 0.6, FL + 1.0, 0.4], 46) }],
  dua: [{ f: 0, ...K([PMX - 0.75, FL + 1.5, 5.4], [PMX - 0.8, FL + 1.35, 0.6], 46) }, { f: 117, ...K([PMX - 0.75, FL + 1.5, 5.1], [PMX - 0.8, FL + 1.35, 0.6], 46) }],
  antre: [{ f: 0, ...K([PMX + 0.6, FL + 1.5, 6.0], [PMX + 0.4, FL + 1.0, 0.6], 48) }, { f: 70, ...K([PMX + 2.6, FL + 1.5, 6.0], [PMX + 2.9, FL + 0.9, 0.9], 48) }, { f: 154, ...K([PMX + 2.7, FL + 1.5, 5.7], [PMX + 3.0, FL + 0.9, 0.9], 48) }],
  hitung: [{ f: 0, ...K([PMX - 0.75, FL + 1.5, 5.2], [PMX - 0.8, FL + 1.35, 0.6], 46) }, { f: 254, ...K([PMX - 0.75, FL + 1.5, 4.7], [PMX - 0.8, FL + 1.4, 0.6], 45) }],
  wih: [{ f: 0, ...K([PMX + 0.1, FL + 0.9, 3.2], [PMX, FL + 2.05, 0], 46) }, { f: 91, ...K([PMX + 0.1, FL + 0.9, 2.8], [PMX, FL + 2.05, 0], 45) }],
  datar: [{ f: 0, ...K([MANG[0] + 0.05, FL + 1.8, MANG[2] + 2.9], [MANG[0], FL + 1.5, MANG[2]], 42) }, { f: 67, ...K([MANG[0] + 0.05, FL + 1.8, MANG[2] + 2.9], [MANG[0], FL + 1.5, MANG[2]], 42) }],
  reaksi: [{ f: 0, ...K([PMX + 0.05, FL + 3.4, 2.4], [PMX, FL + 1.6, 0], 44) }, { f: 44, ...K([PMX + 0.05, FL + 3.4, 2.25], [PMX, FL + 1.6, 0], 44) }],   // high angle: kalah
  akhir: [{ f: 0, ...K([PMX + 1.6, FL + 1.7, 6.8], [PMX + 1.8, FL + 1.0, 0.7], 50) }, { f: 190, ...K([PMX + 3.2, FL + 1.7, 6.6], [PMX + 3.4, FL + 1.0, 0.9], 50) }] };
const KICKS = [{ f: 1290, a: 0.045 }];
const shake = (f) => (f >= 275 && f < 420 ? 1 : 0) * Math.sin(f * 0.9);
export const camAt = (f) => { const S = shotAt(f), keys = CAMS[S.id].map((k) => ({ ...k, f: S.a + k.f }));
  const c = camFromKeys(keys, f, { kicks: KICKS, creep: 0 });
  const tb = shake(f) * 0.025;
  c.pos = [c.pos[0] + q(0.006 * Math.sin(f * 0.19) + 0.003 * Math.sin(f * 0.51) + tb, 4), c.pos[1] + q(0.005 * Math.sin(f * 0.33 + 1) + tb * 0.6, 4), c.pos[2]];
  c.roll = q(shake(f) * 1.5, 2); c.flash = 0; return c; };
const dist = (a, b_) => Math.hypot(a[0] - b_[0], a[1] - b_[1], a[2] - b_[2]);
export const dofAt = (f) => { const C = camAt(f), id = shotAt(f).id; return { focus: dist(C.pos, C.look), cinf: ['reveal', 'antre', 'akhir', 'dua', 'hitung'].includes(id) ? 3 : 8 }; };
const rideOn = (f) => f < STOP;
export const worldAt = (f) => ({ curtain: 1, night: false, noBig: true, laugh: 0, krlMove: 0, rideOn: rideOn(f) ? 1 : 0 });
// goyangan wahana koin (kecil, teratur) + turbulensi (besar) saat kalimat 3
const rock = (f) => !rideOn(f) ? 0 : 0.05 * Math.sin(f * 0.21) + (f >= 275 && f < 420 ? 0.09 * Math.sin(f * 0.75) : 0);
const lift = (f) => !rideOn(f) ? 0 : 0.03 * Math.sin(f * 0.42);

const R = (T, who, o, pos, extra = {}) => ({ key: who + JSON.stringify(o) + (extra.roll || '') + (extra.s || ''), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], ...extra });
const nod = (f, seed, a = 3) => a * Math.sin(f * 0.07 + seed) + 0.5 * a * Math.sin(f * 0.023 + seed * 2);
const walkBob = (w, a = 0.022) => q(a * (0.5 - 0.5 * Math.cos(4 * Math.PI * w)), 3);
const A = 'asepVlogger', MW = 'mangWahana';
const asepPose = (f) => {
  if (f < 161) return { L: 'wave', R: 'text', expr: 'grin' };
  if (f < 275) return { L: 'point', R: 'text', expr: 'smug', headTilt: -4 };
  if (f < 420) return { L: 'up', R: 'up', expr: 'shock' };
  if (f < 470) return { L: 'point', R: 'text', expr: 'shock', facing: -1, look: -1 };
  if (f < REVEAL) return { L: 'hip', R: 'text', expr: 'squint', facing: -1, look: -1 };
  if (f < 613) return { L: 'hip', R: 'text', expr: 'nervous', facing: -1, look: -1 };
  if (f < 731) return { L: 'point', R: 'text', expr: 'stern', facing: -1, look: -1 };
  if (f < 886) return { L: f < 820 ? 'hip' : 'temple', R: 'text', expr: f < 800 ? 'squint' : 'dazed', facing: f < 790 ? -1 : 1, look: f < 790 ? -1 : 1 };
  if (f < 1024) return { L: 'point', R: 'text', expr: 'grin', facing: -1, look: -1 };
  if (f < 1141) return { L: 'cheek', R: 'text', expr: f < 1080 ? 'nervous' : 'shock', facing: -1, look: -1 };
  if (f < 1233) return { L: 'up', R: 'up', expr: 'laugh' };
  if (f < STOP) return { L: 'up', R: 'up', expr: 'smile_closed', facing: -1, look: -1 };
  return { L: 'hang', R: 'hang', expr: f < 1330 ? 'shock' : 'sad', headTilt: -6 };
};
export const actorsAt = (f, T) => {
  const out = [];
  const add = (who, o, seed, pos, spk, extra = {}) => { const i = idle(f, seed);
    out.push(R(T, who, { seed, blink: o.blink ?? blinkAt(f, seed), facing: 0, look: 0, ...o, expr: spk ? talk(f, spk, o.expr) : o.expr, bob: q((o.bob || 0) + (o.walk !== undefined ? 0 : i.bob), 3), tilt: q((o.tilt || 0) + i.tilt, 1), headTilt: q((o.headTilt || 0) + i.headTilt + (o.walk !== undefined ? 0 : nod(f, seed, 2.5)), 1) }, pos, { ground: FL, ...extra })); };
  // ---- Asep: di mobil (berdiri di belakang badan mobil, diangkat 0,3 m) -> keluar & jalan ke ujung antrean ----
  if (f < OUT) add(A, asepPose(f), 5, [CAR[0], FL + 0.32 + lift(f), CAR[2]], 'A', { roll: q(rock(f), 3), blob: false });
  else { const u = clamp((f - OUT) / 120), w = ((f - OUT) / 24) % 1, k = M.smooth(u);
    const p = u < 0.3 ? [lerp(CAR[0], CAR[0] + 0.2, k / 0.3 * 0.6), FL, lerp(CAR[2], 1.7, M.smooth(u / 0.3))] : [lerp(CAR[0] + 0.2, END[0], M.smooth((u - 0.3) / 0.7)), FL, lerp(1.7, END[2], (u - 0.3) / 0.7)];
    add(A, u < 1 ? { L: 'swing', R: 'swing', walk: w, bob: walkBob(w), expr: 'sad', facing: 1, look: 1 } : { L: 'wave', R: 'text', expr: f < 1440 ? 'smile_closed' : 'grin', facing: 0, look: 0 }, 5, p, 'A'); }
  // ---- Mang Wahana: berdiri di samping bangku, datar & ngantuk ----
  const mBlink = (f % 140) < 40 ? 0.55 : blinkAt(f, 9);
  add(MW, f < 1233 ? { L: f >= 1024 && f < 1132 ? 'point' : 'cross', R: 'cross', expr: 'squint', blink: mBlink, facing: 1, look: 1 } : f < STOP ? { L: 'hip', R: 'hang', expr: 'squint', blink: mBlink } : { L: 'reach', R: 'hip', expr: 'smile_closed', facing: 1, look: 1 }, 9, MANG, 'M');
  // ---- bocah antre (bosan, nunggu) ----
  KIDS.forEach(([x, z], k) => { let pos = [x, FL, z], o = { L: k % 2 ? 'hip' : 'cross', R: k % 3 ? 'cross' : 'hip', expr: k % 2 ? 'squint' : 'sad', facing: -1, look: -1 };
    if (k === 0 && f >= 1400) { const u = clamp((f - 1400) / 70), w = ((f - 1400) / 20) % 1; pos = [lerp(x, CAR[0] + 0.1, M.smooth(u)), FL, lerp(z, 1.6, M.smooth(u))];
      o = u < 1 ? { L: 'swing', R: 'swing', walk: w, bob: walkBob(w), expr: 'grin', facing: -1, look: -1 } : { L: 'up', R: 'up', expr: 'laugh' }; }
    else if (k === 2 && f >= 760 && f < 890) o = { L: 'wave', R: 'hip', expr: 'grin', facing: 0, look: 0 };   // "penonton" nyapa kamera
    add(KO[k], o, 20 + k * 3, pos, null, { s: 0.62 }); });
  return out;
};
// ---------------- properti (kanvas 600x1000, jangkar bawah-tengah) ----------------
const ink = '#14101a';
const mobil = (p, t, on) => { const g = p.g; g.save(); g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = ink;
  // tiang + per + alas koin
  g.fillStyle = '#2f6ac8'; g.lineWidth = 12; g.beginPath(); g.roundRect(150, 900, 300, 96, 22); g.fill(); g.stroke();
  g.fillStyle = '#14101a'; g.fillRect(270, 925, 60, 12); g.fillStyle = '#ffd23a'; g.font = '700 30px Fredoka, sans-serif'; g.textAlign = 'center'; g.fillText('Rp5.000', 300, 975);
  g.strokeStyle = '#c8ccd4'; g.lineWidth = 14; g.beginPath(); for (let k = 0; k < 6; k++) { g.moveTo(255, 890 - k * 9); g.lineTo(345, 885 - k * 9); } g.stroke(); g.strokeStyle = ink;
  // strut + baling-baling kiri/kanan
  for (const s_ of [-1, 1]) { const bx = 300 + s_ * 220, by = 330; g.lineWidth = 16; g.beginPath(); g.moveTo(300 + s_ * 200, 640); g.lineTo(bx, by + 10); g.stroke(); g.strokeStyle = '#c8ccd4'; g.lineWidth = 7; g.stroke(); g.strokeStyle = ink;
    const a = on ? t * 0.9 * s_ : 0.4; g.fillStyle = 'rgba(220,226,236,0.9)'; g.lineWidth = 6;
    for (const ph of [0, Math.PI]) { const rx = 74 * Math.abs(Math.cos(a + ph)) + 8; g.beginPath(); g.ellipse(bx + (Math.cos(a + ph) > 0 ? 1 : -1) * rx / 2, by, rx / 2 + 2, 12, 0, 0, 7); g.fill(); g.stroke(); }
    g.fillStyle = '#d8322f'; g.beginPath(); g.arc(bx, by, 15, 0, 7); g.fill(); g.stroke(); }
  // badan mobil kapsul merah
  g.lineWidth = 12; g.fillStyle = '#e8402f'; g.beginPath(); g.moveTo(60, 700); g.quadraticCurveTo(70, 590, 190, 585); g.lineTo(410, 585); g.quadraticCurveTo(530, 590, 540, 700); g.lineTo(560, 860); g.quadraticCurveTo(560, 905, 520, 905); g.lineTo(80, 905); g.quadraticCurveTo(40, 905, 40, 860); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.35)'; g.beginPath(); g.ellipse(170, 640, 80, 18, -0.1, 0, 7); g.fill();
  g.fillStyle = '#ffd23a'; for (const x of [120, 480]) { g.beginPath(); g.arc(x, 790, 40, 0, 7); g.fill(); g.lineWidth = 8; g.stroke(); }
  g.fillStyle = '#2b2b30'; g.beginPath(); g.roundRect(200, 800, 200, 60, 20); g.fill(); g.lineWidth = 8; g.stroke();
  g.fillStyle = '#ffffff'; g.beginPath(); g.roundRect(215, 712, 170, 56, 10); g.fill(); g.stroke(); g.fillStyle = '#14101a'; g.font = '700 32px Fredoka, sans-serif'; g.fillText('TERBANG 1', 300, 752);
  // sayap kecil
  g.fillStyle = '#ffd23a'; g.lineWidth = 10; for (const s_ of [-1, 1]) { g.beginPath(); g.moveTo(300 + s_ * 250, 700); g.lineTo(300 + s_ * 300, 760); g.lineTo(300 + s_ * 255, 780); g.closePath(); g.fill(); g.stroke(); }
  g.restore(); };
const ayam = (p, t, flap) => { const g = p.g; g.save(); g.lineJoin = 'round'; g.strokeStyle = ink; g.lineWidth = 10;
  g.strokeStyle = '#f2a23a'; g.lineWidth = 9; const st = Math.sin(t * 0.6) * 14; g.beginPath(); g.moveTo(290, 860); g.lineTo(290 + st, 990); g.moveTo(320, 860); g.lineTo(320 - st, 990); g.stroke(); g.strokeStyle = ink; g.lineWidth = 10;
  g.fillStyle = '#d8322f'; g.beginPath(); g.moveTo(410, 600); g.lineTo(460, 560); g.lineTo(490, 610); g.closePath(); g.fill(); g.stroke();       // ekor
  g.fillStyle = '#f6f2e8'; g.beginPath(); g.ellipse(310, 780, 150, 110, 0, 0, 7); g.fill(); g.stroke();                                          // badan
  g.beginPath(); g.ellipse(190, 640, 66, 72, 0, 0, 7); g.fill(); g.stroke();                                                                        // kepala
  g.fillStyle = '#d8322f'; for (const [x, y] of [[170, 565], [200, 560], [228, 575]]) { g.beginPath(); g.arc(x, y, 20, 0, 7); g.fill(); g.stroke(); }
  g.fillStyle = '#f2a23a'; g.beginPath(); g.moveTo(130, 640); g.lineTo(84, 660); g.lineTo(130, 676); g.closePath(); g.fill(); g.stroke();             // paruh (hadap kiri)
  g.fillStyle = '#d8322f'; g.beginPath(); g.ellipse(140, 700, 14, 24, 0, 0, 7); g.fill();
  g.fillStyle = ink; g.beginPath(); g.arc(175, 625, 10, 0, 7); g.fill();
  g.fillStyle = '#e8e0d0'; g.save(); g.translate(330, 760); g.rotate(flap ? -0.6 + 0.6 * Math.sin(t * 1.3) : 0); g.beginPath(); g.ellipse(40, 0, 90, 50, 0, 0, 7); g.fill(); g.stroke(); g.restore();
  g.restore(); };
const awan = (p, a) => { const g = p.g; g.save(); g.globalAlpha = a; g.fillStyle = '#eeeaf2'; g.strokeStyle = 'rgba(20,16,26,0.35)'; g.lineWidth = 8;
  for (const [x, y, r] of [[170, 820, 110], [300, 760, 140], [440, 820, 110], [300, 870, 130]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
  g.restore(); };
const FXC = (key, draw, pos, s, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: false, order: 9, ...extra });
export const fxAt = (f, T) => { const out = [];
  const on = rideOn(f);
  if (f < OUT + 10) out.push(FXC('car' + (on ? f % 8 : 'off'), (p) => mobil(p, f, on), [CAR[0], FL - 0.02 + lift(f), CAR[2] + 0.25], 1.4, { order: 10, roll: q(rock(f), 3) }));
  else out.push(FXC('caroff', (p) => mobil(p, 0, 0), [CAR[0], FL - 0.02, CAR[2] + 0.25], 1.4, { order: 10 }));
  // "awan" = asap sate yang lewat (nyata di semua shot, kelihatan seperti awan di shot sudut rendah)
  for (let k = 0; k < 5; k++) { const ph = ((f * 0.0035 + k * 0.2) % 1); const x = PMX + 2.4 - ph * 4.8, y = FL + 0.55 + 0.1 * Math.sin(k * 2.1 + f * 0.02), z = 0.75 + (k % 2) * 0.3;
    const a = Math.min(1, Math.sin(Math.PI * ph) * 1.6) * 0.7; if (a > 0.05) out.push(FXC('aw' + k + Math.round(a * 10), (p) => awan(p, a), [x, y, z], 0.32 + 0.08 * (k % 3), { order: 11 })); }
  // ayam: jalan di pagar lalu "nyalip" lewat depan Asep, lalu nangkring di pagar
  if (f >= 400) { const u = clamp((f - 422) / 80), x = f < 422 ? PMX + 1.35 : lerp(PMX + 1.35, PMX - 1.25, M.smooth(u)), y = FL + 0.92 + (f >= 422 && f < 502 ? 0.85 * Math.sin(u * Math.PI) : 0);
    out.push(FXC('ay' + (f % 12) + (u > 0 && u < 1 ? 'f' : ''), (p) => ayam(p, f, u > 0 && u < 1), [x, y, 0.95], 0.26, { order: 12 })); }
  return out; };

// ---------------- overlay ----------------
const pop = (f, a, n = 6) => (f < a ? 0 : q(M.back(clamp((f - a) / n)), 2));
const outk = (f, b_, n = 5) => q(1 - M.smooth(ramp(f, b_ - n, b_)), 2);
const popk = (f, a, b_) => (f < a || f >= b_ ? 0 : Math.min(pop(f, a), outk(f, b_)));
const SPK = { A: ['#5dff8a', 'ASEP'], M: ['#ffb84a', 'MANG'] };
const put = (g, cx, cy, sc, k, fn) => { if (k <= 0.01) return; g.save(); g.translate(cx, cy); g.scale(sc * k, sc * k); g.translate(-300, -500); fn({ g }); g.restore(); };
const font = (g, px, w = 700) => { g.font = `${w} ${px}px Fredoka, sans-serif`; };
// HUD live (kiri atas) + ketinggian (kanan atas)
const hud = (g, f) => { if (f >= OUT) return; g.save(); g.textBaseline = 'middle';
  g.fillStyle = '#e0303a'; g.strokeStyle = '#14101a'; g.lineWidth = 6; g.beginPath(); g.roundRect(60, 190, 170, 76, 20); g.fill(); g.stroke();
  font(g, 40); g.fillStyle = '#fff'; g.textAlign = 'left'; g.fillText((f % 30 < 18 ? '●' : '○') + ' LIVE', 82, 230);
  g.fillStyle = 'rgba(20,16,26,0.75)'; g.beginPath(); g.roundRect(240, 190, 150, 76, 20); g.fill(); g.stroke(); g.fillStyle = '#fff'; g.fillText('👁 3', 262, 230);
  const real = f >= REVEAL; const h = real ? '30 CM' : (3000 + Math.round(40 * Math.sin(f * 0.1))).toLocaleString('id-ID') + ' M';
  g.fillStyle = real ? '#ff4a4a' : 'rgba(20,16,26,0.75)'; g.beginPath(); g.roundRect(700, 190, 320, 76, 20); g.fill(); g.stroke(); g.fillStyle = '#fff'; g.textAlign = 'center'; g.fillText('✈ ' + h, 860, 230);
  g.restore(); };
const label = (g, f, a, b_, txt, bg, y = 420, x = 540) => { const k = popk(f, a, b_); if (k <= 0.01) return; g.save(); g.translate(x, y); g.scale(k, k); g.rotate(-0.03); font(g, 52); g.textAlign = 'center'; g.textBaseline = 'middle';
  const w = g.measureText(txt).width + 70; g.fillStyle = bg; g.strokeStyle = '#14101a'; g.lineWidth = 7; g.beginPath(); g.roundRect(-w / 2, -50, w, 100, 22); g.fill(); g.stroke(); g.fillStyle = '#ffffff'; g.fillText(txt, 0, 3); g.restore(); };
const bigText = (g, f, a, b_, txt, col, y = 820, sz = 96) => { const k = popk(f, a, b_); if (k <= 0.01) return; g.save(); g.translate(540, y); g.scale(k, k); g.rotate(-0.05); font(g, sz); g.textAlign = 'center'; g.textBaseline = 'middle';
  g.lineWidth = 16; g.strokeStyle = '#14101a'; g.strokeText(txt, 0, 0); g.fillStyle = col; g.fillText(txt, 0, 0); g.restore(); };
const calc = (g, f) => { const k = popk(f, 1030, 1140); if (k <= 0.01) return; g.save(); g.translate(540, 470); g.scale(k, k); g.rotate(0.02);
  g.fillStyle = '#fff8e8'; g.strokeStyle = '#14101a'; g.lineWidth = 9; g.beginPath(); g.roundRect(-400, -170, 800, 340, 30); g.fill(); g.stroke();
  g.textAlign = 'center'; g.textBaseline = 'middle'; font(g, 46); g.fillStyle = '#14101a'; g.fillText('Rp5.500.000.000 ÷ Rp5.000', 0, -100);
  if (f >= 1050) { font(g, 70); g.fillStyle = '#d8322f'; g.fillText('= 1,1 JUTA KALI', 0, -10); }
  if (f >= 1085) { font(g, 50); g.fillStyle = '#2f6ac8'; g.fillText('≈ 4 TAHUN NONSTOP ⏰', 0, 90); }
  g.restore(); };
export const overlayAt = (f, g, T) => {
  hud(g, f);
  bigText(g, f, 300, 412, 'TURBULENSI!!', '#ffd23a', 560, 104);
  label(g, f, REVEAL + 4, 612, 'KETINGGIAN ASLI: 30 CM', '#d8322f', 400);
  label(g, f, 545, 612, 'BURUNG = AYAM 🐔', '#e08a1a', 520);
  label(g, f, 800, 885, 'PENONTON = ANTREAN 😑', '#2f6ac8', 400);
  calc(g, f);
  bigText(g, f, 1160, 1232, '4 TAHUN DI UDARA ✈', '#5dff8a', 520, 84);
  bigText(g, f, 1290, 1345, '...30 CM.', '#ff4a4a', 420, 110);
  label(g, f, STOP, 1345, '⏰ WAKTU HABIS', '#14101a', 560);
  label(g, f, 1430, 1508, 'ANTREAN KE-21', '#e08a1a', 400);
  if (f >= CARD) { g.fillStyle = '#1d1d26'; g.fillRect(0, 0, 1080, 1920); put(g, 540, 820, 1.2, pop(f, CARD), (p) => T.fxRoundCard(p, 'MOBIL TERBANG', 'KETINGGIAN: 30 CM', '#2f6ac8', 40)); }
  if (f < CARD) for (let n = LINES.length - 1; n >= 0; n--) { const [who, a, b] = LINES[n]; if (f < a - 1 || f > b + 10) continue;
    const W = TXT[n].split(' '), wt = W.map((w) => w.replace(/[^A-Z0-9]/g, '').length + 2), tot = wt.reduce((x, y) => x + y, 0); let acc = 0, idx = 0;
    W.forEach((w, k) => { if (f >= a + (b - a) * acc / tot) idx = k; acc += wt[k]; });
    const [hue, nm] = SPK[who];
    const s0 = Math.floor(idx / 3) * 3, chunk = W.slice(s0, s0 + 3), st0 = a + (b - a) * W.slice(0, s0).reduce((x, w) => x + w.replace(/[^A-Z0-9]/g, '').length + 2, 0) / tot;
    put(g, 540, 1430, 1.75, f < 1 ? 1 : pop(f, st0 - 1, 4), (p) => T.fxBigCap(p, chunk, idx - s0, hue, nm, 1)); break; }
};
