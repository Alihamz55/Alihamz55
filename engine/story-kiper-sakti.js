// "Kiper Paling Sakti Se-RT" (gaya sinematik baru, rotasi: tokoh baru Bang Kapten + striker lawan, set baru lapangan futsal indoor x=1400, malam).
// Eskalasi: Asep pede jadi kiper -> gol 1 waktu Asep masih pose -> gol 2: loncat ke kiri, bola ke kanan -> gol 3: bola kena muka, Asep ikut masuk jaring "dapet!"
// -> montase 0-17 -> kiper diganti GALON (yang dari awal ada di bangku) -> galon langsung nepis bola, MAN OF THE MATCH -> Asep jadi "manajer galon".
import { M, camFromKeys, idle, blinkAt, q, clamp, lerp, ramp } from './motion.js';
import { VIS } from './visemes.js';
export const TOTAL = 1388;
const LINES = [['K', 12, 75], ['A', 88, 180], ['K', 222, 268], ['A', 281, 364], ['K', 421, 520], ['A', 533, 627], ['K', 684, 748], ['A', 760, 816], ['K', 867, 950], ['A', 1025, 1163], ['K', 1180, 1250], ['A', 1274, 1351]];
const TXT = ['SEP, KIPER KITA SAKIT. KAMU JAGA GAWANG, YA!', 'TENANG, BANG! URANG KIPER PALING SAKTI SE-RT!', 'SEP! BOLANYA UDAH MASUK!', 'ITU MAH PEMANASAN, BANG. BIAR LAWAN PEDE.',
  'SEP, KAMU LONCAT KE KIRI, BOLANYA KE KANAN!', 'URANG UDAH BACA GERAKANNYA, BANG. BOLANYA YANG SALAH.', 'SEP! KAMU NGAPAIN DI DALAM GAWANG?!', 'NGEJAR BOLANYA, BANG! DAPET!',
  'UDAH, SEP. MULAI SEKARANG... KIPER KITA GANTI.', 'BANG... MASA KIPER PALING SAKTI SE-RT KALAH SAMA GALON?', 'GALON MAH NGGAK KEBANYAKAN GAYA, SEP.', 'OKE, BANG... URANG JADI MANAJERNYA GALON AJA.'];
const speaks = (f, who) => LINES.some(([w, a, b]) => w === who && f >= a - 2 && f <= b + 2);
const talk = (f, who, expr) => { if (!speaks(f, who)) return expr; const v = VIS[f] || 'X'; return v !== 'X' ? expr + '_v' + v : expr; };
export const CARD = 1362;
const K1 = 185, K2 = 378, K3 = 632, HIT = 648, MON = 817, GPOP = 955, KG = 975, SAVE = 990;
const SH = [['buka', 0, 87], ['sakti', 88, 181], ['gol1', 182, 221], ['kapten1', 222, 280], ['pemanasan', 281, 365], ['diving', 366, 420], ['kapten2', 421, 532], ['salah', 533, 631],
  ['gol3', 632, 683], ['jaring', 684, 816], ['montase', 817, 866], ['ganti', 867, 950], ['galon', 951, 1024], ['protes', 1025, 1163], ['gaya', 1164, 1273], ['manajer', 1274, 1388]];
