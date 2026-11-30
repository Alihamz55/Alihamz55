// "Rekap Tahunan Asep 2026" -- slide rekap tahunan (gaya story HP, generik tanpa merek) membongkar aib Asep & Pak Darman; rekap 2027 "punya pacar" = DATA TIDAK DITEMUKAN. Ruang tengah (x=-40, lantai y=0.5).
// Kostum baru: asepHoodieUngu, ibuDasterHijau, darmanPiyamaGaris. Slide digambar di overlay. Musik/SFX: engine/music + engine/sfx.
import { M, camFromKeys, idle, blinkAt, q, clamp, lerp, ramp } from './motion.js';
import { VIS } from './visemes.js';
export const TOTAL = 1493;
const LINES = [["A", 15, 114], ["A", 124, 306], ["I", 315, 392], ["A", 402, 542], ["D", 551, 737], ["D", 746, 873], ["A", 885, 1035], ["I", 1044, 1177], ["A", 1189, 1348], ["A", 1372, 1451]];
const TXT = ["UDAH DESEMBER! WAKTUNYA REKAP TAHUNAN! ASEP PENASARAN!", "LAGU PALING SERING DIPUTAR... NADA DERING TAGIHAN? ITU MAH BUKAN LAGU!", "ITU LAGU WAJIB TANGGAL TUA, SEP.", "PENCARIAN TERATAS: CARA CEPAT KAYA TANPA KERJA... SSST! JANGAN DIBACA, BU!", "BAPAK JUGA MAU REKAP! VIDEO YANG PALING SERING BAPAK TONTON... CARA MEMBUKA HP.", "LIMA RATUS KALI. BAPAK MAH RAJIN BELAJAR.", "TUNGGU! ASEP MASUK SATU PERSEN TERATAS... PENDENGAR LAGU GALAU SE-INDONESIA?!", "SELAMAT, SEP! AKHIRNYA KAMU JUARA SATU!", "NGGAK APA-APA. REKAP TAHUN DEPAN PASTI BEDA. ASEP AKHIRNYA PUNYA PACAR!", "DATA... TIDAK DITEMUKAN?!"];
const speaks = (f, who) => LINES.some(([w, a, b]) => w === who && f >= a - 2 && f <= b + 2);
const talk = (f, who, expr) => { if (!speaks(f, who)) return expr; const v = VIS[f] || 'X'; return v !== 'X' ? expr + '_v' + v : expr; };
export const NF = 1366, CARD = 1455;
// slide: [mulai, selesai, jenis]
const SLIDES = [[130, 306, 'lagu'], [404, 500, 'cari'], [600, 873, 'darman'], [905, 1043, 'galau'], [1290, CARD, 'pacar']];
const SH = [['a1', 0, 123], ['s1', 124, 314], ['ibu1', 315, 401], ['s2', 402, 550], ['d1', 551, 745], ['d2', 746, 884], ['s4', 885, 1043], ['ibu2', 1044, 1188], ['a3', 1189, 1371], ['a4', 1372, 1492]];
export const SHOTS = SH.map(([id, a, b]) => ({ id, a, b, light: 'room' }));
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
export const LIGHTS = { room: { az: 70, el: 48, sky: '#ffe8d0', ground: '#6a5a4a', hemi: 1.2, sun: '#fff0dc', sunI: 2.3, fog: '#3a3438', fogNear: 30, fogFar: 120, skyTop: '#3a4a60', skyHor: '#8a9ab0', sat: 1.1, vig: 0.28, gain: '#fff4e8', shadowExt: 8 } };
export const lightFor = (S) => ({ ...LIGHTS[S.light] });
const RX = -40, G = 0.5;
const AS = [RX - 0.2, G, -0.2], IB = [RX - 1.3, G, 0.25], DM = [RX + 1.0, G, 0.2];
const K = (pos, look, fov) => ({ pos, look, fov });
const cu = (P, h, d, side, fov = 40) => [{ f: 0, ...K([P[0] + side, h, P[2] + d], [P[0], h + 0.05, P[2]], fov) }, { f: 150, ...K([P[0] + side * 0.85, h, P[2] + d * 0.86], [P[0], h + 0.06, P[2]], fov) }];
const up = (k, d = 0.3) => k.map((x) => ({ ...x, look: [x.look[0], x.look[1] + d, x.look[2]], pos: [x.pos[0], x.pos[1] + d * 0.6, x.pos[2]] }));
const CAMS = { a1: cu(AS, 2.12, 2.4, 0.3), s1: up(cu(AS, 2.05, 3.0, -0.3, 42)), ibu1: cu(IB, 2.12, 2.3, 0.3), s2: up(cu(AS, 2.05, 3.0, 0.3, 42)), d1: up(cu(DM, 2.05, 3.0, -0.3, 42)), d2: up(cu(DM, 2.12, 2.8, 0.25, 40)),
  s4: up(cu(AS, 2.05, 3.0, -0.25, 42)), ibu2: cu(IB, 2.12, 2.3, -0.3), a3: up(cu(AS, 2.05, 3.0, 0.3, 42)), a4: up(cu(AS, 2.12, 2.6, -0.2, 40)) };
