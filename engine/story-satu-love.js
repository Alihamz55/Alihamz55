// "Satu Love, Satu RT Heboh" -- Asep nge-love postingan Neng Rina; Ibu sebar ke grup RT, Pak Darman pesan tenda; ternyata Rina cuma promo kue PO.
// Kamar (x=-40) -> depan rumah No.17 (x=240) -> dapur (x=480) -> depan rumah. Kostum baru: asepFlanelHijau, ibuDasterNavy, darmanBatikMerah, rinaKue. FX baru: fxMejaKue.
import { M, camFromKeys, idle, blinkAt, q, clamp, lerp, ramp } from './motion.js';
import { VIS } from './visemes.js';
export const TOTAL = 1557;
const LINES = [["A", 15, 138], ["I", 144, 239], ["A", 243, 310], ["I", 316, 453], ["D", 459, 602], ["A", 608, 694], ["D", 700, 828], ["I", 836, 896], ["A", 900, 977], ["R", 989, 1094], ["A", 1104, 1225], ["D", 1233, 1372], ["A", 1378, 1440], ["I", 1445, 1533]];
const TXT = ["NENG RINA UPLOAD FOTO BARU... KASIH LOVE AH. SATU AJA, BIAR MISTERIUS.", "ASEP! KAMU NGE-LOVE NENG RINA?! IBU SEBARIN KE GRUP RT!", "BU, ITU CUMA LOVE! BUKAN LAMARAN!", "ASSALAMUALAIKUM WARGA RT, ASEP SUDAH ADA CALON. MOHON DOANYA YA.", "HALO, TENDA? PESAN DUA PULUH METER! NASI KOTAK TIGA RATUS! ANAK SAYA MAU NIKAH!", "PAK! BARU LOVE SATU! CHAT AJA BELUM PERNAH!", "ZAMAN BAPAK, KIRIM SURAT SATU, MINGGU DEPAN LANGSUNG AKAD.", "SEP! NOTIF! NENG RINA BALES!", "BISMILLAH... CALON ISTRI...", "MAKASIH LOVE-NYA YA, KAK! JANGAN LUPA ORDER KUE AKU, PO SAMPAI JUMAT!", "AKU BUKAN CALON SUAMI... AKU CALON PEMBELI.", "TENDA UDAH DIBAYAR. YA UDAH, KITA SYUKURAN AJA. SYUKURAN ASEP DITOLAK.", "YA UDAH, LOVE-NYA AKU HAPUS AJA.", "JANGAN! NANTI SATU RT NGIRA KALIAN PUTUS!"];
const speaks = (f, who) => LINES.some(([w, a, b]) => w === who && f >= a - 2 && f <= b + 2);
const talk = (f, who, expr) => { if (!speaks(f, who)) return expr; const v = VIS[f] || 'X'; return v !== 'X' ? expr + '_v' + v : expr; };
export const CARD = 1536, LOVE = 112, RUMAH = 458, DAPUR = 989, BALIK = 1103;
const SH = [['kAsep', 0, 142], ['kIbu', 143, 241], ['kAsep2', 242, 314], ['kIbu2', 315, 457], ['darman1', 458, 606], ['asep1', 607, 698], ['darman2', 699, 834], ['ibu1', 835, 898], ['asep2', 899, 988], ['rina', 989, 1102], ['asep3', 1103, 1231], ['darman3', 1232, 1376], ['asep4', 1377, 1443], ['ibu2', 1444, 1556]];
const LT = (id) => (id[0] === 'k' || id === 'rina' ? 'dalam' : 'sore');
export const SHOTS = SH.map(([id, a, b]) => ({ id, a, b, light: LT(id) }));
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
export const LIGHTS = { sore: { az: 250, el: 30, sky: '#ffe0c0', ground: '#5a4a48', hemi: 1.3, sun: '#ffcf96', sunI: 2.6, fog: '#e8c8a8', fogNear: 40, fogFar: 240, skyTop: '#5a88d0', skyHor: '#ffd0a0', sat: 1.12, vig: 0.26, gain: '#fff0dc', shadowExt: 10 },
  dalam: { az: 60, el: 52, sky: '#fff2e0', ground: '#5a4a48', hemi: 1.45, sun: '#ffe8c8', sunI: 2.3, fog: '#e8dcc8', fogNear: 40, fogFar: 260, skyTop: '#6aa8f0', skyHor: '#ffe8d0', sat: 1.12, vig: 0.26, gain: '#fff2e0', shadowExt: 10 } };
