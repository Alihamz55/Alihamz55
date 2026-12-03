// "Voice Note Bapak 7 Menit" -- Pak Darman kirim VN 7:42 (isinya "udah ngerekam belum?", ayam, nyari kacamata di kepala), Asep tanya intinya
// -> dibales VN 12:05 -> ditelepon: "kuota Bapak abis". Penutup: Ibu kirim VN 25:00, "keluarga aku semuanya podcaster".
// Dua latar: kamar siang (x=-40, Asep) & depan rumah (x=240, Pak Darman + Ibu + ayam). Gaya "natural": pose ganti di tengah kalimat, pendengar bereaksi, Darman jalan pakai siklus jalan.
// Kostum baru: asepRebahan, darmanSinglet, ibuDapurHijau. FX baru: fxAyam. UI HP chat di overlay (generik, tanpa logo).
import { M, camFromKeys, idle, blinkAt, q, clamp, lerp, ramp } from './motion.js';
import { VIS } from './visemes.js';
export const TOTAL = 1559;
const LINES = [["A", 15, 94], ["D", 104, 184], ["A", 193, 270], ["D", 278, 398], ["A", 433, 510], ["D", 519, 586], ["I", 591, 663], ["A", 674, 721], ["D", 730, 804], ["A", 809, 866], ["A", 878, 963], ["A", 981, 1069], ["A", 1079, 1112], ["D", 1121, 1242], ["A", 1248, 1314], ["A", 1338, 1550]];
const TXT = ["HAH? BAPAK KIRIM VOICE NOTE... TUJUH MENIT?!", "HALO? HALO, SEP? INI... UDAH NGEREKAM BELUM, YA?", "MENIT PERTAMA... BAPAK NANYA UDAH NGEREKAM BELUM.", "JADI GINI, SEP. BAPAK MAU NANYA YANG PENTING... EH, BENTAR, BENTAR.",
  "MENIT TIGA... KOK JADI SUARA AYAM?", "BU! BU! KACAMATA BAPAK DI MANA?!", "DI KEPALA, PAK! DI KEPALA!", "SKIP, SKIP... MENIT ENAM.", "NAH. JADI INTINYA, SEP...", "INTINYA APAAA?!",
  "OKE. KETIK AJA. PAK... INTINYA... APA.", "HAH?! DIBALES VOICE NOTE... DUA BELAS MENIT?!", "HALO, PAK! INTINYA APA?!", "OH... BAPAK CUMA MAU BILANG... KUOTA BAPAK ABIS, SEP.", "ABISNYA GARA-GARA VOICE NOTE, PAAAK!",
  "ASTAGA... IBU DUA PULUH LIMA MENIT. KELUARGA AKU... SEMUANYA PODCASTER."];
const speaks = (f, who) => LINES.some(([w, a, b]) => w === who && f >= a - 2 && f <= b + 2);
const talk = (f, who, expr) => { if (!speaks(f, who)) return expr; const v = VIS[f] || 'X'; return v !== 'X' ? expr + '_v' + v : expr; };
export const CARD = 1536;
const SH = [['asep', 0, 99], ['darman', 100, 188], ['asep', 189, 273], ['darmanJalan', 274, 432], ['asep', 433, 514], ['darmanTeriak', 515, 590], ['ibu', 591, 640], ['rumah', 641, 673],
  ['asep', 674, 726], ['darman', 727, 806], ['asepTeriak', 807, 872], ['asepKetik', 873, 975], ['asep', 976, 1074], ['asepTelp', 1075, 1118], ['darmanTelp', 1119, 1247], ['asep', 1248, 1320], ['asepEnd', 1321, 1558]];
const where = (id) => (id.startsWith('asep') ? 'kamar' : 'rumah');
export const SHOTS = SH.map(([id, a, b]) => ({ id, a, b, light: where(id) === 'kamar' ? 'dalam' : 'pagi' }));
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
export const LIGHTS = {
  dalam: { az: 60, el: 52, sky: '#fff2e0', ground: '#5a4a48', hemi: 1.45, sun: '#ffe8c8', sunI: 2.3, fog: '#e8dcc8', fogNear: 40, fogFar: 260, skyTop: '#6aa8f0', skyHor: '#ffe8d0', sat: 1.12, vig: 0.26, gain: '#fff2e0', shadowExt: 10 },
  pagi: { az: 120, el: 40, sky: '#fff4e0', ground: '#5a4a48', hemi: 1.4, sun: '#fff2d8', sunI: 2.6, fog: '#e8e0c8', fogNear: 40, fogFar: 240, skyTop: '#5aa0f0', skyHor: '#fff0d0', sat: 1.12, vig: 0.22, gain: '#fff6e8', shadowExt: 10 } };