export const SHOTS = SH.map(([id, a, b]) => ({ id, a, b, light: 'gor' }));
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
export const LIGHTS = { gor: { az: 20, el: 72, sky: '#eef4ff', ground: '#2a5a3a', hemi: 1.45, sun: '#ffffff', sunI: 1.35, fog: '#1a2440', fogNear: 30, fogFar: 140, skyTop: '#0a1020', skyHor: '#1a2440', sat: 1.12, vig: 0.3, gain: '#f4f8ff', shadowExt: 10 } };
export const lightFor = (S) => ({ ...LIGHTS[S.light] });
const FX = 1400, FL = 0.5;
const GK = [FX, FL, -1.2], GAL = [FX, FL, -1.25], BENCH = [FX - 4.3, FL + 0.49, -0.95];
const STR = [FX + 1.7, FL, 1.6];
const K = (pos, look, fov) => ({ pos, look, fov });
const CAMS = {
  buka: [{ f: 0, ...K([FX + 0.1, FL + 1.9, 7.8], [FX + 0.05, FL + 1.0, -0.8], 52) }, { f: 87, ...K([FX + 0.1, FL + 1.9, 7.3], [FX + 0.05, FL + 1.0, -0.8], 51) }],
  sakti: [{ f: 0, ...K([FX + 0.15, FL + 0.9, 1.7], [FX, FL + 1.75, -1.2], 46) }, { f: 93, ...K([FX + 0.15, FL + 0.9, 1.3], [FX, FL + 1.75, -1.2], 45) }],   // low: sok sakti
  gol1: [{ f: 0, ...K([FX + 0.4, FL + 1.5, 6.0], [FX + 0.2, FL + 1.0, -1.2], 51) }, { f: 39, ...K([FX + 0.4, FL + 1.5, 5.8], [FX + 0.2, FL + 1.0, -1.2], 51) }],
  kapten1: [{ f: 0, ...K([FX - 0.9, FL + 1.5, 4.4], [FX - 0.75, FL + 1.35, -0.5], 48) }, { f: 58, ...K([FX - 0.9, FL + 1.5, 4.2], [FX - 0.75, FL + 1.35, -0.5], 48) }],
  pemanasan: [{ f: 0, ...K([FX + 0.1, FL + 1.45, 2.7], [FX, FL + 1.45, -1.2], 46) }, { f: 84, ...K([FX + 0.1, FL + 1.45, 2.5], [FX, FL + 1.45, -1.2], 46) }],
  diving: [{ f: 0, ...K([FX - 0.1, FL + 1.4, 5.4], [FX - 0.25, FL + 1.0, -1.6], 51) }, { f: 54, ...K([FX - 0.1, FL + 1.4, 5.2], [FX - 0.25, FL + 1.0, -1.6], 51) }],
  kapten2: [{ f: 0, ...K([FX - 1.0, FL + 1.35, 4.4], [FX - 0.9, FL + 1.15, -0.6], 50) }, { f: 111, ...K([FX - 1.0, FL + 1.35, 4.1], [FX - 0.9, FL + 1.2, -0.6], 49) }],
  salah: [{ f: 0, ...K([FX + 0.2, FL + 1.45, 3.0], [FX, FL + 1.35, -1.4], 46) }, { f: 98, ...K([FX + 0.2, FL + 1.45, 2.7], [FX, FL + 1.4, -1.4], 46) }],
  gol3: [{ f: 0, ...K([FX + 0.5, FL + 1.5, 5.4], [FX, FL + 1.1, -1.8], 50) }, { f: 51, ...K([FX + 0.5, FL + 1.5, 5.2], [FX, FL + 1.1, -1.8], 50) }],
  jaring: [{ f: 0, ...K([FX + 0.35, FL + 1.5, 2.9], [FX, FL + 1.25, -2.4], 46) }, { f: 132, ...K([FX + 0.35, FL + 1.5, 2.5], [FX, FL + 1.25, -2.4], 45) }],
  montase: [{ f: 0, ...K([FX + 0.2, FL + 2.6, 6.2], [FX, FL + 0.9, -1.8], 52) }, { f: 49, ...K([FX + 0.2, FL + 2.6, 5.8], [FX, FL + 0.9, -1.8], 52) }],
  ganti: [{ f: 0, ...K([FX - 1.1, FL + 1.5, 4.4], [FX - 0.95, FL + 1.3, -0.6], 50) }, { f: 83, ...K([FX - 1.0, FL + 1.5, 4.1], [FX - 0.85, FL + 1.3, -0.7], 50) }],
  galon: [{ f: 0, ...K([FX + 0.3, FL + 0.75, 4.4], [FX + 0.1, FL + 0.85, -1.5], 50) }, { f: 73, ...K([FX + 0.3, FL + 0.75, 3.8], [FX + 0.1, FL + 0.85, -1.5], 49) }],   // low: galon pahlawan
  protes: [{ f: 0, ...K([FX + 1.9, FL + 3.5, 1.3], [FX + 1.9, FL + 0.9, -1.4], 46) }, { f: 138, ...K([FX + 1.9, FL + 3.4, 1.0], [FX + 1.9, FL + 0.9, -1.4], 46) }],   // high: Asep kalah
  gaya: [{ f: 0, ...K([FX - 0.85, FL + 1.3, 2.2], [FX - 0.9, FL + 1.3, -1.0], 45) }, { f: 109, ...K([FX - 0.85, FL + 1.3, 2.0], [FX - 0.9, FL + 1.3, -1.0], 45) }],
  manajer: [{ f: 0, ...K([FX + 0.3, FL + 1.3, 3.8], [FX + 0.25, FL + 1.0, -1.3], 48) }, { f: 114, ...K([FX + 0.3, FL + 1.3, 3.4], [FX + 0.25, FL + 1.0, -1.3], 47) }] };