export const lightFor = (S) => ({ ...LIGHTS[S.light] });
const RX = -40, FL = 0.5, HR = 240, SW = 0.53, KX = 480;
const kAS = [RX + 0.1, FL, 0.45], kIB = [RX + 1.25, FL, -0.1];
const AS = [HR - 0.6, SW, 1.3], DM = [HR + 0.7, SW, 1.1], IB = [HR - 1.7, SW, 0.95], RN = [KX - 0.35, FL, -0.2];
const K = (pos, look, fov) => ({ pos, look, fov });
const cu = (P, h, d, side, fov = 40) => [{ f: 0, ...K([P[0] + side, h, P[2] + d], [P[0], h + 0.05, P[2]], fov) }, { f: 150, ...K([P[0] + side * 0.85, h, P[2] + d * 0.86], [P[0], h + 0.06, P[2]], fov) }];
const two = (A, B, h, d, fov = 44) => { const cx = (A[0] + B[0]) / 2, cz = (A[2] + B[2]) / 2; return [{ f: 0, ...K([cx, h, cz + d], [cx, h - 0.15, cz], fov) }, { f: 150, ...K([cx, h, cz + d * 0.9], [cx, h - 0.14, cz], fov) }]; };
const CAMS = { kAsep: cu(kAS, 2.2, 2.9, -0.3), kIbu: two(kAS, kIB, 2.25, 4.4, 46), kAsep2: cu(kAS, 2.2, 2.6, 0.3, 38), kIbu2: cu(kIB, 2.2, 2.9, 0.3),
  darman1: cu(DM, 2.12, 3.4, 0.3), asep1: cu(AS, 2.12, 3.2, -0.3, 38), darman2: cu(DM, 2.12, 3.3, -0.3), ibu1: two(IB, AS, 2.3, 4.4, 46), asep2: cu(AS, 2.12, 3.0, 0.25, 36),
  rina: two(RN, [KX + 0.45, FL, 0.2], 2.2, 3.8, 44), asep3: cu(AS, 2.12, 3.1, -0.25, 38), darman3: two(AS, DM, 2.3, 5.0, 48), asep4: cu(AS, 2.12, 3.2, 0.3), ibu2: two(IB, AS, 2.3, 4.6, 46) };
const KICKS = [{ f: LOVE, a: 0.06 }, { f: 160, a: 0.06 }, { f: 545, a: 0.07 }, { f: 800, a: 0.05 }, { f: 1195, a: 0.08 }, { f: 1340, a: 0.07 }, { f: 1470, a: 0.07 }];
export const camAt = (f) => { const S = shotAt(f), keys = CAMS[S.id].map((k) => ({ ...k, f: S.a + k.f }));
  const c = camFromKeys(keys, f, { kicks: KICKS, creep: 0 });
  c.flash = f < 6 ? 0.9 * (1 - f / 6) : f >= S.a && f < S.a + 2 && S.a > 0 ? 0.06 : 0; return c; };
const dist = (a, b_) => Math.hypot(a[0] - b_[0], a[1] - b_[1], a[2] - b_[2]);
export const dofAt = (f) => { const C = camAt(f); return { focus: dist(C.pos, C.look), cinf: 7 }; };
export const worldAt = () => ({ curtain: 1, night: false, noBig: true, laugh: 0 });

