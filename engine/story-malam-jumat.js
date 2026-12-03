// "Malam Jumat Antre Kamar Mandi" (gaya sinematik baru) -- malam Jumat Asep kebelet, di lorong ada Kunti, Pocong, Tuyul... ternyata mereka ANTRE kamar mandi.
// Asep akhirnya masuk ("legaaa") -> ternyata mimpi, kasur "ada pulau" -> kasur dijemur & digebuk sapu lidi -> "Kasurnya udah. Sekarang kamu." -> kejar-kejaran kartun.
// Callback: malam berikutnya Asep jaga di depan KM bawa ember, Kunti keluar: "antre, Mas."
// Latar: kamar (-40) mimpi, dapur (480) jadi lorong mimpi, kamar subuh, halaman No.17 (240) pagi.
// Kostum baru: asepKaosTidur, ibuDasterSubuh, kunti, tuyul. FX baru: fxPintuKM, fxPulau, fxKasurJemur, fxSapuLidi, fxGayung, fxCtak.
import { M, camFromKeys, idle, blinkAt, q, clamp, lerp, ramp } from './motion.js';
import { VIS } from './visemes.js';
export const TOTAL = 1570;
const LINES = [["A", 15, 179], ["K", 200, 336], ["A", 348, 431], ["K", 446, 520], ["P", 535, 628], ["T", 637, 725], ["A", 740, 806], ["P", 824, 911], ["A", 941, 1013], ["I", 1052, 1124], ["A", 1151, 1283], ["I", 1298, 1407], ["K", 1455, 1528]];
const TXT = ["ADUH... KEBELET. TAPI INI... MALAM JUMAT...", "HIHIHIHI... MAS... MAU KE MANA?", "K-K-KUNTI! JANGAN GANGGU AKU!", "GANGGU APA SIH? SAYA LAGI ANTRE.", "PERMISI, MAS. ANTREAN NOMOR TIGA, YA.",
  "AKU NOMOR EMPAT! MAS NOMOR LIMA!", "KOK HANTU ANTRE KAMAR MANDI?!", "MAS PIKIR... KAMI NGGAK PUNYA KEBUTUHAN?", "AAAHHH... LEGAAAA...", "SEEEP! KENAPA KASURNYA ADA PULAU?!",
  "BU, YANG SALAH ITU KASURNYA... BUKAN AKU...", "KASURNYA UDAH. SEKARANG... KAMU.", "HIHIHI... ANTRE, MAS."];
const speaks = (f, who) => LINES.some(([w, a, b]) => w === who && f >= a - 2 && f <= b + 2);
const talk = (f, who, expr) => { if (!speaks(f, who)) return expr; const v = VIS[f] || 'X'; return v !== 'X' ? expr + '_v' + v : expr; };
const mouthOf = (f, who) => { if (!speaks(f, who)) return 0; const v = VIS[f] || 'X'; return v === 'X' ? 0 : 'AB'.includes(v) ? 0.3 : 'EF'.includes(v) ? 0.6 : 0.9; };
export const CARD = 1536;
const WAKE = 1030, OPEN = 925, CHASE = 1410, NEXT = 1450;
const SH = [['kamar1', 0, 199], ['kuntiOTS', 200, 345], ['asepCU', 346, 445], ['antre', 446, 636], ['tuyul', 637, 739], ['dua', 740, 823], ['pocongCU', 824, 924], ['surga', 925, WAKE - 1],
  ['bangun', WAKE, 1051], ['ibuLow', 1052, 1128], ['reaksi', 1129, 1150], ['halaman', 1151, 1289], ['ibuCU', 1290, CHASE - 1], ['kejar', CHASE, NEXT - 1], ['callback', NEXT, 1570]];