const KICKS = [{ f: 230, a: 0.05 }, { f: 470, a: 0.06 }, { f: 700, a: 0.05 }, { f: 960, a: 0.07 }, { f: NF + 2, a: 0.09 }];
export const camAt = (f) => { const S = shotAt(f), keys = CAMS[S.id].map((k) => ({ ...k, f: S.a + k.f }));
  const c = camFromKeys(keys, f, { kicks: KICKS, creep: 0 });
  c.flash = f < 6 ? 0.9 * (1 - f / 6) : f >= S.a && f < S.a + 2 && S.a > 0 ? 0.06 : 0; return c; };
const dist = (a, b_) => Math.hypot(a[0] - b_[0], a[1] - b_[1], a[2] - b_[2]);
export const dofAt = (f) => { const C = camAt(f); return { focus: dist(C.pos, C.look), cinf: 7 }; };
export const worldAt = () => ({ curtain: 1, night: false, noBig: true, laugh: 0 });

const R = (T, who, o, pos, extra = {}) => ({ key: who + JSON.stringify(o), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], ...extra });
const sway = (f, a, w) => q(a * Math.sin(f * w), 1);
const asPose = (f) => {
  if (f < 124) return { L: 'up', R: 'phone', expr: 'grin', facing: 0, look: 0 };
  if (f < 260) return { L: 'hang', R: 'phone', expr: 'squint', facing: 0, look: 0 };
  if (f < 315) return { L: 'point', R: 'phone', expr: 'shock', facing: 0, look: 0 };
  if (f < 480) return { L: 'hang', R: 'phone', expr: 'nervous', facing: 0, look: 0, sweat: 1 };
  if (f < 551) return { L: 'cheek', R: 'phone', expr: 'shock', facing: -1, look: -1, sweat: 1 };
  if (f < 885) return { L: 'hang', R: 'phone', expr: 'squint', facing: 1, look: 1 };
  if (f < 960) return { L: 'up', R: 'phone', expr: 'grin', facing: 0, look: 0 };
  if (f < 1189) return { L: 'hang', R: 'phone', expr: 'cry', facing: 0, look: 0, sweat: 1 };
  if (f < NF) return { L: 'up', R: 'phone', expr: 'grin', facing: 0, look: 0, headTilt: 6 };
  return { L: 'cheek', R: 'phone', expr: 'cry', facing: 0, look: 0, sweat: 1, shake: f < NF + 30 };
};
const ibPose = (f) => {
  if (f < 315) return { L: 'hip', R: 'hang', expr: 'smile_closed', facing: 1, look: 1 };
  if (f < 402) return { L: 'hip', R: 'point', expr: 'squint', facing: 1, look: 1 };
  if (f < 1044) return { L: 'cheek', R: 'hang', expr: 'grin', facing: 1, look: 1 };
  if (f < 1189) return { L: 'up', R: 'up', expr: 'grin', facing: 1, look: 1 };
  return { L: 'hip', R: 'hang', expr: 'smile_closed', facing: 1, look: 1 };
};
const dmPose = (f) => {
  if (f < 551) return { L: 'cross', R: 'cross', expr: 'smile_closed', facing: -1, look: -1 };
  if (f < 746) return { L: 'hip', R: 'phone', expr: f < 690 ? 'grin' : 'squint', facing: 0, look: 0 };
  if (f < 885) return { L: 'hip', R: 'phone', expr: 'smile_closed', facing: 0, look: 0, headTilt: 6 };
  return { L: 'cross', R: 'cross', expr: 'smile_closed', facing: -1, look: -1 };
};
export const actorsAt = (f, T) => {
  const out = [];
  const add = (who, o0, seed, pos, spk) => { if (!o0) return; const { shake, ...o } = o0, i = idle(f, seed), tl = shake ? sway(f, 6, 0.6) : 0;
    out.push(R(T, who, { seed, blink: o.blink ?? blinkAt(f, seed), ...o, expr: talk(f, spk, o.expr), bob: q((o.bob || 0) + i.bob, 3), tilt: q((o.tilt || 0) + i.tilt + tl, 1), headTilt: q((o.headTilt || 0) + i.headTilt, 1) }, pos, { ground: G })); };
  add('asepHoodieUngu', asPose(f), 5, AS, 'A');
  add('ibuDasterHijau', ibPose(f), 2, IB, 'I');
  add('darmanPiyamaGaris', dmPose(f), 3, DM, 'D');
  return out;
};
export const fxAt = () => [];