const R = (T, who, o, pos, extra = {}) => ({ key: who + JSON.stringify(o), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], ...extra });
const sway = (f, a, w) => q(a * Math.sin(f * w), 1);
const asPose = (f) => {
  if (f < LOVE) return { L: 'cheek', R: 'phone', expr: 'smug', facing: 0, look: 0, headTilt: 6 };
  if (f < 143) return { L: 'up', R: 'phone', expr: 'grin', facing: 0, look: 0, headTilt: 8 };
  if (f < 242) return { L: 'hang', R: 'phone', expr: 'shock', facing: 1, look: 1, blink: 0 };
  if (f < RUMAH) return { L: 'reach', R: 'phone', expr: 'nervous', facing: 1, look: 1, sweat: 1, shake: f < 315 };
  if (f < 607) return { L: 'hang', R: 'hang', expr: 'shock', facing: 1, look: 1, blink: 0 };
  if (f < 699) return { L: 'reach', R: 'reach', expr: 'nervous', facing: 1, look: 1, sweat: 1, shake: 1 };
  if (f < 835) return { L: 'cheek', R: 'hang', expr: 'squint', facing: 1, look: 1 };
  if (f < 899) return { L: 'hang', R: 'hang', expr: 'shock', facing: -1, look: -1 };
  if (f < BALIK) return { L: 'cross', R: 'cross', expr: 'nervous', facing: 0, look: 0, headTilt: -5 };
  if (f < 1232) return { L: 'hang', R: 'hang', expr: 'cry', facing: 0, look: 0, headTilt: -10, sweat: 1 };
  if (f < 1377) return { L: 'hang', R: 'cheek', expr: 'cry', facing: 1, look: 1 };
  if (f < 1444) return { L: 'hang', R: 'phone', expr: 'cry', facing: 0, look: 0, headTilt: -6 };
  return { L: 'hang', R: 'phone', expr: 'shock', facing: -1, look: -1, blink: 0 };
};
const kibPose = (f) => (f < 143 ? null : f < 315 ? { L: 'hip', R: 'point', expr: f < 242 ? 'shock' : 'grin', facing: -1, look: -1 } : { L: 'cheek', R: 'phone', expr: 'grin', facing: 0, look: 0, headTilt: 6 });
const dmPose = (f) => {
  if (f < 607) return { L: 'up', R: 'phone', expr: 'grin', facing: 0, look: 0, headTilt: 6 };
  if (f < 699) return { L: 'hip', R: 'phone', expr: 'squint', facing: -1, look: -1 };
  if (f < 835) return { L: 'hip', R: 'cheek', expr: 'smug', facing: 0, look: 0, headTilt: 10 };
  if (f < 1232) return { L: 'hip', R: 'hang', expr: 'smile_closed', facing: -1, look: -1 };
  if (f < 1300) return { L: 'hang', R: 'hip', expr: 'squint', facing: -1, look: -1 };
  return { L: 'hip', R: 'point', expr: 'smug', facing: -1, look: -1, headTilt: 8 };
};
const ibPose = (f) => (f < 835 ? null : f < 899 ? { L: 'up', R: 'phone', expr: 'grin', facing: 1, look: 1, shake: 1 } : f < 1444 ? { L: 'hip', R: 'phone', expr: f > BALIK + 30 ? 'shock' : 'grin', facing: 1, look: 1 }
  : { L: 'reach', R: 'phone', expr: 'shock', facing: 1, look: 1, shake: 1 });
const rnPose = (f) => ({ L: 'hip', R: 'phone', expr: 'grin', facing: 0, look: 0, headTilt: 6 });
export const actorsAt = (f, T) => {
  const out = [];
  const add = (who, o0, seed, pos, spk, gr) => { if (!o0) return; const { shake, ...o } = o0, i = idle(f, seed), tl = shake ? sway(f, 6, 0.6) : 0;
    out.push(R(T, who, { seed, blink: o.blink ?? blinkAt(f, seed), ...o, expr: talk(f, spk, o.expr), bob: q((o.bob || 0) + i.bob, 3), tilt: q((o.tilt || 0) + i.tilt + tl, 1), headTilt: q((o.headTilt || 0) + i.headTilt, 1) }, pos, { ground: gr })); };
  if (f < RUMAH) { add('asepFlanelHijau', asPose(f), 5, kAS, 'A', FL); add('ibuDasterNavy', kibPose(f), 2, kIB, 'I', FL); }
  else if (f >= DAPUR && f < BALIK) add('rinaKue', rnPose(f), 7, RN, 'R', FL);
  else { add('asepFlanelHijau', asPose(f), 5, AS, 'A', SW); add('darmanBatikMerah', dmPose(f), 3, DM, 'D', SW); add('ibuDasterNavy', ibPose(f), 2, IB, 'I', SW); }
  return out;
};
const FXC = (key, draw, pos, s, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: true, order: 7, ...extra });
export const fxAt = (f, T) => (f >= DAPUR && f < BALIK ? [FXC('mejakue', (p) => T.fxMejaKue(p), [KX + 0.55, FL, 0.35], 0.95)] : []);