const KICKS = [{ f: 662, a: 0.045 }, { f: 992, a: 0.04 }];
export const camAt = (f) => { const S = shotAt(f), keys = CAMS[S.id].map((k) => ({ ...k, f: S.a + k.f }));
  const c = camFromKeys(keys, f, { kicks: KICKS, creep: 0 });
  c.pos = [c.pos[0] + q(0.006 * Math.sin(f * 0.19) + 0.003 * Math.sin(f * 0.51), 4), c.pos[1] + q(0.005 * Math.sin(f * 0.33 + 1), 4), c.pos[2]];
  c.roll = 0; c.flash = 0; return c; };
const dist = (a, b_) => Math.hypot(a[0] - b_[0], a[1] - b_[1], a[2] - b_[2]);
export const dofAt = (f) => { const C = camAt(f), id = shotAt(f).id; return { focus: dist(C.pos, C.look), cinf: ['sakti', 'pemanasan', 'salah', 'protes', 'gaya'].includes(id) ? 8 : 3 }; };
export const worldAt = (f) => ({ curtain: 1, night: false, noBig: true, laugh: 0, krlMove: 0, rideOn: 0 });

// ---------- bola ----------
const MONK = Array.from({ length: 14 }, (_, k) => MON + 4 + k * 3.3);   // montase: 14 bola masuk
const arc = (a, b_, u, h) => [lerp(a[0], b_[0], u), lerp(a[1], b_[1], u) + h * Math.sin(Math.PI * u), lerp(a[2], b_[2], u)];
const SHOTB = [[K1, [FX + 1.5, FL + 0.17, 1.5], [FX - 0.6, FL + 1.25, -2.85], 24, 0.3], [K2, [FX + 1.5, FL + 0.17, 1.5], [FX + 1.0, FL + 0.6, -2.85], 22, 0.25],
  ...MONK.map((k, i) => [k, [FX + 1.5 - (i % 4) * 0.8, FL + 0.17, 1.7], [FX - 1.2 + (i * 0.37) % 2.4, FL + 0.4 + (i * 0.53) % 1.4, -2.85], 6, 0.2])];