// ---- overlay ----
const pop = (f, a, n = 6) => (f < a ? 0 : q(M.back(clamp((f - a) / n)), 2));
const out_ = (f, b_, n = 5) => q(1 - M.smooth(ramp(f, b_ - n, b_)), 2);
const popk = (f, a, b_) => (f < a || f >= b_ ? 0 : Math.min(pop(f, a), out_(f, b_)));
const BANNERS = [[0, 105, 'REKAP 2026', '#6a3fb5']];
const JUDGE = [[1046, 1120, 'JUARA SATU!', '#ffe14a']];
const SPK = { A: ['#5dff8a', 'ASEP'], D: ['#ffb07a', 'PAK DARMAN'], I: ['#ff8ac0', 'IBU'] };
const put = (g, cx, cy, sc, k, fn) => { if (k <= 0.01) return; g.save(); g.translate(cx, cy); g.scale(sc * k, sc * k); g.translate(-300, -500); fn({ g }); g.restore(); };
const font = (g, px, w = 700) => { g.font = `${w} ${px}px Fredoka, sans-serif`; };
const txt = (g, t, x, y, px, col = '#fff', stroke = 0) => { font(g, px); g.textAlign = 'center'; if (stroke) { g.strokeStyle = '#14101a'; g.lineWidth = stroke; g.lineJoin = 'round'; g.strokeText(t, x, y); } g.fillStyle = col; g.fillText(t, x, y); };
const PAL = { lagu: ['#ff4fa0', '#6a3fb5'], cari: ['#ff9a3c', '#c0302c'], darman: ['#2f8a5a', '#1d3a6a'], galau: ['#3a6fd0', '#14101a'], pacar: ['#ff4fa0', '#ff9a3c'] };
const slide = (g, f, a, b, kind) => { const k = Math.min(pop(f, a, 8), out_(f, b, 6)); if (k <= 0.01) return; const t = f - a;
  g.save(); g.translate(540, 470); g.scale(k * 0.62, k * 0.62); g.rotate(-0.02);
  const [c1, c2] = kind === 'pacar' && f >= NF ? ['#3a3438', '#14101a'] : PAL[kind];
  const gr = g.createLinearGradient(-420, -500, 420, 500); gr.addColorStop(0, c1); gr.addColorStop(1, c2);
  g.fillStyle = '#14101a'; g.beginPath(); g.roundRect(-430, -510, 860, 1020, 60); g.fill(); g.fillStyle = gr; g.beginPath(); g.roundRect(-414, -494, 828, 988, 48); g.fill();
  // garis progress story
  for (let i = 0; i < 5; i++) { g.fillStyle = 'rgba(255,255,255,0.35)'; g.beginPath(); g.roundRect(-380 + i * 154, -460, 140, 10, 5); g.fill(); }
  const idx = ['lagu', 'cari', 'darman', 'galau', 'pacar'].indexOf(kind); g.fillStyle = '#fff'; g.beginPath(); g.roundRect(-380 + idx * 154, -460, 140 * clamp(t / 60), 10, 5); g.fill();
  // lingkaran dekor
  g.fillStyle = 'rgba(255,255,255,0.12)'; g.beginPath(); g.arc(260, -260, 170 + 10 * Math.sin(f * 0.1), 0, 7); g.fill(); g.beginPath(); g.arc(-280, 300, 130, 0, 7); g.fill();
  if (kind === 'lagu') { txt(g, 'REKAP 2026', 0, -360, 52, '#ffe14a'); txt(g, 'LAGU PALING SERING', 0, -250, 58); txt(g, 'KAMU PUTAR', 0, -180, 58);
    g.fillStyle = '#fff'; g.beginPath(); g.roundRect(-150, -110, 300, 300, 30); g.fill(); txt(g, '🔔', 0, 90, 190); txt(g, 'NADA DERING', 0, 280, 76, '#fff', 12); txt(g, 'TAGIHAN', 0, 370, 96, '#ffe14a', 14); txt(g, `${Math.min(1247, Math.floor(t * 20))}x diputar`, 0, 440, 44); }
  if (kind === 'cari') { txt(g, 'REKAP 2026', 0, -360, 52, '#ffe14a'); txt(g, 'PENCARIAN TERATAS', 0, -250, 62); txt(g, '🔍', 0, -60, 170);
    g.fillStyle = '#fff'; g.beginPath(); g.roundRect(-380, 40, 760, 170, 40); g.fill(); txt(g, '"cara cepat kaya', 0, 110, 58, '#14101a'); txt(g, 'tanpa kerja"', 0, 180, 58, '#14101a'); txt(g, '389x dicari', 0, 330, 54, '#ffe14a', 10); }
  if (kind === 'darman') { txt(g, 'REKAP 2026 · PAK DARMAN', 0, -360, 46, '#ffe14a'); txt(g, 'VIDEO PALING', 0, -250, 60); txt(g, 'SERING DITONTON', 0, -180, 60);
    g.fillStyle = '#14101a'; g.beginPath(); g.roundRect(-330, -110, 660, 360, 30); g.fill(); g.fillStyle = '#ff2a2a'; g.beginPath(); g.moveTo(-50, -10); g.lineTo(70, 70); g.lineTo(-50, 150); g.closePath(); g.fill();
    txt(g, '"CARA MEMBUKA HP"', 0, 330, 66, '#fff', 12); txt(g, `ditonton ${Math.min(500, Math.floor(t * 6))}x`, 0, 410, 50, '#ffe14a', 10); }
  if (kind === 'galau') { txt(g, 'REKAP 2026', 0, -360, 52, '#ffe14a'); txt(g, 'KAMU TERMASUK', 0, -240, 64); txt(g, 'TOP 1%', 0, -40, 230, '#ffe14a', 18);
    txt(g, 'PENDENGAR LAGU GALAU', 0, 140, 58); txt(g, 'SE-INDONESIA 😭', 0, 220, 64); for (let i = 0; i < 6; i++) { const y = 280 + ((t * 5 + i * 60) % 220); txt(g, '💧', -300 + i * 120, y, 50); } }
  if (kind === 'pacar') { txt(g, 'REKAP 2027', 0, -360, 60, '#ffe14a'); txt(g, 'ASEP PUNYA PACAR?', 0, -240, 64);
    if (f < NF) { g.strokeStyle = '#fff'; g.lineWidth = 22; g.lineCap = 'round'; g.beginPath(); g.arc(0, 60, 110, f * 0.25, f * 0.25 + 4.2); g.stroke(); txt(g, 'memuat data...', 0, 280, 54); }
    else { const gl = (f - NF) < 20 ? 14 * Math.sin((f - NF) * 3) : 0; txt(g, '⚠', gl, 60, 200, '#ffe14a'); txt(g, 'DATA TIDAK', gl, 220, 92, '#ff4f4f', 14); txt(g, 'DITEMUKAN', -gl, 320, 92, '#ff4f4f', 14); txt(g, 'error 404: jodoh', 0, 410, 44, '#c8c4bb'); } }
  g.restore(); };