// ---- overlay ----
const pop = (f, a, n = 6) => (f < a ? 0 : q(M.back(clamp((f - a) / n)), 2));
const out_ = (f, b_, n = 5) => q(1 - M.smooth(ramp(f, b_ - n, b_)), 2);
const popk = (f, a, b_) => (f < a || f >= b_ ? 0 : Math.min(pop(f, a), out_(f, b_)));
const BANNERS = [[0, 108, 'SATU LOVE, SATU RT HEBOH', '#e0457a']];
const JUDGE = [[LOVE, 140, '1 LOVE ❤', '#ff5d8f'], [540, 600, 'TENDA 20 METER!', '#ffe14a'], [1192, 1228, 'CALON PEMBELI', '#ffe14a'], [1335, 1374, 'SYUKURAN DITOLAK', '#ff9a3c'], [1468, 1532, 'PUTUS?!', '#ff5d8f']];
const SPK = { A: ['#5dff8a', 'ASEP'], D: ['#ffb07a', 'PAK DARMAN'], I: ['#ff8ac0', 'IBU'], R: ['#ffd84a', 'NENG RINA'] };
const put = (g, cx, cy, sc, k, fn) => { if (k <= 0.01) return; g.save(); g.translate(cx, cy); g.scale(sc * k, sc * k); g.translate(-300, -500); fn({ g }); g.restore(); };
const font = (g, px) => { g.font = `700 ${px}px Fredoka, sans-serif`; };
const rr = (g, x, y, w, h, r, c) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
const heart = (g, x, y, s, c) => { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = c; g.beginPath(); g.moveTo(0, 10); g.bezierCurveTo(-26, -8, -14, -30, 0, -16); g.bezierCurveTo(14, -30, 26, -8, 0, 10); g.fill(); g.restore(); };
// kartu postingan Neng Rina (HP)
const post = (g, f) => { const k = Math.min(pop(f, 22, 8), out_(f, 142, 6)); if (k <= 0.01) return;
  g.save(); g.translate(540, 440); g.scale(k, k); g.rotate(0.02);
  rr(g, -250, -250, 500, 500, 40, '#14101a'); rr(g, -236, -236, 472, 472, 30, '#ffffff');
  g.fillStyle = '#ffb8c8'; g.beginPath(); g.arc(-190, -190, 26, 0, 7); g.fill(); font(g, 32); g.fillStyle = '#14101a'; g.textAlign = 'left'; g.fillText('neng.rina', -150, -180);
  rr(g, -216, -146, 432, 290, 18, '#ffe6ee'); g.fillStyle = '#f6d39a'; g.fillRect(-90, -40, 180, 90); g.fillStyle = '#ff9ab8'; g.beginPath(); g.ellipse(0, -40, 90, 22, 0, 0, 7); g.fill();
  for (const x of [-40, 0, 40]) { g.fillStyle = '#e0303a'; g.beginPath(); g.arc(x, -56, 11, 0, 7); g.fill(); }
  const on = f >= LOVE, hk = on ? 1 + 0.5 * Math.max(0, 1 - (f - LOVE) / 8) : 1;
  heart(g, -180, 200, 1.5 * hk, on ? '#ff3366' : '#c8c8d0'); font(g, 34); g.fillStyle = '#14101a'; g.fillText(on ? '1 suka' : '0 suka', -130, 212);
  if (on && f < LOVE + 22) { const t = (f - LOVE) / 22; heart(g, 0, -10 - 40 * t, 4 * (0.6 + t), `rgba(255,51,102,${1 - t})`); }
  g.restore(); };
