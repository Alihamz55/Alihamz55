// "Gajian Cuma Mampir" -- Asep gajian 3 juta, ditagih Ibu, Ucup, Mang Ujang, Pak Darman... sisa 2 ribu diambil tukang parkir. Depan rumah No.17 (x=240), siang.
// Kostum baru: asepGajian, ibuTagih, ucupOranye, darmanPoloMerah, tukangParkir (tokoh baru, suara Enceladus). Kartu saldo HP di overlay. Musik/SFX: engine/music + engine/sfx.
import { M, camFromKeys, idle, blinkAt, q, clamp, lerp, ramp } from './motion.js';
import { VIS } from './visemes.js';
export const TOTAL = 1345;
const LINES = [["A", 15, 141], ["I", 153, 247], ["U", 263, 385], ["J", 402, 551], ["D", 567, 754], ["A", 781, 968], ["P", 1007, 1056], ["A", 1083, 1297]];
const TXT = ["ALHAMDULILLAH! GAJIAN! TIGA JUTA MASUK!", "SEP! TOKEN LISTRIK HABIS, SAMA UANG ARISAN IBU. SEJUTA, YA!", "SEP... UTANG YANG BULAN LALU. TUJUH RATUS RIBU, INGET KAN?", "A ASEP, KASBON CABE SAMA GORENGAN SEBULAN... EMPAT RATUS RIBU.", "SEP, BAPAK MINTA PULSA... KUOTA... SAMA BAYAR PAJAK MOTOR. SISANYA BUAT KAMU.", "SISANYA... DUA RIBU. NGGAK APA-APA! YANG PENTING ASEP MASIH BISA JAJAN ES TEH!", "PARKIR, A! DUA RIBU!", "TIGA JUTA... YANG NIKMATIN SATU RT. ASEP CUMA KEBAGIAN NOTIFNYA."];
const speaks = (f, who) => LINES.some(([w, a, b]) => w === who && f >= a - 2 && f <= b + 2);
const talk = (f, who, expr) => { if (!speaks(f, who)) return expr; const v = VIS[f] || 'X'; return v !== 'X' ? expr + '_v' + v : expr; };
export const ROAD = 985, CARD = 1300;
// saldo: [frame mulai animasi, saldo baru, label transaksi]
const TX = [[18, 3000000, '+ GAJI MASUK'], [250, 2000000, '- TOKEN & ARISAN (IBU)'], [388, 1300000, '- BAYAR UTANG (UCUP)'], [554, 900000, '- KASBON (MANG UJANG)'], [757, 2000, '- PULSA, KUOTA, PAJAK (BAPAK)'], [1060, 0, '- PARKIR']];
const saldoAt = (f) => { let s = 0, lab = '', prev = 0, t0 = -99; for (const [a, v, l] of TX) if (f >= a) { prev = s; s = v; lab = l; t0 = a; }
  const k = M.smooth(clamp((f - t0) / 18)); return { v: Math.round(lerp(prev, s, k)), lab, t0, down: s < prev }; };
const SH = [['asep1', 0, 152], ['ibu', 153, 262], ['ucup', 263, 401], ['ujang', 402, 566], ['darman', 567, 780], ['asep2', 781, 984], ['jalan', 985, 1082], ['asep3', 1083, 1344]];
export const SHOTS = SH.map(([id, a, b]) => ({ id, a, b, light: 'day' }));
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
export const LIGHTS = { day: { az: 60, el: 52, sky: '#eef2ff', ground: '#5a4a48', hemi: 1.4, sun: '#fff4e0', sunI: 2.5, fog: '#d8e0ec', fogNear: 40, fogFar: 260, skyTop: '#6aa8f0', skyHor: '#e8f2ff', sat: 1.12, vig: 0.24, gain: '#fff8ee', shadowExt: 10 } };
export const lightFor = (S) => ({ ...LIGHTS[S.light] });
const HR = 240, SW = 0.53, RD = 0.48;
const AS = [HR - 0.35, SW, 1.3], CR = [HR + 0.6, SW, 1.2], AS_R = [HR + 1.3, RD, 3.3], PK = [HR + 2.25, RD, 3.35], SK = [HR + 1.55, RD, 3.0];
const K = (pos, look, fov) => ({ pos, look, fov });
const cu = (P, h, d, side, fov = 40) => [{ f: 0, ...K([P[0] + side, h, P[2] + d], [P[0], h + 0.05, P[2]], fov) }, { f: 150, ...K([P[0] + side * 0.85, h, P[2] + d * 0.86], [P[0], h + 0.06, P[2]], fov) }];
const CAMS = {
  asep1: cu(AS, 2.15, 2.4, -0.3), ibu: cu(CR, 2.12, 2.5, 0.35), ucup: cu(CR, 2.12, 2.4, 0.3), ujang: cu(CR, 2.12, 2.5, 0.35), darman: cu(CR, 2.12, 2.5, 0.3),
  asep2: cu(AS, 2.12, 2.2, -0.25, 38),
  jalan: [{ f: 0, ...K([HR + 1.75, 2.0, 7.2], [HR + 1.75, 1.75, 3.2], 46) }, { f: 97, ...K([HR + 1.75, 2.0, 6.7], [HR + 1.75, 1.77, 3.2], 46) }],
  asep3: cu(AS_R, 2.07, 2.2, 0.25, 38),
};
const KICKS = [{ f: 20, a: 0.05 }, { f: 757, a: 0.07 }, { f: 1007, a: 0.07 }, { f: 1062, a: 0.06 }, { f: 1230, a: 0.06 }];
export const camAt = (f) => { const S = shotAt(f), keys = CAMS[S.id].map((k) => ({ ...k, f: S.a + k.f }));
  const c = camFromKeys(keys, f, { kicks: KICKS, creep: 0 });
  c.flash = f < 6 ? 0.9 * (1 - f / 6) : f >= S.a && f < S.a + 2 && S.a > 0 ? 0.06 : 0; return c; };