const asepPos = (f) => {   // [x,y,z,roll]
  if (f < K2 + 2) return [GK[0], FL, GK[2], 0];
  if (f < 404) { const u = clamp((f - K2 - 2) / 24); return [lerp(FX, FX - 1.0, M.smooth(u)), FL + 0.35 * Math.sin(Math.PI * Math.min(1, u * 1.15)) + 0.12 * u, GK[2] - 0.1 * u, 1.35 * M.smooth(u)]; }
  if (f < 470) return [FX - 1.0, FL + 0.17, GK[2] - 0.1, 1.45];
  if (f < 500) { const u = M.smooth(clamp((f - 470) / 30)); return [FX - 1.0, lerp(FL + 0.17, FL, u), GK[2] - 0.1, lerp(1.45, 0, u)]; }
  if (f < 530) { const u = M.smooth(clamp((f - 500) / 30)); return [lerp(FX - 1.0, FX, u), FL, GK[2], 0]; }
  if (f < HIT) return [GK[0], FL, GK[2], 0];
  if (f < 662) { const u = clamp((f - HIT) / 14); return [FX + 0.05 * u, FL + 0.45 * Math.sin(Math.PI * u) + 0.25 * u, lerp(GK[2], -2.6, u), -0.35 * u]; }
  if (f < 875) return [FX + 0.05, FL + 0.25, -2.6, -0.2 + 0.06 * Math.sin(f * 0.15)];
  if (f < 915) { const u = M.smooth(clamp((f - 875) / 40)); return [lerp(FX + 0.05, FX + 2.0, u), lerp(FL + 0.25, FL, Math.min(1, u * 3)), lerp(-2.6, -1.4, u), lerp(-0.2, 0, Math.min(1, u * 3))]; }
  if (f < 1282) return [FX + 2.0, FL, -1.4, 0];
  { const u = M.smooth(clamp((f - 1282) / 26)); return [lerp(FX + 2.0, FX + 0.6, u), FL, lerp(-1.4, -1.2, u), 0]; }
};
const balls = (f) => { const out = [];
  for (const [k, a, b_, n, h] of SHOTB) { if (f < k) continue; const u = clamp((f - k) / n);
    if (u < 1) out.push(arc(a, b_, u, h)); else { const d = clamp((f - k - n) / 10); out.push([b_[0], lerp(b_[1], FL + 0.17, d * d), b_[2] + 0.05]); } }
  // bola 3: kena muka, ikut Asep masuk jaring, dipeluk
  if (f >= K3) { const a = [FX + 1.5, FL + 0.17, 1.5], P = asepPos(f);
    if (f < HIT) out.push(arc(a, [FX, FL + 1.75, -1.05], clamp((f - K3) / (HIT - K3)), 0.25));
    else if (f < 875) out.push([P[0] + 0.02, P[1] + (f < 662 ? 1.25 : 1.05), P[2] + 0.16]);
    else out.push([FX + 0.3, FL + 0.17, -2.7]); }
  // bola galon: mantul balik ke lapangan
  if (f >= KG) { const a = [FX + 1.5, FL + 0.17, 1.5], hitp = [FX + 0.02, FL + 0.5, -0.98];
    if (f < SAVE) out.push(arc(a, hitp, (f - KG) / (SAVE - KG), 0.2));
    else { const u = clamp((f - SAVE) / 30); out.push(arc(hitp, [FX + 2.4, FL + 0.17, 2.6], u, 1.6)); } }
  return out; };
const goals = (f) => (f >= K1 + 22 ? 1 : 0) + (f >= K2 + 20 ? 1 : 0) + (f >= 662 ? 1 : 0) + MONK.filter((k) => f >= k + 6).length;

