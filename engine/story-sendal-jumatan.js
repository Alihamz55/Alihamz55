// "Sendal Jumatan" (gaya sinematik baru) -- sendal baru Asep hilang di masjid, dapat sendal butut; di rumah ketahuan: sendal Asep dipakai Bapak sendiri.
// Callback: Jumat berikutnya sendal digembok ke rak... raknya ikut terseret pulang.
// Latar: teras masjid (760, set baru) siang, jalan depan rumah tetangga (HR-11) siang, depan rumah No.17 (240) siang.
// Kostum baru: asepKokoIslami (koko biru motif islami, peci super tinggi, rambut belah tengah), darmanKokoKrem, ibuDasterHijauJumat. FX baru: fxRakSendal, fxSendal.
import { M, camFromKeys, idle, blinkAt, q, clamp, lerp, ramp } from './motion.js';
import { VIS } from './visemes.js';
export const TOTAL = 1570;
const LINES = [["A", 12, 143], ["D", 153, 292], ["A", 301, 420], ["D", 433, 508], ["A", 538, 642], ["A", 675, 764], ["I", 791, 891], ["A", 900, 997], ["D", 1024, 1181], ["A", 1202, 1284], ["D", 1308, 1424], ["A", 1457, 1503]];
const TXT = ["SENDAL BARU... BARU TIGA HARI... HILANG?!", "SABAR, SEP. MASJID ITU TEMPAT BELAJAR IKHLAS.", "HATINYA SIH IKHLAS, PAK. KAKINYA YANG BELUM.", "TUH, ADA YANG NGANGGUR. PAKAI AJA.",
  "PAK... INI BUKAN SENDAL. INI BARANG BUKTI.", "BARU SEPULUH LANGKAH, UDAH MINTA PENSIUN.", "LHO, SEP, KOK PAKAI SENDAL BUTUT BAPAK? KEMARIN UDAH IBU BUANG!", "INI PUNYA BAPAK? TERUS... SENDAL SAYA...",
  "OH, INI? BAPAK KIRA YANG PALING BAGUS PASTI PUNYA BAPAK.", "SENDAL SAYA DIAMBIL... BAPAK SENDIRI?!", "KAN MASIH SATU KELUARGA. IKHLAS, SEP.", "JUMAT INI... AMAN."];
const speaks = (f, who) => LINES.some(([w, a, b]) => w === who && f >= a - 2 && f <= b + 2);
const talk = (f, who, expr) => { if (!speaks(f, who)) return expr; const v = VIS[f] || 'X'; return v !== 'X' ? expr + '_v' + v : expr; };
export const CARD = 1530;
const WEAR = 540, PLETAK = 668, NEXT = 1438, DRAG = 1508;
const SH = [['hook', 0, 150], ['dua', 151, 432], ['tunjuk', 433, 508], ['butut', 509, 560], ['asepCU', 561, 642], ['jalan', 643, 785], ['rumah', 786, 997], ['kaki', 998, 1023],
  ['darman', 1024, 1190], ['asepPunch', 1191, 1300], ['tepuk', 1301, NEXT - 1], ['callback', NEXT, 1570]];
const where = (id) => (['hook', 'dua', 'tunjuk', 'butut', 'asepCU', 'callback'].includes(id) ? 'masjid' : id === 'jalan' ? 'jalan' : 'rumah');
export const SHOTS = SH.map(([id, a, b]) => ({ id, a, b, light: where(id) === 'masjid' ? 'siang' : 'siangRumah' }));
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
export const LIGHTS = {
  siang: { az: 115, el: 52, sky: '#fff6e4', ground: '#6a5a48', hemi: 1.45, sun: '#fff2dc', sunI: 2.6, fog: '#e8eef4', fogNear: 40, fogFar: 260, skyTop: '#4a96ee', skyHor: '#eaf4ff', sat: 1.12, vig: 0.22, gain: '#fff8ec', shadowExt: 11 },
  siangRumah: { az: 130, el: 48, sky: '#fff4e0', ground: '#5a4a48', hemi: 1.4, sun: '#fff0d4', sunI: 2.5, fog: '#e8e0c8', fogNear: 40, fogFar: 240, skyTop: '#5aa0f0', skyHor: '#fff0d0', sat: 1.12, vig: 0.24, gain: '#fff6e8', shadowExt: 10 } };