const dist = (a, b_) => Math.hypot(a[0] - b_[0], a[1] - b_[1], a[2] - b_[2]);
export const dofAt = (f) => { const C = camAt(f), id = shotAt(f).id; return { focus: dist(C.pos, C.look), cinf: id === 'jalan' ? 3 : 7 }; };
export const worldAt = () => ({ curtain: 1, night: false, noBig: true, laugh: 0 });

const R = (T, who, o, pos, extra = {}) => ({ key: who + JSON.stringify(o), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], ...extra });
const sway = (f, a, w) => q(a * Math.sin(f * w), 1);
const asPose = (f) => {
  if (f < 153) return { L: 'up', R: 'phone', expr: 'grin', facing: 0, look: 0, headTilt: 6 };
  if (f < 263) return { L: 'hang', R: 'phone', expr: 'shock', facing: 1, look: 1 };
  if (f < 402) return { L: 'hang', R: 'phone', expr: 'nervous', facing: 1, look: 1, sweat: 1 };
  if (f < 567) return { L: 'cheek', R: 'phone', expr: 'nervous', facing: 1, look: 1, sweat: 1 };
  if (f < 781) return { L: 'cheek', R: 'phone', expr: 'cry', facing: 1, look: 1, sweat: 1 };
  if (f < 870) return { L: 'hang', R: 'phone', expr: 'cry', facing: 0, look: 0, sweat: 1, headTilt: -6 };
  if (f < ROAD) return { L: 'up', R: 'phone', expr: 'grin', facing: 0, look: 0, sweat: 1 };
  if (f < 1007) return { L: 'up', R: 'hang', expr: 'grin', facing: 1, look: 1 };
  if (f < 1083) return { L: 'hang', R: 'phone', expr: 'shock', facing: 1, look: 1, blink: 0 };
  return { L: 'cheek', R: 'phone', expr: 'cry', facing: 0, look: 0, sweat: 1, headTilt: -8 };
};
const credit = (f) => {
  if (f >= 153 && f < 263) return ['ibuTagih', { L: 'hip', R: 'reach', expr: 'squint', facing: -1, look: -1 }, 'I', 2];
  if (f >= 263 && f < 402) return ['ucupOranye', { L: 'cheek', R: 'reach', expr: 'nervous', facing: -1, look: -1 }, 'U', 4];
  if (f >= 402 && f < 567) return ['ujang', { L: 'belly', R: 'reach', expr: 'smile_closed', facing: -1, look: -1 }, 'J', 6];
  if (f >= 567 && f < ROAD) return ['darmanPoloMerah', { L: 'hip', R: 'reach', expr: f < 760 ? 'smile_closed' : 'grin', facing: -1, look: -1 }, 'D', 3];
  return null;
};
export const actorsAt = (f, T) => {
  const out = [];
  const add = (who, o0, seed, pos, spk, ground) => { const { shake, ...o } = o0, i = idle(f, seed), tl = shake ? sway(f, 6, 0.6) : 0;
    out.push(R(T, who, { seed, blink: o.blink ?? blinkAt(f, seed), ...o, expr: talk(f, spk, o.expr), bob: q((o.bob || 0) + i.bob, 3), tilt: q((o.tilt || 0) + i.tilt + tl, 1), headTilt: q((o.headTilt || 0) + i.headTilt, 1) }, pos, { ground })); };
  const road = f >= ROAD;
  add('asepGajian', asPose(f), 5, road ? AS_R : AS, 'A', road ? RD : SW);
  const c = credit(f); if (c) add(c[0], c[1], c[3], CR, c[2], SW);
  if (road) add('tukangParkir', f < 1007 ? { L: 'hip', R: 'hang', expr: 'smile_closed', facing: -1, look: -1 } : { L: 'hip', R: 'reach', expr: 'grin', facing: -1, look: -1 }, 7, PK, 'P', RD);
  return out;
};
const FXC = (key, draw, pos, s, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: true, order: 2, ...extra });
export const fxAt = (f, T) => (f >= ROAD ? [FXC('sk', (p) => T.fxSkuter(p, '#c0392b'), [SK[0], RD + 0.05, SK[2]], 0.8)] : []);

