// "Long Lonely December" -- montase Asep jomblo menyambut Desember (lagu dari pengguna, 17 dtk), lagu berhenti, Ibu: "Ini mah long LAUNDRY December!". Kamar (x=-40, lantai y=0.5), malam.
// Kostum baru: asepSweterDes (sweter marun + kupluk merah), ibuDasterJemuran (daster tosca + rol rambut). FX baru: fxGuling (+ fxEmber lama). Musik: lagu pengguna (src/dec.mp3, pengguna menyatakan siap menanggung izin), SFX: engine/sfx.
import { M, camFromKeys, idle, blinkAt, q, clamp, lerp, ramp } from './motion.js';
import { VIS } from './visemes.js';
export const TOTAL = 1198;
const LINES = [["I", 540, 691], ["A", 700, 837], ["I", 849, 991], ["A", 1006, 1150]];
const TXT = ["ASEP! NGAPAIN DANSA SAMA GULING?! HUJAN! JEMURAN BELUM DIANGKAT!", "BU... ASEP LAGI LONG LONELY DECEMBER.", "LONELY, LONELY! INI MAH LONG LAUNDRY DECEMBER! CUCIAN NUMPUK!", "PANTESAN DESEMBER ASEP PANJANG... ISINYA CUCIAN SEMUA."];
const speaks = (f, who) => LINES.some(([w, a, b]) => w === who && f >= a - 2 && f <= b + 2);
const talk = (f, who, expr) => { if (!speaks(f, who)) return expr; const v = VIS[f] || 'X'; return v !== 'X' ? expr + '_v' + v : expr; };
export const SONG_END = 516, EMBER = 1006, CARD = 1156;
const SH = [['m1', 0, 129], ['m2', 130, 259], ['m3', 260, 389], ['m4', 390, 539], ['ibu1', 540, 699], ['asep1', 700, 848], ['ibu2', 849, 1005], ['akhir', 1006, 1197]];
export const SHOTS = SH.map(([id, a, b]) => ({ id, a, b, light: 'malam' }));
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
export const LIGHTS = { malam: { az: 70, el: 48, sky: '#c8c8f0', ground: '#4a4048', hemi: 1.05, sun: '#ffe0c0', sunI: 2.0, fog: '#2a2a38', fogNear: 30, fogFar: 120, skyTop: '#101830', skyHor: '#2a3050', sat: 1.0, vig: 0.38, gain: '#f0e8ff', shadowExt: 8 } };
export const lightFor = (S) => ({ ...LIGHTS[S.light] });
const RX = -40, G = 0.5;
const AS = [RX - 0.2, G, -0.2], IB = [RX + 1.0, G, 0.15];
const K = (pos, look, fov) => ({ pos, look, fov });
const cu = (P, h, d, side, fov = 40) => [{ f: 0, ...K([P[0] + side, h, P[2] + d], [P[0], h + 0.05, P[2]], fov) }, { f: 150, ...K([P[0] + side * 0.85, h, P[2] + d * 0.86], [P[0], h + 0.06, P[2]], fov) }];
const slow = (P, h, d0, d1, side, fov, n) => [{ f: 0, ...K([P[0] + side, h, P[2] + d0], [P[0], h + 0.03, P[2]], fov) }, { f: n, ...K([P[0] + side * 0.7, h, P[2] + d1], [P[0], h + 0.05, P[2]], fov) }];
const CAMS = { m1: slow(AS, 2.1, 3.0, 2.4, -0.4, 40, 129), m2: slow(AS, 2.08, 2.6, 2.2, 0.35, 40, 129), m3: slow(AS, 2.05, 2.8, 2.3, -0.3, 40, 129),
  m4: slow([AS[0] + 0.25, G, AS[2]], 1.9, 3.6, 3.0, 0.4, 44, 149), ibu1: cu(IB, 2.12, 2.4, 0.3), asep1: cu(AS, 2.1, 2.6, -0.3, 42), ibu2: cu(IB, 2.12, 2.2, -0.25, 38), akhir: cu(AS, 2.0, 3.0, 0.3, 42) };
const KICKS = [{ f: 545, a: 0.08 }, { f: 930, a: 0.08 }, { f: 1120, a: 0.05 }];
export const camAt = (f) => { const S = shotAt(f), keys = CAMS[S.id].map((k) => ({ ...k, f: S.a + k.f }));
  const c = camFromKeys(keys, f, { kicks: KICKS, creep: 0 });
  c.flash = f < 8 ? 0.9 * (1 - f / 8) : (f >= SONG_END && f < SONG_END + 4) ? 0.25 : f >= S.a && f < S.a + 2 && S.a > 0 ? 0.06 : 0; return c; };
const dist = (a, b_) => Math.hypot(a[0] - b_[0], a[1] - b_[1], a[2] - b_[2]);
export const dofAt = (f) => { const C = camAt(f); return { focus: dist(C.pos, C.look), cinf: shotAt(f).id === 'm4' ? 4 : 7 }; };
export const worldAt = () => ({ curtain: 1, night: true, noBig: true, laugh: 0 });