export const lightFor = (S) => ({ ...LIGHTS[S.light] });
const MX = 760, HR = 240, FL = 0.5, SW = 0.53;
// masjid
const RAK = [MX - 1.75, FL, 0.95], AM = [MX - 0.75, FL, 1.3], DM = [MX + 0.5, FL, 1.2], BUT = [MX - 1.05, FL, 1.8];
const dmX = (f) => lerp(MX + 3.2, DM[0], M.smooth(clamp((f - 151) / 45)));
// jalan
const JZ = 1.05, JX0 = HR - 14.2, JX1 = HR - 11.2;
const jalanX = (f) => lerp(JX0, JX1, clamp((f - 643) / (PLETAK - 643)));
// rumah
const IR = [HR + 0.95, SW, 0.95], DR = [HR + 1.85, SW, 0.85], AR0 = HR - 3.4, AR1 = HR - 0.8, ARZ = 1.15;
const arX = (f) => lerp(AR0, AR1, clamp((f - 786) / 50));
const drX = (f) => lerp(DR[0], HR + 0.05, M.smooth(clamp((f - 1301) / 30)));
// callback
const AC = [MX - 0.85, FL, 1.25];
const dragT = (f) => clamp((f - DRAG) / 30);
const K = (pos, look, fov) => ({ pos, look, fov });
const CAMS = {
  hook: [{ f: 0, ...K([MX - 1.6, 1.05, 4.9], [MX - 1.15, 2.15, 1.1], 46) }, { f: 150, ...K([MX - 1.5, 1.1, 4.4], [MX - 1.1, 2.2, 1.1], 45) }],      // low: rak kosong di depan, Asep syok di belakang
  dua: [{ f: 0, ...K([MX - 0.1, 2.1, 7.4], [MX - 0.1, 2.35, 0.6], 50) }, { f: 281, ...K([MX - 0.1, 2.05, 6.4], [MX - 0.1, 2.3, 0.8], 48) }],          // wide: masjid + dua tokoh, push pelan
  tunjuk: [{ f: 0, ...K([MX - 1.55, 2.1, 4.4], [MX + 0.4, 2.2, 1.1], 40) }, { f: 75, ...K([MX - 1.45, 2.1, 4.1], [MX + 0.4, 2.2, 1.1], 39) }], // dari bahu Asep ke Pak Darman
  butut: [{ f: 0, ...K([MX - 1.05, 0.95, 3.05], [MX - 1.05, 0.62, 1.8], 34) }, { f: 51, ...K([MX - 1.05, 0.9, 2.7], [MX - 1.05, 0.6, 1.8], 32) }],      // close-up sendal butut di lantai
  asepCU: [{ f: 0, ...K([MX - 0.45, 2.15, 4.9], [MX - 0.75, 2.5, 1.3], 42) }, { f: 81, ...K([MX - 0.45, 2.15, 4.6], [MX - 0.75, 2.5, 1.3], 41) }],
  jalan: [{ f: 0, ...K([HR - 13.4, 1.7, 6.8], [HR - 13.2, 1.75, 1.0], 48) }, { f: 25, ...K([HR - 12.2, 1.7, 6.6], [HR - 11.8, 1.75, 1.0], 48) }, { f: 142, ...K([HR - 11.6, 1.6, 5.4], [HR - 11.2, 1.55, 1.0], 46) }],
  rumah: [{ f: 0, ...K([HR - 0.1, 2.05, 7.6], [HR + 0.1, 2.0, 0.9], 50) }, { f: 211, ...K([HR - 0.1, 2.0, 6.8], [HR + 0.2, 2.0, 0.9], 48) }],
  kaki: [{ f: 0, ...K([DR[0] - 0.1, 0.8, 3.1], [DR[0], 0.62, DR[2]], 38) }, { f: 10, ...K([DR[0] - 0.1, 0.8, 3.1], [DR[0], 0.62, DR[2]], 38) }, { f: 25, ...K([DR[0] - 0.1, 0.85, 3.0], [DR[0], 0.66, DR[2]], 37) }],  // pelan turun ke kaki Bapak
  darman: [{ f: 0, ...K([DR[0] - 0.45, 1.9, 4.6], [DR[0] - 0.1, 2.2, DR[2]], 42) }, { f: 166, ...K([DR[0] - 0.4, 1.95, 4.2], [DR[0] - 0.1, 2.25, DR[2]], 40) }],
  asepPunch: [{ f: 0, ...K([AR1 + 0.1, 1.4, 5.3], [AR1, 2.05, ARZ], 44) }, { f: 95, ...K([AR1 + 0.1, 1.45, 4.6], [AR1, 2.1, ARZ], 42) }, { f: 109, ...K([AR1 + 0.1, 1.45, 4.6], [AR1, 2.1, ARZ], 42) }],   // low angle + push-in saat teriak
  tepuk: [{ f: 0, ...K([HR - 0.3, 2.1, 6.4], [HR - 0.3, 2.35, 0.9], 48) }, { f: 137, ...K([HR - 0.3, 2.1, 5.9], [HR - 0.3, 2.35, 0.9], 46) }],
  callback: [{ f: 0, ...K([MX - 0.3, 2.1, 7.4], [MX - 0.3, 2.45, 0.8], 50) }, { f: 70, ...K([MX - 0.2, 2.1, 7.0], [MX, 2.45, 0.8], 49) }, { f: 132, ...K([MX + 0.9, 2.1, 7.0], [MX + 1.1, 2.4, 0.8], 49) }] };