const R = (T, who, o, pos, extra = {}) => ({ key: who + JSON.stringify(o) + (extra.roll || '') + (extra.s || ''), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], ...extra });
const nod = (f, seed, a = 3) => a * Math.sin(f * 0.07 + seed) + 0.5 * a * Math.sin(f * 0.023 + seed * 2);
const walkBob = (w, a = 0.022) => q(a * (0.5 - 0.5 * Math.cos(4 * Math.PI * w)), 3);
const A = 'asepKiper', KP = 'kaptenFutsal', ST = 'strikerLawan';
const asepPose = (f) => {
  if (f < 88) return { L: 'hip', R: 'hip', expr: 'grin', facing: -1, look: -1 };
  if (f < 222) return { L: 'up', R: 'up', expr: 'smug', blink: f >= 150 ? 1 : undefined };   // pose sakti, mata merem
  if (f < 281) return { L: 'hang', R: 'hang', expr: f < 240 ? 'shock' : 'nervous', facing: f < 240 ? 1 : -1, look: f < 240 ? 1 : -1 };
  if (f < K2) return { L: 'hip', R: 'point', expr: 'smug', facing: -1, look: -1 };
  if (f < 470) return { L: 'up', R: 'up', expr: f < 404 ? 'stern' : 'dazed' };
  if (f < 533) return { L: 'hang', R: 'hang', expr: 'dazed' };
  if (f < HIT) return { L: 'point', R: 'hip', expr: 'stern', facing: 1, look: 1 };
  if (f < 760) return { L: 'up', R: 'up', expr: 'dazed' };
  if (f < 817) return { L: 'up', R: 'up', expr: 'laugh' };
  if (f < 875) return { L: 'hang', R: 'hang', expr: 'dazed', headTilt: -8 };
  if (f < 915) { const w = ((f - 875) / 24) % 1; return { L: 'swing', R: 'swing', walk: w, bob: walkBob(w), expr: 'sad', facing: 1, look: 1 }; }
  if (f < SAVE) return { L: 'hang', R: 'hang', expr: 'squint', facing: -1, look: -1 };
  if (f < 1025) return { L: 'cheek', R: 'cheek', expr: 'shock', facing: -1, look: -1 };
  if (f < 1164) return { L: 'point', R: 'hang', expr: 'sad', facing: -1, look: -1 };
  if (f < 1282) return { L: 'hang', R: 'hang', expr: 'sad', facing: -1, look: -1, headTilt: -6 };
  if (f < 1308) { const w = ((f - 1282) / 24) % 1; return { L: 'swing', R: 'swing', walk: w, bob: walkBob(w), expr: 'smile_closed', facing: -1, look: -1 }; }
  return { L: 'reach', R: 'hip', expr: 'grin', facing: -1, look: -1 };
};
const kapPos = (f) => { if (f < 925) return [FX - 1.5, FL, 0.3]; const u = M.smooth(clamp((f - 925) / 28)); return [lerp(FX - 1.5, FX - 0.9, u), FL, lerp(0.3, -1.0, u)]; };
const kapPose = (f) => {
  if (f < 88) return { L: 'point', R: 'hip', expr: 'stern', facing: 1, look: 1 };
  if (f < 222) return { L: 'hip', R: 'hip', expr: 'squint', facing: 1, look: 1 };
  if (f < 281) return { L: 'up', R: 'up', expr: 'shock', facing: 1, look: 1 };
  if (f < 421) return { L: 'cross', R: 'cross', expr: 'squint', facing: 1, look: 1 };
  if (f < 533) return { L: 'point', R: 'temple', expr: 'stern', facing: 1, look: 1 };
  if (f < 684) return { L: 'temple', R: 'hip', expr: 'dazed', facing: 1, look: 1 };
  if (f < 817) return { L: 'up', R: 'up', expr: 'shock', facing: 1, look: 1 };
  if (f < 925) return { L: 'hip', R: 'hip', expr: 'squint', facing: 1, look: 1, headTilt: -5 };
  if (f < 953) { const w = ((f - 925) / 26) % 1; return { L: 'swing', R: 'swing', walk: w, bob: walkBob(w), expr: 'squint', facing: 1, look: 1 }; }
  if (f < 966) return { L: 'reach', R: 'reach', expr: 'squint', facing: 1, look: 1 };
  if (f < SAVE + 4) return { L: 'cross', R: 'cross', expr: 'squint', facing: 1, look: 1 };
  if (f < 1180) return { L: 'up', R: 'hip', expr: 'grin', facing: 1, look: 1 };
  return { L: 'cross', R: 'cross', expr: 'squint', facing: 1, look: 1 };
};
const strState = (f) => { for (const k of [K1, K2, K3, KG]) if (f >= k - 16 && f < k) { const u = (f - k + 16) / 16, w = ((f - k + 16) / 8) % 1; return { pos: [lerp(STR[0] + 0.6, STR[0], u), FL, STR[2] + 0.1], o: { L: 'swing', R: 'swing', walk: w, bob: walkBob(w, 0.03), expr: 'stern', facing: -1, look: -1 } }; }
  if (f >= MON && f < 870) return { pos: STR, o: { L: 'up', R: 'up', expr: 'laugh', facing: -1, look: -1 } };
  const cele = [K1 + 25, K2 + 22, 662].some((k) => f >= k && f < k + 40);
  return { pos: STR, o: cele ? { L: 'up', R: 'up', expr: 'laugh', facing: -1, look: -1 } : { L: 'hip', R: 'hang', expr: f >= SAVE && f < 1100 ? 'shock' : 'smug', facing: -1, look: -1 } }; };
export const actorsAt = (f, T) => {
  const out = [];
  const add = (who, o, seed, pos, spk, extra = {}) => { const i = idle(f, seed);
    out.push(R(T, who, { seed, blink: o.blink ?? blinkAt(f, seed), facing: 0, look: 0, ...o, expr: spk ? talk(f, spk, o.expr) : o.expr, bob: q((o.bob || 0) + (o.walk !== undefined ? 0 : i.bob), 3), tilt: q((o.tilt || 0) + i.tilt, 1), headTilt: q((o.headTilt || 0) + i.headTilt + (o.walk !== undefined ? 0 : nod(f, seed, 2.5)), 1) }, pos, { ground: FL, ...extra })); };
  const P = asepPos(f);
  add(A, asepPose(f), 5, [P[0], P[1], P[2]], 'A', P[3] ? { roll: q(P[3], 3) } : {});
  add(KP, kapPose(f), 8, kapPos(f), 'K');
  const s = strState(f); add(ST, s.o, 12, s.pos, null);
  return out;
};