const where = (id) => (['kamar1', 'bangun', 'ibuLow', 'reaksi'].includes(id) ? 'kamar' : ['halaman', 'ibuCU', 'kejar'].includes(id) ? 'halaman' : 'dapur');
const dream = (f) => f < WAKE;
export const SHOTS = SH.map(([id, a, b]) => ({ id, a, b, light: a < WAKE ? 'mimpi' : where(id) === 'halaman' ? 'pagi' : id === 'callback' ? 'malam' : 'subuh' }));
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
export const LIGHTS = {
  mimpi: { az: 70, el: 50, sky: '#7ad0b0', ground: '#2a3830', hemi: 0.95, sun: '#c8ffe0', sunI: 1.25, fog: '#183a30', fogNear: 20, fogFar: 120, skyTop: '#06140f', skyHor: '#1a4a3a', sat: 0.9, vig: 0.55, gain: '#d8ffe8', shadowExt: 9 },
  malam: { az: 60, el: 45, sky: '#7a88c8', ground: '#2a2638', hemi: 1.0, sun: '#ffd8a8', sunI: 1.7, fog: '#141c3a', fogNear: 30, fogFar: 160, skyTop: '#060a24', skyHor: '#22305e', sat: 1.05, vig: 0.42, gain: '#eee8ff', shadowExt: 9 },
  subuh: { az: 100, el: 35, sky: '#c8d4f0', ground: '#4a4858', hemi: 1.2, sun: '#ffe2c8', sunI: 1.9, fog: '#b8c0d8', fogNear: 40, fogFar: 200, skyTop: '#6a88c8', skyHor: '#ffd8b8', sat: 1.0, vig: 0.3, gain: '#f4f0ff', shadowExt: 10 },
  pagi: { az: 120, el: 40, sky: '#fff4e0', ground: '#5a4a48', hemi: 1.4, sun: '#fff2d8', sunI: 2.6, fog: '#e8e0c8', fogNear: 40, fogFar: 240, skyTop: '#5aa0f0', skyHor: '#fff0d0', sat: 1.12, vig: 0.24, gain: '#fff6e8', shadowExt: 10 } };