export const lightFor = (S) => ({ ...LIGHTS[S.light] });
const RX = -40, HR = 240, SW = 0.53;
const AS = [RX - 0.45, 0.5, -0.3], DM = [HR - 0.55, SW, 1.15], IB = [HR + 1.0, SW, 0.6];
// Darman mondar-mandir saat kalimat 4: jalan dari kiri ke posisi DM
const DW0 = HR - 1.5, WALK_A = 280, WALK_B = 372;
const dmX = (f) => (f < 274 || f >= 1000 ? DM[0] : f < WALK_A ? DW0 : f < WALK_B ? lerp(DW0, DM[0], (f - WALK_A) / (WALK_B - WALK_A)) : DM[0]);
// ayam: masuk dari kanan, berkokok, lalu mematuk di dekat Darman
const AY0 = HR + 1.9, AY1 = HR + 0.15, AYZ = 1.55;
const ayX = (f) => (f < 330 ? AY0 + 1 : f < 392 ? lerp(AY0, AY1, (f - 330) / 62) : AY1);
const K = (pos, look, fov) => ({ pos, look, fov });
const cuK = (P, d, side, fov = 40, h = 2.0, lk = 2.1) => [{ f: 0, ...K([P[0] + side, h, P[2] + d], [P[0], lk, P[2]], fov) }, { f: 150, ...K([P[0] + side * 0.85, h, P[2] + d * 0.86], [P[0], lk + 0.01, P[2]], fov) }];
const cuH = (P, h, d, side, fov = 40) => [{ f: 0, ...K([P[0] + side, h, P[2] + d], [P[0], h + 0.05, P[2]], fov) }, { f: 150, ...K([P[0] + side * 0.85, h, P[2] + d * 0.86], [P[0], h + 0.06, P[2]], fov) }];
const CAMS = { asep: cuK(AS, 3.0, -0.3), asepTeriak: cuK(AS, 2.6, -0.2, 38), asepKetik: cuK(AS, 2.7, 0.35, 38), asepTelp: cuK(AS, 2.9, 0.3), asepEnd: [{ f: 0, ...K([AS[0] - 0.2, 2.0, AS[2] + 3.1], [AS[0], 2.1, AS[2]], 40) }, { f: 237, ...K([AS[0] - 0.1, 2.0, AS[2] + 2.3], [AS[0], 2.12, AS[2]], 38) }],
  darman: cuH(DM, 2.2, 3.5, -0.3), darmanTeriak: cuH(DM, 2.2, 3.3, -0.45, 38), darmanTelp: cuH(DM, 2.2, 3.5, 0.3),
  darmanJalan: [{ f: 0, ...K([HR - 1.0, 2.15, DM[2] + 4.2], [HR - 1.2, 1.95, DM[2]], 44) }, { f: 100, ...K([HR - 0.3, 2.15, DM[2] + 4.0], [HR - 0.3, 1.9, DM[2]], 44) }, { f: 158, ...K([HR - 0.15, 2.1, DM[2] + 3.6], [HR - 0.2, 1.85, DM[2]], 44) }],
  ibu: cuH(IB, 2.2, 3.4, 0.3), rumah: [{ f: 0, ...K([HR + 0.2, 2.25, 6.6], [HR + 0.2, 1.95, 0.9], 46) }, { f: 33, ...K([HR + 0.2, 2.25, 6.2], [HR + 0.2, 1.97, 0.9], 46) }] };
const KICKS = [{ f: 60, a: 0.06 }, { f: 400, a: 0.05 }, { f: 600, a: 0.05 }, { f: 812, a: 0.1 }, { f: 985, a: 0.08 }, { f: 1200, a: 0.06 }, { f: 1252, a: 0.05 }, { f: 1325, a: 0.05 }];
export const camAt = (f) => { const S = shotAt(f), keys = CAMS[S.id].map((k) => ({ ...k, f: S.a + k.f }));
  const c = camFromKeys(keys, f, { kicks: KICKS, creep: 0 });
  // goyang tangan halus (handheld) supaya tidak kaku
  c.pos = [c.pos[0] + q(0.012 * Math.sin(f * 0.043) + 0.006 * Math.sin(f * 0.11), 4), c.pos[1] + q(0.008 * Math.sin(f * 0.057 + 1), 4), c.pos[2]];
  c.flash = f < 6 ? 0.9 * (1 - f / 6) : f >= S.a && f < S.a + 2 && S.a > 0 ? 0.05 : 0; return c; };