const R = (T, who, o, pos, extra = {}) => ({ key: who + JSON.stringify(o), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], ...extra });
const sway = (f, a, w) => q(a * Math.sin(f * w), 1);
const dance = (f) => Math.sin((f - 390) * 0.07);
const asState = (f) => {
  if (f < 130) return { o: { L: 'cheek', R: 'hang', expr: 'cry', facing: 1, look: 1, headTilt: -10 } };
  if (f < 260) return { o: { L: 'hang', R: 'phone', expr: f < 200 ? 'nervous' : 'cry', facing: 0, look: 0, sweat: 1 } };
  if (f < 390) return { o: { L: 'belly', R: 'cheek', expr: 'smile_closed', facing: 0, look: 0, headTilt: 6 } };
  if (f < SONG_END) { const d = dance(f); return { o: { L: 'reach', R: 'reach', expr: 'smile_closed', facing: 1, look: 1, headTilt: q(8 * d, 1) }, dx: 0.12 * d, roll: q(0.06 * d, 2) }; }
  if (f < 540) return { o: { L: 'reach', R: 'reach', expr: 'shock', facing: -1, look: -1, blink: 0 } };
  if (f < 700) return { o: { L: 'reach', R: 'reach', expr: 'shock', facing: 1, look: 1, sweat: 1 } };
  if (f < EMBER) return { o: { L: 'reach', R: 'reach', expr: 'cry', facing: 1, look: 1, headTilt: -8 } };
  return { o: { L: 'belly', R: 'belly', expr: 'cry', facing: 0, look: 0, sweat: 1, headTilt: -6 } };
};
const ibPose = (f) => (f < 540 ? null : f < 849 ? { L: 'hip', R: 'point', expr: 'squint', facing: -1, look: -1 } : f < 1006 ? { L: 'hip', R: 'up', expr: 'grin', facing: -1, look: -1 } : { L: 'hip', R: 'point', expr: 'smug', facing: -1, look: -1 });
export const actorsAt = (f, T) => {
  const out = [];
  const add = (who, o0, seed, pos, spk, extra = {}) => { if (!o0) return; const { shake, ...o } = o0, i = idle(f, seed), tl = shake ? sway(f, 6, 0.6) : 0;
    out.push(R(T, who, { seed, blink: o.blink ?? blinkAt(f, seed), ...o, expr: talk(f, spk, o.expr), bob: q((o.bob || 0) + i.bob, 3), tilt: q((o.tilt || 0) + i.tilt + tl, 1), headTilt: q((o.headTilt || 0) + i.headTilt, 1) }, pos, { ground: G, ...extra })); };
  const a = asState(f); add('asepSweterDes', a.o, 5, [AS[0] + (a.dx || 0), G, AS[2]], 'A', a.roll ? { roll: a.roll } : {});
  add('ibuDasterJemuran', ibPose(f), 2, IB, 'I');
  return out;
};
const FXC = (key, draw, pos, s, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: true, order: 7, ...extra });
export const fxAt = (f, T) => {
  const out = [];
  if (f >= 390 && f < EMBER) { const d = f < SONG_END ? dance(f) : 0; out.push(FXC('guling', (p) => T.fxGuling(p), [AS[0] + 0.32 + 0.12 * d, G + 0.1, AS[2] + 0.18], 0.72, { roll: q(0.06 * d, 2) })); }
  if (f >= EMBER) out.push(FXC('ember', (p) => T.fxEmber(p), [AS[0] + 0.05, G + 0.02, AS[2] + 0.25], 0.68));
  return out;
};