export const lightFor = (S) => ({ ...LIGHTS[S.light] });
const RX = -40, KX = 480, HR = 240, SW = 0.53, FL = 0.5;
// mimpi
const AK = [RX + 0.2, FL, 0.6];
const DOOR = [KX + 2.75, FL, -2.2];
const KU = [KX + 1.95, FL, -0.75], PC = [KX + 1.05, FL, -0.65], TY = [KX + 0.35, FL, -0.4], AD = [KX - 0.7, FL, -0.35];
// subuh
const AW = [RX - 0.9, FL, 0.95], IBW0 = RX + 3.0, IBW1 = RX + 0.6, IBZ = 0.9, IBA = 1036, IBB = 1060;
const ibWX = (f) => lerp(IBW0, IBW1, clamp((f - IBA) / (IBB - IBA)));
// halaman
const AH = [HR - 0.55, SW, 1.1], IH = [HR + 0.85, SW, 1.0], KJ = [HR + 1.75, SW, 0.7];
const chaseT = (f) => clamp((f - CHASE - 6) / 34);
// callback
const AC = [KX + 1.6, FL, -0.5], KC = [KX + 2.55, FL, -1.6];
const K = (pos, look, fov) => ({ pos, look, fov });
const CAMS = {
  kamar1: [{ f: 0, ...K([RX + 0.9, 1.0, 4.6], [RX - 0.4, 1.85, -0.2], 46) }, { f: 199, ...K([RX + 0.7, 1.05, 3.6], [RX - 0.2, 1.9, -0.1], 44) }],            // low wide, push-in pelan
  kuntiOTS: [{ f: 0, ...K([AD[0] - 0.9, 2.15, AD[2] + 2.2], [KU[0], 1.95, KU[2]], 40) }, { f: 145, ...K([AD[0] - 0.7, 2.1, AD[2] + 1.9], [KU[0], 1.95, KU[2]], 38) }],  // dari bahu Asep ke Kunti
  asepCU: [{ f: 0, ...K([AD[0] + 0.25, 2.0, AD[2] + 2.3], [AD[0], 2.05, AD[2]], 38) }, { f: 99, ...K([AD[0] + 0.2, 2.02, AD[2] + 2.0], [AD[0], 2.06, AD[2]], 37) }],
  antre: [{ f: 0, ...K([KX + 1.9, 1.95, 4.0], [KU[0], 1.85, KU[2]], 44) }, { f: 80, ...K([KX + 1.9, 1.95, 4.0], [KU[0], 1.85, KU[2]], 44) }, { f: 120, ...K([KX + 1.3, 1.95, 4.4], [PC[0] + 0.3, 1.8, PC[2]], 46) }, { f: 190, ...K([KX + 1.2, 1.95, 4.1], [PC[0] + 0.3, 1.8, PC[2]], 45) }],
  tuyul: [{ f: 0, ...K([TY[0] + 0.1, 0.85, TY[2] + 2.4], [TY[0] - 0.4, 1.6, TY[2] - 0.4], 46) }, { f: 102, ...K([TY[0] + 0.1, 0.85, TY[2] + 2.1], [TY[0] - 0.4, 1.6, TY[2] - 0.4], 45) }],   // low angle: tuyul kecil, Asep menjulang
  dua: [{ f: 0, ...K([KX + 0.15, 2.0, 5.4], [KX + 0.35, 1.6, -0.6], 50) }, { f: 83, ...K([KX + 0.15, 2.0, 5.1], [KX + 0.35, 1.6, -0.6], 49) }],
  pocongCU: [{ f: 0, ...K([PC[0] - 0.1, 2.05, PC[2] + 3.0], [PC[0], 2.05, PC[2]], 40) }, { f: 100, ...K([PC[0] - 0.08, 2.08, PC[2] + 2.3], [PC[0], 2.1, PC[2]], 38) }],
  surga: [{ f: 0, ...K([KX + 1.4, 1.9, 4.6], [DOOR[0] - 0.4, 1.9, DOOR[2]], 44) }, { f: 104, ...K([KX + 1.7, 1.95, 3.6], [DOOR[0] - 0.2, 2.0, DOOR[2]], 42) }],
  bangun: [{ f: 0, ...K([RX - 0.6, 3.6, 4.0], [RX - 1.4, 0.9, 0.0], 46) }, { f: 22, ...K([RX - 0.6, 3.5, 3.8], [RX - 1.4, 0.95, 0.0], 46) }],          // high angle: Asep kecil + "pulau"
  ibuLow: [{ f: 0, ...K([IBW1 - 0.3, 1.25, IBZ + 2.9], [IBW1, 2.05, IBZ], 42) }, { f: 77, ...K([IBW1 - 0.25, 1.3, IBZ + 2.5], [IBW1, 2.1, IBZ], 41) }],
  reaksi: [{ f: 0, ...K([AW[0] + 0.2, 2.0, AW[2] + 2.2], [AW[0], 2.0, AW[2]], 38) }, { f: 22, ...K([AW[0] + 0.2, 2.0, AW[2] + 2.05], [AW[0], 2.0, AW[2]], 38) }],
  halaman: [{ f: 0, ...K([HR + 0.65, 2.0, 7.0], [HR + 0.65, 1.6, 0.8], 50) }, { f: 139, ...K([HR + 0.65, 2.0, 6.5], [HR + 0.65, 1.62, 0.8], 49) }],
  ibuCU: [{ f: 0, ...K([IH[0] - 0.3, 1.35, IH[2] + 2.9], [IH[0], 2.05, IH[2]], 40) }, { f: 120, ...K([IH[0] - 0.25, 1.4, IH[2] + 2.3], [IH[0], 2.1, IH[2]], 38) }],     // low angle: Ibu berkuasa
  kejar: [{ f: 0, ...K([HR - 0.2, 2.1, 7.0], [HR - 0.4, 1.6, 0.8], 50) }, { f: 40, ...K([HR - 1.4, 2.1, 7.0], [HR - 1.6, 1.6, 0.8], 50) }],
  callback: [{ f: 0, ...K([KX + 1.4, 1.9, 3.8], [KX + 2.1, 1.75, -1.0], 44) }, { f: 120, ...K([KX + 1.5, 1.9, 3.3], [KX + 2.1, 1.8, -1.0], 42) }] };