// grup chat RT (generik)
const grup = (g, f) => { const k = Math.min(pop(f, 322, 8), out_(f, 456, 6)); if (k <= 0.01) return;
  g.save(); g.translate(540, 480); g.scale(k, k);
  rr(g, -300, -270, 600, 540, 36, '#14101a'); rr(g, -288, -258, 576, 516, 28, '#eef3fb'); rr(g, -288, -258, 576, 74, 28, '#3a6fd0'); g.fillStyle = '#3a6fd0'; g.fillRect(-288, -210, 576, 26);
  font(g, 36); g.fillStyle = '#fff'; g.textAlign = 'left'; g.fillText('👥 GRUP WARGA RT 17', -260, -208);
  const msgs = [[330, 'IBU', 'Asep sudah ada calon 💍', '#ffffff'], [372, 'BU RT', 'MasyaAllah!! 😭🎉', '#dff3e6'], [395, 'PAK HAJI', 'Kapan akadnya?', '#dff3e6'], [418, 'MPOK SITI', 'Saya bawa kerupuk!', '#dff3e6']];
  msgs.forEach(([a, who, txt, c], i) => { if (f < a) return; const kk = pop(f, a, 5), y = -160 + i * 100; g.save(); g.translate(0, y); g.scale(kk, kk);
    rr(g, -260, -10, 520, 84, 20, c); font(g, 24); g.fillStyle = '#3a6fd0'; g.fillText(who, -240, 18); font(g, 34); g.fillStyle = '#14101a'; g.fillText(txt, -240, 58); g.restore(); });
  if (f >= 435) { font(g, 30); g.fillStyle = '#c0302c'; g.textAlign = 'center'; g.fillText('+87 pesan baru', 0, 245); }
  g.restore(); };
// notifikasi balasan Rina
const notif = (g, f) => { const k = Math.min(pop(f, 905, 8), out_(f, 1100, 6)); if (k <= 0.01) return;
  g.save(); g.translate(540, 330); g.scale(k, k);
  rr(g, -380, -110, 760, 220, 32, '#14101a'); rr(g, -368, -98, 736, 196, 24, '#ffffff');
  g.fillStyle = '#ffb8c8'; g.beginPath(); g.arc(-300, -30, 40, 0, 7); g.fill(); heart(g, -300, -26, 1.1, '#ff3366');
  font(g, 30); g.fillStyle = '#7a7a88'; g.textAlign = 'left'; g.fillText('neng.rina membalas:', -240, -50);
  const show = f < DAPUR ? 'mengetik...' : 'Makasih love-nya ya Kak! 🙏'; font(g, 38); g.fillStyle = '#14101a'; g.fillText(show, -240, 0);
  if (f >= 1040) { font(g, 34); g.fillStyle = '#e05a8a'; g.fillText('Order kue 🍰 PO s/d Jumat', -240, 52); }
  g.restore(); };
export const overlayAt = (f, g, T) => {
  post(g, f); grup(g, f); notif(g, f);
  for (const [a, b_, t, fill] of JUDGE) put(g, 540, f < 200 ? 900 : 640, 0.85, popk(f, a, b_), (p) => T.fxJudge(p, t, fill, '#ff5d8f', f));
  for (const [a, b_, t, hue] of BANNERS) put(g, 540, 165, 1.1, popk(f, a, b_), (p) => T.fxBanner(p, t, hue, '#ffffff', false, f));
  if (f >= CARD) put(g, 540, 300, 1.2, pop(f, CARD), (p) => T.fxRoundCard(p, 'SATU LOVE', 'SATU RT HEBOH', '#e0457a', Math.min(40, f - CARD)));
  if (f < CARD) for (let n = LINES.length - 1; n >= 0; n--) { const [who, a, b] = LINES[n]; if (f < a - 1 || f > b + 10) continue;
    const W = TXT[n].split(' '), wt = W.map((w) => w.replace(/[^A-Z0-9]/g, '').length + 2), tot = wt.reduce((x, y) => x + y, 0); let acc = 0, idx = 0;
    W.forEach((w, k) => { if (f >= a + (b - a) * acc / tot) idx = k; acc += wt[k]; });
    const s0 = Math.floor(idx / 3) * 3, chunk = W.slice(s0, s0 + 3), [hue, nm] = SPK[who], st0 = a + (b - a) * W.slice(0, s0).reduce((x, w) => x + w.replace(/[^A-Z0-9]/g, '').length + 2, 0) / tot;
    put(g, 540, 1430, 1.75, f < 1 ? 1 : pop(f, st0 - 1, 4), (p) => T.fxBigCap(p, chunk, idx - s0, hue, nm, 1)); break; }
};