// ---- overlay ----
const pop = (f, a, n = 6) => (f < a ? 0 : q(M.back(clamp((f - a) / n)), 2));
const out_ = (f, b_, n = 5) => q(1 - M.smooth(ramp(f, b_ - n, b_)), 2);
const popk = (f, a, b_) => (f < a || f >= b_ ? 0 : Math.min(pop(f, a), out_(f, b_)));
const JUDGE = [[1008, 1060, 'PRIIIT!', '#ffe14a']];
const SPK = { A: ['#5dff8a', 'ASEP'], D: ['#ffb07a', 'PAK DARMAN'], I: ['#ff8ac0', 'IBU'], U: ['#ffd84a', 'UCUP'], J: ['#9ad8ff', 'MANG UJANG'], P: ['#ff9a3c', 'TUKANG PARKIR'] };
const put = (g, cx, cy, sc, k, fn) => { if (k <= 0.01) return; g.save(); g.translate(cx, cy); g.scale(sc * k, sc * k); g.translate(-300, -500); fn({ g }); g.restore(); };
const font = (g, px) => { g.font = `700 ${px}px Fredoka, sans-serif`; };
const rp = (v) => 'Rp' + v.toLocaleString('id-ID');
const saldoCard = (g, f) => { const { v, lab, t0, down } = saldoAt(f); const k = Math.min(pop(f, 6, 8), f >= CARD ? out_(f, CARD + 6) : 1); if (k <= 0.01) return;
  const shake = f - t0 < 14 && f > 30 ? 10 * Math.sin((f - t0) * 2.2) * (1 - (f - t0) / 14) : 0;
  g.save(); g.translate(540 + shake, 330); g.scale(k, k);
  g.fillStyle = '#14101a'; g.beginPath(); g.roundRect(-380, -130, 760, 270, 40); g.fill();
  g.fillStyle = '#ffffff'; g.beginPath(); g.roundRect(-366, -116, 732, 242, 30); g.fill();
  g.fillStyle = '#2f8a4a'; g.beginPath(); g.roundRect(-366, -116, 732, 62, [30, 30, 0, 0]); g.fill();
  font(g, 38); g.fillStyle = '#fff'; g.textAlign = 'left'; g.fillText('DOMPET ASEP', -330, -72); g.textAlign = 'right'; g.fillText('SALDO', 330, -72);
  font(g, 96); g.textAlign = 'center'; g.fillStyle = v === 0 ? '#c0302c' : v < 10000 ? '#e06a1a' : '#14101a'; g.fillText(rp(v), 0, 40);
  font(g, 36); g.fillStyle = down ? '#c0302c' : '#2f8a4a'; g.fillText(lab, 0, 100); g.restore(); };
export const overlayAt = (f, g, T) => {
  saldoCard(g, f);
  for (const [a, b_, t, fill] of JUDGE) put(g, 540, 640, 0.92, popk(f, a, b_), (p) => T.fxJudge(p, t, fill, '#ff5d8f', f));
  if (f >= CARD) put(g, 540, 300, 1.2, pop(f, CARD), (p) => T.fxRoundCard(p, 'GAJIAN CUMA MAMPIR', 'SATU RT KENYANG', '#2f8a4a', Math.min(40, f - CARD)));
  if (f < CARD) for (let n = LINES.length - 1; n >= 0; n--) { const [who, a, b] = LINES[n]; if (f < a - 1 || f > b + 10) continue;
    const W = TXT[n].split(' '), wt = W.map((w) => w.replace(/[^A-Z0-9]/g, '').length + 2), tot = wt.reduce((x, y) => x + y, 0); let acc = 0, idx = 0;
    W.forEach((w, k) => { if (f >= a + (b - a) * acc / tot) idx = k; acc += wt[k]; });
    const s0 = Math.floor(idx / 3) * 3, chunk = W.slice(s0, s0 + 3), [hue, nm] = SPK[who], st0 = a + (b - a) * W.slice(0, s0).reduce((x, w) => x + w.replace(/[^A-Z0-9]/g, '').length + 2, 0) / tot;
    put(g, 540, 1430, 1.75, f < 1 ? 1 : pop(f, st0 - 1, 4), (p) => T.fxBigCap(p, chunk, idx - s0, hue, nm, 1)); break; }
};