// ---- overlay ----
const pop = (f, a, n = 6) => (f < a ? 0 : q(M.back(clamp((f - a) / n)), 2));
const out_ = (f, b_, n = 5) => q(1 - M.smooth(ramp(f, b_ - n, b_)), 2);
const popk = (f, a, b_) => (f < a || f >= b_ ? 0 : Math.min(pop(f, a), out_(f, b_)));
const BANNERS = [[4, 125, '1 DESEMBER', '#3a6fd0']];
const JUDGE = [[SONG_END, 560, 'SCRATCH!', '#ffe14a'], [905, 1000, 'LONG LAUNDRY DECEMBER!', '#5dff8a']];
const CAPS = [[135, 255, 'SEMUA ORANG PUNYA PASANGAN...', ''], [265, 385, 'MAKAN MALAM ROMANTIS', '(sendirian)'], [395, 512, 'DANSA DI BALLROOM', '(kamar kos, sama guling)']];
const SPK = { A: ['#5dff8a', 'ASEP'], I: ['#ff8ac0', 'IBU'] };
const put = (g, cx, cy, sc, k, fn) => { if (k <= 0.01) return; g.save(); g.translate(cx, cy); g.scale(sc * k, sc * k); g.translate(-300, -500); fn({ g }); g.restore(); };
const font = (g, px) => { g.font = `700 ${px}px Fredoka, sans-serif`; };
const txt = (g, t, x, y, px, col = '#fff', stroke = 12) => { font(g, px); g.textAlign = 'center'; g.lineJoin = 'round'; g.strokeStyle = '#14101a'; g.lineWidth = stroke; g.strokeText(t, x, y); g.fillStyle = col; g.fillText(t, x, y); };
const snow = (g, f) => { g.save(); g.fillStyle = 'rgba(255,255,255,0.75)'; for (let i = 0; i < 40; i++) { const x = (i * 137 + Math.sin(f * 0.02 + i) * 40) % 1080, y = ((i * 211) + f * (2 + (i % 3))) % 1920; g.beginPath(); g.arc(x, y, 3 + (i % 3) * 2, 0, 7); g.fill(); } g.restore(); };
const feed = (g, f) => { const k = pop(f, 140, 8) * out_(f, 259); if (k <= 0.01) return; g.save(); g.translate(760, 1080); g.scale(k * 0.72, k * 0.72); g.rotate(0.06);
  g.fillStyle = '#14101a'; g.beginPath(); g.roundRect(-240, -380, 480, 760, 50); g.fill(); g.fillStyle = '#f4f1ea'; g.beginPath(); g.roundRect(-218, -346, 436, 692, 28); g.fill();
  const posts = [['💍', 'Akhirnya dilamar!'], ['❤️', '1 tahun jadian'], ['👫', 'Liburan berdua'], ['🎄', 'Desember bareng kamu'], ['💑', 'Anniversary ke-3']];
  g.save(); g.beginPath(); g.rect(-218, -346, 436, 692); g.clip(); const sc = (f - 140) * 3.2;
  posts.forEach(([e, t], i) => { const y = -300 + i * 190 - sc; g.fillStyle = '#ffffff'; g.beginPath(); g.roundRect(-196, y, 392, 170, 22); g.fill(); g.strokeStyle = '#e0d8cc'; g.lineWidth = 3; g.stroke();
    font(g, 70); g.textAlign = 'left'; g.fillStyle = '#14101a'; g.fillText(e, -176, y + 100); font(g, 34); g.fillText(t, -86, y + 80); font(g, 28); g.fillStyle = '#e0577f'; g.fillText('♥ 2.341', -86, y + 128); });
  g.restore(); g.restore(); };
const dinner = (g, f) => { const k = pop(f, 270, 8) * out_(f, 389); if (k <= 0.01) return; g.save(); g.translate(540, 1640); g.scale(k, k);
  g.fillStyle = '#8a5a32'; g.fillRect(-330, 40, 660, 40); g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(-60, 20, 120, 40, 0, 0, 7); g.fill(); g.strokeStyle = '#14101a'; g.lineWidth = 6; g.stroke();
  g.fillStyle = '#f2c94c'; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(-110 + i * 20, 10 + (i % 2) * 6, 14, Math.PI, 2 * Math.PI); g.fill(); }
  g.fillStyle = '#f4f1ea'; g.fillRect(170, -70, 30, 110); g.strokeRect(170, -70, 30, 110); const fl = 1 + 0.15 * Math.sin(f * 0.5); g.fillStyle = '#ffb02a'; g.beginPath(); g.ellipse(185, -95, 12 * fl, 24 * fl, 0, 0, 7); g.fill();
  g.restore(); };
export const overlayAt = (f, g, T) => {
  if (f < SONG_END) snow(g, f);
  feed(g, f); dinner(g, f);
  for (const [a, b, t1, t2] of CAPS) { const k = popk(f, a, b); if (k <= 0.01) continue; g.save(); g.translate(540, 300); g.scale(k, k); txt(g, t1, 0, 0, 54); if (t2) txt(g, t2, 0, 70, 44, '#ffe14a', 10); g.restore(); }
  for (const [a, b_, t, fill] of JUDGE) put(g, 540, 380, 0.92, popk(f, a, b_), (p) => T.fxJudge(p, t, fill, '#ff5d8f', f));
  for (const [a, b_, t, hue] of BANNERS) put(g, 540, 300, 1.15, popk(f, a, b_), (p) => T.fxBanner(p, t, hue, '#ffffff', false, f));
  if (f >= CARD) put(g, 540, 300, 1.2, pop(f, CARD), (p) => T.fxRoundCard(p, 'LONG LAUNDRY DECEMBER', 'CUCIAN NUMPUK', '#3a6fd0', Math.min(40, f - CARD)));
  if (f < CARD) for (let n = LINES.length - 1; n >= 0; n--) { const [who, a, b] = LINES[n]; if (f < a - 1 || f > b + 10) continue;
    const W = TXT[n].split(' '), wt = W.map((w) => w.replace(/[^A-Z0-9]/g, '').length + 2), tot = wt.reduce((x, y) => x + y, 0); let acc = 0, idx = 0;
    W.forEach((w, k) => { if (f >= a + (b - a) * acc / tot) idx = k; acc += wt[k]; });
    const s0 = Math.floor(idx / 3) * 3, chunk = W.slice(s0, s0 + 3), [hue, nm] = SPK[who], st0 = a + (b - a) * W.slice(0, s0).reduce((x, w) => x + w.replace(/[^A-Z0-9]/g, '').length + 2, 0) / tot;
    put(g, 540, 1430, 1.75, pop(f, st0 - 1, 4), (p) => T.fxBigCap(p, chunk, idx - s0, hue, nm, 1)); break; }
};