// ---------------- properti (kanvas 600x1000, jangkar bawah-tengah; tinggi kanvas ≈ 2×s meter) ----------------
const ink = '#14101a';
const bola = (p, t) => { const g = p.g; g.save(); g.translate(300, 500); g.rotate(t * 0.5); g.strokeStyle = ink; g.lineWidth = 26;
  g.fillStyle = '#ffffff'; g.beginPath(); g.arc(0, 0, 300, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#22242a';
  const pent = (cx, cy, r) => { g.beginPath(); for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + k * 2 * Math.PI / 5; g.lineTo(cx + r * Math.cos(a), cy + r * Math.sin(a)); } g.closePath(); g.fill(); };
  pent(0, 0, 95); for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + k * 2 * Math.PI / 5 + Math.PI / 5; pent(Math.cos(a) * 225, Math.sin(a) * 225, 70); }
  g.restore(); };
const galon = (p, medal, wob) => { const g = p.g; g.save(); g.translate(300, 1000); g.rotate(wob); g.translate(-300, -1000); g.lineJoin = 'round'; g.strokeStyle = ink; g.lineWidth = 14;
  g.fillStyle = 'rgba(120,190,250,0.92)'; g.beginPath(); g.roundRect(120, 300, 360, 700, 90); g.fill(); g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.45)'; g.beginPath(); g.roundRect(160, 360, 50, 560, 25); g.fill();
  g.strokeStyle = 'rgba(20,16,26,0.35)'; g.lineWidth = 8; for (const y of [520, 780]) { g.beginPath(); g.moveTo(130, y); g.lineTo(470, y); g.stroke(); } g.strokeStyle = ink; g.lineWidth = 14;
  g.fillStyle = 'rgba(120,190,250,0.92)'; g.beginPath(); g.roundRect(220, 200, 160, 110, 30); g.fill(); g.stroke();
  g.fillStyle = '#2f6ac8'; g.beginPath(); g.roundRect(240, 130, 120, 80, 14); g.fill(); g.stroke();
  if (medal) { g.strokeStyle = '#d8322f'; g.lineWidth = 26; g.beginPath(); g.moveTo(200, 330); g.lineTo(300, 600); g.lineTo(400, 330); g.stroke(); g.strokeStyle = ink; g.lineWidth = 12;
    g.fillStyle = '#f2c232'; g.beginPath(); g.arc(300, 650, 75, 0, 7); g.fill(); g.stroke(); g.fillStyle = ink; g.font = '700 80px Fredoka, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('1', 300, 655); }
  g.restore(); };
const jaringDepan = (p) => { const g = p.g; g.save(); g.strokeStyle = 'rgba(250,250,250,0.8)'; g.lineWidth = 6;   // jaring yang melilit Asep
  for (let k = 0; k < 9; k++) { g.beginPath(); for (let x = 60; x <= 540; x += 20) g.lineTo(x, 300 + k * 70 + 30 * Math.sin(x * 0.012 + k)); g.stroke(); }
  for (let k = 0; k < 9; k++) { const x0 = 90 + k * 55; g.beginPath(); g.moveTo(x0, 280); g.quadraticCurveTo(x0 + 30 * Math.sin(k), 650, x0 - 10, 980); g.stroke(); }
  g.restore(); };