const KICKS = [{ f: 1098, a: 0.045 }];
export const camAt = (f) => { const S = shotAt(f), keys = CAMS[S.id].map((k) => ({ ...k, f: S.a + k.f }));
  const c = camFromKeys(keys, f, { kicks: KICKS, creep: 0 });
  const fl = dream(f) ? 1.6 : 1;   // di mimpi kamera "melayang" sedikit lebih banyak
  c.pos = [c.pos[0] + q(fl * (0.008 * Math.sin(f * 0.043) + 0.004 * Math.sin(f * 0.11)), 4), c.pos[1] + q(fl * 0.006 * Math.sin(f * 0.057 + 1), 4), c.pos[2]];
  c.flash = 0; return c; };
const dist = (a, b_) => Math.hypot(a[0] - b_[0], a[1] - b_[1], a[2] - b_[2]);
export const dofAt = (f) => { const C = camAt(f), id = shotAt(f).id;
  if (id === 'antre') { const k = M.smooth(clamp((f - 520) / 30)); return { focus: lerp(dist(C.pos, [KU[0], 2, KU[2]]), dist(C.pos, [PC[0], 2, PC[2]]), k), cinf: 6 }; }
  return { focus: dist(C.pos, C.look), cinf: ['kamar1', 'dua', 'halaman', 'kejar', 'bangun'].includes(id) ? 3 : 7 }; };
export const worldAt = (f) => ({ curtain: 1, night: f < WAKE || f >= NEXT, noBig: true, laugh: 0, gang: 0, led: 0, blackout: f < WAKE || f >= NEXT ? 1 : 0, rain: 0 });