const dist = (a, b_) => Math.hypot(a[0] - b_[0], a[1] - b_[1], a[2] - b_[2]);
export const dofAt = (f) => { const C = camAt(f), id = shotAt(f).id; return { focus: dist(C.pos, C.look), cinf: ['rumah', 'darmanJalan'].includes(id) ? 3 : 7 }; };
export const worldAt = () => ({ curtain: 1, night: false, noBig: true, laugh: 0 });

const R = (T, who, o, pos, extra = {}) => ({ key: who + JSON.stringify(o), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], ...extra });
// gerak kepala halus yang berbeda tiap tokoh (bukan diam kaku)
const nod = (f, seed, a = 4) => a * Math.sin(f * 0.07 + seed) + 0.5 * a * Math.sin(f * 0.023 + seed * 2);
const asPose = (f) => {
  if (f < 40) return { L: 'hang', R: 'text', expr: 'neutral', headTilt: -4 };
  if (f < 100) return { L: f < 62 ? 'hang' : 'cheek', R: 'text', expr: 'shock', blink: 0 };
  if (f < 189) return { L: 'hip', R: 'text', expr: 'squint', headTilt: -6 };
  if (f < 274) return { L: 'hip', R: 'text', expr: f < 230 ? 'squint' : 'stern', headTilt: -6 };
  if (f < 433) return { L: 'temple', R: 'text', expr: 'sad', headTilt: -8 };
  if (f < 515) return { L: f < 470 ? 'hang' : 'cheek', R: 'text', expr: f < 480 ? 'nervous' : 'grin', headTilt: 6 };
  if (f < 674) return { L: 'temple', R: 'text', expr: 'squint' };
  if (f < 727) return { L: 'point', R: 'text', expr: 'stern' };
  if (f < 807) return { L: 'hip', R: 'text', expr: 'squint', headTilt: 4 };
  if (f < 873) return { L: 'up', R: 'up', expr: 'shock', shake: 1, blink: 0 };
  if (f < 976) return { L: 'text', R: 'text', expr: f < 910 ? 'stern' : 'smile_closed', headTilt: -4 };
  if (f < 1075) return { L: f < 1020 ? 'text' : 'cheek', R: 'text', expr: 'shock', blink: 0 };
  if (f < 1248) return { L: 'hip', R: 'phone', expr: f < 1121 ? 'stern' : f < 1200 ? 'neutral' : 'shock', headTilt: 5 };
  if (f < 1321) return { L: 'up', R: 'phone', expr: 'cry', shake: 1 };
  return { L: 'hang', R: 'text', expr: f < 1420 ? 'sad' : 'cry', headTilt: -10 };
};
const dmPose = (f) => {
  if (f >= WALK_A && f < WALK_B) { const w = ((f - WALK_A) / 32) % 1; return { L: 'swing', R: 'text', walk: q(w, 3), facing: 1, look: 1, expr: 'neutral', bob: q(0.022 * (0.5 - 0.5 * Math.cos(4 * Math.PI * w)), 3), headTilt: q(3 * Math.sin(2 * Math.PI * (w - 0.12)), 1) }; }
  if (f < WALK_A) return { L: 'hang', R: 'text', expr: f < 150 ? 'squint' : 'neutral', facing: 0, look: 0 };
  if (f < 515) return { L: 'hip', R: 'text', expr: f < 392 ? 'neutral' : 'shock', facing: 1, look: 1, headTilt: -6 };
  if (f < 641) return { L: 'hip', R: 'text', expr: f < 591 ? 'stern' : 'squint', facing: 1, look: 1 };
  if (f < 727) return { L: 'temple', R: 'text', expr: 'grin', facing: 0, look: 1, headTilt: 6 };
  if (f < 1119) return { L: 'hang', R: 'text', expr: 'neutral', facing: 0, look: 0 };
  return { L: 'hip', R: 'phone', expr: f < 1200 ? 'smile' : 'smile_closed', facing: 0, look: -1, headTilt: 5 };
};
const ibPose = (f) => (f >= 591 && f < 680 ? { L: 'hip', R: 'point', expr: 'stern', facing: -1, look: -1 } : { L: 'hang', R: 'hang', expr: 'neutral', facing: -1, look: -1 });
export const actorsAt = (f, T) => {
  const out = [];
  const add = (who, o0, seed, pos, spk) => { const { shake, ...o } = o0, i = idle(f, seed), tl = shake ? q(4 * Math.sin(f * 0.9), 1) : 0;
    out.push(R(T, who, { seed, blink: o.blink ?? blinkAt(f, seed), facing: 0, look: 0, ...o, expr: talk(f, spk, o.expr), bob: q((o.bob || 0) + i.bob, 3), tilt: q((o.tilt || 0) + i.tilt + tl, 1), headTilt: q((o.headTilt || 0) + i.headTilt + nod(f, seed), 1) }, pos, { ground: pos[1] })); };
  const w = where(shotAt(f).id);
  if (w === 'kamar') add('asepRebahan', asPose(f), 5, AS, 'A');
  else { add('darmanSinglet', dmPose(f), 3, [dmX(f), SW, DM[2]], 'D'); add('ibuDapurHijau', ibPose(f), 6, IB, 'I'); }
  return out;
};
const FXC = (key, draw, pos, s, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: true, order: 7, ...extra });
export const fxAt = (f, T) => { if (where(shotAt(f).id) !== 'rumah' || f < 330) return [];
  const crow = f >= 396 && f < 432 ? Math.min(1, (f - 396) / 5) : 0, t = f % 64;
  return [FXC('ayam' + t + '_' + q(crow, 1), (p) => T.fxAyam(p, t, crow), [ayX(f), SW + 0.2, AYZ], 0.42)]; };