const KICKS = [{ f: 1262, a: 0.045 }];
export const camAt = (f) => { const S = shotAt(f), keys = CAMS[S.id].map((k) => ({ ...k, f: S.a + k.f }));
  const c = camFromKeys(keys, f, { kicks: KICKS, creep: 0 });
  c.pos = [c.pos[0] + q(0.006 * Math.sin(f * 0.043) + 0.003 * Math.sin(f * 0.11), 4), c.pos[1] + q(0.004 * Math.sin(f * 0.057 + 1), 4), c.pos[2]];
  c.flash = 0; return c; };
const dist = (a, b_) => Math.hypot(a[0] - b_[0], a[1] - b_[1], a[2] - b_[2]);
export const dofAt = (f) => { const C = camAt(f), id = shotAt(f).id;
  if (id === 'hook') { const k = M.smooth(clamp((f - 70) / 30)); return { focus: lerp(dist(C.pos, [RAK[0], 1.2, RAK[2]]), dist(C.pos, [AM[0], 2.1, AM[2]]), k), cinf: 7 }; }   // fokus pindah rak -> Asep
  return { focus: dist(C.pos, C.look), cinf: ['dua', 'jalan', 'rumah', 'tepuk', 'callback'].includes(id) ? 3 : 7 }; };
export const worldAt = (f) => ({ curtain: 1, night: false, noBig: true, laugh: 0, gang: 0, led: 0, blackout: 0, rain: 0 });