const R = (T, who, o, pos, extra = {}) => ({ key: who + JSON.stringify(o) + (extra.s || ''), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], ...extra });
const nod = (f, seed, a = 4) => a * Math.sin(f * 0.07 + seed) + 0.5 * a * Math.sin(f * 0.023 + seed * 2);
const walkO = (f, a, C, facing, expr) => { const w = ((f - a) / C) % 1; return { L: 'swing', R: 'swing', walk: q(w, 3), facing, look: facing, expr, bob: q(0.022 * (0.5 - 0.5 * Math.cos(4 * Math.PI * w)), 3) }; };
const asPose = (f) => {
  if (f < 200) return { L: 'hip', R: 'hip', expr: f < 70 ? 'nervous' : f < 185 ? 'sad' : 'shock', shake: f >= 40 && f < 185 ? 1 : 0, look: f >= 185 ? 1 : 0, facing: f >= 185 ? 1 : 0 };
  if (f < 446) return { L: 'up', R: 'up', expr: f < 345 ? 'shock' : 'cry', shake: 1, facing: 1, look: 1 };
  if (f < 637) return { L: 'hip', R: 'hip', expr: f < 540 ? 'shock' : 'nervous', shake: 1, facing: 1, look: 1 };
  if (f < 740) return { L: 'hang', R: 'hang', expr: 'shock', facing: 0, look: 0, headTilt: -10 };     // nunduk ke tuyul
  if (f < 824) return { L: 'hip', R: 'point', expr: 'squint', shake: 1, facing: 1, look: 1 };
  if (f < OPEN) return { L: 'hip', R: 'hip', expr: f < 880 ? 'nervous' : 'sad', shake: 1, facing: 1, look: 1 };
  return { L: 'up', R: 'up', expr: 'smile_closed', headTilt: 8, facing: 1, look: 1 };
};
export const actorsAt = (f, T) => {
  const out = [];
  const add = (who, o0, seed, pos, spk, extra = {}) => { const { shake, ...o } = o0, i = idle(f, seed), tl = shake ? q(2.5 * Math.sin(f * 0.9), 1) : 0;
    out.push(R(T, who, { seed, blink: o.blink ?? blinkAt(f, seed), facing: 0, look: 0, ...o, expr: spk ? talk(f, spk, o.expr) : o.expr, bob: q((o.bob || 0) + i.bob, 3), tilt: q((o.tilt || 0) + i.tilt + tl, 1), headTilt: q((o.headTilt || 0) + i.headTilt + nod(f, seed), 1) }, pos, { ground: pos[1], ...extra })); };
  const id = shotAt(f).id, w = where(id);
  if (id === 'kamar1') { add('asepKaosTidur', asPose(f), 5, AK, 'A'); return out; }
  if (w === 'dapur' && f < WAKE) {
    // Asep masuk ke pintu KM saat "surga"
    if (f < OPEN) add('asepKaosTidur', asPose(f), 5, AD, 'A');
    else { const t = clamp((f - OPEN - 8) / 50), x = lerp(KX + 0.9, DOOR[0] - 0.3, M.smooth(t)); add('asepKaosTidur', t < 1 && t > 0 ? { ...walkO(f, OPEN, 26, 1, 'smile_closed') } : asPose(f), 5, [x, FL, lerp(-0.9, -1.65, M.smooth(t))], 'A'); }
    const aside = f >= OPEN;   // hantu minggir saat pintu terbuka
    add('kunti', { L: f >= 446 && f < 540 ? 'point' : 'hang', R: 'hang', expr: f < 446 ? (f < 280 ? 'smug' : 'smile') : f < 540 ? 'squint' : aside ? 'shock' : 'neutral', facing: f < 210 ? 1 : -1, look: f < 210 ? 1 : -1, headTilt: f < 336 ? 8 : 0 }, 7, aside ? [KX + 0.75, FL, 0.35] : KU, 'K');
    if (f >= 446) add('tuyul', { L: f >= 637 && f < 725 ? 'point' : 'hip', R: f >= 637 && f < 725 ? 'up' : 'hang', expr: f < 637 ? 'smug' : f < 740 ? 'smile' : aside ? 'shock' : 'smug', facing: -1, look: -1, bob: f >= 630 && f < 650 ? q(0.25 * Math.sin((f - 630) / 20 * Math.PI), 3) : 0 }, 11, aside ? [KX + 0.2, FL, 0.75] : TY, 'T', { s: 0.52 });
    return out; }
  if (w === 'kamar') {
    add('asepKaosTidur', f < 1129 ? { L: 'hang', R: 'hang', expr: f < 1045 ? 'shock' : 'nervous', blink: f < 1036 ? 1 : 0, facing: 1, look: 1, headTilt: f < 1045 ? -6 : 0 } : { L: 'temple', R: 'temple', expr: 'cry', headTilt: -10, shake: 1 }, 5, AW, 'A');
    if (f >= IBA) { const walking = f < IBB; add('ibuDasterSubuh', walking ? walkO(f, IBA, 26, -1, 'shock') : { L: 'hip', R: 'point', expr: f < 1128 ? 'shock' : 'stern', facing: -1, look: -1, shake: f >= 1052 && f < 1090 ? 1 : 0 }, 6, [ibWX(f), FL, IBZ], 'I'); }
    return out; }
  if (w === 'halaman') {
    if (f < CHASE) {
      add('asepKaosTidur', { L: 'hang', R: f < 1283 ? 'point' : 'hang', expr: f < 1290 ? 'sad' : f < 1380 ? 'nervous' : 'shock', facing: 1, look: 1, headTilt: f < 1283 ? -5 : 0 }, 5, AH, 'A');
      const turned = f >= 1300;   // Ibu berhenti & menoleh pelan
      add('ibuDasterSubuh', { L: 'hip', R: 'lift', expr: f < 1300 ? 'stern' : 'squint', facing: turned ? -1 : 1, look: turned ? -1 : 1, headTilt: turned ? -4 : 0 }, 6, IH, 'I');
    } else { const t = chaseT(f);
      add('asepKaosTidur', t > 0 ? walkO(f, CHASE, 14, -1, 'shock') : { L: 'up', R: 'up', expr: 'shock', facing: -1, look: -1 }, 5, [lerp(AH[0], AH[0] - 3.4, t), SW, AH[2]], 'A');
      add('ibuDasterSubuh', t > 0.12 ? walkO(f, CHASE, 16, -1, 'stern') : { L: 'hip', R: 'lift', expr: 'stern', facing: -1, look: -1 }, 6, [lerp(IH[0], AH[0] - 2.4, clamp((t - 0.12) / 0.88)), SW, IH[2]], 'I'); }
    return out; }
  // callback: malam berikutnya
  add('asepKaosTidur', { L: 'lift', R: 'lift', expr: f < 1462 ? 'smile_closed' : 'shock', blink: f < 1462 ? 1 : 0, facing: 1, look: 1, headTilt: f < 1462 ? 12 : 0 }, 5, AC, 'A');
  if (f >= 1458) add('kunti', { L: 'hang', R: 'hang', expr: 'smug', facing: -1, look: -1, headTilt: 6 }, 7, [lerp(KC[0] + 0.1, KC[0] - 0.25, clamp((f - 1458) / 20)), FL, KC[2] + 0.6], 'K');
  return out;
};
const FXC = (key, draw, pos, s, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: true, order: 7, ...extra });
export const fxAt = (f, T) => { const out = [], id = shotAt(f).id, w = where(id);
  if (w === 'dapur') {
    const op = f >= NEXT ? clamp((f - 1452) / 8) : f >= OPEN ? clamp((f - OPEN) / 10) : 0;
    out.push(FXC('km' + q(op, 2) + '_' + (op > 0 ? f % 60 : 0), (p) => T.fxPintuKM(p, op, f), DOOR, 1.25, { order: 1, shadow: false }));
    if (f < WAKE) { const m = q(mouthOf(f, 'P'), 1), bl = f % 100 > 95 ? 1 : 0, mood = f >= 824 && f < 911 ? 'smug' : f >= OPEN ? 'shock' : 'calm', P_ = f >= OPEN ? [KX - 0.25, FL, 0.25] : PC;
      if (f >= 446) out.push(FXC('pc' + [m, bl, mood].join(), (p) => T.fxPocong(p, m, bl, mood), P_, 0.95, { order: 2 }));
      if (f >= 446) out.push(FXC('gy', (p) => T.fxGayung(p), [P_[0] + 0.35, FL + 0.75, P_[2] + 0.12], 0.32, { order: 3, shadow: false })); }
    if (f >= NEXT) out.push(FXC('em', (p) => T.fxEmber(p), [AC[0] + 0.05, FL + 0.55, AC[2] + 0.25], 0.42, { order: 9, shadow: false }));
  }
  if (w === 'halaman') {
    const hit = f < 1300 ? 1 : 0;
    out.push(FXC('jm', (p) => T.fxJemuran(p, 0, 0), [KJ[0], SW, KJ[2] - 0.1], 1.25, { order: 1 }));
    out.push(FXC('kj' + hit + (hit ? f % 30 : 0), (p) => T.fxKasurJemur(p, hit, f), [KJ[0], SW + 0.55, KJ[2]], 1.05, { order: 2, shadow: false }));
    // sapu lidi di tangan Ibu
    let ang = 0.5, P_ = [IH[0] + 0.32, SW + 0.75, IH[2] + 0.05];
    if (f < 1300) ang = 0.35 + 0.75 * Math.max(0, Math.sin(f * 0.42));
    else if (f < CHASE) ang = lerp(0.6, -0.3, clamp((f - 1340) / 30));
    else { const t = chaseT(f), ix = lerp(IH[0], AH[0] - 2.4, clamp((t - 0.12) / 0.88)); P_ = [ix - 0.32, SW + 0.75, IH[2] + 0.05]; ang = -0.3 - 0.8 * Math.max(0, Math.sin(f * 0.5)); }
    out.push(FXC('sp' + q(ang, 2), (p) => T.fxSapuLidi(p, ang), P_, 0.55, { order: 9, shadow: false }));
  }
  return out; };