// ---- overlay ----
const pop = (f, a, n = 6) => (f < a ? 0 : q(M.back(clamp((f - a) / n)), 2));
const out_ = (f, b_, n = 5) => q(1 - M.smooth(ramp(f, b_ - n, b_)), 2);
const popk = (f, a, b_) => (f < a || f >= b_ ? 0 : Math.min(pop(f, a), out_(f, b_)));
const BANNERS = [[0, 99, 'VOICE NOTE DARI BAPAK', '#3a8a3e']];
const JUDGE = [[440, 512, 'PODCAST AYAM', '#ffe14a'], [600, 672, 'DI KEPALA!', '#5dff8a'], [812, 870, 'INTINYA APA?!', '#ff5d8f'], [985, 1072, '12 MENIT?!', '#ffe14a'], [1190, 1246, 'KUOTA HABIS', '#ff5d8f'], [1440, 1534, 'PODCASTER', '#ffe14a']];
const SPK = { A: ['#5dff8a', 'ASEP'], D: ['#ffb86b', 'PAK DARMAN (VN)'], I: ['#ff8ac0', 'IBU'] };
const put = (g, cx, cy, sc, k, fn) => { if (k <= 0.01) return; g.save(); g.translate(cx, cy); g.scale(sc * k, sc * k); g.translate(-300, -500); fn({ g }); g.restore(); };
const font = (g, px, w = 700) => { g.font = `${w} ${px}px Fredoka, sans-serif`; };
const rr = (g, x, y, w, h, r, c) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
const txt = (g, s, x, y, px, c, al = 'center') => { font(g, px); g.fillStyle = c; g.textAlign = al; g.fillText(s, x, y); };
const mmss = (s) => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
// waktu VN yang sudah diputar (detik), mengikuti cerita
const VNK = [[100, 0], [188, 58], [274, 64], [432, 175], [515, 182], [668, 250], [690, 262], [715, 360], [806, 462]];
const vnT = (f) => { if (f <= VNK[0][0]) return 0; for (let i = 1; i < VNK.length; i++) if (f <= VNK[i][0]) { const [a, x] = VNK[i - 1], [b_, y] = VNK[i]; return lerp(x, y, (f - a) / (b_ - a)); } return 462; };
// gelembung VN
const vnBubble = (g, y, from, total, played, playing, k = 1, ac = '#3a8a3e') => { if (k <= 0.01) return; g.save(); g.translate(540, y); g.scale(k * 1.2, k * 1.2);
  rr(g, -330, -62, 600, 124, 36, '#ffffff'); g.strokeStyle = '#14101a'; g.lineWidth = 5; g.beginPath(); g.roundRect(-330, -62, 600, 124, 36); g.stroke();
  g.beginPath(); g.arc(-262, 0, 40, 0, 7); g.fillStyle = ac; g.fill();
  g.fillStyle = '#ffffff'; if (playing) { g.fillRect(-276, -18, 10, 36); g.fillRect(-258, -18, 10, 36); } else { g.beginPath(); g.moveTo(-274, -20); g.lineTo(-244, 0); g.lineTo(-274, 20); g.closePath(); g.fill(); }
  const fr = total ? played / total : 0; for (let i = 0; i < 26; i++) { const x = -200 + i * 14, h = 10 + 26 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.6)); g.fillStyle = i / 26 < fr ? ac : '#b8bec6'; g.fillRect(x, -h / 2 - 6, 8, h); }
  txt(g, (played > 0 ? mmss(played) + ' / ' : '') + mmss(total), 255, 48, 34, '#3a4250', 'right'); txt(g, from, -200, -30, 32, ac, 'left'); g.restore(); };