export const overlayAt = (f, g, T) => {
  for (const [a, b, kind] of SLIDES) slide(g, f, a, b, kind);
  for (const [a, b_, t, fill] of JUDGE) put(g, 540, 360, 0.92, popk(f, a, b_), (p) => T.fxJudge(p, t, fill, '#ff5d8f', f));
  for (const [a, b_, t, hue] of BANNERS) put(g, 540, 300, 1.15, popk(f, a, b_), (p) => T.fxBanner(p, t, hue, '#ffffff', false, f));
  if (f >= CARD) put(g, 540, 300, 1.2, pop(f, CARD), (p) => T.fxRoundCard(p, 'REKAP 2026', 'DATA JODOH: 404', '#6a3fb5', Math.min(40, f - CARD)));
  if (f < CARD) for (let n = LINES.length - 1; n >= 0; n--) { const [who, a, b] = LINES[n]; if (f < a - 1 || f > b + 10) continue;
    const W = TXT[n].split(' '), wt = W.map((w) => w.replace(/[^A-Z0-9]/g, '').length + 2), tot = wt.reduce((x, y) => x + y, 0); let acc = 0, idx = 0;
    W.forEach((w, k) => { if (f >= a + (b - a) * acc / tot) idx = k; acc += wt[k]; });
    const s0 = Math.floor(idx / 3) * 3, chunk = W.slice(s0, s0 + 3), [hue, nm] = SPK[who], st0 = a + (b - a) * W.slice(0, s0).reduce((x, w) => x + w.replace(/[^A-Z0-9]/g, '').length + 2, 0) / tot;
    put(g, 540, 1660, 1.6, f < 1 ? 1 : pop(f, st0 - 1, 4), (p) => T.fxBigCap(p, chunk, idx - s0, hue, nm, 1)); break; }
};