// ---- proyeksi titik dunia -> layar ----
const sub = (a, b_) => [a[0] - b_[0], a[1] - b_[1], a[2] - b_[2]], dot = (a, b_) => a[0] * b_[0] + a[1] * b_[1] + a[2] * b_[2];
const cross = (a, b_) => [a[1] * b_[2] - a[2] * b_[1], a[2] * b_[0] - a[0] * b_[2], a[0] * b_[1] - a[1] * b_[0]], norm = (a) => { const l = Math.hypot(...a); return [a[0] / l, a[1] / l, a[2] / l]; };
const proj = (f, P) => { const C = camAt(f), fw = norm(sub(C.look, C.pos)), rt = norm(cross(fw, [0, 1, 0])), up = cross(rt, fw), d = sub(P, C.pos), z = dot(d, fw);
  const th = Math.tan((C.fov || 40) * Math.PI / 360); return [540 + 540 * dot(d, rt) / (z * th * 0.5625), 960 - 960 * dot(d, up) / (z * th), z]; };

// ---- overlay ----
const pop = (f, a, n = 6) => (f < a ? 0 : q(M.back(clamp((f - a) / n)), 2));
const out_ = (f, b_, n = 5) => q(1 - M.smooth(ramp(f, b_ - n, b_)), 2);
const popk = (f, a, b_) => (f < a || f >= b_ ? 0 : Math.min(pop(f, a), out_(f, b_)));
const JUDGE = [[680, 736, 'ANTRE NO. 5', '#ffe14a'], [880, 922, 'HAK ASASI HANTU', '#c8f0ff'], [1090, 1127, 'PULAU BARU', '#ffe14a']];
const SPK = { A: ['#5dff8a', 'ASEP'], K: ['#e6e0ff', 'KUNTI'], P: ['#bfefff', 'POCONG'], T: ['#ffb0e0', 'TUYUL'], I: ['#ff8ac0', 'IBU'] };
const put = (g, cx, cy, sc, k, fn) => { if (k <= 0.01) return; g.save(); g.translate(cx, cy); g.scale(sc * k, sc * k); g.translate(-300, -500); fn({ g }); g.restore(); };
const font = (g, px, w = 700) => { g.font = `${w} ${px}px Fredoka, sans-serif`; };
const rr = (g, x, y, w, h, r, c) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
const txt = (g, s, x, y, px, c, al = 'center') => { font(g, px); g.fillStyle = c; g.textAlign = al; g.textBaseline = 'alphabetic'; g.fillText(s, x, y); };
const dreamFX = (g, f) => { if (f >= WAKE) return;
  // kabut hijau tipis + tepi buram (rasa mimpi)
  const gr = g.createRadialGradient(540, 900, 380, 540, 960, 1150); gr.addColorStop(0, 'rgba(40,90,70,0)'); gr.addColorStop(1, 'rgba(20,60,45,0.55)'); g.fillStyle = gr; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.globalAlpha = 0.16; g.fillStyle = '#bfffe0'; for (let k = 0; k < 5; k++) { const x = (k * 260 + f * (1.2 + k * 0.3)) % 1500 - 200, y = 1250 + 90 * Math.sin(f * 0.02 + k); g.beginPath(); g.ellipse(x, y, 260, 50, 0, 0, 7); g.fill(); } g.restore();
  if (f >= OPEN) { const k = clamp((f - OPEN) / 20); g.fillStyle = `rgba(255,250,220,${0.35 * k})`; g.fillRect(0, 0, 1080, 1920); }
  if (f >= WAKE - 12) { const k = clamp((f - (WAKE - 12)) / 12); g.fillStyle = `rgba(255,255,255,${k})`; g.fillRect(0, 0, 1080, 1920); } };