const phoneUI = (g, f) => {
  if (f < 872) { const t = vnT(f), playing = f > 100 && f < 806; vnBubble(g, 330, '🎤 BAPAK', 462, t, playing, f < 10 ? pop(f, 2) : 1); return; }
  if (f < 976) { // mengetik balasan
    const msg = 'Pak, intinya apa?', n = Math.max(0, Math.min(msg.length, Math.floor((f - 888) / 4))), sent = f >= 962;
    vnBubble(g, 300, '🎤 BAPAK', 462, 462, false, 0.75);
    if (!sent) { rr(g, 150, 425, 780, 90, 45, '#ffffff'); g.strokeStyle = '#14101a'; g.lineWidth = 5; g.beginPath(); g.roundRect(150, 425, 780, 90, 45); g.stroke(); txt(g, msg.slice(0, n) + (f % 16 < 8 ? '|' : ''), 190, 482, 48, '#14101a', 'left'); }
    else { const k = pop(f, 962); g.save(); g.translate(720, 470); g.scale(k, k); rr(g, -250, -45, 500, 90, 30, '#d8f5c8'); g.strokeStyle = '#14101a'; g.lineWidth = 5; g.beginPath(); g.roundRect(-250, -45, 500, 90, 30); g.stroke(); txt(g, msg + ' ✓✓', 0, 14, 38, '#14101a'); g.restore(); }
    return; }
  if (f < 1075) { vnBubble(g, 330, '🎤 BAPAK', 725, 0, false, pop(f, 976), '#d8322f'); return; }
  if (f < 1248) { const k = pop(f, 1075), s = Math.max(0, Math.floor((f - 1079) / 30)); g.save(); g.translate(540, 330); g.scale(k, k); rr(g, -280, -60, 560, 120, 60, '#14101a'); g.beginPath(); g.arc(-215, 0, 34, 0, 7); g.fillStyle = '#3ac85a'; g.fill(); txt(g, '📞', -215, 14, 38, '#ffffff');
    txt(g, f < 1119 ? 'Memanggil BAPAK...' : 'BAPAK  ' + mmss(s), 30, 14, 40, '#ffffff'); g.restore(); return; }
  if (f >= 1322 && f < CARD) vnBubble(g, 330, '🎤 IBU', 1500, 0, false, pop(f, 1322), '#b83a7a');
};
export const overlayAt = (f, g, T) => {
  if (f < CARD) phoneUI(g, f);
  for (const [a, b_, t, fill] of JUDGE) put(g, 540, 530, 0.66, popk(f, a, b_), (p) => T.fxJudge(p, t, fill, '#ff5d8f', f));
  for (const [a, b_, t, hue] of BANNERS) put(g, 540, 165, 1.3, popk(f, a, b_), (p) => T.fxBanner(p, t, hue, '#ffffff', false, f));
  if (f >= CARD) put(g, 540, 300, 1.2, pop(f, CARD), (p) => T.fxRoundCard(p, 'VOICE NOTE BAPAK', 'KELUARGA ASEP: PODCAST TIAP HARI', '#3a8a3e', Math.min(40, f - CARD)));
  if (f < CARD) for (let n = LINES.length - 1; n >= 0; n--) { const [who, a, b] = LINES[n]; if (f < a - 1 || f > b + 10) continue;
    const W = TXT[n].split(' '), wt = W.map((w) => w.replace(/[^A-Z0-9]/g, '').length + 2), tot = wt.reduce((x, y) => x + y, 0); let acc = 0, idx = 0;
    W.forEach((w, k) => { if (f >= a + (b - a) * acc / tot) idx = k; acc += wt[k]; });
    let [hue, nm] = SPK[who]; if (n === 13) nm = 'PAK DARMAN'; if (n === 6) nm = 'IBU (VN)';
    const s0 = Math.floor(idx / 3) * 3, chunk = W.slice(s0, s0 + 3), st0 = a + (b - a) * W.slice(0, s0).reduce((x, w) => x + w.replace(/[^A-Z0-9]/g, '').length + 2, 0) / tot;
    put(g, 540, 1430, 1.75, f < 1 ? 1 : pop(f, st0 - 1, 4), (p) => T.fxBigCap(p, chunk, idx - s0, hue, nm, 1)); break; }
};