const FXC = (key, draw, pos, s, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: false, order: 9, ...extra });
export const fxAt = (f, T) => { const out = [];
  balls(f).forEach((b, i) => out.push(FXC('b' + i + '_' + (f % 12), (p) => bola(p, f + i * 7), [b[0], b[1] - 0.17, b[2]], 0.17, { order: 12 })));
  // galon: di bangku -> poof di gawang -> nepis bola (goyang) -> medali
  if (f < GPOP) out.push(FXC('galB', (p) => galon(p, 0, 0), BENCH, 0.32, { order: 10 }));
  else { const wob = f >= SAVE && f < SAVE + 24 ? 0.12 * Math.sin((f - SAVE) * 0.8) * (1 - (f - SAVE) / 24) : 0, md = f >= 1005;
    out.push(FXC('galG' + (md ? 'm' : '') + q(wob, 2), (p) => galon(p, md, wob), GAL, 0.32, { order: 10 })); }
  if (f >= GPOP - 3 && f < GPOP + 13) { const t = f - GPOP + 3; out.push(FXC('sm' + t, (p) => T.fxSmoke(p, t / 16), [GAL[0], FL + 0.3, GAL[2] + 0.3], 0.8, { order: 11 })); }
  if (f >= 662 && f < 875) { const P = asepPos(f); out.push(FXC('net', jaringDepan, [P[0], P[1] - 0.1, P[2] + 0.3], 0.95, { order: 13 })); }
  return out; };

// ---------------- overlay ----------------
const pop = (f, a, n = 6) => (f < a ? 0 : q(M.back(clamp((f - a) / n)), 2));
const outk = (f, b_, n = 5) => q(1 - M.smooth(ramp(f, b_ - n, b_)), 2);
const popk = (f, a, b_) => (f < a || f >= b_ ? 0 : Math.min(pop(f, a), outk(f, b_)));
const SPK = { A: ['#5dff8a', 'ASEP'], K: ['#ff6a5a', 'BANG KAPTEN'] };
const put = (g, cx, cy, sc, k, fn) => { if (k <= 0.01) return; g.save(); g.translate(cx, cy); g.scale(sc * k, sc * k); g.translate(-300, -500); fn({ g }); g.restore(); };
const font = (g, px, w = 700) => { g.font = `${w} ${px}px Fredoka, sans-serif`; };
// papan skor (atas tengah) + rating kiper (kiri atas)
const skor = (g, f) => { if (f < 6) return; const n = goals(f), k = pop(f, 6); g.save(); g.translate(540, 200); g.scale(k, k); g.textBaseline = 'middle'; g.textAlign = 'center';
  g.fillStyle = '#14101a'; g.strokeStyle = '#f2c232'; g.lineWidth = 6; g.beginPath(); g.roundRect(-300, -60, 600, 120, 24); g.fill(); g.stroke();
  font(g, 34); g.fillStyle = '#ff6a5a'; g.fillText('TIM ASEP', -175, -18); g.fillStyle = '#7ab8ff'; g.fillText('LAWAN', 175, -18);
  const fl = [K1 + 22, K2 + 20, 662, ...MONK.map((x) => x + 6)].some((x) => f >= x && f < x + 8);
  font(g, 64); g.fillStyle = '#ffffff'; g.fillText('0', -175, 28); g.fillText(':', 0, 8); g.fillStyle = fl ? '#ffd23a' : '#ffffff'; g.fillText(String(n), 175, 28);
  g.restore(); };
const rating = (g, f) => { if (f < 88 || f >= CARD) return; const n = Math.max(0, 5 - goals(f)); g.save(); g.translate(540, 330); const k = pop(f, 88); g.scale(k, k);
  g.fillStyle = 'rgba(20,16,26,0.78)'; g.strokeStyle = '#14101a'; g.lineWidth = 5; g.beginPath(); g.roundRect(-250, -40, 500, 80, 20); g.fill(); g.stroke();
  font(g, 38); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff';
  const lab = f >= GPOP ? 'KIPER: GALON ' : 'KIPER SAKTI ', on = f >= GPOP ? 5 : n, st = '★★★★★', w1 = g.measureText(lab).width, w2 = g.measureText(st).width, x0 = -(w1 + w2) / 2;
  g.textAlign = 'left'; g.fillText(lab, x0, 3); for (let i = 0; i < 5; i++) { g.fillStyle = i < on ? '#ffd23a' : '#4a4a58'; g.fillText('★', x0 + w1 + i * w2 / 5, 3); } g.restore(); };
const label = (g, f, a, b_, txt_, bg, y = 480, x = 540) => { const k = popk(f, a, b_); if (k <= 0.01) return; g.save(); g.translate(x, y); g.scale(k, k); g.rotate(-0.03); font(g, 52); g.textAlign = 'center'; g.textBaseline = 'middle';
  const w = g.measureText(txt_).width + 70; g.fillStyle = bg; g.strokeStyle = '#14101a'; g.lineWidth = 7; g.beginPath(); g.roundRect(-w / 2, -50, w, 100, 22); g.fill(); g.stroke(); g.fillStyle = '#ffffff'; g.fillText(txt_, 0, 3); g.restore(); };