const crack = (g, f) => { if (f < WAKE || f > WAKE + 10) return; const a = 1 - (f - WAKE) / 10; g.save(); g.globalAlpha = a; g.fillStyle = '#ffffff'; g.fillRect(0, 0, 1080, 1920);
  g.strokeStyle = '#14101a'; g.lineWidth = 7; for (let k = 0; k < 9; k++) { const an = k * 0.7 + 0.3; let x = 540, y = 900; g.beginPath(); g.moveTo(x, y); for (let s = 0; s < 5; s++) { x += Math.cos(an + Math.sin(s * 3 + k) * 0.4) * 140; y += Math.sin(an + Math.cos(s * 2 + k) * 0.4) * 140; g.lineTo(x, y); } g.stroke(); }
  txt(g, 'CUMA MIMPI!', 540, 960, 120, '#14101a'); g.restore(); };
const pulau = (g, f, T) => { const id = shotAt(f).id; if (f < WAKE || where(id) !== 'kamar' || id === 'reaksi' || id === 'ibuLow' && f > 1128) return; if (id === 'ibuLow') return;
  const [x, y, z] = proj(f, [RX - 2.2, 1.28, 0.05]); if (z < 0.3) return; const s = 3.4 / z; g.save(); g.translate(x, y); g.scale(s, s * 0.62); g.translate(-300, -900); T.fxPulau({ g }); g.restore(); };