const R = (T, who, o, pos, extra = {}) => ({ key: who + JSON.stringify(o) + (extra.s || ''), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], ...extra });
const nod = (f, seed, a = 4) => a * Math.sin(f * 0.07 + seed) + 0.5 * a * Math.sin(f * 0.023 + seed * 2);
const walkO = (f, a, C, facing, expr) => { const w = ((f - a) / C) % 1; return { L: 'swing', R: 'swing', walk: q(w, 3), facing, look: facing, expr, bob: q(0.022 * (0.5 - 0.5 * Math.cos(4 * Math.PI * w)), 3) }; };
const ASEP = 'asepKokoIslami', DAR = 'darmanKokoKrem', IBU = 'ibuDasterHijauJumat';
const asMasjid = (f) => {
  if (f < 151) return { L: 'temple', R: 'temple', expr: f < 30 ? 'nervous' : 'shock', shake: f >= 30 ? 1 : 0, facing: 0, look: f < 30 ? -1 : 0 };
  if (f < 301) return { L: 'hang', R: 'hang', expr: f < 200 ? 'sad' : 'nervous', facing: 1, look: 1, headTilt: -4 };
  if (f < 433) return { L: 'hip', R: 'point', expr: f < 360 ? 'nervous' : 'squint', facing: 1, look: 1 };
  if (f < 509) return { L: 'hang', R: 'hang', expr: 'neutral', facing: 1, look: 1 };
  return { L: 'hip', R: 'hang', expr: f < 600 ? 'dazed' : 'squint', facing: 1, look: 1, headTilt: -3 };
};
export const actorsAt = (f, T) => {
  const out = [];
  const add = (who, o0, seed, pos, spk, extra = {}) => { const { shake, ...o } = o0, i = idle(f, seed), tl = shake ? q(2.5 * Math.sin(f * 0.9), 1) : 0;
    out.push(R(T, who, { seed, blink: o.blink ?? blinkAt(f, seed), facing: 0, look: 0, ...o, expr: spk ? talk(f, spk, o.expr) : o.expr, bob: q((o.bob || 0) + i.bob, 3), tilt: q((o.tilt || 0) + i.tilt + tl, 1), headTilt: q((o.headTilt || 0) + i.headTilt + nod(f, seed), 1) }, pos, { ground: pos[1], ...extra })); };
  const id = shotAt(f).id, w = where(id);
  if (w === 'masjid' && f < NEXT) {
    add(ASEP, asMasjid(f), 5, AM, 'A');
    if (f >= 151) { const walking = f < 196; add(DAR, walking ? walkO(f, 151, 34, -1, 'smile') : { L: f >= 433 && f < 520 ? 'point' : 'hang', R: f >= 433 && f < 520 ? 'hang' : 'hip', expr: f < 433 ? 'smile' : f < 509 ? 'smile_closed' : 'neutral', facing: -1, look: -1, headTilt: f >= 433 && f < 509 ? 6 : 0 }, 6, [dmX(f), FL, DM[2]], 'D'); }
    return out; }
  if (w === 'jalan') { const moving = f < PLETAK;
    add(ASEP, moving ? walkO(f, 643, 24, 1, 'squint') : { L: f < 680 ? 'up' : 'hip', R: f < 680 ? 'up' : 'temple', expr: f < 675 ? 'shock' : f < 770 ? 'sad' : 'nervous', facing: f < 770 ? 0 : 1, look: 0, headTilt: f >= 672 && f < 770 ? -12 : 0, shake: f >= PLETAK && f < 676 ? 1 : 0 }, 5, [jalanX(f), SW, JZ], 'A');
    return out; }
  if (w === 'rumah' && id !== 'tepuk') {
    const walking = f < 836; const exprA = f < 900 ? 'nervous' : f < 1000 ? 'squint' : 'shock';
    add(ASEP, walking ? { ...walkO(f, 786, 30, 1, 'sad'), tilt: q(4 * Math.sin(f * 0.21), 1) } : { L: f >= 1191 && f < 1290 ? 'up' : f >= 900 && f < 1000 ? 'point' : 'hang', R: f >= 1191 && f < 1290 ? 'up' : 'hang', expr: exprA, facing: 1, look: 1, shake: f >= 1202 && f < 1290 ? 1 : 0 }, 5, [arX(f), SW, ARZ], 'A');
    add(IBU, { L: 'hip', R: f >= 791 && f < 891 ? 'point' : 'hang', expr: f < 791 ? 'neutral' : f < 900 ? 'shock' : f < 1191 ? 'squint' : 'shock', facing: f < 791 ? 1 : -1, look: f < 791 ? 1 : -1 }, 6, IR, 'I');
    add(DAR, { L: 'hip', R: f >= 1024 && f < 1181 ? 'point' : 'hang', expr: f < 1024 ? 'whistle' : f < 1191 ? 'smile' : 'nervous', facing: -1, look: f < 1024 ? 0 : -1, headTilt: f < 1024 ? 6 : 0 }, 7, DR, 'D');
    return out; }
  if (id === 'tepuk') {
    add(ASEP, { L: 'hang', R: 'hang', expr: f < 1330 ? 'cry' : 'sad', facing: 1, look: 1, headTilt: -8 }, 5, [AR1, SW, ARZ], 'A');
    add(DAR, f < 1331 ? walkO(f, 1301, 34, -1, 'smile') : { L: 'point', R: 'hip', expr: f < 1424 ? 'smile_closed' : 'smile', facing: -1, look: -1, headTilt: 5 }, 7, [drX(f), SW, DR[2] + 0.1], 'D');
    add(IBU, { L: 'hip', R: 'hip', expr: 'squint', facing: -1, look: -1 }, 6, [IR[0] + 0.9, SW, IR[2] - 0.3], 'I');
    return out; }
  // callback: Jumat berikutnya
  const t = dragT(f), ax = lerp(AC[0], AC[0] + 2.6, t);
  add(ASEP, t > 0 && t < 1 ? walkO(f, DRAG, 24, 1, 'smug') : { L: 'hip', R: f < 1460 ? 'point' : 'hip', expr: f < 1504 ? 'smug' : t >= 1 ? 'shock' : 'smug', facing: t >= 1 ? -1 : 1, look: t >= 1 ? -1 : 0, headTilt: f < 1504 ? 6 : 0 }, 5, [ax, FL, AC[2]], 'A');
  return out;
};
const FXC = (key, draw, pos, s, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: true, order: 7, ...extra });
export const fxAt = (f, T) => { const out = [], id = shotAt(f).id, w = where(id);
  if (w === 'masjid') {
    if (f < NEXT) out.push(FXC('rak1', (p) => T.fxRakSendal(p, 1, 0), RAK, 0.85, { order: 2 }));
    else { const t = dragT(f); out.push(FXC('rak2', (p) => T.fxRakSendal(p, 1, 1), [lerp(RAK[0], RAK[0] + 2.6, t), FL, RAK[2]], 0.85, { order: 2, roll: t > 0 && t < 1 ? q(0.05 * Math.sin(f * 1.3), 2) : 0 })); }
    if (f >= 433 && f < WEAR) out.push(FXC('btl', (p) => T.fxSendal(p, 'butut', 0), BUT, 0.5, { order: 3, shadow: false }));
    if (f >= WEAR && f < NEXT) out.push(FXC('bt', (p) => T.fxSendal(p, 'butut', 0), [AM[0], FL, AM[2] + 0.12], 0.42, { order: 9, shadow: false }));
  }
  if (w === 'jalan' && f >= PLETAK) { const pt = q(clamp((f - PLETAK) / 40), 2); out.push(FXC('bj' + pt, (p) => T.fxSendal(p, 'butut', Math.max(0.01, pt)), [JX1, SW, JZ + 0.12], 0.42, { order: 9, shadow: false })); }
  if (w === 'rumah') {
    if (f >= 836) out.push(FXC('br', (p) => T.fxSendal(p, 'butut', 0.5), [id === 'tepuk' ? AR1 : arX(f), SW, ARZ + 0.12], 0.42, { order: 9, shadow: false }));
    out.push(FXC('bb', (p) => T.fxSendal(p, 'baru', 0), [id === 'tepuk' ? drX(f) : DR[0], SW, (id === 'tepuk' ? DR[2] + 0.1 : DR[2]) + 0.12], 0.42, { order: 9, shadow: false }));
    // sapu lidi Ibu (menyapu pelan)
    if (id !== 'tepuk') { const an = q(0.35 + 0.25 * Math.sin(f * 0.12), 2); out.push(FXC('sp' + an, (p) => T.fxSapuLidi(p, an), [IR[0] + 0.32, SW + 0.75, IR[2] + 0.05], 0.55, { order: 9, shadow: false })); }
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
const JUDGE = [[20, 140, 'SENDAL BARU: 3 HARI', '#ffe14a', 420], [515, 560, 'RATING: ★☆☆☆☆', '#ffe14a', 470], [PLETAK, 712, 'PLETAK!', '#ff8a1a', 470], [1240, 1298, 'PELAKU: ORANG DALAM', '#ffe14a', 1720]];
const SPK = { A: ['#5dff8a', 'ASEP'], D: ['#ffd27a', 'PAK DARMAN'], I: ['#ff8ac0', 'IBU'] };
const put = (g, cx, cy, sc, k, fn) => { if (k <= 0.01) return; g.save(); g.translate(cx, cy); g.scale(sc * k, sc * k); g.translate(-300, -500); fn({ g }); g.restore(); };
const font = (g, px, w = 700) => { g.font = `${w} ${px}px Fredoka, sans-serif`; };
const rr = (g, x, y, w, h, r, c) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
const txt = (g, s, x, y, px, c, al = 'center') => { font(g, px); g.fillStyle = c; g.textAlign = al; g.textBaseline = 'alphabetic'; g.fillText(s, x, y); };
// tanda "???" melayang di slot kosong rak (hook)
const slotTag = (g, f) => { if (shotAt(f).id !== 'hook' || f < 8) return; const [x, y, z] = proj(f, [RAK[0] + 0.08, 1.66, RAK[2]]); if (z < 0.3) return; const s = clamp(2.6 / z, 0.5, 1.4) * pop(f, 8);
  g.save(); g.translate(x, y); g.scale(s, s); rr(g, -92, -40, 184, 80, 16, '#fff6d8'); g.strokeStyle = '#14101a'; g.lineWidth = 6; g.beginPath(); g.roundRect(-92, -40, 184, 80, 16); g.stroke();
  txt(g, '???', 0, 20, 54, '#ff3b3b'); g.restore(); };
export const overlayAt = (f, g, T) => {
  slotTag(g, f);
  if (f < 140) put(g, 540, 165, 1.3, popk(f, 0, 140), (p) => T.fxBanner(p, 'JUMATAN', '#1f5a36', '#ffffff', false, f));
  if (f >= NEXT && f < 1525) put(g, 540, 165, 1.15, popk(f, NEXT, 1525), (p) => T.fxBanner(p, 'JUMAT BERIKUTNYA', '#1f5a36', '#ffffff', false, f));
  for (const [a, b_, t, fill, y] of JUDGE) put(g, 540, y, 0.66, popk(f, a, b_), (p) => T.fxJudge(p, t, fill, '#ff5d8f', f));
  if (f >= DRAG + 4 && f < 1528) put(g, 540, 420, 0.62, popk(f, DRAG + 4, 1528), (p) => T.fxJudge(p, 'KLETAK KLETAK', '#c8f0ff', '#5d8fff', f));
  if (f >= CARD) { g.fillStyle = '#0c1a12'; g.fillRect(0, 0, 1080, 1920); put(g, 540, 820, 1.2, pop(f, CARD), (p) => T.fxRoundCard(p, 'SENDAL HILANG', 'PELAKUNYA ORANG DALAM', '#5dff8a', Math.min(40, f - CARD))); }
  if (f < CARD) for (let n = LINES.length - 1; n >= 0; n--) { const [who, a, b] = LINES[n]; if (f < a - 1 || f > b + 10) continue;
    const W = TXT[n].split(' '), wt = W.map((w) => w.replace(/[^A-Z0-9]/g, '').length + 2), tot = wt.reduce((x, y) => x + y, 0); let acc = 0, idx = 0;
    W.forEach((w, k) => { if (f >= a + (b - a) * acc / tot) idx = k; acc += wt[k]; });
    const [hue, nm] = SPK[who];
    const s0 = Math.floor(idx / 3) * 3, chunk = W.slice(s0, s0 + 3), st0 = a + (b - a) * W.slice(0, s0).reduce((x, w) => x + w.replace(/[^A-Z0-9]/g, '').length + 2, 0) / tot;
    put(g, 540, 1430, 1.75, f < 1 ? 1 : pop(f, st0 - 1, 4), (p) => T.fxBigCap(p, chunk, idx - s0, hue, nm, 1)); break; }
};