const bigText = (g, f, a, b_, txt_, col, y = 820, sz = 96) => { const k = popk(f, a, b_); if (k <= 0.01) return; g.save(); g.translate(540, y); g.scale(k, k); g.rotate(-0.05); font(g, sz); g.textAlign = 'center'; g.textBaseline = 'middle';
  g.lineWidth = 16; g.strokeStyle = '#14101a'; g.strokeText(txt_, 0, 0); g.fillStyle = col; g.fillText(txt_, 0, 0); g.restore(); };
const kilau = (g, f) => { if (f < 120 || f >= 182) return; g.save(); g.fillStyle = '#fff6a0'; for (let k = 0; k < 7; k++) { const a = k * 0.9 + f * 0.05, r = 300 + 40 * Math.sin(f * 0.2 + k), x = 540 + Math.cos(a) * r, y = 820 + Math.sin(a) * r * 0.8, s = 18 + 10 * Math.sin(f * 0.4 + k);
  g.beginPath(); for (let j = 0; j < 8; j++) { const rr = j % 2 ? s * 0.35 : s; g.lineTo(x + Math.cos(j * Math.PI / 4) * rr, y + Math.sin(j * Math.PI / 4) * rr); } g.closePath(); g.fill(); } g.restore(); };
export const overlayAt = (f, g, T) => {
  skor(g, f); rating(g, f); kilau(g, f);
  bigText(g, f, K1 + 22, K1 + 50, 'GOL!', '#ffd23a', 640, 140);
  label(g, f, 196, 228, 'KIPER MASIH POSE 🧘', '#7a4aa8', 520);
  bigText(g, f, K2 + 20, K2 + 42, 'GOL!', '#ffd23a', 640, 140);
  label(g, f, 400, 470, 'ASEP ⬅   ➡ BOLA', '#d8322f', 520);
  bigText(g, f, HIT, HIT + 14, 'BUGH!', '#ffffff', 700, 110);
  bigText(g, f, 662, 700, 'GOL!', '#ffd23a', 640, 140);
  label(g, f, 768, 816, 'BOLA: DIAMANKAN ✅', '#3aa86a', 520);
  label(g, f, MON, 866, '⏩ 30 MENIT KEMUDIAN', '#14101a', 520);
  bigText(g, f, SAVE, SAVE + 30, 'SAVE!! 🧤', '#5dff8a', 640, 120);
  label(g, f, 1005, 1060, 'MAN OF THE MATCH: GALON 🏆', '#e08a1a', 520);
  label(g, f, 1300, 1360, 'JABATAN BARU: MANAJER GALON', '#2f6ac8', 520);
  if (f >= CARD) { g.fillStyle = '#1d1d26'; g.fillRect(0, 0, 1080, 1920); put(g, 540, 820, 1.2, pop(f, CARD), (p) => T.fxRoundCard(p, 'KIPER PALING SAKTI', 'SKOR AKHIR 0 : 17', '#2f8a4a', 40)); }
  if (f < CARD) for (let n = LINES.length - 1; n >= 0; n--) { const [who, a, b] = LINES[n]; if (f < a - 1 || f > b + 10) continue;
    const W = TXT[n].split(' '), wt = W.map((w) => w.replace(/[^A-Z0-9]/g, '').length + 2), tot = wt.reduce((x, y) => x + y, 0); let acc = 0, idx = 0;
    W.forEach((w, k) => { if (f >= a + (b - a) * acc / tot) idx = k; acc += wt[k]; });
    const [hue, nm] = SPK[who];
    const s0 = Math.floor(idx / 3) * 3, chunk = W.slice(s0, s0 + 3), st0 = a + (b - a) * W.slice(0, s0).reduce((x, w) => x + w.replace(/[^A-Z0-9]/g, '').length + 2, 0) / tot;
    put(g, 540, 1430, 1.75, f < 1 ? 1 : pop(f, st0 - 1, 4), (p) => T.fxBigCap(p, chunk, idx - s0, hue, nm, 1)); break; }
};