const clock = (g, f) => { if (f < 12 || f >= 200) return; const k = pop(f, 12); g.save(); g.translate(540, 290); g.scale(k, k); rr(g, -170, -62, 340, 124, 30, '#0c1410'); g.strokeStyle = '#5dff8a'; g.lineWidth = 6; g.beginPath(); g.roundRect(-170, -62, 340, 124, 30); g.stroke();
  txt(g, f % 30 < 18 ? '00:00' : '00 00', 0, 28, 84, '#5dff8a'); g.restore(); };
const tags = (g, f) => { const id = shotAt(f).id; if (!['antre', 'dua', 'pocongCU'].includes(id) || f < 548) return;
  const L = [[KU, '2', 2.75], [PC, '3', 2.6], [TY, '4', 1.55], [AD, '5', 2.75]];
  for (const [P, n, h] of L) { if (n === '4' && f < 650) continue; if (n === '5' && f < 700) continue; const [x, y, z] = proj(f, [P[0], h, P[2]]); if (z < 0.3 || x < -60 || x > 1140) continue;
    const s = clamp(3.2 / z, 0.45, 1.1) * pop(f, n === '2' ? 548 : n === '3' ? 560 : n === '4' ? 650 : 700); if (s < 0.02) continue;
    g.save(); g.translate(x, y); g.scale(s, s); rr(g, -62, -52, 124, 104, 18, '#fff6d8'); g.strokeStyle = '#14101a'; g.lineWidth = 6; g.beginPath(); g.roundRect(-62, -52, 124, 104, 18); g.stroke();
    txt(g, 'NO.', 0, -14, 28, '#7a6a4a'); txt(g, n, 0, 40, 56, n === '5' ? '#ff3b3b' : '#14101a'); g.restore(); } };
export const overlayAt = (f, g, T) => {
  dreamFX(g, f); crack(g, f);
  pulau(g, f, T); clock(g, f); tags(g, f);
  if (f < 110) put(g, 540, 165, 1.3, popk(f, 0, 110), (p) => T.fxBanner(p, 'MALAM JUMAT', '#1f4a3a', '#ffffff', false, f));
  if (f >= NEXT && f < 1530) put(g, 540, 165, 1.15, popk(f, NEXT, 1530), (p) => T.fxBanner(p, 'MALAM JUMAT BERIKUTNYA', '#1f2a5a', '#ffffff', false, f));
  for (const [a, b_, t, fill] of JUDGE) put(g, 540, 530, 0.66, popk(f, a, b_), (p) => T.fxJudge(p, t, fill, '#ff5d8f', f));
  if (f >= 1428 && f < 1446) { const [x, y] = proj(f, [lerp(AH[0], AH[0] - 3.4, chaseT(f)), 1.7, AH[2]]); put(g, x, y, 0.55, 1, (p) => T.fxCtak(p, f - 1428)); }
  if (f >= CARD) { g.fillStyle = '#05100c'; g.fillRect(0, 0, 1080, 1920); put(g, 540, 820, 1.2, pop(f, CARD), (p) => T.fxRoundCard(p, 'MIMPI KE TOILET', 'JEBAKAN PALING NYATA', '#5dff8a', Math.min(40, f - CARD))); }
  if (f < CARD) for (let n = LINES.length - 1; n >= 0; n--) { const [who, a, b] = LINES[n]; if (f < a - 1 || f > b + 10) continue;
    const W = TXT[n].split(' '), wt = W.map((w) => w.replace(/[^A-Z0-9]/g, '').length + 2), tot = wt.reduce((x, y) => x + y, 0); let acc = 0, idx = 0;
    W.forEach((w, k) => { if (f >= a + (b - a) * acc / tot) idx = k; acc += wt[k]; });
    const [hue, nm] = SPK[who];
    const s0 = Math.floor(idx / 3) * 3, chunk = W.slice(s0, s0 + 3), st0 = a + (b - a) * W.slice(0, s0).reduce((x, w) => x + w.replace(/[^A-Z0-9]/g, '').length + 2, 0) / tot;
    put(g, 540, 1430, 1.75, f < 1 ? 1 : pop(f, st0 - 1, 4), (p) => T.fxBigCap(p, chunk, idx - s0, hue, nm, 1)); break; }
};
